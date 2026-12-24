// Process-level unhandled exception shields to prevent Puppeteer frame detachment crashes
process.on("unhandledRejection", (reason, promise) => {
  console.log("[Process] Yakalanamayan unhandledRejection yoksayıldı:", reason.message || reason);
});

process.on("uncaughtException", (error) => {
  console.log("[Process] Yakalanamayan uncaughtException yoksayıldı:", error.message || error);
});

const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const cors = require("cors");
const archiver = require("archiver");
const http = require("http");
const { Server } = require("socket.io");
const cookieParser = require("cookie-parser");
const sharp = require("sharp");

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: "10gb" }));
app.use(express.urlencoded({ limit: "10gb", extended: true }));
app.use(cookieParser());

// Authentication Middleware
const isAuthenticated = (req, res, next) => {
  const token = req.cookies.auth_token;
  if (token === "admin" || token === "kut" || token === "admin_logged_in") {
    res.cookie("auth_token", token, { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 });
    next();
  } else {
    if (req.path.startsWith("/api")) {
      res.status(401).json({ success: false, message: "Unauthorized" });
    } else {
      res.redirect("/login.html");
    }
  }
};

// Public Routes
app.use(express.static("public"));

app.post("/login", (req, res) => {
  const { username, password } = req.body;
  if ((username === "admin" || username === "kut") && password === "54321ozd!?") {
    res.cookie("auth_token", username, { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 }); // 1 day
    res.json({ success: true });
  } else {
    res.status(401).json({ success: false, message: "Hatalı kullanıcı adı veya şifre" });
  }
});

app.get("/logout", (req, res) => {
  res.clearCookie("auth_token");
  res.redirect("/login.html");
});

// ============================================================================
// ARAYÜZ SÜRÜMÜ SEÇİMİ (eski / yeni)
// Varsayılan: eski arayüz. Kullanıcı sağ üstteki butonla yeni sürüme geçebilir,
// seçimi tarayıcıda "ui_version" çerezinde 1 yıl saklanır. İstediği an geri döner.
// ============================================================================
const UI_COOKIE = "ui_version";
const UI_COOKIE_OPTS = { maxAge: 365 * 24 * 60 * 60 * 1000, sameSite: "lax" };

app.get("/yeni", (req, res) => {
  res.cookie(UI_COOKIE, "yeni", UI_COOKIE_OPTS);
  res.redirect("/");
});

app.get("/eski", (req, res) => {
  res.cookie(UI_COOKIE, "eski", UI_COOKIE_OPTS);
  res.redirect("/");
});

// Protected File Routes
app.get("/", isAuthenticated, (req, res) => {
  res.set("Cache-Control", "no-store");
  const file = req.cookies[UI_COOKIE] === "yeni" ? "dashboard.html" : "dashboard-eski.html";
  res.sendFile(path.join(__dirname, "private", file));
});

// Protect all API routes
app.use("/api", isAuthenticated);

// Klasörleri oluştur
const createDirectories = () => {
  const dirs = ["uploads", "data"];
  dirs.forEach((dir) => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });
};

// Dosya yükleme ayarları
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 1024 * 1024 * 1024 * 10, // 10GB dosya boyutu limiti
    files: 500, // Maksimum 500 dosya
    fields: 1000, // Maksimum 1000 form alanı
    fieldSize: 100 * 1024 * 1024, // Her bir form alanı için 100MB limit
    fieldNameSize: 200, // Form alanı adı için maksimum karakter sayısı
  },
});

// Veri dosyası yolu
const DATA_FILE = "./data/posts.json";

// Son güncelleme zamanını takip et
let lastDataUpdate = Date.now();

// Aktif düzenlenen paylaşımları takip et (postId -> { clientId, lastActive })
const activeEdits = new Map();
const EDIT_TIMEOUT = 10000; // 10 saniye hareketsizlikte lock düşer

// Aktif görüntülenen paylaşımları takip et (postId -> { clientId, lastActive })
const activeViews = new Map();
const VIEW_TIMEOUT = 10000; // 10 saniye hareketsizlikte lock düşer

const cleanExpiredLocks = () => {
  const now = Date.now();
  let changed = false;
  // Düzenleme kilitlerini temizle
  for (const [postId, editInfo] of activeEdits.entries()) {
    if (now - editInfo.lastActive > EDIT_TIMEOUT) {
      activeEdits.delete(postId);
      changed = true;
      console.log(`Edit lock expired for post ${postId}`);
    }
  }
  // Görüntüleme kilitlerini temizle
  for (const [postId, viewInfo] of activeViews.entries()) {
    if (now - viewInfo.lastActive > VIEW_TIMEOUT) {
      activeViews.delete(postId);
      changed = true;
      console.log(`View lock expired for post ${postId}`);
    }
  }
  if (changed) notifyLocksChanged();
};

// Görsellerden EXIF, XMP, IPTC ve Canva / AI (ContainsAiGeneratedContent vb.) meta verilerini temizler
async function stripImageMetadata(filePath) {
  try {
    if (!fs.existsSync(filePath)) return;
    const ext = path.extname(filePath).toLowerCase();
    
    // Sadece desteklenen görsel formatlarını işle
    const supportedExts = [".jpg", ".jpeg", ".png", ".webp", ".tiff", ".avif", ".heif"];
    if (!supportedExts.includes(ext)) {
      return;
    }

    const tempFilePath = filePath + ".clean" + ext;
    
    // sharp varsayılan olarak withMetadata() çağrılmadığında TÜM EXIF, XMP, IPTC ve Canva AI etiketlerini sıfırlar
    let pipeline = sharp(filePath);
    
    if (ext === ".jpg" || ext === ".jpeg") {
      pipeline = pipeline.jpeg({ quality: 98, mozjpeg: true });
    } else if (ext === ".png") {
      pipeline = pipeline.png({ compressionLevel: 9 });
    } else if (ext === ".webp") {
      pipeline = pipeline.webp({ quality: 98 });
    } else if (ext === ".avif") {
      pipeline = pipeline.avif({ quality: 95 });
    }

    await pipeline.toFile(tempFilePath);

    // Eski dosyanın üzerine temizlenmiş dosyayı yaz
    fs.unlinkSync(filePath);
    fs.renameSync(tempFilePath, filePath);
    console.log(`[Metadata Temizleme] Görsel meta verileri ve AI etiketleri başarıyla silindi: ${path.basename(filePath)}`);
  } catch (err) {
    console.error(`[Metadata Temizleme Hatası] ${filePath}:`, err.message || err);
    try {
      const ext = path.extname(filePath).toLowerCase();
      const tempFilePath = filePath + ".clean" + ext;
      if (fs.existsSync(tempFilePath)) fs.unlinkSync(tempFilePath);
    } catch (_) {}
  }
}

