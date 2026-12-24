/* =========================================================================
   Sosyal Medya Planlayıcı — Dashboard v2
   - Mevcut API ve posts.json şemasıyla birebir uyumlu (hiçbir alan değişmedi).
   - Framework yok, derleme yok: tek dosya, hızlı açılış.
   ========================================================================= */
"use strict";
(function () {
  // ---------------------------------------------------------------------------
  // Yardımcılar
  // ---------------------------------------------------------------------------
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ESC[c]);
  const trLower = (s) => String(s || "").toLocaleLowerCase("tr");
  const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
  const uniq = (arr) => Array.from(new Set(arr));

  const ICON = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    cal: '<rect x="3" y="4.5" width="18" height="17" rx="2.5"/><path d="M3 10h18M8 2.5v4M16 2.5v4"/>',
    commentOff: '<path d="M21 11.5a8.4 8.4 0 0 1-12 7.6L3 21l1.9-5.7A8.4 8.4 0 1 1 21 11.5z"/><path d="m9.5 9 5 5M14.5 9l-5 5"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    check: '<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    ext: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    trash: '<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    done: '<path d="M22 11.1V12a10 10 0 1 1-5.9-9.1"/><path d="m22 4-10 10-3-3"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    chevL: '<path d="m15 18-6-6 6-6"/>',
    chevR: '<path d="m9 18 6-6-6-6"/>',
    filter: '<path d="M22 3H2l8 9.5V19l4 2v-8.5z"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    mute: '<path d="M11 5 6 9H2v6h4l5 4zM23 9l-6 6M17 9l6 6"/>',
    ban: '<circle cx="12" cy="12" r="9"/><path d="m5.7 5.7 12.6 12.6"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
    pause: '<circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5 3.5-5 3.5z"/>',
    dots: '<circle cx="12" cy="5" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="12" cy="19" r="1.4"/>',
  };
  const svg = (name, extra = "") =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${ICON[name] || ""}</svg>`;

  // ---------------------------------------------------------------------------
  // Sabitler (eski arayüzle aynı değerler)
  // ---------------------------------------------------------------------------
  const DEFAULT_ACCOUNT_CONFIG = {"version":2,"groups":[{"key":"ana","label":"Ana Hesaplar","icon":"🏛️","accounts":["Özdilek Holding","ÖzdilekPark"]},{"key":"avm","label":"AVM Hesapları","icon":"🏢","accounts":["ÖzdilekPark","Özdilek İzmir","Özdilek Eskişehir","Özdilek Afyonkarahisar (Özdilek Afyon AVM)","Özdilek Yalova","Özdilek Kocaeli","Özdilek Bolu","Özdilek Bursa"]},{"key":"park","label":"Park & Otel","icon":"🌳","accounts":["ÖzdilekPark Bursa Geçit","ÖzdilekPark Bursa Nilüfer","ÖzdilekPark Antalya","ÖzdilekPark İstanbul","ÖzdilekPark Manisa Turgutlu","ÖzdilekPark Uşak","ÖzdilekPark Düzce","Wyndham Grand İstanbul Levent Hotel & Conference Center","Wyndham Grand İzmir Özdilek Thermal & Spa"]},{"key":"konsept","label":"Konsept","icon":"🍴","accounts":["Cinetime","Safahat Lokantası","Kafe Safahat","Game Factory","Game Machine Bowling (Game Machine)","We You They","Sütfest (Sütfest Dondurma)","First Company","Carême Restaurant İzmir","Carême Restaurant İstanbul","Qualitasspa Levent İstanbul","Qualitasspa İzmir","Qualitasspa Eskişehir","AFunfair (Funfair)","Özdilekteyim","Safahat Döner","Özdilek Lokum","Safahat Bowl","Gusto Plus Market","Vertice Restaurant","Partly Cloudy Cafe","Crony Pet","SafahatRoll"]},{"key":"markalar","label":"Markalar","icon":"🏷️","accounts":["Cottons& Clouds","Özdilekevtekstili (Özdilek Ev Tekstili)","Özdilek Fırsatları","Sadem","Finesuits","Shefame","Lavandi","Özdilek Vakfı","Orange İnşaat","Orange City Balat","River Plaza (River Plaza İstanbul)","Özlü Sigorta","Tabiat Tarım","My Auto","Özdilek Lokum","Travelzone","FishGate","FlowerRange","CrewUp","Floretta","Nev Ev Tekstili"]},{"key":"test","label":"Test Hesapları","icon":"🧪","accounts":["testhesap_ozoz","test_ozd_01","test_ozd_02","testhesapyeni"]}],"platforms":{"Özdilek Holding":["Facebook","Instagram","Twitter","LinkedIn","Threads"],"ÖzdilekPark":["Facebook","Instagram","Twitter","Threads","TikTok"],"ÖzdilekPark Bursa Nilüfer":["Facebook","Instagram","Twitter"],"ÖzdilekPark Antalya":["Facebook","Instagram","Twitter"],"ÖzdilekPark İstanbul":["Facebook","Instagram","Twitter"],"ÖzdilekPark Bursa Geçit":["Facebook","Instagram","Twitter"],"Özdilek İzmir":["Facebook","Instagram","Twitter"],"Özdilek Eskişehir":["Facebook","Instagram","Twitter"],"Özdilek Afyonkarahisar (Özdilek Afyon AVM)":["Facebook","Instagram","Twitter"],"Özdilek Yalova":["Facebook","Instagram","Twitter"],"Özdilek Kocaeli":["Facebook","Instagram","Twitter"],"Özdilek Bolu":["Facebook","Instagram","Twitter"],"ÖzdilekPark Manisa Turgutlu":["Facebook","Instagram","Twitter"],"ÖzdilekPark Uşak":["Facebook","Instagram","Twitter"],"Özdilek Bursa":["Facebook","Instagram","Twitter"],"ÖzdilekPark Düzce":["Facebook","Instagram","Twitter"],"Wyndham Grand İstanbul Levent Hotel & Conference Center":["Facebook","Instagram","LinkedIn","Twitter"],"Wyndham Grand İzmir Özdilek Thermal & Spa":["Facebook","Instagram","LinkedIn","Twitter"],"Cinetime":["Facebook","Instagram","Twitter"],"Safahat Lokantası":["Facebook","Instagram","Twitter"],"Kafe Safahat":["Facebook","Instagram","Twitter"],"Game Factory":["Facebook","Instagram"],"Game Machine Bowling (Game Machine)":["Facebook","Instagram"],"We You They":["Facebook","Instagram","Twitter"],"Sütfest (Sütfest Dondurma)":["Facebook","Instagram","Twitter"],"First Company":["Facebook","Instagram"],"Carême Restaurant İzmir":["Instagram","Facebook","Twitter"],"Carême Restaurant İstanbul":["Facebook","Instagram","Twitter"],"Qualitasspa Levent İstanbul":["Facebook","Instagram","Twitter"],"Qualitasspa İzmir":["Facebook","Instagram","Twitter"],"Qualitasspa Eskişehir":["Facebook","Instagram","Twitter"],"AFunfair (Funfair)":["Facebook","Instagram"],"Özdilekteyim":["Facebook","Instagram","Twitter","TikTok"],"Safahat Döner":["Facebook","Instagram","Twitter"],"Safahat Bowl":["Facebook","Instagram","Twitter"],"Gusto Plus Market":["Facebook","Instagram","Twitter"],"Vertice Restaurant":["Facebook","Instagram","Twitter"],"Partly Cloudy Cafe":["Facebook","Instagram","Twitter"],"Crony Pet":["Facebook","Instagram","Twitter"],"SafahatRoll":["Facebook","Instagram","Twitter"],"Cottons& Clouds":["Facebook","Instagram","Twitter","LinkedIn","Pinterest"],"Özdilekevtekstili (Özdilek Ev Tekstili)":["Facebook","Instagram","Twitter","Pinterest","Threads","TikTok"],"Özdilek Fırsatları":["Facebook","Instagram","Threads","TikTok"],"Sadem":["Facebook","Instagram","Twitter","Pinterest"],"Finesuits":["Facebook","Instagram"],"Shefame":["Facebook","Instagram"],"Lavandi":["Facebook","Instagram"],"Özdilek Vakfı":["Facebook","Instagram","Twitter"],"Orange İnşaat":["Facebook","Instagram","Twitter"],"Orange City Balat":["Facebook","Instagram","Twitter"],"River Plaza (River Plaza İstanbul)":["Facebook"],"Özlü Sigorta":["Facebook","Instagram","Twitter"],"Tabiat Tarım":["Facebook","Instagram","Twitter"],"My Auto":["Facebook","Instagram"],"Özdilek Lokum":["Facebook","Instagram"],"Travelzone":["Facebook","Instagram","Twitter"],"FishGate":["Facebook","Instagram","Twitter"],"FlowerRange":["Facebook","Instagram","Twitter"],"CrewUp":["Facebook","Instagram","Twitter","LinkedIn"],"Floretta":["Facebook","Instagram","Twitter","Pinterest"],"Nev Ev Tekstili":["Facebook","Instagram","Twitter"],"testhesap_ozoz":["Facebook","Instagram","Twitter"],"test_ozd_01":["Facebook","Instagram","Twitter"],"test_ozd_02":["Facebook","Instagram","Twitter"],"testhesapyeni":["Facebook","Instagram","Twitter"]}};

  const PLATFORMS = {
    Instagram: { s: "IG", c: "p-ig" },
    Facebook: { s: "f", c: "p-fb" },
    Twitter: { s: "X", c: "p-x" },
    LinkedIn: { s: "in", c: "p-li" },
    YouTube: { s: "▶", c: "p-yt" },
    TikTok: { s: "♪", c: "p-tt" },
    Threads: { s: "@", c: "p-th" },
    Pinterest: { s: "P", c: "p-pin" },
  };
  const PLATFORM_ORDER = Object.keys(PLATFORMS);

  // "iptal" değeri eski arayüzle (script.js) aynıdır; iki sürüm aynı veriyi okur.
  const STATUS = {
    "planlandı": { label: "Planlandı", cls: "s-planned", tl: "", icon: "clock" },
    "yapılıyor": { label: "Yapılıyor", cls: "s-doing", tl: "doing", icon: "play" },
    "yapıldı": { label: "Yapıldı", cls: "s-done", tl: "done", icon: "done" },
    "beklemede": { label: "Beklemede", cls: "s-hold", tl: "hold", icon: "pause" },
    "iptal": { label: "İptal edildi", cls: "s-cancel", tl: "cancel", icon: "ban" },
  };
  const CANCEL = "iptal";
  const isCancelled = (p) => p && p.status === CANCEL;
  const TYPES = { post: "Post", story: "Story", combined: "Post + Story" };

  const AI_NOTE =
    "\n⠀\n⠀\n⠀\nBu içerikte yapay zekâ teknolojilerinden faydalanılmıştır. Ürünlerin orijinalliğine tamamen sadık kalınmıştır.";

  // Bu platformlardan biri seçiliyse paylaşımda otomatik "Sistem notu" gösterilir.
  // Veritabanına yazılmaz, ekip notuna karışmaz; seçili hesaplardan hesaplanır.
  const COMMENT_OFF_PLATFORMS = ["Facebook", "LinkedIn"]; // X yok: yorumları otomatik kapanıyor

  const HOLDING_QUESTIONS = {
    post: [
      "ORTAK PAYLAŞIM MI?",
      "X İÇİN 4 GÖRSEL SEÇİLDİ Mİ",
      "STORY'E İLK FOTOĞRAFLA MI TAŞINACAK",
      "STORY'E YAZILI MI TAŞINACAK",
      "STORY ARKAPLAN RENGİ NASIL OLACAK",
      "STORY'E GİZLİ ETİKETLENECEK HESAPLAR VAR MI",
      "Emir Murat Özdilek GÖNDERİDE Mİ (GÖNDERİDEYSE HER FOTOĞRAFTA ETİKETLENECEK)",
      "REPOST VE HİKAYEYE TAŞIMA YAPACAK HESAPLAR VAR MI?",
      "STORY ÖNE ÇIKARMALARA EKLENECEK Mİ?",
      "HOLDİNG SAYFASINDAKİ 3LÜLER KAYIYORSA SPOR SALONU VEYA KİLO VERDİKTEN HANGİSİ ARŞİVLENECEK VEYA ARŞİVDEN ÇIKARILACAK MI",
      "AÇIKLAMADAKİ ETİKETLER HER SOSYAL MEDYA PLATFORMUNA GÖRE DÜZENLENDİ Mİ?",
    ],
    reels: [
      "ORTAK PAYLAŞIM MI?",
      "X İÇİN MEDİA STUDİODA PAYLAŞLIP KAPAK EKLENDİ Mİ",
      "KAPAK SEÇİLDİ Mİ",
      "FARKLI TELEFONDAN KAPAK KONTROL EDİLDİ Mİ",
      "STORY'E GİZLİ ETİKETLENECEK HESAPLAR VAR MI",
      "REPOST VE HİKAYEYE TAŞIMA YAPACAK HESAPLAR VAR MI?",
      "STORY ÖNE ÇIKARMALARA EKLENECEK Mİ?",
      "HOLDİNG SAYFASINDAKİ 3LÜLER KAYIYORSA SPOR SALONU VEYA KİLO VERDİKTEN HANGİSİ ARŞİVLENECEK VEYA ARŞİVDEN ÇIKARILACAK MI",
      "AÇIKLAMADAKİ ETİKETLER HER SOSYAL MEDYA PLATFORMUNA GÖRE DÜZENLENDİ Mİ?",
      "ANA IZGARADA OLACAK MI?",
    ],
    triple: [
      "ORTAK PAYLAŞIM MI?",
      "X LİNKEDİN FACEBOOK İÇİN TEK GÖRSEL OLUŞTURULDU MU",
      "STORY'E ORTADAKİ GÖRSEL Mİ TAŞINACAK",
      "STORY'E YAZILI MI TAŞINACAK",
      "STORY ARKAPLAN RENGİ NASIL OLACAK",
      "STORY'E GİZLİ ETİKETLENECEK HESAPLAR VAR MI",
      "Emir Murat Özdilek GÖNDERİDE Mİ (GÖNDERİDEYSE HER FOTOĞRAFTA ETİKETLENECEK)",
      "REPOST VE HİKAYEYE TAŞIMA YAPACAK HESAPLAR VAR MI?",
      "STORY ÖNE ÇIKARMALARA EKLENECEK Mİ?",
      "SABİTLEME YAPILACAK MI",
      "AÇIKLAMADAKİ ETİKETLER HER SOSYAL MEDYA PLATFORMUNA GÖRE DÜZENLENDİ Mİ?",
      "FACEBOOKDA 3LÜ OLARAK PAYLAŞMASIN, PAYLAŞMIŞSA SİL",
    ],
    story: ["STORY'E GİZLİ ETİKETLENECEK HESAPLAR VAR MI"],
  };
  const HOLDING_TABS = { post: "📝 Post", reels: "🎬 Reels", triple: "📚 3'lü Post", story: "📱 Story" };

  const LINKS = [
    { label: "Özdilek Portal", href: "https://mkafka.ozdilekteyim.com/auth/login" },
    { label: "Adjust", href: "https://suite.adjust.com/login" },
  ];

  // ---------------------------------------------------------------------------
  // Durum
  // ---------------------------------------------------------------------------
  const clientId = Math.random().toString(36).slice(2) + Date.now().toString();
  const S = {
    me: "",
    isKut: false,
    loaded: false,
    posts: [],
    byId: new Map(),
    byDay: new Map(), // "YYYY-MM-DD" -> [post] (saate göre sıralı)
    batchFirst: new Map(), // planBatchId -> ilk tarih
    batchCount: new Map(), // planBatchId -> gün sayısı
    cfg: null,
    view: "overview",
    f: { range: "today", date: "", type: "all", status: "all", mode: "all", q: "" },
    limit: 50,
    filtersOpen: false,
    edits: {},
    views: {},
    late: [],
    lateIdx: 0,
    mutedLateKey: "",
    cal: null, // "YYYY-MM"
    drawer: null, // { kind: "detail"|"compose", id }
    accQuery: "",
  };

  // ---------------------------------------------------------------------------
  // Tarih (Europe/Istanbul)
  // ---------------------------------------------------------------------------
  function ist() {
    const s = new Date().toLocaleString("sv-SE", { timeZone: "Europe/Istanbul" });
    return { date: s.slice(0, 10), time: s.slice(11, 16) };
  }
  function dUTC(ds) {
    const [y, m, d] = String(ds).split("-").map(Number);
    return new Date(Date.UTC(y, (m || 1) - 1, d || 1));
  }
  function addDays(ds, n) {
    const d = dUTC(ds);
    d.setUTCDate(d.getUTCDate() + n);
    return d.toISOString().slice(0, 10);
  }
  function fmtDate(ds, opts) {
    if (!ds) return "-";
    return dUTC(ds).toLocaleDateString("tr-TR", Object.assign({ timeZone: "UTC" }, opts || { day: "numeric", month: "long", weekday: "long" }));
  }
  function relDay(ds) {
    if (!ds) return "-";
    const t = ist().date;
    if (ds === t) return "Bugün";
    if (ds === addDays(t, 1)) return "Yarın";
    if (ds === addDays(t, -1)) return "Dün";
    return fmtDate(ds, { day: "numeric", month: "short" });
  }
  // "Bugün · 7 Aralık Pazartesi" ya da "12 Aralık Cumartesi" (tekrarsız)
  function dayLabel(ds, short) {
    const r = relDay(ds);
    const opts = short ? { day: "numeric", month: "short", weekday: "short" } : { day: "numeric", month: "long", weekday: "long" };
    const full = fmtDate(ds, opts);
    return ["Bugün", "Yarın", "Dün"].includes(r) ? `${r} · ${full}` : full;
  }
  // Eski arayüzdeki checkScheduledTime ile aynı (UTC+3)
  function minutesUntil(date, time) {
    if (!date || !time) return -Infinity;
    const [y, m, d] = date.split("-").map(Number);
    const [hh, mm] = time.split(":").map(Number);
    return (Date.UTC(y, m - 1, d, hh - 3, mm, 0) - Date.now()) / 60000;
  }
  function weekdayIdx(ds) {
    return (dUTC(ds).getUTCDay() + 6) % 7; // Pazartesi = 0
  }

  // ---------------------------------------------------------------------------
  // Veri yardımcıları
  // ---------------------------------------------------------------------------
  // Eski hesap isimlerini veritabanını değiştirmeden yeni isimlerle eşler (eski arayüzle aynı)
  // Tam ad eşlemesi: "Özdilek AVM-Instagram" -> "ÖzdilekPark-Instagram"
  const ACCOUNT_ALIASES = { "Özdilek AVM": "ÖzdilekPark" };
  function normName(acc) {
    let key = String(acc)
      .replace("Özdilek Manisa Turgutlu", "ÖzdilekPark Manisa Turgutlu")
      .replace("Özdilek Uşak", "ÖzdilekPark Uşak")
      .replace("ÖzdilekPark M Geçit (Özdilek Geçit AVM)", "ÖzdilekPark Bursa Geçit");
    const i = key.lastIndexOf("-");
    const name = i < 0 ? key : key.slice(0, i);
    if (ACCOUNT_ALIASES[name]) key = ACCOUNT_ALIASES[name] + (i < 0 ? "" : key.slice(i));
    return key;
  }
  function normalizePost(p) {
    if (Array.isArray(p.selectedAccounts)) p.selectedAccounts = uniq(p.selectedAccounts.map(normName));
    else p.selectedAccounts = [];
    if (Array.isArray(p.completedAccounts)) p.completedAccounts = uniq(p.completedAccounts.map(normName));
    else p.completedAccounts = [];
    if (!Array.isArray(p.files)) {
      p.files = p.fileName ? [{ fileName: p.fileName, originalName: p.originalName || p.fileName, mimetype: p.mimetype || "", size: 0 }] : [];
    }
    // Çok veride hızlı filtre/sıralama için önceden hesaplanan alanlar (sunucuya gönderilmez)
    Object.defineProperty(p, "_k", { value: (p.scheduledDate || "") + " " + (p.scheduledTime || ""), writable: true, configurable: true, enumerable: false });
    Object.defineProperty(p, "_hay", { value: trLower([p.title, p.content, p.notes, p.storyLinkTitle, p.storyLink, p.selectedAccounts.join(" ")].join(" ")), writable: true, configurable: true, enumerable: false });
    return p;
  }
  function splitKey(key) {
    const i = String(key).lastIndexOf("-");
    return i < 0 ? { name: key, platform: "" } : { name: key.slice(0, i), platform: key.slice(i + 1) };
  }
  const modeOf = (p) => p.plannerMode || p.planMode || (p.planBatchId ? "daily" : "single");
  const doneCount = (p) => p.completedAccounts.filter((k) => p.selectedAccounts.includes(k)).length;

  function isLate(p, now) {
    now = now || ist();
    if (p.status !== "planlandı") return false;
    if (p.scheduledDate !== now.date) return false;
    // Günlük planlarda gecikme uyarısı sadece 1. gün verilir, 2. günden sonrası için verilmez.
    if (!isFirstPlanDay(p)) return false;
    return (p.scheduledTime || "") < now.time;
  }

  // Planlı (günlük / seçili günler) paylaşımda bu kayıt planın 1. günü mü?
  // 1. gün = planın en erken tarihi. (Sıra numarasına bakılmaz: "Seçili günler"de
  // tarihler karışık sırayla eklenince 1 numara her zaman ilk gün olmuyordu.)
  function isFirstPlanDay(p) {
    if (!p.planBatchId) return true;
    const first = S.batchFirst.get(p.planBatchId) || p.scheduledDate || "";
    return (p.scheduledDate || "") <= first;
  }
  // Birden fazla günü olan bir plana mı ait? (Her gün ya da Seçili günler fark etmez)
  const isMultiDayPlan = (p) => !!p.planBatchId && (S.batchCount.get(p.planBatchId) || 0) > 1;

  function fileIsImage(f) {
    return /^image\//.test(f.mimetype || "") || /\.(jpe?g|png|gif|webp|avif|heic)$/i.test(f.fileName || "");
  }
  function fileIsVideo(f) {
    return /^video\//.test(f.mimetype || "") || /\.(mp4|mov|webm|m4v|avi)$/i.test(f.fileName || "");
  }
  function fmtSize(b) {
    if (!b) return "";
    if (b < 1024 * 1024) return (b / 1024).toFixed(0) + " KB";
    if (b < 1024 * 1024 * 1024) return (b / 1024 / 1024).toFixed(1) + " MB";
    return (b / 1024 / 1024 / 1024).toFixed(2) + " GB";
  }

  // ---------------------------------------------------------------------------
  // Hesap yapılandırması (gruplar + platformlar)
  // ---------------------------------------------------------------------------
  function cloneCfg(c) { return JSON.parse(JSON.stringify(c)); }
  function cfgAccountsFlat() {
    const seen = new Set();
    const out = [];
    S.cfg.groups.forEach((g) => g.accounts.forEach((a) => { if (!seen.has(a)) { seen.add(a); out.push(a); } }));
    return out;
  }
  function platformsOf(name) { return (S.cfg.platforms && S.cfg.platforms[name]) || []; }
  function keysOfAccount(name) { return platformsOf(name).map((pl) => `${name}-${pl}`); }
  function keysOfGroup(g) { return uniq(g.accounts.flatMap(keysOfAccount)); }

  async function loadAccounts() {
    // Hesap listesi sabit ve herkes için aynı: her zaman yerleşik liste kullanılır.
    // (Paylaşımlar "Hesap-Platform" adıyla eşleştiği için tarayıcıda düzenleme yapılmaz.)
    try { localStorage.removeItem("accountsConfig"); } catch (_) {}
    S.cfg = cloneCfg(DEFAULT_ACCOUNT_CONFIG);
  }

  // ---------------------------------------------------------------------------
  // API
  // ---------------------------------------------------------------------------
  // Yazma istekleri (durum, tamamlandı, kaydet...) sürerken ya da yeni bittiyse,
  // o sırada yola çıkmış eski bir liste yanıtı ekrandaki değişikliği geri almasın diye sayaç tutulur.
  let pendingWrites = 0, writeSeq = 0;
  async function api(url, opts) {
    const isWrite = !!(opts && opts.method && opts.method !== "GET");
    if (isWrite) { pendingWrites++; writeSeq++; }
    let r;
    try {
      r = await fetch(url, Object.assign({ credentials: "same-origin" }, opts || {}));
    } finally {
      if (isWrite) { pendingWrites--; writeSeq++; }
    }
    if (r.status === 401) {
      location.href = "/login.html";
      throw new Error("Oturum süresi doldu");
    }
    let data = null;
    try { data = await r.json(); } catch (_) {}
    if (!r.ok && !(data && typeof data === "object" && "success" in data)) {
      const err = new Error(`Sunucu hatası (${r.status})`);
      err.status = r.status;
      throw err;
    }
    return data;
  }
  const jsonOpts = (method, body) => ({ method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body || {}) });

  let lastPostsSig = "";
  let loading = null, queued = null;
  const POSTS_CACHE_KEY = "postsCache_v1";
  function applyPostsText(text) {
    const data = JSON.parse(text);
    if (!Array.isArray(data)) throw new Error("Beklenmeyen yanıt");
    lastPostsSig = text;
    S.posts = data.map(normalizePost);
    reindex();
    S.loaded = true;
    computeLate();
    renderView();
    renderNav();
    if (S.drawer && S.drawer.kind === "detail") renderDetail(true);
  }
  // Son listeyi telefonda sakla: bir sonraki açılışta beklemeden hemen gösterilir, arkada tazelenir
  let cacheTimer = null;
  function savePostsCache(text) {
    clearTimeout(cacheTimer);
    cacheTimer = setTimeout(() => {
      try {
        if (text.length < 2000000) localStorage.setItem(POSTS_CACHE_KEY, text);
        else localStorage.removeItem(POSTS_CACHE_KEY);
      } catch (_) { try { localStorage.removeItem(POSTS_CACHE_KEY); } catch (__) {} }
    }, 1500);
  }
  function showCachedPosts() {
    try {
      const text = localStorage.getItem(POSTS_CACHE_KEY);
      if (text) applyPostsText(text);
    } catch (_) {}
  }
  async function loadPosts(skipIfUnchanged) {
    // Aynı anda gelen yenileme isteklerini birleştir; süren istek varsa bittikten sonra bir kez daha çek
    if (loading) {
      if (!queued) queued = loading.then(() => { queued = null; return loadPosts(skipIfUnchanged); });
      return queued;
    }
    loading = (async () => {
      try {
        const seq = writeSeq;
        const r = await fetch("/api/posts", { credentials: "same-origin", cache: "no-cache" });
        if (r.status === 401) { location.href = "/login.html"; return; }
        if (!r.ok) throw new Error(`Sunucu hatası (${r.status})`);
        // Ham metni karşılaştır: veri değişmediyse JSON çözme ve ekranı yeniden çizme yapılmaz
        const text = await r.text();
        // Bu liste yoldayken bir değişiklik kaydedildiyse yanıt eski olabilir: uygulama, birazdan tekrar çek
        if (S.loaded && (pendingWrites > 0 || seq !== writeSeq)) { reloadPosts(); return; }
        if (skipIfUnchanged === true && S.loaded && text === lastPostsSig) return;
        applyPostsText(text);
        savePostsCache(text);
      } catch (e) {
        console.error(e);
        toast("Paylaşımlar yüklenemedi: " + e.message, "error");
      } finally {
        loading = null;
      }
    })();
    return loading;
  }
  const reloadPosts = debounce(() => loadPosts(true), 300);

  // Tek geçişte tüm indeksleri kur (gün, seri, id). Ekranlar bu indeksleri kullanır.
  function reindex() {
    const byId = new Map(), byDay = new Map(), batchFirst = new Map(), batchCount = new Map();
    for (const p of S.posts) {
      byId.set(String(p.id), p);
      const d = p.scheduledDate || "";
      let arr = byDay.get(d);
      if (!arr) byDay.set(d, (arr = []));
      arr.push(p);
      if (p.planBatchId) batchCount.set(p.planBatchId, (batchCount.get(p.planBatchId) || 0) + 1);
      if (p.planBatchId && d) {
        const f = batchFirst.get(p.planBatchId);
        if (!f || d < f) batchFirst.set(p.planBatchId, d);
      }
    }
    byDay.forEach((arr) => arr.sort((a, b) => (a.scheduledTime || "").localeCompare(b.scheduledTime || "")));
    // Plan içindeki gün sırası tarihe göre (Seçili günler karışık sırayla eklenmiş olabilir)
    const members = new Map(), batchRank = new Map();
    for (const p of S.posts) {
      if (!p.planBatchId) continue;
      let arr = members.get(p.planBatchId);
      if (!arr) members.set(p.planBatchId, (arr = []));
      arr.push(p);
    }
    members.forEach((arr) => {
      arr.sort((a, b) => ((a.scheduledDate || "") + (a.scheduledTime || "")).localeCompare((b.scheduledDate || "") + (b.scheduledTime || "")));
      arr.forEach((p, i) => batchRank.set(String(p.id), i + 1));
    });
    S.byId = byId; S.byDay = byDay; S.batchFirst = batchFirst; S.batchCount = batchCount; S.batchRank = batchRank;
  }
  const postsOn = (d) => S.byDay.get(d) || [];

  function upsertPost(p) {
    if (!p) return;
    normalizePost(p);
    const i = S.posts.findIndex((x) => String(x.id) === String(p.id));
    if (i >= 0) S.posts[i] = p; else S.posts.unshift(p);
    reindex();
    computeLate();
    renderView();
    renderNav();
  }

  // ---------------------------------------------------------------------------
  // Toast / ses
  // ---------------------------------------------------------------------------
  function toast(msg, type = "info", ms = 3200) {
    const el = document.createElement("div");
    el.className = "toast " + type;
    el.textContent = msg;
    $("#toasts").appendChild(el);
    setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 250); }, ms);
  }

  let audioCtx = null;
  function ensureAudio() {
    if (!audioCtx) {
      try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (_) {}
    }
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
  }
  function beep(kind) {
    if (!audioCtx) return;
    const tone = (f, dur, delay = 0, type = "sine", g = 0.08) => setTimeout(() => {
      try {
        const o = audioCtx.createOscillator(), gn = audioCtx.createGain();
        o.type = type; o.frequency.value = f; o.connect(gn); gn.connect(audioCtx.destination);
        gn.gain.setValueAtTime(g, audioCtx.currentTime);
        gn.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
        o.start(); o.stop(audioCtx.currentTime + dur);
      } catch (_) {}
    }, delay);
    if (kind === "alarm") { tone(880, 0.25, 0, "square", 0.05); tone(660, 0.25, 280, "square", 0.05); tone(880, 0.25, 560, "square", 0.05); }
    else if (kind === "ok") { tone(660, 0.12); tone(990, 0.18, 110); }
    else if (kind === "new") { tone(523, 0.12); tone(659, 0.12, 110); tone(784, 0.2, 220); }
    else tone(740, 0.15);
  }
  ["pointerdown", "keydown", "touchstart"].forEach((evt) => document.addEventListener(evt, ensureAudio, { passive: true }));

  async function copyText(text) {
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); ok = true; }
    } catch (_) {}
    if (!ok) {
      // iOS/Android ve http için yedek yol
      const ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:0;left:0;opacity:0;font-size:16px";
      document.body.appendChild(ta); ta.focus(); ta.select(); ta.setSelectionRange(0, text.length);
      try { ok = document.execCommand("copy"); } catch (__) {}
      ta.remove();
    }
    toast(ok ? "Panoya kopyalandı" : "Kopyalanamadı, metni basılı tutup seçebilirsin", ok ? "success" : "warning", 1800);
  }

  // ---------------------------------------------------------------------------
  // Küçük görünüm parçaları
  // ---------------------------------------------------------------------------
  function platIcon(pl) {
    const m = PLATFORMS[pl] || { s: (pl || "?").slice(0, 2), c: "p-other" };
    return `<span class="plat ${m.c}" title="${esc(pl)}">${esc(m.s)}</span>`;
  }
  function systemNoteHtml(keys, type) {
    if (type === "story") return ""; // Story'lerde yorum yok
    const used = new Set(Array.from(keys).map((k) => splitKey(k).platform));
    const pls = COMMENT_OFF_PLATFORMS.filter((pl) => used.has(pl));
    if (!pls.length) return "";
    const names = pls;
    const text = names.length > 1 ? names.slice(0, -1).join(", ") + " ve " + names[names.length - 1] : names[0];
    return `<div class="section"><div class="section-title">Sistem notu</div>
      <div class="sys-note"><span class="sys-plats">${pls.map(platIcon).join("")}</span><span><b>Yorumlar kapatılacak, unutmayınız!</b><br/>${esc(text)} paylaşımında yorumları kapatın.</span></div></div>`;
  }
  function typeTag(p) {
    const t = p.contentType || "post";
    return `<span class="tag t-${esc(t)}">${esc(TYPES[t] || t)}</span>`;
  }
  function planTag(p) {
    if (!p.planBatchId) return "";
    const lbl = modeOf(p) === "daily" ? "Her gün" : "Seri";
    const n = S.batchCount.get(p.planBatchId) || 0;
    const rank = S.batchRank && S.batchRank.get(String(p.id));
    const seq = n > 1 && rank ? ` ${rank}/${n}` : p.planSequence && p.planTotal ? ` ${p.planSequence}/${p.planTotal}` : "";
    return `<span class="tag t-plan" title="Planlı seri">${lbl}${seq}</span>`;
  }
  // 20'den fazla hesap seçili paylaşımlar "Toplu paylaşım" olarak işaretlenir
  const BULK_MIN = 20;
  const isBulk = (p) => p.selectedAccounts.length > BULK_MIN;
  function bulkTag(p) {
    if (!isBulk(p)) return "";
    return `<span class="tag t-bulk" title="${p.selectedAccounts.length} hesap seçili">Toplu paylaşım</span>`;
  }
  function statusPill(p, late) {
    if (late) return `<span class="status s-late">Gecikti</span>`;
    const s = STATUS[p.status] || { label: p.status || "-", cls: "s-planned" };
    return `<span class="status ${s.cls}">${esc(s.label)}</span>`;
  }
  function lockTag(p) {
    const id = String(p.id);
    if (S.edits[id] && S.edits[id] !== clientId) return `<span class="tag lock">✎ Düzenleniyor</span>`;
    if (S.views[id] && S.views[id] !== clientId) return `<span class="tag lock">👁 İnceleniyor</span>`;
    return "";
  }
  function thumb(p) {
    const f = p.files[0];
    if (!f) return p.contentType === "story" ? "📱" : "📝";
    if (fileIsImage(f) && (!f.size || f.size < 6 * 1024 * 1024))
      return `<img src="/uploads/${encodeURIComponent(f.fileName)}" alt="" loading="lazy" decoding="async" />`;
    return fileIsVideo(f) ? "🎬" : "🖼️";
  }
  function rowState(p, late) {
    if (late) return "st-late";
    return "st-" + ((STATUS[p.status] || {}).cls || "s-planned").slice(2);
  }

  function postRow(p, now) {
    const late = isLate(p, now);
    const total = p.selectedAccounts.length;
    const done = doneCount(p);
    const pct = total ? Math.round((done / total) * 100) : 0;
    const names = uniq(p.selectedAccounts.map((k) => splitKey(k).name));
    const plats = uniq(p.selectedAccounts.map((k) => splitKey(k).platform)).sort((a, b) => PLATFORM_ORDER.indexOf(a) - PLATFORM_ORDER.indexOf(b));
    return `<article class="post-row ${rowState(p, late)}${late ? " is-late" : ""}" data-open="${esc(p.id)}" id="row-${esc(p.id)}" tabindex="0">
      <div class="pr-time"><b>${esc(p.scheduledTime || "--:--")}</b><span>${esc(relDay(p.scheduledDate))}</span></div>
      <div class="pr-thumb">${thumb(p)}</div>
      <div class="pr-main">
        <div class="pr-title">${esc(p.title || "Başlıksız")}</div>
        <div class="pr-meta">${typeTag(p)}${bulkTag(p)}${planTag(p)}<span class="plats">${plats.map(platIcon).join("")}</span><span class="muted">${names.length} hesap${p.files.length ? ` · ${p.files.length} dosya` : ""}</span>${lockTag(p)}</div>
        ${isCancelled(p) ? "" : `<div class="progress" title="${done}/${total} hesap tamamlandı"><i style="width:${pct}%"></i></div>`}
      </div>
      <div class="pr-side">${statusPill(p, late)}${isCancelled(p) ? "" : `<span class="pr-count">${done}/${total}</span>`}</div>
    </article>`;
  }

  function emptyState(title, text, withBtn) {
    return `<div class="empty"><div class="big">🗓️</div><h3>${esc(title)}</h3><p>${esc(text)}</p>${withBtn ? `<button class="btn btn-primary" data-action="compose">${svg("plus")} Yeni paylaşım</button>` : ""}</div>`;
  }

  // ---------------------------------------------------------------------------
  // Navigasyon
  // ---------------------------------------------------------------------------
  const VIEWS = [
    { key: "overview", label: "Genel Bakış", icon: "home" },
    { key: "posts", label: "Paylaşımlar", icon: "list" },
    { key: "calendar", label: "Takvim", icon: "cal" },
    { key: "accounts", label: "Hesaplar", icon: "users" },
    { key: "comments", label: "Yorum Kapatma", icon: "commentOff" },
  ];

  function renderNav() {
    const today = ist().date;
    const todayCount = postsOn(today).filter((p) => !isCancelled(p)).length;
    const commentCount = commentOffAccounts().length;
    const items = VIEWS.map((v) => {
      let count = "";
      if (v.key === "posts" && todayCount) count = `<span class="count" title="Bugün">${todayCount}</span>`;
      if (v.key === "comments" && commentCount) count = `<span class="count" title="Bugün yorumu kapatılacak hesap">${commentCount}</span>`;
      if (v.key === "overview" && S.late.length) count = `<span class="count" style="background:var(--danger);color:#fff">${S.late.length}</span>`;
      return `<button class="nav-item${S.view === v.key ? " active" : ""}" data-view="${v.key}">${svg(v.icon)}${v.label}${count}</button>`;
    });
    $("#sideNav").innerHTML = items.join("") +
      `<div class="nav-label">Araçlar</div>
       <button class="nav-item" data-action="holding">${svg("check")}Holding Kontrol Listesi</button>
       ${LINKS.map((l) => `<a class="nav-item" href="${l.href}" target="_blank" rel="noopener">${svg("ext")}${esc(l.label)}</a>`).join("")}`;
    $$(".bn-item[data-view]").forEach((b) => b.classList.toggle("active", b.dataset.view === S.view));
    const bn = $("#bnLate");
    bn.hidden = !S.late.length;
    bn.textContent = S.late.length;
    const dark = document.documentElement.dataset.theme === "dark";
    $$(".ico-theme").forEach((i) => { i.innerHTML = dark ? ICON.sun : ICON.moon; });
  }

  function setView(v, opts) {
    if (!VIEWS.some((x) => x.key === v)) v = "overview";
    S.view = v;
    $$(".view").forEach((el) => el.classList.toggle("active", el.id === "view-" + v));
    const el = $("#view-" + v);
    $("#pageTitle").textContent = el ? el.dataset.title : "";
    if (!(opts && opts.keepHash)) history.replaceState(history.state, "", "#" + v);
    renderNav();
    renderView();
    if (!(opts && opts.keepScroll)) window.scrollTo({ top: 0 });
  }

  function renderView() {
    if (!S.cfg && S.view === "accounts") return;
    switch (S.view) {
      case "overview": return renderOverview();
      case "posts": return renderPosts();
      case "calendar": return renderCalendar();
      case "accounts": return renderAccounts();
      case "comments": return renderComments();
    }
  }

  // ---------------------------------------------------------------------------
  // Genel Bakış
  // ---------------------------------------------------------------------------
  function renderOverview() {
    const el = $("#view-overview");
    if (!S.loaded) { el.innerHTML = `<div class="stack" style="margin-top:16px">${'<div class="skeleton"></div>'.repeat(4)}</div>`; return; }
    const now = ist();
    const today = now.date;
    const weekEnd = addDays(today, 6);
    const todaysAll = postsOn(today);
    const todays = todaysAll.filter((p) => !isCancelled(p));
    const cancelledToday = todaysAll.length - todays.length;
    // 7 günlük pencere: gün indeksinden okunur (tüm listeyi taramaz)
    const week = [];
    for (let d = today; d <= weekEnd; d = addDays(d, 1)) postsOn(d).forEach((p) => { if (!isCancelled(p)) week.push(p); });
    let tShares = 0, tDone = 0;
    todays.forEach((p) => { tShares += p.selectedAccounts.length; tDone += doneCount(p); });
    const todayDonePosts = todays.filter((p) => p.status === "yapıldı").length;
    // Yaklaşan: yarından itibaren ilk 6 (iptaller hariç); gün anahtarları sıralı gezilir
    const upcoming = [];
    const days = Array.from(S.byDay.keys()).filter((d) => d > today).sort();
    for (const d of days) {
      for (const p of postsOn(d)) { if (!isCancelled(p)) upcoming.push(p); if (upcoming.length >= 6) break; }
      if (upcoming.length >= 6) break;
    }

    const hour = Number(now.time.slice(0, 2));
    const greet = hour < 6 ? "İyi geceler" : hour < 12 ? "Günaydın" : hour < 18 ? "İyi günler" : "İyi akşamlar";
    const pctToday = tShares ? Math.round((tDone / tShares) * 100) : 0;

    // Zaman çizelgesi (iptaller de görünür ama soluk)
    let tl = "";
    let nowPlaced = false;
    todaysAll.forEach((p) => {
      if (!nowPlaced && (p.scheduledTime || "") > now.time) {
        tl += `<div class="tl-now"><span>Şimdi ${esc(now.time)}</span></div>`;
        nowPlaced = true;
      }
      const late = isLate(p, now);
      const st = STATUS[p.status] || {};
      const total = p.selectedAccounts.length, done = doneCount(p);
      tl += `<div class="tl-item ${late ? "late" : st.tl || ""}" data-open="${esc(p.id)}">
        <div class="tl-time">${esc(p.scheduledTime)}</div><div class="tl-dot"></div>
        <div class="tl-main"><b>${esc(p.title || "Başlıksız")}</b><span>${esc(TYPES[p.contentType] || "")} · ${done}/${total} hesap ${bulkTag(p)}${lockTag(p)}</span></div>
        ${statusPill(p, late)}
      </div>`;
    });
    if (todaysAll.length && !nowPlaced) tl += `<div class="tl-now"><span>Şimdi ${esc(now.time)}</span></div>`;

    // Platform dağılımı (bu hafta)
    const platCount = {};
    week.forEach((p) => p.selectedAccounts.forEach((k) => { const pl = splitKey(k).platform; platCount[pl] = (platCount[pl] || 0) + 1; }));
    const maxPl = Math.max(1, ...Object.values(platCount));
    const bars = Object.keys(platCount)
      .sort((a, b) => platCount[b] - platCount[a])
      .map((pl) => `<div class="bar-row"><span class="lbl">${platIcon(pl)}${esc(pl)}</span><div class="bar"><i style="width:${(platCount[pl] / maxPl) * 100}%"></i></div><span class="v">${platCount[pl]}</span></div>`)
      .join("");

    el.innerHTML = `
      <div class="hello">
        <div class="hello-text"><h2>${greet}${S.me ? ", " + esc(S.me) : ""} 👋</h2><p>${esc(fmtDate(today))} · İstanbul ${esc(now.time)}</p></div>
        <div class="hello-ring" style="--p:${pctToday}" title="Bugünkü hesap paylaşımlarının %${pctToday} kadarı tamamlandı"><b>%${pctToday}</b><span>bugün</span></div>
      </div>
      <div class="kpis">
        <button class="kpi k-accent" data-goto="today"><span class="kpi-ico">${svg("cal")}</span><span class="kpi-txt"><small>Bugün</small><b>${todays.length}</b><em>${todayDonePosts} tamamlandı</em></span></button>
        <button class="kpi k-danger ${S.late.length ? "has" : ""}" data-goto="late"><span class="kpi-ico">${svg("alert")}</span><span class="kpi-txt"><small>Geciken</small><b>${S.late.length}</b><em>${S.late.length ? "Hemen kontrol et" : "Her şey yolunda"}</em></span></button>
        <button class="kpi k-ok" data-goto="today"><span class="kpi-ico">${svg("done")}</span><span class="kpi-txt"><small>Hesap paylaşımı</small><b>${tDone}<i>/${tShares}</i></b><em>bugün yapılan</em></span></button>
        <button class="kpi k-info" data-goto="week"><span class="kpi-ico">${svg("layers")}</span><span class="kpi-txt"><small>Önümüzdeki 7 gün</small><b>${week.length}</b><em>${week.reduce((s, p) => s + p.selectedAccounts.length, 0)} hesap paylaşımı</em></span></button>
      </div>
      <div class="grid overview-grid">
        <div class="card">
          <div class="card-head"><h2>Bugünün akışı${cancelledToday ? ` <span class="muted" style="font-weight:500;font-size:13px">· ${cancelledToday} iptal</span>` : ""}</h2><button class="btn btn-ghost btn-sm" data-goto="today">Tümü ${svg("chevR")}</button></div>
          ${todaysAll.length ? `<div class="timeline">${tl}</div>` : emptyState("Bugün planlı paylaşım yok", "Yeni bir paylaşım planlayarak başlayabilirsin.", true)}
        </div>
        <div class="stack">
          <div class="card">
            <div class="card-head"><h3>Yaklaşan</h3><button class="btn btn-ghost btn-sm" data-goto="upcoming">Tümü ${svg("chevR")}</button></div>
            ${upcoming.length ? `<div class="mini-list">${upcoming.map((p) => `
              <div class="mini-item" data-open="${esc(p.id)}">
                <div class="mini-date"><b>${dUTC(p.scheduledDate).getUTCDate()}</b><span>${esc(fmtDate(p.scheduledDate, { month: "short" }))}</span></div>
                <div class="tl-main"><b>${esc(p.title || "Başlıksız")}</b><span>${esc(p.scheduledTime)} · ${esc(TYPES[p.contentType] || "")} · ${uniq(p.selectedAccounts.map((k) => splitKey(k).name)).length} hesap</span></div>
                ${svg("chevR", 'class="mini-chev"')}
              </div>`).join("")}</div>` : `<p class="muted card-empty">Yaklaşan paylaşım yok.</p>`}
          </div>
          <div class="card">
            <div class="card-head"><h3>Bu hafta platformlar</h3></div>
            ${bars ? `<div class="bars">${bars}</div>` : `<p class="muted card-empty">Bu hafta için planlı paylaşım yok.</p>`}
          </div>
          <div class="card only-desktop">
            <div class="card-head"><h3>Hızlı işlemler</h3></div>
            <div class="quick-actions">
              <button class="qa" data-action="compose"><span>✍️</span>Yeni paylaşım</button>
              <button class="qa" data-action="holding"><span>✅</span>Holding listesi</button>
            </div>
          </div>
        </div>
      </div>`;
  }

  // ---------------------------------------------------------------------------
  // Paylaşımlar
  // ---------------------------------------------------------------------------
  // Tek geçişte filtreler + durum sayaçları. Arama metni ve sıralama anahtarı önceden hesaplı (_hay, _k).
  function filteredPosts() {
    const now = ist();
    const t = now.date;
    const f = S.f;
    const q = trLower(f.q.trim());
    const tomorrow = addDays(t, 1), week = addDays(t, 6);
    const counts = { all: 0, "planlandı": 0, "yapıldı": 0, "beklemede": 0, iptal: 0, late: 0 };
    const list = [];
    for (const p of S.posts) {
      const d = p.scheduledDate || "";
      switch (f.range) {
        case "today": if (d !== t) continue; break;
        case "tomorrow": if (d !== tomorrow) continue; break;
        case "week": if (d < t || d > week) continue; break;
        case "upcoming": if (d < t) continue; break;
        case "past": if (d >= t) continue; break;
        case "date": if (f.date && d !== f.date) continue; break;
      }
      if (f.type !== "all" && (p.contentType || "post") !== f.type) continue;
      if (f.mode !== "all") {
        const daily = isMultiDayPlan(p) || modeOf(p) === "daily";
        // "Sadece günlük": yalnızca çok günlü planlar.
        // "Günlükleri gizle": planların sadece 1. günü görünür, 2. gün ve sonrası gizlenir.
        if (f.mode === "daily" ? !daily : daily && !isFirstPlanDay(p)) continue;
      }
      if (q && !p._hay.includes(q)) continue;
      // Sayaçlar (durum filtresinden bağımsız)
      const late = isLate(p, now);
      const sk = p.status === "yapılıyor" ? "planlandı" : p.status;
      counts.all++;
      if (sk in counts) counts[sk]++;
      if (late) counts.late++;
      // Durum filtresi. "Tüm durumlar" iptalleri de gösterir; iptaller soluk görünür.
      if (f.status === "late") { if (!late) continue; }
      else if (f.status === "active") { if (isCancelled(p)) continue; }
      else if (f.status === "planlandı") { if (sk !== "planlandı") continue; }
      else if (f.status !== "all" && p.status !== f.status) continue;
      list.push(p);
    }
    const asc = !(f.range === "past" || f.range === "all");
    list.sort(asc ? (a, b) => (a._k < b._k ? -1 : a._k > b._k ? 1 : 0) : (a, b) => (a._k > b._k ? -1 : a._k < b._k ? 1 : 0));
    list.counts = counts;
    return list;
  }

  const CHUNK = 50;
  let listObserver = null;
  let listState = null; // { list, shown, lastDay, showSep, now }

  function rowsHtml(from, to) {
    const st = listState;
    let html = "";
    for (let i = from; i < to && i < st.list.length; i++) {
      const p = st.list[i];
      if (st.showSep && p.scheduledDate !== st.lastDay) {
        st.lastDay = p.scheduledDate;
        html += `<div class="day-sep">${esc(dayLabel(st.lastDay))}</div>`;
      }
      html += postRow(p, st.now);
    }
    st.shown = Math.min(to, st.list.length);
    return html;
  }

  function appendMore() {
    if (!listState || listState.shown >= listState.list.length) return;
    const box = $("#postList");
    if (!box) return;
    box.insertAdjacentHTML("beforeend", rowsHtml(listState.shown, listState.shown + CHUNK));
    S.limit = listState.shown;
    updateMoreBtn();
    // Ekran hâlâ dolmadıysa (büyük ekran) bir sonraki karede devam et
    requestAnimationFrame(() => {
      const end = $("#listEnd");
      if (end && S.view === "posts" && end.getBoundingClientRect().top < window.innerHeight + 600) appendMore();
    });
  }
  function updateMoreBtn() {
    const m = $("#loadMore");
    if (!m || !listState) return;
    const rest = listState.list.length - listState.shown;
    m.hidden = rest <= 0;
    const b = m.querySelector("button");
    if (b) b.textContent = `Daha fazla göster (${rest})`;
  }

  function renderPosts() {
    const el = $("#view-posts");
    if (!S.loaded) { el.innerHTML = `<div class="stack" style="margin-top:16px">${'<div class="skeleton"></div>'.repeat(6)}</div>`; return; }
    const f = S.f;
    const list = filteredPosts();
    const c = list.counts;
    const now = ist();
    const ranges = [
      ["today", "Bugün"], ["tomorrow", "Yarın"], ["week", "7 gün"], ["upcoming", "Yaklaşan"], ["past", "Geçmiş"], ["all", "Tümü"],
    ];
    const statuses = [
      ["all", "Tümü", c.all], ["active", "İptaller hariç", c.all - c.iptal], ["planlandı", "Planlandı", c["planlandı"]], ["yapıldı", "Yapıldı", c["yapıldı"]],
      ["beklemede", "Beklemede", c.beklemede], [CANCEL, "İptal edildi", c.iptal], ["late", "Geciken", c.late],
    ];
    const types = [["all", "Tüm türler"], ["post", "Post"], ["story", "Story"], ["combined", "Post + Story"]];
    const modes = [["all", "Tüm planlar"], ["single", "Günlükleri gizle"], ["daily", "Sadece günlük"]];
    const activeExtra = (f.type !== "all") + (f.mode !== "all");
    const showSep = f.range !== "today" && f.range !== "tomorrow" && f.range !== "date";
    listState = { list, shown: 0, lastDay: null, showSep, now };
    const first = rowsHtml(0, Math.max(CHUNK, S.limit));
    const shares = list.reduce((s, p) => s + (isCancelled(p) ? 0 : p.selectedAccounts.length), 0);

    el.innerHTML = `
      <div class="filterbar ${S.filtersOpen ? "expanded" : ""}">
        <div class="chips scroll range-chips">
          ${ranges.map(([k, l]) => `<button class="chip${f.range === k ? " active" : ""}" data-range="${k}">${l}</button>`).join("")}
          <label class="chip date-pick${f.range === "date" ? " active" : ""}" title="Belirli bir gün">${svg("cal", 'width="15" height="15"')}<input type="date" id="rangeDate" value="${esc(f.range === "date" ? f.date : "")}" aria-label="Tarih seç" /></label>
        </div>
        <div class="chips scroll status-chips">${statuses.map(([k, l, n]) => `<button class="chip sc-${k === CANCEL ? "cancel" : k === "planlandı" ? "planned" : k === "yapıldı" ? "done" : k === "beklemede" ? "hold" : k}${f.status === k ? " active" : ""}" data-status-f="${k}">${l}<span class="n">${n}</span></button>`).join("")}</div>
        <div class="filter-row">
          <button class="btn btn-sm only-mobile${activeExtra ? " is-on" : ""}" data-action="toggle-filters">${svg("filter", 'width="15" height="15"')} Filtre${activeExtra ? " · " + activeExtra : ""}</button>
          <div class="filter-more">
            <select class="select" id="fType" aria-label="Tür">${types.map(([k, l]) => `<option value="${k}"${f.type === k ? " selected" : ""}>${l}</option>`).join("")}</select>
            <select class="select" id="fMode" aria-label="Plan">${modes.map(([k, l]) => `<option value="${k}"${f.mode === k ? " selected" : ""}>${l}</option>`).join("")}</select>
          </div>
          <span class="grow"></span>
          <span class="result-info">${list.length} paylaşım · ${shares} hesap</span>
        </div>
      </div>
      <div class="post-list" id="postList">${first || emptyState(f.q ? "Sonuç bulunamadı" : "Bu aralıkta paylaşım yok", f.q ? "Farklı bir kelime veya tarih aralığı dene." : "Filtreleri değiştir ya da yeni paylaşım planla.", !f.q)}</div>
      <div class="load-more" id="loadMore" hidden><button class="btn" data-action="more">Daha fazla göster</button></div>
      <div class="list-end" id="listEnd" aria-hidden="true"></div>`;
    updateMoreBtn();
    // Kaydırdıkça otomatik yükle (sonsuz liste). Desteklenmezse "Daha fazla" butonu kalır.
    if ("IntersectionObserver" in window) {
      if (!listObserver) listObserver = new IntersectionObserver((ents) => { if (ents.some((e) => e.isIntersecting)) appendMore(); }, { rootMargin: "600px 0px" });
      listObserver.disconnect();
      listObserver.observe($("#listEnd"));
    }
  }

  function gotoPosts(range, extra) {
    S.f = Object.assign({ range: range || "today", date: "", type: "all", status: "all", mode: "all", q: S.f.q }, extra || {});
    S.limit = CHUNK;
    setView("posts");
  }

  // ---------------------------------------------------------------------------
  // Takvim
  // ---------------------------------------------------------------------------
  function renderCalendar() {
    const el = $("#view-calendar");
    const now = ist();
    if (!S.cal) S.cal = now.date.slice(0, 7);
    const [y, m] = S.cal.split("-").map(Number);
    const first = `${S.cal}-01`;
    const startOffset = weekdayIdx(first);
    const gridStart = addDays(first, -startOffset);
    const monthLabel = new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("tr-TR", { month: "long", year: "numeric", timeZone: "UTC" });
    let cells = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"].map((d) => `<div class="cal-dow">${d}</div>`).join("");
    for (let i = 0; i < 42; i++) {
      const d = addDays(gridStart, i);
      if (i >= 35 && d.slice(0, 7) !== S.cal) break;
      const posts = postsOn(d);
      const live = posts.filter((p) => !isCancelled(p));
      const lateN = live.filter((p) => isLate(p, now)).length;
      const allDone = live.length && live.every((p) => p.status === "yapıldı");
      const evs = posts.slice(0, 3).map((p) => {
        const cls = isLate(p, now) ? "late" : (STATUS[p.status] || {}).tl || "";
        return `<div class="cal-ev ${cls}" title="${esc(p.scheduledTime + " " + (p.title || ""))}">${esc(p.scheduledTime)} ${esc(p.title || "")}</div>`;
      }).join("");
      cells += `<div class="cal-day${d.slice(0, 7) !== S.cal ? " out" : ""}${d === now.date ? " today" : ""}" data-day="${d}">
        <span class="dnum">${dUTC(d).getUTCDate()}</span>${evs}${posts.length > 3 ? `<span class="cal-more">+${posts.length - 3} daha</span>` : ""}
        ${live.length ? `<span class="cal-count ${lateN ? "late" : allDone ? "done" : ""}">${live.length}</span>` : posts.length ? `<span class="cal-count cancel">${posts.length}</span>` : ""}
      </div>`;
    }
    el.innerHTML = `
      <div class="cal-head">
        <h2>${esc(monthLabel)}</h2>
        <div class="chips">
          <button class="btn btn-sm btn-icon" data-cal="-1" aria-label="Önceki ay">${svg("chevL")}</button>
          <button class="btn btn-sm" data-cal="0">Bugün</button>
          <button class="btn btn-sm btn-icon" data-cal="1" aria-label="Sonraki ay">${svg("chevR")}</button>
        </div>
      </div>
      <div class="cal">${cells}</div>
      <p class="muted" style="font-size:12.5px;margin-top:10px">Bir güne dokunarak o günün paylaşımlarını açabilirsin.</p>`;
  }

  // ---------------------------------------------------------------------------
  // Hesaplar
  // ---------------------------------------------------------------------------
  function renderAccounts() {
    const el = $("#view-accounts");
    const q = trLower(S.accQuery);
    const usage = {};
    const today = ist().date;
    S.posts.forEach((p) => { if (p.scheduledDate >= today && !isCancelled(p)) uniq(p.selectedAccounts.map((k) => splitKey(k).name)).forEach((n) => { usage[n] = (usage[n] || 0) + 1; }); });
    const total = cfgAccountsFlat().length;
    const groups = S.cfg.groups.map((g) => {
      const accs = g.accounts.filter((a) => !q || trLower(a).includes(q));
      if (q && !accs.length) return "";
      return `<div class="card acc-group">
        <div class="card-head"><h3>${esc(g.icon)} ${esc(g.label)} <span class="n">${g.accounts.length}</span></h3>