// Veri okuma fonksiyonu
// Senkron hızlandırma: dosya değişmediyse diskten tekrar okumayız, son okunan metni kullanırız.
// Her çağrı yine yeni bir dizi döndürür (JSON.parse), böylece istekler birbirinin verisini bozmaz.
let postsCache = { sig: null, text: null };
const fileSig = (st) => st.mtimeMs + ":" + st.size;
const readPostsText = () => {
  if (!fs.existsSync(DATA_FILE)) return null;
  const st = fs.statSync(DATA_FILE);
  const sig = fileSig(st);
  if (postsCache.sig !== sig || postsCache.text === null) {
    postsCache = { sig, text: fs.readFileSync(DATA_FILE, "utf8") };
  }
  return postsCache.text;
};
const readPosts = () => {
  try {
    const data = readPostsText();
    if (data === null) {
      console.log("Veri dosyası bulunamadı, boş dizi döndürülüyor");
      return [];
    }
    if (data.trim() === "") return [];
    return JSON.parse(data);
  } catch (error) {
    console.error("Veri okuma hatası detayı:", error);
    console.error("Error code:", error.code);
    console.error("Error path:", error.path);
    postsCache = { sig: null, text: null };

    // Eğer dosya bozuksa yedek al ve sıfırla
    if (error instanceof SyntaxError) {
      console.error("JSON parse hatası, dosya bozuk olabilir");
      try {
        const backupFile = DATA_FILE + ".backup." + Date.now();
        fs.copyFileSync(DATA_FILE, backupFile);
        console.log("Bozuk dosya yedeklendi:", backupFile);
      } catch (backupError) {
        console.error("Yedekleme hatası:", backupError);
      }
    }

    return [];
  }
};

// Filtresiz /api/posts yanıtı için hazır JSON (dosya değişene kadar tekrar sıralanıp çevrilmez)
let postsResponseCache = { sig: null, body: null, etag: null, gz: null };
const zlib = require("zlib");
// Yanıtı gönder: tarayıcı destekliyorsa sıkıştırılmış (gzip) halini yolla (mobilde ilk açılış çok daha hızlı)
const sendPostsBody = (req, res) => {
  const c = postsResponseCache;
  res.set("ETag", c.etag);
  res.set("Cache-Control", "no-cache");
  res.set("Vary", "Accept-Encoding");
  if (req.headers["if-none-match"] === c.etag) return res.status(304).end();
  res.type("application/json");
  if (c.body.length > 1024 && /\bgzip\b/.test(req.headers["accept-encoding"] || "")) {
    if (!c.gz) c.gz = zlib.gzipSync(c.body, { level: 6 });
    res.set("Content-Encoding", "gzip");
    return res.send(c.gz);
  }
  return res.send(c.body);
};

// Veri yazma fonksiyonu
// Bir dosyanın başka paylaşımlar tarafından kullanılıp kullanılmadığını kontrol et
const isFileUsedByOtherPosts = (posts, fileName, excludePostId = null) => {
  if (!fileName) return false;
  return posts.some((p) => {
    if (excludePostId && p.id == excludePostId) return false;
    if (p.files && Array.isArray(p.files)) {
      if (p.files.some((f) => f && f.fileName === fileName)) return true;
    }
    if (p.fileName === fileName) return true;
    return false;
  });
};

const writePosts = (posts) => {
  try {
    // Veri dizininin var olduğundan emin ol
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
      console.log("Data klasörü oluşturuldu:", dir);
    }

    // Manuel sıralama varsa ona göre, değilse oluşturma tarihine göre sırala (en yeni en başta)
    const sortedPosts = posts.sort((a, b) => {
      // Öncelikle manuel sıralama var mı kontrol et
      if (a.manualOrder !== undefined && b.manualOrder !== undefined) {
        // Her ikisinde de manuel sıralama varsa, ona göre sırala
        return a.manualOrder - b.manualOrder;
      }

      // Kullanıcı sürükle bırak yaptıysa manualOrder'a göre sırala
      if (a.manualOrder !== undefined) return -1;
      if (b.manualOrder !== undefined) return 1;

      // Hiçbirinde manuel sıralama yoksa, ID'ye göre sırala (en yeni en üstte)
      // ID'ler timestamp bazlı olduğu için doğru sıralama yapacak
      return b.id - a.id;
    });

    // JSON'u string'e çevir
    const jsonData = JSON.stringify(sortedPosts, null, 2);
    console.log("JSON veri boyutu:", jsonData.length, "karakter");

    // Dosyaya yaz
    fs.writeFileSync(DATA_FILE, jsonData, "utf8");
    console.log("Veri başarıyla yazıldı:", DATA_FILE);
    try {
      postsCache = { sig: fileSig(fs.statSync(DATA_FILE)), text: jsonData };
    } catch (_) {
      postsCache = { sig: null, text: null };
    }
    postsResponseCache = { sig: null, body: null, etag: null, gz: null };

    // Güncelleme zamanını güncelle
    lastDataUpdate = Date.now();

    // Yazılan veriyi doğrula
    if (fs.existsSync(DATA_FILE)) {
      const fileSize = fs.statSync(DATA_FILE).size;
      console.log("Dosya boyutu:", fileSize, "bytes");

      return true;
    } else {
      console.error("Dosya yazıldıktan sonra bulunamadı");
      return false;
    }
  } catch (error) {
    console.error("Veri yazma hatası detayı:", error);
    console.error("Error code:", error.code);
    console.error("Error path:", error.path);
    return false;
  }
};

// Başlangıçta klasörleri oluştur
createDirectories();

// Ana sayfa
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

// Gerçek zamanlı bildirim fonksiyonu
const notifyPostUpdate = () => {
  lastDataUpdate = Date.now();
  if (io) {
    io.emit("postsUpdated", { lastUpdate: lastDataUpdate });
  }
};

// Düzenleme/görüntüleme kilitleri değişince herkese anında bildir (5 sn yoklamayı beklemeden)
const locksSnapshot = () => {
  const edits = {};
  for (const [postId, editInfo] of activeEdits.entries()) edits[postId] = editInfo.clientId;
  const views = {};
  for (const [postId, viewInfo] of activeViews.entries()) views[postId] = viewInfo.clientId;
  return { activeEdits: edits, activeViews: views };
};
let lastLocksJson = "";
let locksTimer = null;
const notifyLocksChanged = () => {
  if (locksTimer) return;
  locksTimer = setTimeout(() => {
    locksTimer = null;
    const snap = locksSnapshot();
    const json = JSON.stringify(snap);
    if (json === lastLocksJson) return;
    lastLocksJson = json;
    if (io) io.emit("locksUpdated", snap);
  }, 100);
};

// Socket bağlantılarını dinle
io.on("connection", (socket) => {
  console.log("Soket bağlantısı kuruldu:", socket.id);
  // Bağlanan kullanıcıya güncel durum bilgisini hemen gönder
  socket.emit("postsUpdated", { lastUpdate: lastDataUpdate });
  socket.emit("locksUpdated", locksSnapshot());
});

// Moment.js'i dahil et
const moment = require("moment");

// Bildirim gönderilen postları takip etmek için bir Map (post_id -> gönderilen bildirim türleri)
const notifiedPosts = new Map();

const parseNullableInt = (value) => {
  if (value === undefined || value === null || value === "") return null;
  const parsed = parseInt(value, 10);
  return Number.isNaN(parsed) ? null : parsed;
};

// Her dakika çalışacak bildirim kontrol fonksiyonu
setInterval(() => {
  const posts = readPosts();
  const now = moment();

  posts.forEach((post) => {
    // Tamamlanan ve iptal edilen paylaşımlar için hatırlatma gönderilmez
    if (post.status === "yapıldı" || post.status === "iptal") {
      return;
    }

    const scheduledDateTime = moment(
      `${post.scheduledDate} ${post.scheduledTime}`,
      "YYYY-MM-DD HH:mm"
    );
    const diffMinutes = scheduledDateTime.diff(now, "minutes");
    const sentNotifications = notifiedPosts.get(post.id) || new Set();

    let notificationMessage = "";
    let notificationType = "";

    if (
      diffMinutes > 0 &&
      diffMinutes <= 65 &&
      diffMinutes > 55 &&
      !sentNotifications.has("1hour")
    ) {
      notificationMessage = `DİKKAT: '${post.title}' başlıklı paylaşımınızın planlanan zamanına 1 saat kaldı!`;
      notificationType = "1hour";
    }
    else if (
      diffMinutes > 0 &&
      diffMinutes <= 35 &&
      diffMinutes > 25 &&
      !sentNotifications.has("30min")
    ) {
      notificationMessage = `UYARI: '${post.title}' başlıklı paylaşımınızın planlanan zamanına 30 dakika kaldı!`;
      notificationType = "30min";
    }
    else if (
      diffMinutes > 0 &&
      diffMinutes <= 20 &&
      diffMinutes > 10 &&
      !sentNotifications.has("15min")
    ) {
      notificationMessage = `ACİL: '${post.title}' başlıklı paylaşımınızın planlanan zamanına 15 dakika kaldı!`;
      notificationType = "15min";
    }

    if (notificationMessage && notificationType) {
      io.emit("notification", {
        id: post.id,
        title: post.title,
        message: notificationMessage,
        timeRemaining: diffMinutes,
        type: notificationType,
      });
      console.log(`Bildirim gönderildi: ${notificationMessage}`);

      sentNotifications.add(notificationType);
      notifiedPosts.set(post.id, sentNotifications);
    }

  });

}, 60 * 1000); // Her 1 dakikada bir çalıştır (60 saniye * 1000 ms)

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/api/me", isAuthenticated, (req, res) => {
  res.json({ success: true, username: req.cookies.auth_token });
});

// Son güncelleme zamanını ve aktif durumları getir (polling için)
app.get("/api/last-update", (req, res) => {
  cleanExpiredLocks();
  const edits = {};
  for (const [postId, editInfo] of activeEdits.entries()) {
    edits[postId] = editInfo.clientId;
  }
  const views = {};
  for (const [postId, viewInfo] of activeViews.entries()) {
    views[postId] = viewInfo.clientId;
  }
  res.json({ 
    lastUpdate: lastDataUpdate,
    activeEdits: edits,
    activeViews: views
  });
});

// Post düzenleme durumunu güncelle
app.post("/api/posts/:id/editing", (req, res) => {
  try {
    const { id } = req.params;
    const { clientId, isEditing } = req.body;

    if (!clientId) {
      return res.status(400).json({ success: false, message: "clientId gerekli" });
    }

    cleanExpiredLocks();

    if (isEditing) {
      // Başka biri düzenliyor mu kontrol et
      const currentEdit = activeEdits.get(id);
      if (currentEdit && currentEdit.clientId !== clientId && (Date.now() - currentEdit.lastActive <= EDIT_TIMEOUT)) {
        return res.json({ 
          success: false, 
          isEditing: true, 
          message: "Bu paylaşım şu anda başka bir kullanıcı tarafından düzenleniyor." 
        });
      }
      
      // Kilidi güncelle
      const wasEditing = activeEdits.get(id);
      activeEdits.set(id, { clientId, lastActive: Date.now() });
      if (!wasEditing || wasEditing.clientId !== clientId) notifyLocksChanged();
      res.json({ success: true, isEditing: false });
    } else {
      // Kilidi kaldır
      const currentEdit = activeEdits.get(id);
      if (currentEdit && currentEdit.clientId === clientId) {
        activeEdits.delete(id);
        notifyLocksChanged();
      }
      res.json({ success: true, isEditing: false });
    }
  } catch (error) {
    console.error("Editing status error:", error);
    res.status(500).json({ success: false, message: "Sunucu hatası" });
  }
});

// Post görüntüleme durumunu güncelle (heartbeat)
app.post("/api/posts/:id/viewing", (req, res) => {
  try {
    const { id } = req.params;
    const { clientId, isViewing } = req.body;

    if (!clientId) {
      return res.status(400).json({ success: false, message: "clientId gerekli" });
    }

    cleanExpiredLocks();

    if (isViewing) {
      const wasViewing = activeViews.get(id);
      activeViews.set(id, { clientId, lastActive: Date.now() });
      if (!wasViewing || wasViewing.clientId !== clientId) notifyLocksChanged();
      res.json({ success: true, isViewing: true });
    } else {
      const currentView = activeViews.get(id);
      if (currentView && currentView.clientId === clientId) {
        activeViews.delete(id);
        notifyLocksChanged();
      }
      res.json({ success: true, isViewing: false });
    }
  } catch (error) {
    console.error("Viewing status error:", error);
    res.status(500).json({ success: false, message: "Sunucu hatası" });
  }
});

// Tüm postları getir (filtreleme ve arama ile)
app.get("/api/posts", (req, res) => {
  try {
    const { search, filter, contentType, status, plannerMode } = req.query;

    // Hızlı yol: filtresiz istek (yeni arayüz ve senkron yenilemeleri bunu kullanır).
    // Dosya değişmediyse hazır JSON döner; tarayıcıda zaten varsa 304 ile hiç veri gönderilmez.
    if (!search && !filter && !contentType && !status && !plannerMode) {
      const text = readPostsText();
      const sig = postsCache.sig;
      if (text !== null && sig && postsResponseCache.sig === sig) return sendPostsBody(req, res);
    }

    let posts = readPosts();

    // Arama (Search)
    if (search) {
      const searchTerm = search.toLowerCase();
      posts = posts.filter(
        (p) =>
          (p.title && p.title.toLowerCase().includes(searchTerm)) ||
          (p.content && p.content.toLowerCase().includes(searchTerm)) ||
          (p.notes && p.notes.toLowerCase().includes(searchTerm))
      );
    }

    // Filtreleme (Filter)
    if (filter) {
      const today = new Date().toISOString().slice(0, 10);
      if (filter === "today") {
        posts = posts.filter((p) => p.scheduledDate === today);
      }
      // Gelecekte başka filtreler eklenebilir
    }

    // contentType filtreleme (çoklu seçim desteği)
    if (contentType) {
      const allowedTypes = contentType.split(",");
      posts = posts.filter((p) => allowedTypes.includes(p.contentType));
    }

    // plannerMode filtreleme (çoklu seçim desteği)
    if (plannerMode) {
      const allowedModes = plannerMode.split(",");
      posts = posts.filter((p) => {
        const mode = p.plannerMode || p.planMode || (p.planBatchId ? "daily" : "single");
        return allowedModes.includes(mode);
      });
    }

    // Status filtreleme (çoklu seçim desteği)
    if (status) {
      const allowedStatuses = status.split(",");
      if (allowedStatuses.includes("planlandı") && !allowedStatuses.includes("yapılıyor")) {
        allowedStatuses.push("yapılıyor");
      }
      posts = posts.filter((p) => allowedStatuses.includes(p.status));
    }

    // Sıralama
    const sortedPosts = posts.sort((a, b) => {
      // Eğer 'today' filtresi varsa, saate göre artan sıralama yap (Erken saat önce)
      if (filter === "today") {
        return a.scheduledTime.localeCompare(b.scheduledTime);
      }

      // Diğer durumlarda manuel sıralama veya ID'ye göre (en yeni en üstte)
      if (a.manualOrder !== undefined && b.manualOrder !== undefined) {
        return a.manualOrder - b.manualOrder;
      }
      if (a.manualOrder !== undefined) return -1;
      if (b.manualOrder !== undefined) return 1;
      return b.id - a.id;
    });

    if (!search && !filter && !contentType && !status && !plannerMode && postsCache.sig) {
      const body = JSON.stringify(sortedPosts);
      const etag = '"p' + require("crypto").createHash("sha1").update(body).digest("base64").slice(0, 27) + '"';
      postsResponseCache = { sig: postsCache.sig, body, etag, gz: null };
      return sendPostsBody(req, res);
    }

    res.json(sortedPosts);
  } catch (error) {
    console.error("Postları getirirken hata:", error);
    res.status(500).json({ success: false, message: "Sunucu hatası" });
  }
});