</div>
        <div class="acc-list">${accs.map((a) => `
          <div class="acc-item">
            <span class="name" title="${esc(a)}">${esc(a)}</span>
            ${usage[a] ? `<span class="tag" title="Yaklaşan paylaşım sayısı">${usage[a]}</span>` : ""}
            <span class="plats">${platformsOf(a).map(platIcon).join("")}</span>
          </div>`).join("") || `<p class="muted" style="margin:4px 10px 8px">Bu grupta hesap yok.</p>`}
        </div></div>`;
    }).join("");
    el.innerHTML = `
      <div class="acc-toolbar">
        <label class="search">${svg("filter")}<input type="search" id="accSearch" placeholder="Hesap ara…" value="${esc(S.accQuery)}" /></label>
        <span class="muted">${total} hesap · ${S.cfg.groups.length} grup</span>
        <span style="flex:1"></span>
      </div>
      <div class="acc-groups">${groups || emptyState("Hesap bulunamadı", "Aramayı değiştir.", false)}</div>`;
  }

  // ---------------------------------------------------------------------------
  // Yorum Kapatma: bugün Facebook / LinkedIn'de paylaşımı yapılan hesaplar
  // (eski arayüzdeki getCommentOffAccounts ile aynı kurallar)
  // ---------------------------------------------------------------------------
  function commentOffAccounts() {
    const map = new Map(); // hesap adı -> [{ p, platforms }]
    const now = ist();
    postsOn(now.date).forEach((p) => {
      if (isCancelled(p) || p.contentType === "story") return; // Story'lerde yorum yok
      if (!isFirstPlanDay(p)) return; // Günlük planlarda sadece 1. gün
      // "Yapıldı" ise tüm hesapları, değilse sadece tek tek işaretlenen hesapları alınır.
      // Toplu paylaşımlar (20'den fazla hesap) saati gelince ya da "Yapılıyor" olunca, "Yapıldı" beklenmeden tüm hesaplarıyla girer.
      const bulkStarted = isBulk(p) && (p.status === "yapılıyor" || (p.status === "planlandı" && (p.scheduledTime || "") <= now.time));
      const keys = p.status === "yapıldı" || bulkStarted ? p.selectedAccounts : p.selectedAccounts.filter((k) => p.completedAccounts.includes(k));
      const byName = new Map();
      keys.forEach((k) => {
        const { name, platform } = splitKey(k);
        if (!COMMENT_OFF_PLATFORMS.includes(platform)) return;
        if (!byName.has(name)) byName.set(name, []);
        byName.get(name).push(platform);
      });
      byName.forEach((pls, name) => {
        if (!map.has(name)) map.set(name, []);
        map.get(name).push({ p, platforms: COMMENT_OFF_PLATFORMS.filter((pl) => pls.includes(pl)) });
      });
    });
    return Array.from(map, ([name, items]) => ({ name, items })).sort((a, b) => a.name.localeCompare(b.name, "tr"));
  }

  function renderComments() {
    const el = $("#view-comments");
    if (!S.loaded) { el.innerHTML = `<div class="stack" style="margin-top:16px">${'<div class="skeleton"></div>'.repeat(4)}</div>`; return; }
    const list = commentOffAccounts();
    el.innerHTML = `
      <div class="card co-card">
        <div class="card-head"><h2>${esc(dayLabel(ist().date))}</h2><span class="muted">${list.length} hesap</span></div>
        <p class="muted card-empty">Bugün Facebook ve LinkedIn'de paylaşım yapılan hesaplar. Yorumlarını kapatmayı unutmayın.</p>
        ${list.length ? list.map((a) => `<div class="co-row"><b class="co-name">${esc(a.name)}</b><div class="co-posts">${a.items.map(({ p, platforms }) => `
          <button type="button" class="co-post" data-open="${esc(p.id)}"><span class="plats">${platforms.map(platIcon).join("")}</span><span class="co-title">${esc(p.scheduledTime || "")} · ${esc(p.title || "Başlıksız")}</span></button>`).join("")}</div></div>`).join("")
        : emptyState("Şu an kapatılacak yorum yok", "Paylaşımlar “Yapıldı” olunca hesaplar burada görünür.", false)}
      </div>`;
  }

  // ---------------------------------------------------------------------------
  // Geciken paylaşımlar (eski mantıkla aynı)
  // ---------------------------------------------------------------------------
  let alarmTimer = null;
  function lateEnabled() { return localStorage.getItem("lateWarningEnabled") === "true"; }
  function computeLate() {
    const now = ist();
    S.late = S.posts.filter((p) => isLate(p, now)).sort((a, b) => (a.scheduledTime || "").localeCompare(b.scheduledTime || "")).map((p) => p.id);
    renderLateBar();
  }
  function renderLateBar() {
    const bar = $("#lateBar");
    const key = S.late.join(",");
    if (!lateEnabled() || !S.late.length) {
      bar.hidden = true;
      stopAlarm();
      stopTitleBlink();
      return;
    }
    startTitleBlink();
    const muted = S.mutedLateKey === key;
    bar.hidden = false;
    // Kutunun tamamı tıklanabilir: geciken paylaşımı açar (birden fazlaysa sıradakine geçer)
    bar.dataset.late = "next";
    bar.title = S.late.length > 1 ? "Tıkla: sıradaki geciken paylaşımı aç" : "Tıkla: geciken paylaşımı aç";
    bar.innerHTML = `<span class="ring">🚨</span><b>${S.late.length} paylaşım gecikti</b>
      <button class="btn btn-sm" data-late="next">${S.late.length > 1 ? "Sıradaki" : "Göster"}</button>
      <button class="btn btn-sm btn-icon" data-late="mute" title="${muted ? "Sessiz" : "Sesi kapat"}">${svg(muted ? "mute" : "bell", 'width="16" height="16"')}</button>`;
    if (muted) stopAlarm(); else startAlarm();
  }
  function startAlarm() {
    if (alarmTimer) return;
    beep("alarm");
    alarmTimer = setInterval(() => beep("alarm"), 3000);
  }
  function stopAlarm() { if (alarmTimer) { clearInterval(alarmTimer); alarmTimer = null; } }
  // Ses engelli olsa bile fark edilsin: sekme başlığı yanıp söner
  const baseTitle = document.title;
  let titleTimer = null;
  function startTitleBlink() {
    if (titleTimer) return;
    let on = false;
    titleTimer = setInterval(() => { on = !on; document.title = on ? "🚨 " + S.late.length + " geciken paylaşım" : baseTitle; }, 1000);
  }
  function stopTitleBlink() { if (titleTimer) { clearInterval(titleTimer); titleTimer = null; } document.title = baseTitle; }

  // ---------------------------------------------------------------------------
  // Drawer (yan panel / mobil alt sayfa)
  // ---------------------------------------------------------------------------
  let viewBeat = null;
  let editBeat = null;

  function openDrawer(kind, id) {
    const wasOpen = !!S.drawer;
    leaveDrawerState();
    S.drawer = { kind, id: id == null ? null : String(id) };
    if (!wasOpen) {
      history.pushState({ drawer: 1 }, "", location.href);
      $("#drawer").classList.add("open");
      $("#scrim").classList.add("open");
      document.body.style.overflow = "hidden";
    }
    if (kind === "detail") { renderDetail(); startViewing(S.drawer.id); }
    else renderCompose();
  }

  let closeConfirmed = false;
  function composeDirty() {
    if (!C || !S.drawer || S.drawer.kind !== "compose") return false;
    const t = $("#cTitle"), c = $("#cContent"), n = $("#cNotes");
    if (!t) return false;
    if (C.files.length) return true;
    if (C.mode === "edit") {
      const p = C.post;
      return t.value !== (p.title || "") || c.value !== (p.content || "") || n.value !== (p.notes || "") ||
        JSON.stringify(Array.from(C.selected).sort()) !== JSON.stringify(p.selectedAccounts.slice().sort()) || C.kept.length !== p.files.length;
    }
    return !!(t.value.trim() || c.value.trim() || n.value.trim());
  }
  async function requestClose() {
    if (composeDirty() && !(await confirmBox("Değişiklikler kaybolsun mu?", "Kaydedilmemiş bilgiler silinecek.", "Çık"))) return false;
    closeConfirmed = true;
    closeDrawer();
    return true;
  }

  function closeDrawer(fromPop) {
    if (!S.drawer) return;
    if (!fromPop && history.state && history.state.drawer) { history.back(); return; }
    closeConfirmed = false;
    leaveDrawerState();
    S.drawer = null;
    C = null;
    $("#drawer").classList.remove("open");
    $("#scrim").classList.remove("open");
    document.body.style.overflow = "";
    setTimeout(() => { if (!S.drawer) $("#drawer").innerHTML = ""; }, 260);
  }

  function leaveDrawerState() {
    if (!S.drawer) return;
    if (viewBeat) { clearInterval(viewBeat); viewBeat = null; sendViewing(S.drawer.id, false); }
    if (editBeat) { clearInterval(editBeat); editBeat = null; if (C && C.postId) sendEditing(C.postId, false); }
  }

  function sendViewing(id, on) {
    if (!id) return;
    fetch(`/api/posts/${encodeURIComponent(id)}/viewing`, jsonOpts("POST", { clientId, isViewing: on })).catch(() => {});
  }
  async function sendEditing(id, on) {
    try {
      const r = await fetch(`/api/posts/${encodeURIComponent(id)}/editing`, jsonOpts("POST", { clientId, isEditing: on }));
      return await r.json();
    } catch (_) { return { success: true }; }
  }
  function startViewing(id) {
    sendViewing(id, true);
    viewBeat = setInterval(() => sendViewing(id, true), 4000);
  }

  // ---------- Detay ----------
  function renderDetail(keepScroll) {
    const p = S.byId.get(S.drawer.id);
    const d = $("#drawer");
    if (!p) {
      d.innerHTML = `<div class="grabber"></div><div class="drawer-head"><h2>Paylaşım bulunamadı</h2><button class="btn btn-ghost btn-icon" data-close-drawer>${svg("close")}</button></div><div class="drawer-body">${emptyState("Bu paylaşım silinmiş olabilir", "Listeye dönüp tekrar dene.", false)}</div>`;
      return;
    }
    const body = $(".drawer-body", d);
    const scroll = keepScroll && body ? body.scrollTop : 0;
    const now = ist();
    const late = isLate(p, now);
    const total = p.selectedAccounts.length;
    const done = doneCount(p);
    const lock = S.edits[String(p.id)] && S.edits[String(p.id)] !== clientId;

    // Hesapları isimlerine göre grupla (sıra korunur)
    const byName = new Map();
    p.selectedAccounts.forEach((k) => {
      const { name, platform } = splitKey(k);
      if (!byName.has(name)) byName.set(name, []);
      byName.get(name).push({ key: k, platform });
    });
    const accHtml = Array.from(byName.entries()).map(([name, items]) => {
      const all = items.every((i) => p.completedAccounts.includes(i.key));
      return `<div class="acc-line${all ? " all-done" : ""}">
        <span class="an">${esc(name)}</span>
        <div class="pchips">${items.map((i) => `<button class="pchip${p.completedAccounts.includes(i.key) ? " on" : ""}" data-complete="${esc(i.key)}"><span class="ck">✓</span>${platIcon(i.platform)}${esc(i.platform)}</button>`).join("")}
        ${items.length > 1 ? `<button class="btn btn-ghost btn-sm" data-complete-all="${esc(name)}">${all ? "Geri al" : "Hepsi"}</button>` : ""}</div>
      </div>`;
    }).join("");

    const files = p.files.map((f) => {
      const url = `/uploads/${encodeURIComponent(f.fileName)}`;
      const prev = fileIsImage(f) ? `<img src="${url}" alt="" loading="lazy" decoding="async" />` : fileIsVideo(f) ? `<video src="${url}#t=0.5" preload="metadata" muted playsinline></video>` : "📄";
      return `<div class="file"><a class="file-prev" href="${url}" target="_blank" rel="noopener">${prev}</a>
        <div class="file-info"><b title="${esc(f.originalName || f.fileName)}">${esc(f.originalName || f.fileName)}</b><span>${esc(fmtSize(f.size))}</span></div>
        <div class="file-acts"><a href="${url}" target="_blank" rel="noopener">Aç</a><a href="/api/download/${encodeURIComponent(f.fileName)}" download>İndir</a></div></div>`;
    }).join("");

    const siblings = p.planBatchId ? S.posts.filter((x) => x.planBatchId === p.planBatchId).sort((a, b) => (a.scheduledDate || "").localeCompare(b.scheduledDate || "")) : [];

    d.innerHTML = `
      <div class="grabber"></div>
      <div class="drawer-head">
        <h2 id="drawerTitle">${esc(p.title || "Başlıksız")}</h2>
        <button class="btn btn-ghost btn-icon" data-close-drawer aria-label="Kapat">${svg("close")}</button>
      </div>
      <div class="drawer-body">
        ${lock ? `<div class="notice">✎ Bu paylaşım şu anda başka bir kullanıcı tarafından düzenleniyor.</div>` : ""}
        ${late ? `<div class="notice danger">🚨 Bu paylaşımın saati geçti ve hâlâ “Planlandı” durumunda.</div>` : ""}
        ${isCancelled(p) ? `<div class="notice muted-notice">${svg("ban", 'width="18" height="18"')}<span>Bu paylaşım <b>iptal edildi</b>. Gecikme uyarısı ve sayaçlara dahil edilmez.</span><button class="btn btn-sm" data-set-status="planlandı">${svg("undo", 'width="15" height="15"')} Geri al</button></div>` : ""}
        <div class="section">
          <div class="section-title">Durum</div>
          <div class="status-grid" role="group" aria-label="Durum">
            ${Object.entries(STATUS).map(([k, s]) => `<button type="button" class="sg-btn ${s.cls}${p.status === k ? " on" : ""}" data-set-status="${esc(k)}" aria-pressed="${p.status === k}">${svg(s.icon)}<span>${esc(s.label)}</span></button>`).join("")}
          </div>
        </div>
        <div class="meta-grid">
          <div class="meta"><span>Tarih</span><b>${esc(dayLabel(p.scheduledDate, true))}</b></div>
          <div class="meta"><span>Saat</span><b>${esc(p.scheduledTime || "-")}</b></div>
          <div class="meta"><span>Tür</span><b>${esc(TYPES[p.contentType] || p.contentType || "Post")}</b></div>
        </div>
        ${p.content ? `<div class="section"><div class="section-title">Metin <span class="r">${p.content.length} karakter</span></div>
          <div class="textbox"><button class="btn btn-sm copy-btn" data-copy="content">${svg("copy", 'width="14" height="14"')} Kopyala</button>${esc(p.content)}</div></div>` : ""}
        ${p.storyLink || p.storyLinkTitle ? `<div class="section"><div class="section-title">Story linki</div>
          <div class="textbox small">${p.storyLinkTitle ? `<b>${esc(p.storyLinkTitle)}</b><br/>` : ""}${p.storyLink ? `<a href="${esc(p.storyLink)}" target="_blank" rel="noopener">${esc(p.storyLink)}</a>` : ""}
          <div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap">${p.storyLink ? `<button class="btn btn-sm" data-copy="storyLink">Linki kopyala</button>` : ""}${p.storyLinkTitle ? `<button class="btn btn-sm" data-copy="storyLinkTitle">Başlığı kopyala</button>` : ""}</div></div></div>` : ""}
        ${p.notes ? `<div class="section"><div class="section-title">Not</div><div class="textbox small note"><button class="btn btn-sm copy-btn" data-copy="notes">${svg("copy", 'width="14" height="14"')} Kopyala</button>${esc(p.notes)}</div></div>` : ""}
        ${systemNoteHtml(p.selectedAccounts, p.contentType)}
        <div class="section">
          <div class="section-title">Hesaplar ${bulkTag(p)}<span class="r">${done}/${total} tamamlandı</span></div>
          <div class="progress" style="max-width:none;height:7px"><i style="width:${total ? (done / total) * 100 : 0}%"></i></div>
          <div class="acc-lines">${accHtml || '<p class="muted">Hesap seçilmemiş.</p>'}</div>
        </div>
        ${p.files.length ? `<div class="section"><div class="section-title">Dosyalar <span class="r">${p.files.length} dosya ${p.files.length > 1 ? `· <a href="/api/download-all/${encodeURIComponent(p.id)}">Tümünü indir (ZIP)</a>` : ""}</span></div><div class="files">${files}</div></div>` : ""}
        ${siblings.length > 1 ? `<div class="section"><div class="section-title">Plan serisi <span class="r">${siblings.length} paylaşım</span></div>
          <div class="chips">${siblings.map((s) => `<button class="chip${String(s.id) === String(p.id) ? " active" : ""}" data-open="${esc(s.id)}">${esc(fmtDate(s.scheduledDate, { day: "numeric", month: "short" }))}${s.status === "yapıldı" ? " ✓" : isCancelled(s) ? " ✕" : ""}</button>`).join("")}</div></div>` : ""}
        <p class="muted" style="font-size:12px;margin:0">Oluşturuldu: ${esc(p.createdAt || "-")}${p.updatedAt ? " · Güncellendi: " + esc(p.updatedAt) : ""}</p>
      </div>
      <div class="drawer-foot${siblings.length > 1 ? " has-series" : ""}">
        <button class="btn btn-danger btn-icon" data-delete="${esc(p.id)}" title="${siblings.length > 1 ? "Sadece bu günü sil" : "Sil"}" aria-label="${siblings.length > 1 ? "Sadece bu günü sil" : "Sil"}">${svg("trash")}</button>
        ${siblings.length > 1 ? `<button class="btn btn-danger" data-delete-series="${esc(p.id)}" title="Bu plan serisindeki ${siblings.length} paylaşımın hepsini sil">${svg("layers")}<span class="lbl">Tüm günlerden sil</span></button>` : ""}
        ${isCancelled(p)
          ? `<button class="btn" data-set-status="planlandı" title="Paylaşımı tekrar planlandı yap">${svg("undo")}<span class="lbl">İptali geri al</span></button>`
          : `<button class="btn btn-cancel" data-set-status="${CANCEL}" title="Paylaşımı iptal et">${svg("ban")}<span class="lbl">İptal et</span></button>`}
        <span class="spacer"></span>
        <button class="btn btn-primary" data-edit="${esc(p.id)}"${lock ? " disabled" : ""}>${svg("edit")} Düzenle</button>
      </div>`;
    if (scroll) $(".drawer-body", d).scrollTop = scroll;
  }

  async function setStatus(id, status) {
    const p = S.byId.get(String(id));
    if (!p || p.status === status || !STATUS[status]) return;
    if (status === CANCEL && !(await confirmBox("Paylaşım iptal edilsin mi?", `“${p.title || "Başlıksız"}” iptal edildi olarak işaretlenecek. İstediğin zaman geri alabilirsin.`, "İptal et"))) return;
    const old = p.status;
    p.status = status;
    computeLate(); renderDetail(true); renderView();
    try {
      const r = await api(`/api/posts/${encodeURIComponent(id)}/status`, jsonOpts("PUT", { status }));
      if (!r.success) throw new Error(r.message);
      upsertPost(r.post);
      if (S.drawer) renderDetail(true);
      beep("ok");
      toast(status === CANCEL ? "Paylaşım iptal edildi" : `Durum: ${STATUS[status].label}`, status === CANCEL ? "info" : "success", 1800);
    } catch (e) {
      p.status = old;
      computeLate(); renderDetail(true); renderView();
      toast("Durum güncellenemedi: " + e.message, "error");
    }
  }

  async function setComplete(id, keys, completed) {
    const p = S.byId.get(String(id));
    if (!p) return;
    keys.forEach((k) => {
      const has = p.completedAccounts.includes(k);
      if (completed && !has) p.completedAccounts.push(k);
      if (!completed && has) p.completedAccounts = p.completedAccounts.filter((x) => x !== k);
    });
    renderDetail(true); renderView();
    let last = null;
    try {
      for (const k of keys) {
        const r = await api(`/api/posts/${encodeURIComponent(id)}/complete`, jsonOpts("PUT", { accountKey: k, completed }));
        if (!r.success) throw new Error(r.message);
        last = r.post;
      }
      if (last) upsertPost(last);
      if (S.drawer && S.drawer.kind === "detail") renderDetail(true);
      beep("ok");
      const q = S.byId.get(String(id));
      if (q && completed && q.selectedAccounts.length && doneCount(q) === q.selectedAccounts.length && q.status !== "yapıldı") {
        toast("Tüm hesaplar tamamlandı 🎉 Durumu “Yapıldı” yapabilirsin.", "success", 4000);
      }
    } catch (e) {
      toast("Güncellenemedi: " + e.message, "error");
      loadPosts();
    }
  }

  async function deletePost(id) {
    const p = S.byId.get(String(id));
    const inSeries = p && p.planBatchId && S.posts.some((x) => x !== p && x.planBatchId === p.planBatchId);
    const ok = await confirmBox(inSeries ? "Sadece bu gün silinsin mi?" : "Paylaşım silinsin mi?", `${inSeries ? "Planın diğer günleri kalır. " : ""}“${p ? p.title : ""}” ve bu paylaşıma ait (başka paylaşımın kullanmadığı) dosyalar kalıcı olarak silinir.`, "Sil");
    if (!ok) return;
    try {
      const r = await api(`/api/posts/${encodeURIComponent(id)}`, { method: "DELETE" });
      if (!r.success) throw new Error(r.message);
      S.posts = S.posts.filter((x) => String(x.id) !== String(id));
      S.byId.delete(String(id));
      computeLate();
      closeDrawer();
      renderView(); renderNav();
      toast("Paylaşım silindi", "success");
    } catch (e) { toast("Silinemedi: " + e.message, "error"); }
  }

  // Günlük / seri planın tüm günlerini sil (her paylaşım sunucuda tek tek silinir)
  async function deleteSeries(id) {
    const p = S.byId.get(String(id));
    if (!p || !p.planBatchId) return deletePost(id);
    const list = S.posts.filter((x) => x.planBatchId === p.planBatchId);
    const first = list.reduce((m, x) => (!m || x._k < m._k ? x : m), null);
    const last = list.reduce((m, x) => (!m || x._k > m._k ? x : m), null);
    const range = first && last ? `${fmtDate(first.scheduledDate, { day: "numeric", month: "short" })} – ${fmtDate(last.scheduledDate, { day: "numeric", month: "short" })}` : "";
    const ok = await confirmBox(
      `${list.length} günün hepsi silinsin mi?`,
      `“${p.title || "Başlıksız"}” planındaki ${list.length} paylaşımın tamamı (${range}) ve bunlara ait dosyalar kalıcı olarak silinir. Bu işlem geri alınamaz.`,
      `${list.length} paylaşımı sil`
    );
    if (!ok) return;
    let done = 0, failed = 0;
    toast(`${list.length} paylaşım siliniyor…`, "info", 1500);
    const batchId = p.planBatchId;
    let bulkOk = false;
    try {
      // Tek istekte sil: sunucu kendi güncel verisinde bu plana ait tüm günleri bulur
      const r = await api("/api/posts-bulk-delete", jsonOpts("POST", { planBatchId: batchId, ids: list.map((x) => x.id) }));
      if (r && r.success) { done = r.deleted || list.length; bulkOk = true; }
    } catch (_) {}
    if (!bulkOk) {
      // Sunucu henüz yeniden başlatılmadıysa eski yöntem: tek tek sil
      for (const x of list) {
        try {
          const r = await api(`/api/posts/${encodeURIComponent(x.id)}`, { method: "DELETE" });
          if (r && r.success) done++; else failed++;
        } catch (_) { failed++; }
      }
    }
    // Ekrandan hemen kaldır, sonra sunucudan tazele
    S.posts = S.posts.filter((x) => x.planBatchId !== batchId);
    reindex(); computeLate();
    closeDrawer();
    renderView(); renderNav();
    await loadPosts();
    if (failed) toast(`${done} paylaşım silindi, ${failed} tanesi silinemedi`, "error", 5000);
    else toast(`Planın ${done} günü de silindi`, "success", 3000);
  }

  // ---------- Oluştur / Düzenle ----------
  let C = null; // compose durumu

  async function openCompose(editId) {
    if (editId) {
      const p = S.byId.get(String(editId));
      if (!p) return;
      const r = await sendEditing(editId, true);
      if (r && r.success === false && r.isEditing) {
        toast("Bu paylaşım şu anda başka bir kullanıcı tarafından düzenleniyor.", "error", 4500);
        return;
      }
      if (viewBeat) { clearInterval(viewBeat); viewBeat = null; sendViewing(String(editId), false); }
      C = {
        mode: "edit", postId: String(editId), type: p.contentType || "post",
        selected: new Set(p.selectedAccounts), files: [], kept: p.files.map((f) => Object.assign({}, f)),
        planMode: "single", dates: [], post: p,
      };
      if (S.drawer) { S.drawer = { kind: "compose", id: String(editId) }; renderCompose(); }
      else openDrawer("compose", editId);
      editBeat = setInterval(async () => {
        const rr = await sendEditing(editId, true);
        if (rr && rr.success === false && rr.isEditing) toast("Uyarı: bu paylaşımı başka biri de düzenlemeye başladı.", "warning", 4000);
      }, 4000);
    } else {
      C = { mode: "create", postId: null, type: "post", selected: new Set(), files: [], kept: [], planMode: "single", dates: [] };
      openDrawer("compose");
    }
  }

  function defaultTime() {
    const now = ist();
    let [h, m] = now.time.split(":").map(Number);
    m += 30;
    m = Math.ceil(m / 15) * 15;
    if (m >= 60) { h += Math.floor(m / 60); m %= 60; }
    if (h >= 24) return { date: addDays(now.date, 1), time: "10:00" };
    return { date: now.date, time: `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}` };
  }

  function renderCompose() {
    const d = $("#drawer");
    const edit = C.mode === "edit";
    const p = C.post || {};
    const dt = edit ? { date: p.scheduledDate, time: p.scheduledTime } : defaultTime();
    const siblings = edit && p.planBatchId ? S.posts.filter((x) => x.planBatchId === p.planBatchId).length : 0;
    d.innerHTML = `
      <div class="grabber"></div>
      <div class="drawer-head">
        ${edit ? `<button class="btn btn-ghost btn-icon" data-back-detail aria-label="Geri">${svg("chevL")}</button>` : ""}
        <h2 id="drawerTitle">${edit ? "Paylaşımı düzenle" : "Yeni paylaşım"}</h2>
        <button class="btn btn-ghost btn-icon" data-close-drawer aria-label="Kapat">${svg("close")}</button>
      </div>
      <form class="drawer-body" id="composeForm" autocomplete="off" novalidate>
        ${siblings > 1 ? `<div class="notice info">🔁 Bu paylaşım ${siblings} paylaşımlık bir plan serisinin parçası. Başlık, metin, not, hesaplar, dosyalar ve saat serinin tamamında güncellenir; diğer günlerin tarihleri korunur.</div>` : ""}
        <div class="section">
          <div class="seg full" id="typeSeg">
            ${Object.entries(TYPES).map(([k, l]) => `<button type="button" data-type="${k}" class="${C.type === k ? "on" : ""}">${k === "post" ? "📝" : k === "story" ? "📱" : "📝📱"} ${l}</button>`).join("")}
          </div>
        </div>
        <div class="field"><label for="cTitle">Başlık *</label>
          <input class="input" id="cTitle" maxlength="300" required value="${esc(p.title || "")}" placeholder="Örn. Yılbaşı kampanyası duyurusu" /></div>
        <div class="field" id="contentField"><label for="cContent">Paylaşım metni</label>
          <textarea class="textarea" id="cContent" placeholder="Paylaşılacak metni yaz…">${esc(p.content || "")}</textarea>
          <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap">
            ${edit ? "<span></span>" : `<label class="check"><input type="checkbox" id="cAi" /> 🤖 Yapay zekâ içeriği (açıklama notu ekler)</label>`}
            <span class="counter" id="cCount">0 karakter</span>
          </div></div>
        <div class="row2" id="storyFields">
          <div class="field"><label for="cLink">Story link URL'si</label><input class="input" id="cLink" type="url" inputmode="url" value="${esc(p.storyLink || "")}" placeholder="https://…" /></div>
          <div class="field"><label for="cLinkTitle">Link başlığı</label><input class="input" id="cLinkTitle" value="${esc(p.storyLinkTitle || "")}" placeholder="Örn. Hemen incele" /></div>
        </div>

        <div class="section">
          <div class="section-title">Zamanlama</div>
          ${edit ? "" : `<div class="seg full" id="planSeg">
            <button type="button" data-plan="single" class="${C.planMode === "single" ? "on" : ""}">Tek sefer</button>
            <button type="button" data-plan="daily" class="${C.planMode === "daily" ? "on" : ""}">Her gün</button>
            <button type="button" data-plan="custom" class="${C.planMode === "custom" ? "on" : ""}">Seçili günler</button>
          </div>`}
          <div class="row2" id="singleDate">
            <div class="field"><label for="cDate">Tarih</label><input class="input" id="cDate" type="date" value="${esc(dt.date)}" /></div>
            <div class="field"><label for="cTime">Saat</label><input class="input" id="cTime" type="time" value="${esc(dt.time)}" /></div>
          </div>
          <div class="row2" id="dailyRange" hidden>
            <div class="field"><label for="cStart">Başlangıç</label><input class="input" id="cStart" type="date" value="${esc(dt.date)}" /></div>
            <div class="field"><label for="cEnd">Bitiş</label><input class="input" id="cEnd" type="date" value="${esc(addDays(dt.date, 6))}" /></div>
          </div>
          <div id="customAdd" hidden><button type="button" class="btn btn-sm" id="addDateBtn">${svg("plus")} Bu tarihi listeye ekle</button></div>
          <div id="datesWrap" hidden><div class="dates" id="datesList"></div></div>
          <span class="hint muted" id="dateHint" style="font-size:12px">Planlama en az 10 dakika sonrası olmalı (İstanbul saati).</span>
        </div>

        <div class="section">
          <div class="section-title">Hesaplar <span class="r sel-summary" id="selSummary"></span></div>
          <div class="picker" id="picker"></div>
        </div>
        <div id="sysNote"></div>

        <div class="section">
          <div class="section-title">Dosyalar <span class="r" id="fileSummary"></span></div>
          <label class="dropzone" id="dropzone">
            <input type="file" id="cFiles" accept="image/*,video/*,.zip,.rar,.7z,application/zip,application/x-zip-compressed,application/x-rar-compressed,application/vnd.rar,application/x-7z-compressed,.pdf,application/pdf" multiple hidden />
            <div class="big">📎</div><b>Dosya seç</b> ya da buraya sürükle<br/><small>Görsel ve video · çoklu seçim</small>
          </label>
          <div class="files" id="filesGrid"></div>
        </div>

        <div class="field"><label for="cNotes">Not (ekip için)</label>
          <textarea class="textarea" id="cNotes" style="min-height:80px" placeholder="Bu paylaşımla ilgili notlar…">${esc(p.notes || "")}</textarea></div>
      </form>
      <div class="drawer-foot" id="composeFoot">
        <button class="btn" data-close-drawer>Vazgeç</button>
        <span class="spacer"></span>
        <button class="btn btn-primary" id="submitBtn" type="submit" form="composeForm">${edit ? "Kaydet" : "Planla"}</button>
      </div>`;
    bindCompose();
  }

  function bindCompose() {
    const form = $("#composeForm");
    const content = $("#cContent");
    const updCount = () => { $("#cCount").textContent = content.value.length + " karakter"; };
    content.addEventListener("input", updCount);
    updCount();

    $("#typeSeg").addEventListener("click", (e) => {
      const b = e.target.closest("[data-type]"); if (!b) return;
      C.type = b.dataset.type;
      $$("#typeSeg button").forEach((x) => x.classList.toggle("on", x === b));
      applyType();
    });
    applyType();

    const planSeg = $("#planSeg");
    if (planSeg) planSeg.addEventListener("click", (e) => {
      const b = e.target.closest("[data-plan]"); if (!b) return;
      C.planMode = b.dataset.plan;
      $$("#planSeg button").forEach((x) => x.classList.toggle("on", x === b));
      if (C.planMode !== "custom") C.dates = [];
      applyPlan();
    });
    ["cStart", "cEnd", "cTime"].forEach((id) => $("#" + id).addEventListener("change", () => { if (C.planMode === "daily") applyPlan(); }));
    $("#addDateBtn").addEventListener("click", () => {
      const date = $("#cDate").value, time = $("#cTime").value;
      if (!date || !time) return toast("Tarih ve saat seç", "error");
      if (C.dates.some((x) => x.date === date && x.time === time)) return toast("Bu tarih zaten listede", "warning");
      C.dates.push({ date, time });
      C.dates.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
      $("#cDate").value = addDays(date, 1);
      renderDates();
    });
    $("#datesList").addEventListener("click", (e) => {
      const b = e.target.closest("[data-rm-date]"); if (!b) return;
      C.dates.splice(Number(b.dataset.rmDate), 1);
      renderDates();
    });
    applyPlan();

    refreshPicker();

    // Dosyalar
    const input = $("#cFiles");
    const dz = $("#dropzone");
    input.addEventListener("change", () => { addFiles(input.files); input.value = ""; });
    ["dragenter", "dragover"].forEach((ev) => dz.addEventListener(ev, (e) => { e.preventDefault(); dz.classList.add("over"); }));
    ["dragleave", "drop"].forEach((ev) => dz.addEventListener(ev, (e) => { e.preventDefault(); dz.classList.remove("over"); }));
    dz.addEventListener("drop", (e) => addFiles(e.dataTransfer.files));
    $("#filesGrid").addEventListener("click", (e) => {
      const b = e.target.closest("[data-rm-file]"); if (!b) return;
      const [kind, idx] = b.dataset.rmFile.split(":");
      if (kind === "new") { const f = C.files.splice(Number(idx), 1)[0]; if (f && f._url) URL.revokeObjectURL(f._url); }
      else C.kept.splice(Number(idx), 1);
      renderFiles();
    });
    renderFiles();

    form.addEventListener("submit", (e) => { e.preventDefault(); submitCompose(); });
    if (!("ontouchstart" in window)) setTimeout(() => { const t = $("#cTitle"); if (t && !t.value) t.focus(); }, 280);
  }

  function applyType() {
    $("#contentField").hidden = C.type === "story";
    $("#storyFields").hidden = C.type === "post";
    updateSelSummary();
  }

  function applyPlan() {
    const m = C.planMode;
    $("#singleDate").hidden = m === "daily";
    $("#dailyRange").hidden = m !== "daily";
    $("#customAdd").hidden = m !== "custom";
    if (m === "daily") {
      const s = $("#cStart").value, e = $("#cEnd").value, t = $("#cTime").value;
      C.dates = [];
      if (s && e && t && s <= e) {
        for (let d = s, i = 0; d <= e && i < 366; d = addDays(d, 1), i++) C.dates.push({ date: d, time: t });
      }
      // Her gün modunda saat alanı görünür kalsın
      $("#singleDate").hidden = false;
      $("#cDate").closest(".field").hidden = true;
    } else {
      $("#cDate").closest(".field").hidden = false;
    }
    renderDates();
  }

  function renderDates() {
    const show = C.planMode !== "single";
    $("#datesWrap").hidden = !show || !C.dates.length;
    $("#datesList").innerHTML = C.dates.map((x, i) => `<span class="date-chip">${esc(fmtDate(x.date, { day: "numeric", month: "short", weekday: "short" }))} ${esc(x.time)}<button type="button" data-rm-date="${i}" aria-label="Kaldır">×</button></span>`).join("");
    updateSubmitLabel();
  }

  function entriesForSubmit() {
    if (C.mode === "edit" || C.planMode === "single") return [{ date: $("#cDate").value, time: $("#cTime").value }];
    return C.dates.slice();
  }

  function updateSubmitLabel() {
    const btn = $("#submitBtn");
    if (!btn || C.mode === "edit") return;
    const n = C.planMode === "single" ? 1 : C.dates.length;
    btn.textContent = n > 1 ? `${n} paylaşım planla` : "Planla";
  }

  // ---------- Hesap seçici ----------
  function refreshPicker() {
    const el = $("#picker");
    if (!el || !C) return;
    const q = el.dataset.q || "";
    const ql = trLower(q);
    const known = new Set(S.cfg.groups.flatMap(keysOfGroup));
    const orphan = Array.from(C.selected).filter((k) => !known.has(k));
    const groupChips = S.cfg.groups.map((g) => {
      const keys = keysOfGroup(g);
      const all = keys.length && keys.every((k) => C.selected.has(k));
      const some = keys.filter((k) => C.selected.has(k)).length;
      return `<button type="button" class="chip${all ? " active" : ""}" data-pick-group="${esc(g.key)}">${esc(g.icon)} ${esc(g.label)}${some && !all ? ` <span class="n">${some}</span>` : ""}</button>`;
    }).join("");
    const list = S.cfg.groups.map((g) => {
      const accs = g.accounts.filter((a) => !ql || trLower(a).includes(ql));
      if (!accs.length) return "";
      return `<div class="pg"><div class="pg-head">${esc(g.icon)} ${esc(g.label)}</div>${accs.map((a) => paRow(a)).join("")}</div>`;
    }).join("");
    const orphanHtml = orphan.length ? `<div class="pg"><div class="pg-head">Listede olmayan (eski) hesaplar</div>${uniq(orphan.map((k) => splitKey(k).name)).map((n) => {
      const ks = orphan.filter((k) => splitKey(k).name === n);
      return `<div class="pa"><div class="pa-name">${esc(n)}</div><div class="pchips">${ks.map((k) => `<button type="button" class="pchip sel on" data-key="${esc(k)}"><span class="ck">✓</span>${platIcon(splitKey(k).platform)}${esc(splitKey(k).platform)}</button>`).join("")}</div></div>`;
    }).join("")}</div>` : "";
    el.innerHTML = `
      <div class="picker-top">
        <label class="search">${svg("filter")}<input type="search" id="pickSearch" placeholder="Hesap ara…" value="${esc(q)}" /></label>
        <button type="button" class="btn btn-sm" data-pick="all">Tümü</button>
        <button type="button" class="btn btn-sm" data-pick="none">Temizle</button>
      </div>
      <div class="picker-groups"><div class="chips">${groupChips}</div></div>
      <div class="picker-list">${list || '<p class="muted" style="padding:10px 2px">Eşleşen hesap yok.</p>'}${orphanHtml}</div>`;
    const ps = $("#pickSearch");
    ps.addEventListener("input", debounce(() => {
      el.dataset.q = ps.value;
      refreshPicker();
      const n = $("#pickSearch"); n.focus(); n.setSelectionRange(n.value.length, n.value.length);
    }, 120));
    updateSelSummary();
  }

  function paRow(a) {
    const keys = keysOfAccount(a);
    const all = keys.length && keys.every((k) => C.selected.has(k));
    return `<div class="pa"><div class="pa-name">${esc(a)}${keys.length > 1 ? `<button type="button" class="all${all ? " on" : ""}" data-pick-acc="${esc(a)}">Tümü</button>` : ""}</div>
      <div class="pchips">${platformsOf(a).map((pl) => { const k = `${a}-${pl}`; return `<button type="button" class="pchip sel${C.selected.has(k) ? " on" : ""}" data-key="${esc(k)}"><span class="ck">✓</span>${platIcon(pl)}${esc(pl)}</button>`; }).join("")}</div></div>`;
  }

  function syncPickerMarks() {
    $$("#picker [data-key]").forEach((b) => b.classList.toggle("on", C.selected.has(b.dataset.key)));
    $$("#picker [data-pick-acc]").forEach((b) => { const ks = keysOfAccount(b.dataset.pickAcc); b.classList.toggle("on", ks.length > 0 && ks.every((k) => C.selected.has(k))); });
    $$("#picker [data-pick-group]").forEach((b) => {
      const g = S.cfg.groups.find((x) => x.key === b.dataset.pickGroup);
      const ks = keysOfGroup(g);
      const some = ks.filter((k) => C.selected.has(k)).length;
      const all = ks.length && some === ks.length;
      b.classList.toggle("active", !!all);
      const n = b.querySelector(".n");
      if (some && !all) { if (n) n.textContent = some; else b.insertAdjacentHTML("beforeend", ` <span class="n">${some}</span>`); }
      else if (n) n.remove();
    });
    updateSelSummary();
  }

  function updateSelSummary() {
    const n = C.selected.size;
    const accs = uniq(Array.from(C.selected).map((k) => splitKey(k).name)).length;
    const el = $("#selSummary");
    if (el) { el.textContent = n ? `${accs} hesap · ${n} platform` : "Hesap seçilmedi"; el.classList.toggle("zero", !n); }
    const sn = $("#sysNote");
    if (sn) { sn.innerHTML = systemNoteHtml(C.selected, C.type); sn.hidden = !sn.innerHTML; }
  }

  function pickerClick(e) {
    const t = e.target;
    const key = t.closest("[data-key]");
    if (key) { const k = key.dataset.key; C.selected.has(k) ? C.selected.delete(k) : C.selected.add(k); return syncPickerMarks(); }
    const acc = t.closest("[data-pick-acc]");
    if (acc) {
      const ks = keysOfAccount(acc.dataset.pickAcc);
      const all = ks.every((k) => C.selected.has(k));
      ks.forEach((k) => (all ? C.selected.delete(k) : C.selected.add(k)));
      return syncPickerMarks();
    }
    const grp = t.closest("[data-pick-group]");
    if (grp) {
      const g = S.cfg.groups.find((x) => x.key === grp.dataset.pickGroup);
      const ks = keysOfGroup(g);
      const all = ks.every((k) => C.selected.has(k));
      ks.forEach((k) => (all ? C.selected.delete(k) : C.selected.add(k)));
      return syncPickerMarks();
    }
    const pk = t.closest("[data-pick]");
    if (pk) {
      if (pk.dataset.pick === "all") S.cfg.groups.forEach((g) => keysOfGroup(g).forEach((k) => C.selected.add(k)));
      else C.selected.clear();
      return refreshPicker();
    }
  }

  // ---------- Dosyalar ----------
  function addFiles(list) {
    const arr = Array.from(list || []).filter((f) => /^(image|video)\//.test(f.type) || /\.(jpe?g|png|gif|webp|heic|avif|mp4|mov|webm|m4v|zip|rar|7z|pdf)$/i.test(f.name));
    if (!arr.length) return toast("Görsel, video, zip/rar/7z veya pdf yükleyebilirsin", "warning");
    arr.forEach((f) => { if (/^image\//.test(f.type)) f._url = URL.createObjectURL(f); C.files.push(f); });
    renderFiles();
  }
  function renderFiles() {
    const kept = C.kept.map((f, i) => {
      const url = `/uploads/${encodeURIComponent(f.fileName)}`;
      return `<div class="file"><div class="file-prev">${fileIsImage(f) ? `<img src="${url}" alt="" loading="lazy" />` : fileIsVideo(f) ? "🎬" : "📄"}</div>
        <div class="file-info"><b title="${esc(f.originalName || f.fileName)}">${esc(f.originalName || f.fileName)}</b><span>Mevcut · ${esc(fmtSize(f.size))}</span></div>
        <button type="button" class="file-x" data-rm-file="kept:${i}" aria-label="Kaldır">×</button></div>`;
    });
    const fresh = C.files.map((f, i) => `<div class="file"><div class="file-prev">${f._url ? `<img src="${f._url}" alt="" />` : /^video\//.test(f.type) ? "🎬" : "📄"}</div>
      <div class="file-info"><b title="${esc(f.name)}">${esc(f.name)}</b><span>Yeni · ${esc(fmtSize(f.size))}</span></div>
      <button type="button" class="file-x" data-rm-file="new:${i}" aria-label="Kaldır">×</button></div>`);
    $("#filesGrid").innerHTML = kept.concat(fresh).join("");
    const total = C.files.reduce((s, f) => s + f.size, 0);
    const n = C.kept.length + C.files.length;
    $("#fileSummary").textContent = n ? `${n} dosya${total ? " · " + fmtSize(total) + " yüklenecek" : ""}` : "";
  }

  // ---------- Gönder ----------
  function submitCompose() {
    const edit = C.mode === "edit";
    const title = $("#cTitle").value.trim();
    let content = C.type === "story" ? "" : $("#cContent").value;
    const storyLink = C.type === "post" ? "" : $("#cLink").value.trim();
    const storyLinkTitle = C.type === "post" ? "" : $("#cLinkTitle").value.trim();
    const notes = $("#cNotes").value;
    const fail = (msg, focus) => { toast(msg, "error", 4000); if (focus) { const f = $(focus); if (f) { f.focus(); f.scrollIntoView({ block: "center", behavior: "smooth" }); } } };

    if (!title) return fail("Başlık zorunlu", "#cTitle");
    if (C.type === "post" && !content.trim()) return fail("Post metni gerekli", "#cContent");
    if (C.type === "combined" && !content.trim() && !storyLink) return fail("Post metni veya story linki gerekli", "#cContent");
    if (!C.selected.size) return fail("En az bir hesap seç", "#picker");
    const entries = entriesForSubmit();
    if (!entries.length) return fail(C.planMode === "daily" ? "Geçerli bir başlangıç/bitiş aralığı seç" : "Listeye en az bir tarih ekle", C.planMode === "daily" ? "#cStart" : "#cDate");
    for (const en of entries) {
      if (!en.date || !en.time) return fail("Tarih ve saat zorunlu", "#cDate");
      if (!edit && minutesUntil(en.date, en.time) < 10) {
        return fail(entries.length > 1 ? `Planlanan tarihlerden biri (${en.date} ${en.time}) en az 10 dakika sonrası olmalı` : "Planlama tarihi en az 10 dakika sonrası olmalı", "#cTime");
      }
    }
    if (!edit && $("#cAi") && $("#cAi").checked && content.trim()) content = content.trim() + AI_NOTE;

    const fd = new FormData();
    fd.append("contentType", C.type);
    fd.append("title", title);
    fd.append("content", content.trim());
    fd.append("notes", notes.trim());
    fd.append("storyLink", storyLink);
    fd.append("storyLinkTitle", storyLinkTitle);
    fd.append("scheduledDate", entries[0].date);
    fd.append("scheduledTime", entries[0].time);
    fd.append("selectedAccounts", JSON.stringify(Array.from(C.selected)));

    if (edit) {
      const p = C.post;
      fd.append("plannerMode", p.plannerMode || "single");
      fd.append("planBatchId", p.planBatchId || "");
      fd.append("planSequence", p.planSequence != null ? String(p.planSequence) : "");
      fd.append("planTotal", p.planTotal != null ? String(p.planTotal) : "");
      fd.append("planGeneratedAt", p.planGeneratedAt || "");
      fd.append("keptExistingFiles", JSON.stringify(C.kept.map((f) => f.fileName)));
    } else {
      const batch = C.planMode !== "single";
      fd.append("plannerMode", batch ? (C.planMode === "daily" ? "daily" : "single") : "single");
      fd.append("planBatchId", batch ? `plan-${Date.now()}-${Math.random().toString(36).slice(2, 8)}` : "");
      fd.append("planSequence", batch ? "1" : "");
      fd.append("planTotal", batch ? String(entries.length) : "");
      fd.append("planGeneratedAt", batch ? new Date().toISOString() : "");
      fd.append("scheduleEntries", JSON.stringify(entries));
    }
    C.files.forEach((f) => fd.append("files", f));

    sendForm(edit ? "PUT" : "POST", edit ? `/api/posts/${encodeURIComponent(C.postId)}` : "/api/posts", fd, entries.length);
  }

  function sendForm(method, url, fd, count) {
    const btn = $("#submitBtn");
    const foot = $("#composeFoot");
    const hasFiles = C.files.length > 0;
    btn.disabled = true;
    btn.textContent = "Kaydediliyor…";
    let prog = null;
    if (hasFiles) {
      prog = document.createElement("div");
      prog.className = "upload-prog";
      prog.innerHTML = `<div class="bar"><i style="width:0%"></i></div><small>Dosyalar yükleniyor… %0</small>`;
      foot.insertBefore(prog, foot.querySelector(".spacer"));
      foot.querySelector(".spacer").hidden = true;
    }
    const started = Date.now();
    const xhr = new XMLHttpRequest();
    xhr.open(method, url);
    xhr.upload.onprogress = (e) => {
      if (!prog || !e.lengthComputable) return;
      const pct = Math.round((e.loaded / e.total) * 100);
      const secs = (Date.now() - started) / 1000;
      const speed = secs > 0 ? e.loaded / secs : 0;
      const remain = speed > 0 ? Math.max(0, Math.round((e.total - e.loaded) / speed)) : 0;
      prog.querySelector("i").style.width = pct + "%";
      prog.querySelector("small").textContent = pct < 100 ? `Yükleniyor %${pct} · ${fmtSize(speed)}/sn · ~${remain} sn` : "İşleniyor…";
    };
    const done = () => {
      btn.disabled = false;
      btn.textContent = C && C.mode === "edit" ? "Kaydet" : "Planla";
      updateSubmitLabel();
      if (prog) { prog.remove(); const sp = foot.querySelector(".spacer"); if (sp) sp.hidden = false; }
    };
    xhr.onload = () => {
      let r = null;
      try { r = JSON.parse(xhr.responseText); } catch (_) {}
      if (xhr.status === 401) { location.href = "/login.html"; return; }
      if (xhr.status >= 200 && xhr.status < 300 && r && r.success) {
        const wasEdit = C.mode === "edit";
        const id = C.postId;
        if (editBeat) { clearInterval(editBeat); editBeat = null; sendEditing(id, false); }
        C.files.forEach((f) => f._url && URL.revokeObjectURL(f._url));
        beep(wasEdit ? "ok" : "new");
        toast(wasEdit ? "Paylaşım güncellendi" : count > 1 ? `${count} paylaşım planlandı 🎉` : "Paylaşım planlandı 🎉", "success", 3500);
        loadPosts().then(() => {
          if (wasEdit) { C = null; S.drawer = { kind: "detail", id }; renderDetail(); startViewing(id); }
        });
        if (!wasEdit) {
          closeConfirmed = true;
          closeDrawer();
          const first = r.post;
          if (first && S.view !== "overview") {
            const t = ist().date;
            if (S.view === "posts" && first.scheduledDate !== t && S.f.range === "today") S.f.range = "upcoming";
          }
        }
      } else {
        done();
        toast((r && r.message) || `Sunucu hatası (${xhr.status})`, "error", 5000);
      }
    };
    xhr.onerror = () => { done(); toast("Bağlantı hatası. İnternetini kontrol edip tekrar dene.", "error", 5000); };
    xhr.send(fd);
  }

  // ---------------------------------------------------------------------------
  // Modal / onay / menü / holding
  // ---------------------------------------------------------------------------
  async function backToDetail() {
    if (composeDirty() && !(await confirmBox("Değişiklikler kaybolsun mu?", "Kaydedilmemiş bilgiler silinecek.", "Vazgeç ve dön"))) return;
    const id = C && C.postId;
    leaveDrawerState(); C = null;
    S.drawer = { kind: "detail", id }; renderDetail(); startViewing(id);
  }

  let modalResolve = null;
  function openModal(html, wide) {
    const m = $("#modal");
    m.className = "modal" + (wide ? " wide" : "");
    m.innerHTML = html;
    $("#modalWrap").classList.add("open");
  }
  function closeModal(val) {
    $("#modalWrap").classList.remove("open");
    if (modalResolve) { const r = modalResolve; modalResolve = null; r(!!val); }
  }
  function confirmBox(title, text, okLabel) {
    return new Promise((resolve) => {
      openModal(`<div class="modal-head"><h3>${esc(title)}</h3></div>
        <div class="modal-body"><p style="margin:0;color:var(--text-2)">${esc(text)}</p></div>
        <div class="modal-foot"><button class="btn" data-close-modal>Vazgeç</button><button class="btn btn-confirm" data-confirm>${esc(okLabel || "Tamam")}</button></div>`);
      modalResolve = resolve;
    });
  }

  function openMenu() {
    const dark = document.documentElement.dataset.theme === "dark";
    openModal(`
      <div class="modal-head"><h3>Menü</h3><button class="btn btn-ghost btn-icon btn-sm" data-close-modal>${svg("close")}</button></div>
      <div class="menu-list">
        <button class="nav-item" data-view="accounts">${svg("users")}Hesaplar</button>
        <button class="nav-item" data-view="comments">${svg("commentOff")}Yorum Kapatma${commentOffAccounts().length ? `<span class="count">${commentOffAccounts().length}</span>` : ""}</button>
        <button class="nav-item" data-action="holding">${svg("check")}Holding Kontrol Listesi</button>
        <hr/>
        <label class="nav-item">${svg("bell")}Geciken uyarısı<span class="switch"><input type="checkbox" id="lateToggleM" ${lateEnabled() ? "checked" : ""}/><i></i></span></label>
        <button class="nav-item" data-action="theme">${svg(dark ? "sun" : "moon")}${dark ? "Açık tema" : "Koyu tema"}</button>
        <hr/>
        ${LINKS.map((l) => `<a class="nav-item" href="${l.href}" target="_blank" rel="noopener">${svg("ext")}${esc(l.label)}</a>`).join("")}
        <a class="nav-item" href="/logout" style="color:var(--danger)">${svg("logout")}Çıkış yap${S.me ? ` <span class="ext">${esc(S.me)}</span>` : ""}</a>
      </div>`);
    $("#lateToggleM").addEventListener("change", (e) => setLateEnabled(e.target.checked));
  }

  function openHolding(tab) {
    tab = tab || "post";
    openModal(`
      <div class="modal-head"><h3>🏢 Holding Paylaşımı Kontrol Listesi</h3><button class="btn btn-ghost btn-icon btn-sm" data-close-modal>${svg("close")}</button></div>
      <div class="modal-body">
        <div class="chips scroll">${Object.entries(HOLDING_TABS).map(([k, l]) => `<button class="chip${k === tab ? " active" : ""}" data-holding-tab="${k}">${l}</button>`).join("")}</div>
        <ul class="checklist">${(HOLDING_QUESTIONS[tab] || []).map((q, i) => `<li><label><input type="checkbox" data-hq="${i}" />${esc(q)}</label></li>`).join("")}</ul>
      </div>
      <div class="modal-foot"><span class="muted" id="hqCount" style="margin-right:auto;align-self:center">0/${(HOLDING_QUESTIONS[tab] || []).length}</span><button class="btn" data-holding-tab="${tab}">Temizle</button><button class="btn btn-primary" data-close-modal>Kapat</button></div>`, true);
    $("#modal").addEventListener("change", holdingChange);
  }
  function holdingChange(e) {
    const cb = e.target.closest("[data-hq]");
    if (!cb) return;
    cb.closest("label").classList.toggle("done", cb.checked);
    const all = $$("#modal [data-hq]");
    $("#hqCount").textContent = `${all.filter((x) => x.checked).length}/${all.length}`;
  }

  function toggleTheme() {
    const dark = document.documentElement.dataset.theme !== "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("theme", dark ? "dark" : "light");
    $$('meta[name="theme-color"]').forEach((m) => { m.setAttribute("content", dark ? "#0b0e14" : "#f5f6fa"); m.removeAttribute("media"); });
    renderNav();
    if ($("#modalWrap").classList.contains("open") && $("#lateToggleM")) openMenu();
  }

  function setLateEnabled(on) {
    localStorage.setItem("lateWarningEnabled", on ? "true" : "false");
    $("#lateToggle").checked = on;
    const m = $("#lateToggleM"); if (m) m.checked = on;
    ensureAudio();
    computeLate();
    toast(on ? "Geciken paylaşım uyarısı açık" : "Geciken paylaşım uyarısı kapalı", "info", 1800);
  }

  function focusLate() {
    if (!S.late.length) return;
    const id = S.late[S.lateIdx % S.late.length];
    S.lateIdx++;
    openDrawer("detail", id);
  }

  // ---------------------------------------------------------------------------
  // Olay bağlama (tek noktadan, delegasyon)
  // ---------------------------------------------------------------------------
  document.addEventListener("click", (e) => {
    const t = e.target;
    const a = (sel) => t.closest(sel);
    let el;

    // Modal içi
    if ((el = a("[data-close-modal]"))) { e.preventDefault(); return closeModal(false); }
    if ((el = a("[data-confirm]"))) return closeModal(true);
    if (t.id === "modalWrap") return closeModal(false);
    if ((el = a("[data-holding-tab]"))) return openHolding(el.dataset.holdingTab);

    // Drawer
    if ((el = a("[data-close-drawer]"))) { e.preventDefault(); return requestClose(); }
    if (t.id === "scrim") return requestClose();
    if ((el = a("[data-back-detail]"))) {
      backToDetail();
      return;
    }
    if ((el = a("#picker")) && C) { pickerClick(e); if (!a("[data-action]")) return; }
    if ((el = a("[data-set-status]"))) return setStatus(S.drawer.id, el.dataset.setStatus);
    if ((el = a("[data-complete]"))) {
      const p = S.byId.get(S.drawer.id);
      return setComplete(S.drawer.id, [el.dataset.complete], !p.completedAccounts.includes(el.dataset.complete));
    }
    if ((el = a("[data-complete-all]"))) {
      const p = S.byId.get(S.drawer.id);
      const keys = p.selectedAccounts.filter((k) => splitKey(k).name === el.dataset.completeAll);
      const all = keys.every((k) => p.completedAccounts.includes(k));
      return setComplete(S.drawer.id, keys.filter((k) => all || !p.completedAccounts.includes(k)), !all);
    }
    if ((el = a("[data-copy]"))) { const p = S.byId.get(S.drawer.id); return copyText(p[el.dataset.copy] || ""); }
    if ((el = a("[data-edit]"))) return openCompose(el.dataset.edit);
    if ((el = a("[data-delete-series]"))) return deleteSeries(el.dataset.deleteSeries);
    if ((el = a("[data-delete]"))) return deletePost(el.dataset.delete);

    // Liste / kartlar
    if ((el = a("[data-open]"))) {
      if (S.drawer && S.drawer.kind === "detail") { leaveDrawerState(); S.drawer = { kind: "detail", id: String(el.dataset.open) }; renderDetail(); startViewing(S.drawer.id); return; }
      if ($("#modalWrap").classList.contains("open")) closeModal(false);
      return openDrawer("detail", el.dataset.open);
    }
    if ((el = a("[data-view]"))) { if ($("#modalWrap").classList.contains("open")) closeModal(false); return setView(el.dataset.view); }
    if ((el = a("[data-goto]"))) {
      const g = el.dataset.goto;
      if (g === "late") return gotoPosts("today", { status: "late" });
      return gotoPosts(g);
    }
    if ((el = a("[data-range]"))) { S.f.range = el.dataset.range; S.f.date = ""; S.limit = CHUNK; return renderPosts(); }
    if ((el = a("[data-status-f]"))) { S.f.status = el.dataset.statusF; S.limit = CHUNK; return renderPosts(); }
    if ((el = a("[data-cal]"))) {
      const n = Number(el.dataset.cal);
      if (!n) S.cal = ist().date.slice(0, 7);
      else { const [y, m] = S.cal.split("-").map(Number); const d = new Date(Date.UTC(y, m - 1 + n, 1)); S.cal = d.toISOString().slice(0, 7); }
      return renderCalendar();
    }
    if ((el = a("[data-day]"))) return gotoPosts("date", { date: el.dataset.day });

    // Hesaplar

    // Geciken
    if ((el = a("[data-late]"))) {
      const k = el.dataset.late;
      if (k === "next") return focusLate();
      if (k === "mute") { S.mutedLateKey = S.mutedLateKey === S.late.join(",") ? "" : S.late.join(","); return renderLateBar(); }
    }

    // Genel aksiyonlar
    if ((el = a("[data-action]"))) {
      const act = el.dataset.action;
      if ($("#modalWrap").classList.contains("open")) closeModal(false);
      switch (act) {
        case "compose": return openCompose();
        case "menu": return openMenu();
        case "holding": return openHolding("post");
        case "theme": return toggleTheme();
        case "more": return appendMore();
        case "toggle-filters": S.filtersOpen = !S.filtersOpen; return renderPosts();
      }
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.matches && e.target.matches(".post-row")) { e.target.click(); return; }
    if (e.key === "Escape") {
      if ($("#modalWrap").classList.contains("open")) return closeModal(false);
      if (S.drawer) return requestClose();
    }
    const typing = /INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || "");
    if (!typing && !S.drawer && !e.metaKey && !e.ctrlKey && !e.altKey) {
      if (e.key === "n") { e.preventDefault(); openCompose(); }
      if (e.key === "/") { e.preventDefault(); $("#searchInput").focus(); }
    }
  });

  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.id === "rangeDate") { S.f.range = t.value ? "date" : "today"; S.f.date = t.value; S.limit = CHUNK; renderPosts(); }
    if (t.id === "fType") { S.f.type = t.value; renderPosts(); }
    if (t.id === "fMode") { S.f.mode = t.value; renderPosts(); }
    if (t.id === "lateToggle") setLateEnabled(t.checked);
  });

  document.addEventListener("input", (e) => {
    if (e.target.id === "accSearch") {
      S.accQuery = e.target.value;
      const pos = e.target.selectionStart;
      renderAccounts();
      const n = $("#accSearch"); n.focus(); try { n.setSelectionRange(pos, pos); } catch (_) {}
    }
  });

  const onSearch = debounce((v) => {
    const had = !!S.f.q;
    S.f.q = v;
    S.limit = CHUNK;
    if (v && !had && S.f.range !== "all") S.f.range = "all";
    if (!v && had && S.f.range === "all") S.f.range = "today";
    if (S.view !== "posts") setView("posts", { keepScroll: true }); else renderPosts();
  }, 160);
  $("#searchInput").addEventListener("input", (e) => onSearch(e.target.value));

  window.addEventListener("popstate", () => {
    if (!S.drawer) return;
    if (!closeConfirmed && composeDirty()) {
      // Geri tuşu: kaydedilmemiş form varsa önce sor
      history.pushState({ drawer: 1 }, "", location.href);
      requestClose();
      return;
    }
    closeDrawer(true);
  });
  window.addEventListener("scroll", () => $("#topbar").classList.toggle("scrolled", window.scrollY > 4), { passive: true });
  // Gün başlıkları üst çubuğun hemen altında yapışsın (mobilde üst çubuk yüksekliği değişken)
  const syncTopbarH = () => document.documentElement.style.setProperty("--topbar-sticky", $("#topbar").offsetHeight + "px");
  window.addEventListener("resize", debounce(syncTopbarH, 120), { passive: true });
  syncTopbarH();
  window.addEventListener("beforeunload", () => {
    if (S.drawer && S.drawer.id) {
      const body = (o) => new Blob([JSON.stringify(o)], { type: "application/json" });
      try {
        navigator.sendBeacon(`/api/posts/${encodeURIComponent(S.drawer.id)}/viewing`, body({ clientId, isViewing: false }));
        if (C && C.postId) navigator.sendBeacon(`/api/posts/${encodeURIComponent(C.postId)}/editing`, body({ clientId, isEditing: false }));
      } catch (_) {}
    }
  });

  // ---------------------------------------------------------------------------
  // Gerçek zamanlı senkron + yedek yoklama
  // ---------------------------------------------------------------------------
  let lastUpdate = 0;
  let sockLive = false;
  function applyLocks(d) {
    if (!d) return;
    const edits = d.activeEdits || {}, views = d.activeViews || {};
    const changed = JSON.stringify(edits) !== JSON.stringify(S.edits) || JSON.stringify(views) !== JSON.stringify(S.views);
    S.edits = edits;
    S.views = views;
    if (changed && S.loaded && S.view !== "accounts") renderView();
  }
  function initSocket() {
    if (typeof io === "undefined") return;
    try {
      const sock = io({ transports: ["websocket", "polling"] });
      sock.on("connect", () => { sockLive = true; });
      sock.on("disconnect", () => { sockLive = false; });
      sock.on("postsUpdated", (d) => {
        const lu = d && d.lastUpdate;
        // Bağlanınca gelen ilk bildirim zaten sahip olduğumuz veriyse tekrar çekme
        if (lu && lu === lastUpdate) return;
        if (lu) lastUpdate = lu;
        reloadPosts();
      });
      sock.on("locksUpdated", applyLocks);
      sock.on("notification", (n) => { if (n && n.message) { toast("⏰ " + n.message, "warning", 7000); beep("note"); } });
    } catch (e) { console.warn("Socket.IO bağlanamadı", e); }
  }

  // Yedek yoklama: soket bağlıyken seyrek (20 sn), koparsa sık (5 sn); sekme arka plandaysa hiç.
  async function poll() {
    if (document.hidden) return;
    try {
      const r = await api("/api/last-update");
      if (!r) return;
      applyLocks(r);
      if (r.lastUpdate && lastUpdate && r.lastUpdate !== lastUpdate) reloadPosts();
      if (r.lastUpdate) lastUpdate = r.lastUpdate;
    } catch (_) {}
  }
  let pollTimer = null;
  function schedulePoll() {
    clearTimeout(pollTimer);
    pollTimer = setTimeout(async () => { await poll(); schedulePoll(); }, sockLive ? 20000 : 5000);
  }

  // ---------------------------------------------------------------------------
  // Başlat
  // ---------------------------------------------------------------------------
  async function init() {
    $("#lateToggle").checked = lateEnabled();
    const hash = (location.hash || "").replace("#", "");
    S.view = VIEWS.some((v) => v.key === hash) ? hash : "overview";
    renderNav();
    setView(S.view, { keepHash: true });

    // Hızlı açılış: hesap listesi yerleşik, paylaşımlar ve kullanıcı bilgisi aynı anda istenir;
    // telefonda saklı son liste varsa sunucu yanıtı beklenmeden hemen gösterilir.
    await loadAccounts();
    const meP = api("/api/me").catch(() => null);
    const postsP = loadPosts(true);
    initSocket();
    if (!S.loaded) showCachedPosts();
    const me = await meP;
    if (me && me.success) {
      S.me = me.username;
      S.isKut = me.username === "kut";
      $("#userName").textContent = me.username;
      $("#userAvatar").textContent = (me.username || "?").slice(0, 2);
      if (S.loaded) renderView();
    }
    await postsP;
    setView(S.view, { keepHash: true });
    poll();
    schedulePoll();
    setInterval(() => { computeLate(); if (S.view === "overview" || S.view === "comments") renderView(); }, 30000);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) { loadPosts(); poll(); } });
  }

  // Çıkışta telefonda saklanan listeyi sil
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest('a[href="/logout"]');
    if (a) { try { localStorage.removeItem(POSTS_CACHE_KEY); } catch (_) {} }
  }, true);

  init();
})();