// Post sıralamasını güncelle (DİKKAT: Parametreli rotalardan önce gelmeli)
app.put("/api/posts/reorder", (req, res) => {
  const { postIds } = req.body;

  if (!postIds || !Array.isArray(postIds)) {
    return res
      .status(400)
      .json({ success: false, message: "Geçersiz ID dizisi" });
  }

  try {
    let posts = readPosts();

    // Postları yeni sıraya göre sırala
    // Sayı/metin farkı olmadan karşılaştır ve aynı paylaşımı iki kez ekleme
    // (önceden "1" ile 1 eşleşmeyince tüm paylaşımlar çift kopyalanabiliyordu)
    const used = new Set();
    const orderedPosts = [];
    for (const id of postIds) {
      const key = String(id);
      if (used.has(key)) continue;
      const found = posts.find((p) => String(p.id) === key);
      if (found) { orderedPosts.push(found); used.add(key); }
    }
    // Listede olmayanları (yeni eklenmiş vb.) sona ekle
    for (const p of posts) {
      if (!used.has(String(p.id))) orderedPosts.push(p);
    }

    // Manuel sıralama yapıldığını belirtmek için bir özel işaret ekle
    const finalPosts = orderedPosts.map((post, index) => ({
      ...post,
      manualOrder: index, // Manuel sıralama indeksi
    }));

    if (writePosts(finalPosts)) {
      // Gerçek zamanlı güncelleme bildirimi gönder
      notifyPostUpdate();
      res.json({ success: true, message: "Sıralama güncellendi", lastUpdate: lastDataUpdate });
    } else {
      res
        .status(500)
        .json({ success: false, message: "Sıralama kaydedilemedi" });
    }
  } catch (error) {
    console.error("Sıralama hatası:", error);
    res.status(500).json({ success: false, message: "Sunucu hatası" });
  }
});

// Yeni post ekle
app.post(
  "/api/posts",
  upload.fields([{ name: "files", maxCount: 500 }]),
  async (req, res) => {
    try {
      console.log("POST /api/posts isteği alındı");
      console.log("Request body:", req.body);
      console.log("Request files:", req.files);

      const {
        contentType,
        title,
        content,
        notes,
        storyLink,
        storyLinkTitle,
        scheduledDate,
        scheduledTime,
        selectedAccounts,
        plannerMode,
        planBatchId,
        planSequence,
        planTotal,
        planGeneratedAt,
        scheduleEntries: rawScheduleEntries,
        existingFiles: rawExistingFiles,
      } = req.body;

      // Veriyi temizle (boşluk karakterlerini kaldır)
      const cleanTitle = (title || "").trim();
      const cleanContent = (content || "").trim();
      const cleanNotes = (notes || "").trim();
      const cleanStoryLink = (storyLink || "").trim();
      const cleanStoryLinkTitle = (storyLinkTitle || "").trim();
      const cleanPlannerMode = (plannerMode || "").trim() || "single";
      const cleanPlanBatchId = (planBatchId || "").trim();
      const planSequenceNumber = parseNullableInt(planSequence);
      const planTotalNumber = parseNullableInt(planTotal);
      const cleanPlanGeneratedAt = (planGeneratedAt || "").trim();
      const hasPlanBatch = !!cleanPlanBatchId;

      // Validasyon kontrolleri
      if (!cleanTitle) {
        console.error("Başlık alanı boş");
        return res.status(400).json({
          success: false,
          message: "Paylaşım başlığı zorunludur",
        });
      }

      // scheduleEntries kontrolü (Toplu veya tekil planlama)
      let parsedScheduleEntries = [];
      if (rawScheduleEntries) {
        try {
          parsedScheduleEntries = typeof rawScheduleEntries === "string"
            ? JSON.parse(rawScheduleEntries)
            : rawScheduleEntries;
        } catch (e) {
          console.error("scheduleEntries parse hatası:", e);
        }
      }

      if (!Array.isArray(parsedScheduleEntries) || parsedScheduleEntries.length === 0) {
        if (scheduledDate && scheduledTime) {
          parsedScheduleEntries = [{ date: scheduledDate, time: scheduledTime }];
        }
      }

      if (parsedScheduleEntries.length === 0) {
        console.error("Eksik tarih/saat bilgisi");
        return res.status(400).json({
          success: false,
          message: "Tarih ve saat alanları zorunludur",
        });
      }

      // Tarih ve saat en az 10 dakika sonrası olmalı kontrolü (İstanbul UTC+3, 1 dk pay bıraktık)
      const nowIstanbul = moment().utcOffset(180);
      for (const entry of parsedScheduleEntries) {
        if (!entry.date || !entry.time) {
          return res.status(400).json({
            success: false,
            message: "Planlanan tarih ve saat alanları zorunludur",
          });
        }
        const scheduledDateTime = moment(`${entry.date} ${entry.time}`, "YYYY-MM-DD HH:mm").utcOffset(180, true);
        const diffMinutes = scheduledDateTime.diff(nowIstanbul, "minutes");

        if (diffMinutes < 9) {
          console.error(`Planlama tarihi en az 10 dakika sonrası olmalıdır: ${entry.date} ${entry.time}`);
          return res.status(400).json({
            success: false,
            message: parsedScheduleEntries.length > 1
              ? `Planlanan tarihlerden biri (${entry.date} ${entry.time}) en az 10 dakika sonrası olmalıdır!`
              : "Planlama tarihi en az 10 dakika sonrası olmalıdır!",
          });
        }
      }

      // İçerik türüne göre validasyon
      if (contentType === "post" && !cleanContent) {
        console.error("Post içeriği boş");
        return res.status(400).json({
          success: false,
          message: "Post içeriği gereklidir",
        });
      } else if (
        contentType === "combined" &&
        !cleanContent &&
        !cleanStoryLink
      ) {
        console.error("Post veya Story içeriği boş");
        return res.status(400).json({
          success: false,
          message: "Post içeriği veya Story linki gereklidir",
        });
      }

      // selectedAccounts parse etmeyi dene
      let parsedAccounts = [];
      try {
        parsedAccounts = JSON.parse(selectedAccounts || "[]");
        console.log("Parsed accounts:", parsedAccounts);
      } catch (parseError) {
        console.error("selectedAccounts parse hatası:", parseError);
        console.error("selectedAccounts değeri:", selectedAccounts);
        return res.status(400).json({
          success: false,
          message: "Hesap seçimi format hatası",
        });
      }

      // Dosya bilgilerini hazırla (Multer ile tek seferde yüklenir)
      const uploadedFiles = req.files && req.files.files ? req.files.files : [];

      // Yüklenen görsellerden yapay zeka (Canva AI vb.) ve EXIF meta verilerini temizle
      for (const file of uploadedFiles) {
        const filePath = path.join(__dirname, "uploads", file.filename);
        await stripImageMetadata(filePath);
        try {
          const stats = fs.statSync(filePath);
          file.size = stats.size;
        } catch (_) {}
      }

      let files = uploadedFiles.map((file) => ({
        fileName: file.filename,
        originalName: file.originalname,
        size: file.size,
        mimetype: file.mimetype,
      }));

      // Eğer yeni dosya yüklenmediyse ama existingFiles gönderildiyse (önceden yüklenmiş ortak dosya)
      if (files.length === 0 && rawExistingFiles) {
        try {
          const parsedExisting = typeof rawExistingFiles === "string"
            ? JSON.parse(rawExistingFiles)
            : rawExistingFiles;
          if (Array.isArray(parsedExisting)) {
            files = parsedExisting;
          }
        } catch (e) {
          console.error("existingFiles parse hatası:", e);
        }
      }

      console.log("Kullanılan dosya sayısı (ortak):", files.length);
      console.log("Dosya bilgileri:", files);

      // Mevcut postları oku ve en büyük ID'yi bul
      const posts = readPosts();
      console.log("Mevcut post sayısı:", posts.length);

      let maxId = posts.length > 0 ? Math.max(...posts.map((p) => p.id)) : 0;
      const baseTime = Date.now();

      const isBatch = parsedScheduleEntries.length > 1 || hasPlanBatch;
      const batchId = cleanPlanBatchId || (parsedScheduleEntries.length > 1 ? `plan-${baseTime}-${Math.random().toString(36).slice(2, 8)}` : null);
      const totalCount = parsedScheduleEntries.length > 1 ? parsedScheduleEntries.length : (planTotalNumber || null);
      const generatedAt = cleanPlanGeneratedAt || (batchId ? new Date().toISOString() : null);

      const createdPosts = [];

      for (let i = 0; i < parsedScheduleEntries.length; i++) {
        const entry = parsedScheduleEntries[i];
        maxId = Math.max(baseTime + i, maxId + 1);
        const newId = maxId;
        const seq = isBatch ? (parsedScheduleEntries.length > 1 ? i + 1 : planSequenceNumber) : null;

        const newPost = {
          id: newId,
          contentType: contentType || "post",
          title: cleanTitle,
          content: cleanContent,
          notes: cleanNotes,
          storyLink: cleanStoryLink,
          storyLinkTitle: cleanStoryLinkTitle,
          scheduledDate: entry.date,
          scheduledTime: entry.time,
          selectedAccounts: parsedAccounts,
          completedAccounts: [],
          files: files, // TEK DOSYA DİZİSİ BÜTÜN PLANLANAN POSTLAR TARAFINDAN KULLANILIR
          fileName: files.length > 0 ? files[0].fileName : null,
          originalName: files.length > 0 ? files[0].originalName : null,
          status: "planlandı",
          createdAt: new Date(baseTime + i * 10).toLocaleString("tr-TR", { timeZone: "Europe/Istanbul" }),
          plannerMode: isBatch ? cleanPlannerMode : "single",
          planBatchId: batchId,
          planSequence: seq,
          planTotal: totalCount,
          planGeneratedAt: generatedAt,
        };

        createdPosts.push(newPost);
      }

      console.log(`${createdPosts.length} adet post objesi oluşturuldu (Tek dosya paylaşıldı)`);

      // Yeni postları listenin başına ekle
      posts.unshift(...createdPosts);

      const writeResult = writePosts(posts);
      console.log("Veri yazma sonucu:", writeResult);

      if (writeResult) {
        // Gerçek zamanlı güncelleme bildirimi gönder
        notifyPostUpdate();
        console.log(`${createdPosts.length} post başarıyla kaydedildi`);
        res.json({
          success: true,
          post: createdPosts[0],
          posts: createdPosts,
          count: createdPosts.length,
          lastUpdate: lastDataUpdate,
        });
      } else {
        console.error("Veri yazma hatası");
        res.status(500).json({ success: false, message: "Veri kaydedilemedi" });
      }
    } catch (error) {
      console.error("Post ekleme hatası - Detay:", error);
      console.error("Hata yığını:", error.stack);
      res.status(500).json({
        success: false,
        message: "Sunucu hatası: " + error.message,
      });
    }
  }
);

//Tamamlandı.

// Post durumunu güncelle
app.put("/api/posts/:id/status", (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Geçerli durumlar (eski ve yeni arayüz aynı değerleri kullanır)
    const ALLOWED_STATUSES = ["planlandı", "yapılıyor", "yapıldı", "beklemede", "iptal"];
    if (!ALLOWED_STATUSES.includes(status)) {
      return res.status(400).json({ success: false, message: "Geçersiz durum" });
    }

    const posts = readPosts();
    const postIndex = posts.findIndex((post) => post.id == id);

    if (postIndex === -1) {
      return res
        .status(404)
        .json({ success: false, message: "Post bulunamadı" });
    }

    posts[postIndex].status = status;

    if (writePosts(posts)) {
      // Gerçek zamanlı güncelleme bildirimi gönder
      notifyPostUpdate();
      res.json({ success: true, post: posts[postIndex], lastUpdate: lastDataUpdate });
    } else {
      res.status(500).json({ success: false, message: "Veri güncellenemedi" });
    }
  } catch (error) {
    console.error("Durum güncelleme hatası:", error);
    res.status(500).json({ success: false, message: "Sunucu hatası" });
  }
});

// Post güncelle (Edit)
app.put(
  "/api/posts/:id",
  upload.fields([{ name: "files", maxCount: 500 }]),
  async (req, res) => {
    try {
      console.log("PUT /api/posts/:id isteği alındı");
      console.log("Request body:", req.body);
      console.log("Request files:", req.files);

      const { id } = req.params;
      const {
        contentType,
        title,
        content,
        notes,
        storyLink,
        storyLinkTitle,
        scheduledDate,
        scheduledTime,
        selectedAccounts,
        keepExistingFiles,
        plannerMode,
        planBatchId,
        planSequence,
        planTotal,
        planGeneratedAt,
      } = req.body;

      let posts = readPosts();
      let postIndex = posts.findIndex((post) => post.id == id);

      if (postIndex === -1) {
        return res.status(404).json({
          success: false,
          message: "Post bulunamadı",
        });
      }

      // Veriyi temizle (boşluk karakterlerini kaldır)
      const cleanTitle = (title || "").trim();
      const cleanContent = (content || "").trim();
      const cleanNotes = (notes || "").trim();
      const cleanStoryLink = (storyLink || "").trim();
      const cleanStoryLinkTitle = (storyLinkTitle || "").trim();

      // Validasyon kontrolleri
      if (!cleanTitle) {
        console.error("Başlık alanı boş");
        return res.status(400).json({
          success: false,
          message: "Paylaşım başlığı zorunludur",
        });
      }

      if (!scheduledDate || !scheduledTime) {
        console.error("Eksik tarih/saat bilgisi");
        return res.status(400).json({
          success: false,
          message: "Tarih ve saat alanları zorunludur",
        });
      }



      // İçerik türüne göre validasyon
      if (contentType === "post" && !cleanContent) {
        console.error("Post içeriği boş");
        return res.status(400).json({
          success: false,
          message: "Post içeriği gereklidir",
        });
      } else if (
        contentType === "combined" &&
        !cleanContent &&
        !cleanStoryLink
      ) {
        console.error("Post veya Story içeriği boş");
        return res.status(400).json({
          success: false,
          message: "Post içeriği veya Story linki gereklidir",
        });
      }
      if (contentType === "combined") {
        if (!cleanContent && !cleanStoryLink && !cleanStoryLinkTitle) {
          console.error(
            "Combined paylaşım için post içeriği veya story bilgileri eksik"
          );
          return res.status(400).json({
            success: false,
            message:
              "Combined paylaşım için post içeriği veya story bilgileri gereklidir",
          });
        }
      }

      // selectedAccounts parse etmeyi dene
      let parsedSelectedAccounts;
      try {
        parsedSelectedAccounts = selectedAccounts
          ? JSON.parse(selectedAccounts)
          : [];
      } catch (parseError) {
        console.error("selectedAccounts parse hatası:", parseError);
        return res.status(400).json({
          success: false,
          message: "Seçili hesaplar formatı hatalı",
        });
      }

      // Mevcut post'u al
      const existingPost = posts[postIndex];

      // Dosya işlemleri
      let updatedFiles = [];
      let keptFiles = null;
      if (req.body.keptExistingFiles) {
        try {
          keptFiles = JSON.parse(req.body.keptExistingFiles);
        } catch (_) {}
      }

      // 1. Mevcut dosyalardan silinmeyenleri koru, silinenleri diskten kaldır
      if (existingPost.files && Array.isArray(existingPost.files)) {
        existingPost.files.forEach((file) => {
          const shouldKeep = keptFiles === null ? (keepExistingFiles === "true") : keptFiles.includes(file.fileName);
          if (shouldKeep) {
            updatedFiles.push(file);
          } else {
            if (file.fileName && !isFileUsedByOtherPosts(posts, file.fileName, existingPost.id)) {
              if (fs.existsSync(`uploads/${file.fileName}`)) {
                try { fs.unlinkSync(`uploads/${file.fileName}`); } catch (_) {}
                console.log(`Mevcut dosya düzenleme sırasında silindi: ${file.fileName}`);
              }
            } else if (file.fileName) {
              console.log(`Dosya başka paylaşımlar tarafından da kullanıldığı için diskten silinmedi: ${file.fileName}`);
            }
          }
        });
      } else if (existingPost.fileName) {
        const shouldKeep = keptFiles === null ? (keepExistingFiles === "true") : keptFiles.includes(existingPost.fileName);
        if (shouldKeep) {
          updatedFiles.push({
            fileName: existingPost.fileName,
            originalName: existingPost.originalName,
            mimetype: existingPost.mimetype || "application/octet-stream",
            size: 0,
          });
        } else {
          if (!isFileUsedByOtherPosts(posts, existingPost.fileName, existingPost.id)) {
            if (fs.existsSync(`uploads/${existingPost.fileName}`)) {
              try { fs.unlinkSync(`uploads/${existingPost.fileName}`); } catch (_) {}
              console.log(`Mevcut dosya düzenleme sırasında silindi: ${existingPost.fileName}`);
            }
          } else {
            console.log(`Dosya başka paylaşımlar tarafından da kullanıldığı için diskten silinmedi: ${existingPost.fileName}`);
          }
        }
      }

      // 2. Eğer yeni dosyalar yüklendiyse, meta verilerini temizle ve listeye ekle
      if (req.files && req.files.files && req.files.files.length > 0) {
        console.log(`${req.files.files.length} yeni dosya yüklendi`);

        // Yüklenen yeni görsellerden yapay zeka (Canva AI vb.) ve EXIF meta verilerini temizle
        for (const file of req.files.files) {
          const filePath = path.join(__dirname, "uploads", file.filename);
          await stripImageMetadata(filePath);
          try {
            const stats = fs.statSync(filePath);
            file.size = stats.size;
          } catch (_) {}
        }

        // Yeni dosyaları ekle
        const newFiles = req.files.files.map((file) => ({
          fileName: file.filename,
          originalName: file.originalname,
          mimetype: file.mimetype,
          size: file.size,
        }));

        updatedFiles = [...updatedFiles, ...newFiles];
        console.log(`Toplam dosya sayısı: ${updatedFiles.length}`);
      }

      // Görseller işlenirken (await) başka bir değişiklik gelmiş olabilir (ör. biri "Yapıldı" yaptı).
      // Eski kopyanın üstüne yazıp o değişikliği silmemek için en güncel veriyi tekrar okuyoruz.
      posts = readPosts();
      postIndex = posts.findIndex((post) => post.id == id);
      if (postIndex === -1) {
        return res.status(404).json({ success: false, message: "Post bulunamadı" });
      }

      // Post'u güncelle
      const updatedPost = {
        ...posts[postIndex],
        contentType: contentType || existingPost.contentType,
        title: cleanTitle,
        content: cleanContent,
        notes: cleanNotes,
        storyLink: cleanStoryLink,
        storyLinkTitle: cleanStoryLinkTitle,
        scheduledDate, // Bu sadece mevcut post için değişir
        scheduledTime,
        selectedAccounts: parsedSelectedAccounts,
        plannerMode:
          plannerMode !== undefined
            ? plannerMode || "single"
            : existingPost.plannerMode || "single",
        planBatchId:
          planBatchId !== undefined
            ? planBatchId || null
            : existingPost.planBatchId || null,
        planSequence:
          planSequence !== undefined
            ? parseNullableInt(planSequence)
            : existingPost.planSequence || null,
        planTotal:
          planTotal !== undefined
            ? parseNullableInt(planTotal)
            : existingPost.planTotal || null,
        planGeneratedAt:
          planGeneratedAt !== undefined
            ? planGeneratedAt || existingPost.planGeneratedAt || null
            : existingPost.planGeneratedAt || null,
        files: updatedFiles,
        fileName: updatedFiles.length > 0 ? updatedFiles[0].fileName : null,
        originalName: updatedFiles.length > 0 ? updatedFiles[0].originalName : null,
        // Updated timestamp ekle
        updatedAt: new Date().toLocaleString("tr-TR", {
          timeZone: "Europe/Istanbul",
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
      };

      // Güncellenen post'u kaydet
      posts[postIndex] = updatedPost;

      // EĞER BU BİR BATCH PAYLAŞIM İSE, DİĞERLERİNİ DE GÜNCELLE
      if (updatedPost.planBatchId) {
        console.log(
          `Batch güncelleme başlatıldı. Batch ID: ${updatedPost.planBatchId}`
        );
        let batchUpdateCount = 0;

        posts.forEach((p, index) => {
          // Kendi post'umuz değilse ve aynı batch ID'ye sahipse
          if (p.id !== updatedPost.id && p.planBatchId === updatedPost.planBatchId) {
            // Sadece ortak alanları güncelle, tarihi ve ID'yi koru
            posts[index] = {
              ...p,
              contentType: updatedPost.contentType,
              title: updatedPost.title,
              content: updatedPost.content,
              notes: updatedPost.notes,
              storyLink: updatedPost.storyLink,
              storyLinkTitle: updatedPost.storyLinkTitle,
              // scheduledDate: p.scheduledDate, // Tarihi KORU!
              scheduledTime: updatedPost.scheduledTime, // Saati güncelle (isteğe bağlı, genellikle aynı olur)
              selectedAccounts: updatedPost.selectedAccounts,
              files: updatedPost.files, // Dosyaları da eşitle
              updatedAt: updatedPost.updatedAt,
            };
            batchUpdateCount++;
          }
        });
        console.log(
          `${batchUpdateCount} adet bağlı paylaşım güncellendi (Tarihler korundu).`
        );
      }

      if (writePosts(posts)) {
        // Gerçek zamanlı güncelleme bildirimi gönder
        notifyPostUpdate();
        console.log("Post başarıyla güncellendi:", updatedPost.id);
        res.json({
          success: true,
          message: "Post başarıyla güncellendi",
          post: updatedPost,
          lastUpdate: lastDataUpdate,
        });
      } else {
        res.status(500).json({
          success: false,
          message: "Veri kaydedilemedi",
        });
      }
    } catch (error) {
      console.error("Post güncelleme hatası detayı:", error);
      res.status(500).json({
        success: false,
        message: "Sunucu hatası",
      });
    }
  }
);

// Hesap tamamlama durumunu güncelle
// Eski hesap adlarını (posts.json değiştirilmeden) yeni adlarla eşler: "Özdilek AVM-Instagram" -> "ÖzdilekPark-Instagram"
const ACCOUNT_ALIASES = { "Özdilek AVM": "ÖzdilekPark" };
function normalizeAccountKey(acc) {
  let key = String(acc)
    .replace("Özdilek Manisa Turgutlu", "ÖzdilekPark Manisa Turgutlu")
    .replace("Özdilek Uşak", "ÖzdilekPark Uşak")
    .replace("ÖzdilekPark M Geçit (Özdilek Geçit AVM)", "ÖzdilekPark Bursa Geçit");
  const i = key.lastIndexOf("-");
  const name = i < 0 ? key : key.slice(0, i);
  if (ACCOUNT_ALIASES[name]) key = ACCOUNT_ALIASES[name] + (i < 0 ? "" : key.slice(i));
  return key;
}

app.put("/api/posts/:id/complete", (req, res) => {
  try {
    const { id } = req.params;
    const { accountKey, completed } = req.body;

    const posts = readPosts();
    const postIndex = posts.findIndex((post) => post.id == id);

    if (postIndex === -1) {
      return res
        .status(404)
        .json({ success: false, message: "Post bulunamadı" });
    }

    // completedAccounts alanı yoksa oluştur
    if (!posts[postIndex].completedAccounts) {
      posts[postIndex].completedAccounts = [];
    }

    const wanted = normalizeAccountKey(accountKey);
    if (completed) {
      // Ekle (eğer eski ya da yeni adıyla zaten yoksa)
      if (!posts[postIndex].completedAccounts.some((acc) => normalizeAccountKey(acc) === wanted)) {
        posts[postIndex].completedAccounts.push(accountKey);
      }
    } else {
      // Çıkar (eski adla kaydedilmiş olsa bile)
      posts[postIndex].completedAccounts = posts[
        postIndex
      ].completedAccounts.filter((acc) => normalizeAccountKey(acc) !== wanted);
    }

    if (writePosts(posts)) {
      // Gerçek zamanlı güncelleme bildirimi gönder
      notifyPostUpdate();
      res.json({ success: true, post: posts[postIndex], lastUpdate: lastDataUpdate });
    } else {
      res.status(500).json({ success: false, message: "Veri güncellenemedi" });
    }
  } catch (error) {
    console.error("Tamamlama güncelleme hatası:", error);
    res.status(500).json({ success: false, message: "Sunucu hatası" });
  }
});

// Post sil
// Birden çok paylaşımı tek seferde sil (ör. günlük planın "Tüm günlerden sil"i).
// planBatchId verilirse sunucudaki GÜNCEL veride o plana ait tüm günler silinir;
// ids verilirse o id'lere sahip tüm kayıtlar silinir. Dosya tek sefer yazılır.
app.post("/api/posts-bulk-delete", (req, res) => {
  try {
    const { planBatchId, ids } = req.body || {};
    const idSet = new Set(Array.isArray(ids) ? ids.map(String) : []);
    if (!planBatchId && !idSet.size) {
      return res.status(400).json({ success: false, message: "Silinecek paylaşım belirtilmedi" });
    }
    const posts = readPosts();
    const match = (p) => (planBatchId && p.planBatchId === planBatchId) || idSet.has(String(p.id));
    const removed = posts.filter(match);
    if (!removed.length) {
      return res.status(404).json({ success: false, message: "Post bulunamadı" });
    }
    const kept = posts.filter((p) => !match(p));

    // Kalan paylaşımların kullanmadığı dosyaları diskten sil
    const fileNames = new Set();
    for (const post of removed) {
      if (post.files && Array.isArray(post.files)) post.files.forEach((f) => f && f.fileName && fileNames.add(f.fileName));
      if (post.fileName) fileNames.add(post.fileName);
    }
    for (const fileName of fileNames) {
      if (!isFileUsedByOtherPosts(kept, fileName) && fs.existsSync(`uploads/${fileName}`)) {
        try { fs.unlinkSync(`uploads/${fileName}`); } catch (_) {}
      }
    }

    if (writePosts(kept)) {
      notifyPostUpdate();
      res.json({ success: true, deleted: removed.length, ids: removed.map((p) => p.id), lastUpdate: lastDataUpdate });
    } else {
      res.status(500).json({ success: false, message: "Veri silinemedi" });
    }
  } catch (error) {
    console.error("Toplu silme hatası:", error);
    res.status(500).json({ success: false, message: "Sunucu hatası" });
  }
});

app.delete("/api/posts/:id", (req, res) => {
  try {
    const { id } = req.params;

    const posts = readPosts();
    const postIndex = posts.findIndex((post) => post.id == id);

    if (postIndex === -1) {
      return res
        .status(404)
        .json({ success: false, message: "Post bulunamadı" });
    }

    // Dosyaları sil
    const post = posts[postIndex];

    // Yeni format: birden fazla dosya (başka post kullanmıyorsa sil)
    if (post.files && Array.isArray(post.files)) {
      post.files.forEach((file) => {
        if (file.fileName && !isFileUsedByOtherPosts(posts, file.fileName, post.id)) {
          if (fs.existsSync(`uploads/${file.fileName}`)) {
            try { fs.unlinkSync(`uploads/${file.fileName}`); } catch (_) {}
          }
        }
      });
    }

    // Eski format: tek dosya (geriye uyumluluk)
    if (post.fileName && !isFileUsedByOtherPosts(posts, post.fileName, post.id)) {
      if (fs.existsSync(`uploads/${post.fileName}`)) {
        try { fs.unlinkSync(`uploads/${post.fileName}`); } catch (_) {}
      }
    }

    posts.splice(postIndex, 1);

    if (writePosts(posts)) {
      // Gerçek zamanlı güncelleme bildirimi gönder
      notifyPostUpdate();
      res.json({ success: true, lastUpdate: lastDataUpdate });
    } else {
      res.status(500).json({ success: false, message: "Veri silinemedi" });
    }
  } catch (error) {
    console.error("Post silme hatası:", error);
    res.status(500).json({ success: false, message: "Sunucu hatası" });
  }
});

// Yüklenen dosyaları serve et
app.use("/uploads", express.static("uploads"));

// Dosyaları orijinal isimleriyle indirme endpoint'i
app.get("/api/download/:fileName", (req, res) => {
  try {
    const { fileName } = req.params;
    const posts = readPosts();

    // Dosyanın hangi post'a ait olduğunu bul
    let fileInfo = null;
    let originalName = null;

    for (const post of posts) {
      // Yeni format: birden fazla dosya
      if (post.files && Array.isArray(post.files)) {
        const file = post.files.find((f) => f.fileName === fileName);
        if (file) {
          fileInfo = file;
          originalName = file.originalName;
          break;
        }
      }

      // Eski format: tek dosya (geriye uyumluluk)
      if (post.fileName === fileName) {
        originalName = post.originalName;
        break;
      }
    }

    if (!originalName) {
      return res.status(404).json({
        success: false,
        message: "Dosya bulunamadı",
      });
    }

    const filePath = path.join(__dirname, "uploads", fileName);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        success: false,
        message: "Dosya fiziksel olarak bulunamadı",
      });
    }

    // Dosyayı orijinal ismiyle indirme için header'ları ayarla
    const encodedOriginalName = encodeURIComponent(originalName);
    res.setHeader(
      "Content-Disposition",
      `attachment; filename*=UTF-8''${encodedOriginalName}`
    );
    res.setHeader("Content-Type", "application/octet-stream");

    // Dosyayı gönder
    res.sendFile(filePath);
  } catch (error) {
    console.error("Dosya indirme hatası:", error);
    res.status(500).json({
      success: false,
      message: "Sunucu hatası",
    });
  }
});

// Tüm dosyaları ZIP olarak indirme endpoint'i
app.get("/api/download-all/:postId", (req, res) => {
  try {
    const { postId } = req.params;
    const posts = readPosts();

    // Post'u bul
    const post = posts.find((p) => p.id == postId);
    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post bulunamadı",
      });
    }

    // Dosyaları topla
    let filesToZip = [];

    // Yeni format: birden fazla dosya
    if (post.files && Array.isArray(post.files) && post.files.length > 0) {
      filesToZip = post.files;
    }
    // Eski format: tek dosya (geriye uyumluluk)
    else if (post.fileName) {
      filesToZip = [
        {
          fileName: post.fileName,
          originalName: post.originalName || post.fileName,
        },
      ];
    }

    if (filesToZip.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Bu gönderi için dosya bulunamadı",
      });
    }

    // ZIP dosyası adını oluştur
    const zipFileName = `${post.title.replace(
      /[^a-zA-Z0-9ğüşıöçĞÜŞIÖÇ\s]/g,
      ""
    )}-dosyalar.zip`;

    // ZIP arşivi oluştur
    const archive = archiver("zip", {
      zlib: { level: 9 }, // Maksimum sıkıştırma
    });

    // Response header'larını ayarla
    res.setHeader("Content-Type", "application/zip");
    const encodedZipName = encodeURIComponent(zipFileName);
    res.setHeader(
      "Content-Disposition",
      `attachment; filename*=UTF-8''${encodedZipName}`
    );

    // Hata yakalama
    archive.on("error", (err) => {
      console.error("ZIP oluşturma hatası:", err);
      res.status(500).json({
        success: false,
        message: "ZIP dosyası oluşturulamadı",
      });
    });

    // ZIP'i response'a pipe et
    archive.pipe(res);

    // Dosyaları ZIP'e ekle
    let addedFiles = 0;
    for (const file of filesToZip) {
      const filePath = path.join(__dirname, "uploads", file.fileName);

      if (fs.existsSync(filePath)) {
        archive.file(filePath, { name: file.originalName || file.fileName });
        addedFiles++;
      } else {
        console.warn(`Dosya bulunamadı: ${filePath}`);
      }
    }

    if (addedFiles === 0) {
      return res.status(404).json({
        success: false,
        message: "Hiç dosya bulunamadı",
      });
    }

    console.log(`${addedFiles} dosya ZIP'e eklendi: ${zipFileName}`);

    // ZIP'i sonlandır
    archive.finalize();
  } catch (error) {
    console.error("Toplu indirme hatası:", error);
    res.status(500).json({
      success: false,
      message: "Sunucu hatası",
    });
  }
});


// Verileri JSON olarak dışa aktar
app.get("/api/export", (req, res) => {
  const posts = readPosts();
  res.setHeader("Content-Type", "application/json");
  res.setHeader(
    "Content-Disposition",
    "attachment; filename=sosyal-medya-posts.json"
  );
  res.send(JSON.stringify(posts, null, 2));
});

app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    console.error("Multer Error:", error);

    if (error.code === "LIMIT_FILE_SIZE") {
      return res.status(413).json({
        success: false,
        message: `Dosya çok büyük! Maksimum 10GB yükleyebilirsiniz.`,
      });
    }

    if (error.code === "LIMIT_FILE_COUNT") {
      return res.status(400).json({
        success: false,
        message: "Çok fazla dosya! Maksimum 500 dosya yükleyebilirsiniz.",
      });
    }

    if (error.code === "LIMIT_FIELD_COUNT") {
      return res.status(400).json({
        success: false,
        message: "Çok fazla form alanı! Maksimum 1000 form alanı gönderebilirsiniz.",
      });
    }

    if (error.code === "LIMIT_FIELD_SIZE") {
      return res.status(413).json({
        success: false,
        message: "Form alanı çok büyük! Her bir form alanı için maksimum 100MB gönderebilirsiniz.",
      });
    }

    if (error.code === "LIMIT_FIELD_NAME_SIZE") {
      return res.status(400).json({
        success: false,
        message: "Form alanı adı çok uzun!",
      });
    }

    return res.status(400).json({
      success: false,
      message: "Dosya yükleme hatası: " + error.message,
    });
  }

  // Express body parser limit hatası için özel kontrol
  if (error.type === "entity.too.large") {
    return res.status(413).json({
      success: false,
      message: "İstek çok büyük! Maksimum 10GB veri gönderebilirsiniz.",
    });
  }

  console.error("Server Error:", error);
  res.status(500).json({
    success: false,
    message: "Sunucu hatası: " + error.message,
  });
});

// Sunucuyu başlat
server.listen(PORT, () => {
  console.log(`Sunucu çalışıyor: http://localhost:${PORT}`);
  console.log("Kullanım:");
  console.log("1. npm install");
  console.log("2. npm start");
});

module.exports = app;
