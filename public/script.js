// Hesap grupları ve platform bilgileri
const accountGroups = {
  ana: ["Özdilek Holding", "ÖzdilekPark"],
  avm: [
    "ÖzdilekPark",
    "Özdilek İzmir",
    "Özdilek Eskişehir",
    "Özdilek Afyonkarahisar (Özdilek Afyon AVM)",
    "Özdilek Yalova",
    "Özdilek Kocaeli",
    "Özdilek Bolu",
    "Özdilek Bursa",
  ],
  park: [
    "ÖzdilekPark Bursa Geçit",
    "ÖzdilekPark Bursa Nilüfer",
    "ÖzdilekPark Antalya",
    "ÖzdilekPark İstanbul",
    "ÖzdilekPark Manisa Turgutlu",
    "ÖzdilekPark Uşak",
    "ÖzdilekPark Düzce",
    "Wyndham Grand İstanbul Levent Hotel & Conference Center",
    "Wyndham Grand İzmir Özdilek Thermal & Spa",
  ],
  konsept: [
    "Cinetime",
    "Safahat Lokantası",
    "Kafe Safahat",
    "Game Factory",
    "Game Machine Bowling (Game Machine)",
    "We You They",
    "Sütfest (Sütfest Dondurma)",
    "First Company",
    "Carême Restaurant İzmir",
    "Carême Restaurant İstanbul",
    "Qualitasspa Levent İstanbul",
    "Qualitasspa İzmir",
    "Qualitasspa Eskişehir",
    "AFunfair (Funfair)",
    "Özdilekteyim",
    "Safahat Döner",
    "Özdilek Lokum",
    "Safahat Bowl",
    "Gusto Plus Market",
    "Vertice Restaurant",
    "Partly Cloudy Cafe",
    "Crony Pet",
    "SafahatRoll",
  ],
  markalar: [
    "Cottons& Clouds",
    "Özdilekevtekstili (Özdilek Ev Tekstili)",
    "Özdilek Fırsatları",
    "Sadem",
    "Finesuits",
    "Shefame",
    "Lavandi",
    "Özdilek Vakfı",
    "Orange İnşaat",
    "Orange City Balat",
    "River Plaza (River Plaza İstanbul)",
    "Özlü Sigorta",
    "Tabiat Tarım",
    "My Auto",
    "Özdilek Lokum",
    "Travelzone",
    "FishGate",
    "FlowerRange",
    "CrewUp",
    "Floretta",
    "Nev Ev Tekstili",
  ],
  test: ["testhesap_ozoz", "test_ozd_01", "test_ozd_02", "testhesapyeni"],
};

// Her hesabın sahip olduğu platformlar
const accountPlatforms = {
  // Ana Hesaplar
  "Özdilek Holding": ["Facebook", "Instagram", "Twitter", "LinkedIn", "Threads"],
  ÖzdilekPark: ["Facebook", "Instagram", "Twitter", "Threads", "TikTok"],

  // AVM Grubu
  "ÖzdilekPark Bursa Nilüfer": ["Facebook", "Instagram", "Twitter"],
  "ÖzdilekPark Antalya": ["Facebook", "Instagram", "Twitter"],
  "ÖzdilekPark İstanbul": ["Facebook", "Instagram", "Twitter"],
  "ÖzdilekPark Bursa Geçit": [
    "Facebook",
    "Instagram",
    "Twitter",
  ],
  "Özdilek İzmir": ["Facebook", "Instagram", "Twitter"],
  "Özdilek Eskişehir": ["Facebook", "Instagram", "Twitter"],
  "Özdilek Afyonkarahisar (Özdilek Afyon AVM)": [
    "Facebook",
    "Instagram",
    "Twitter",
  ],
  "Özdilek Yalova": ["Facebook", "Instagram", "Twitter"],
  "Özdilek Kocaeli": ["Facebook", "Instagram", "Twitter"],
  "Özdilek Bolu": ["Facebook", "Instagram", "Twitter"],
  "ÖzdilekPark Manisa Turgutlu": ["Facebook", "Instagram", "Twitter"],
  "ÖzdilekPark Uşak": ["Facebook", "Instagram", "Twitter"],
  "Özdilek Bursa": ["Facebook", "Instagram", "Twitter"],

  // Park/Otel Grubu
  "ÖzdilekPark Düzce": ["Facebook", "Instagram", "Twitter"],
  "Wyndham Grand İstanbul Levent Hotel & Conference Center": [
    "Facebook",
    "Instagram",
    "LinkedIn",
    "Twitter",
  ],
  "Wyndham Grand İzmir Özdilek Thermal & Spa": [
    "Facebook",
    "Instagram",
    "LinkedIn",
    "Twitter",
  ],

  // Konsept Grubu
  Cinetime: ["Facebook", "Instagram", "Twitter"],
  "Safahat Lokantası": ["Facebook", "Instagram", "Twitter"],
  "Kafe Safahat": ["Facebook", "Instagram", "Twitter"],
  "Game Factory": ["Facebook", "Instagram"],
  "Game Machine Bowling (Game Machine)": ["Facebook", "Instagram"],
  "We You They": ["Facebook", "Instagram", "Twitter"],
  "Sütfest (Sütfest Dondurma)": ["Facebook", "Instagram", "Twitter"],
  "First Company": ["Facebook", "Instagram"],
  "Carême Restaurant İzmir": ["Instagram", "Facebook", "Twitter"],
  "Carême Restaurant İstanbul": ["Facebook", "Instagram", "Twitter"],
  "Qualitasspa Levent İstanbul": ["Facebook", "Instagram", "Twitter"],
  "Qualitasspa İzmir": ["Facebook", "Instagram", "Twitter"],
  "Qualitasspa Eskişehir": ["Facebook", "Instagram", "Twitter"],
  "AFunfair (Funfair)": ["Facebook", "Instagram"],
  Özdilekteyim: ["Facebook", "Instagram", "Twitter", "TikTok"],
  "Safahat Döner": ["Facebook", "Instagram", "Twitter"],
  "Safahat Bowl": ["Facebook", "Instagram", "Twitter"],
  "Gusto Plus Market": ["Facebook", "Instagram", "Twitter"],
  "Vertice Restaurant": ["Facebook", "Instagram", "Twitter"],
  "Partly Cloudy Cafe": ["Facebook", "Instagram", "Twitter"],
  "Crony Pet": ["Facebook", "Instagram", "Twitter"],
  "SafahatRoll": ["Facebook", "Instagram", "Twitter"],

  // Markalar Grubu
  "Cottons& Clouds": ["Facebook", "Instagram", "Twitter", "LinkedIn", "Pinterest"],
  "Özdilekevtekstili (Özdilek Ev Tekstili)": [
    "Facebook",
    "Instagram",
    "Twitter",
    "Pinterest",
    "Threads",
    "TikTok",
  ],
  "Özdilek Fırsatları": ["Facebook", "Instagram", "Threads", "TikTok"],
  Sadem: ["Facebook", "Instagram", "Twitter", "Pinterest"],
  Finesuits: ["Facebook", "Instagram"],
  Shefame: ["Facebook", "Instagram"],
  Lavandi: ["Facebook", "Instagram"],
  "Özdilek Vakfı": ["Facebook", "Instagram", "Twitter"],
  "Orange İnşaat": ["Facebook", "Instagram", "Twitter"],
  "Orange City Balat": ["Facebook", "Instagram", "Twitter"],
  "River Plaza (River Plaza İstanbul)": ["Facebook"],
  "Özlü Sigorta": ["Facebook", "Instagram", "Twitter"],
  "Tabiat Tarım": ["Facebook", "Instagram", "Twitter"],
  "My Auto": ["Facebook", "Instagram"],
  "Özdilek Lokum": ["Facebook", "Instagram"],
  Travelzone: ["Facebook", "Instagram", "Twitter"],
  FishGate: ["Facebook", "Instagram", "Twitter"],
  FlowerRange: ["Facebook", "Instagram", "Twitter"],
  CrewUp: ["Facebook", "Instagram", "Twitter", "LinkedIn"],
  Floretta: ["Facebook", "Instagram", "Twitter", "Pinterest"],
  "Nev Ev Tekstili": ["Facebook", "Instagram", "Twitter"],

  // Test Hesapları
  testhesap_ozoz: ["Facebook", "Instagram", "Twitter"],
  test_ozd_01: ["Facebook", "Instagram", "Twitter"],
  test_ozd_02: ["Facebook", "Instagram", "Twitter"],
  testhesapyeni: ["Facebook", "Instagram", "Twitter"],
};

const platforms = ["Instagram", "Facebook", "Twitter", "LinkedIn", "Pinterest", "Threads", "TikTok"];

// Sadece bu hesapların YouTube'u var (şu an için boş, gerektiğinde eklenebilir)
const accountsWithYoutube = [];

// Hesapları gruba göre getir
function getAccountsByGroup(groupKey) {
  return accountGroups[groupKey] || [];
}

let selectedAccounts = [];

// Bu platformlardan biri seçiliyse paylaşımda otomatik "Sistem Notu" gösterilir (yeni arayüzle aynı).
// Veritabanına yazılmaz, paylaşım notuna karışmaz; seçili hesaplardan hesaplanır.
const COMMENT_OFF_PLATFORMS = ["Facebook", "LinkedIn"]; // X yok: yorumları otomatik kapanıyor

function systemNoteHtml(keys, contentType) {
  if (contentType === "story") return ""; // Story'lerde yorum yok
  const used = new Set(
    (keys || []).map((key) => String(key).slice(String(key).lastIndexOf("-") + 1))
  );
  const names = COMMENT_OFF_PLATFORMS.filter((pl) => used.has(pl));
  if (!names.length) return "";
  const text =
    names.length > 1
      ? `${names.slice(0, -1).join(", ")} ve ${names[names.length - 1]}`
      : names[0];
  return `<div class="system-note">
    <span class="system-note-title">🔔 Sistem Notu</span>
    <strong>Yorumlar kapatılacak, unutmayınız!</strong>
    <div>${text} paylaşımında yorumları kapatın.</div>
  </div>`;
}

// Düzenleme formunda hesap seçimi değiştikçe sistem notunu tazele
function updateEditSystemNote(postId) {
  const box = document.getElementById(`edit-system-note-${postId}`);
  const form = box && box.closest("form");
  if (!form) return;
  box.innerHTML = systemNoteHtml(
    Array.from(
      form.querySelectorAll('input[name="selectedAccounts"]:checked')
    ).map((cb) => cb.value),
    form.querySelector('input[name="contentType"]:checked')?.value
  );
}

// Yeni paylaşım formundaki sistem notunu tazele
function updateSystemNote() {
  const box = document.getElementById("systemNote");
  if (!box) return;
  box.innerHTML = systemNoteHtml(
    selectedAccounts,
    document.querySelector('#postForm input[name="contentType"]:checked')?.value
  );
}

// Sayfalama değişkenleri
let currentPage = 1;
const postsPerPage = 10;
let totalPages = 1;
let allPosts = [];

// Yeni: Aktif düzenlemede olan gönderiyi takip eden değişken
let currentEditPostId = null;
// Yeni: Açık (expanded) durumda kalan kartları tutan Set
const expandedPostIds = new Set();

// Benzersiz istemci kimliği (diğer sekme/kullanıcılardan ayırt etmek için)
const clientId = Math.random().toString(36).substring(2) + Date.now().toString();
let editHeartbeatInterval = null;

// Planlama modülü durumu
const schedulePlannerState = {
  mode: "single",
  plannedDates: [],
};

// Varsayılan tarihi ayarla
function setDefaultDate() {
  const scheduledDate = document.getElementById("scheduledDate");
  if (scheduledDate) {
    const today = formatDateForInput(new Date());
    scheduledDate.value = today;
    console.log(`Varsayılan tarih ayarlandı: ${today}`);
  }
}

// Sayfa yüklendiğinde
document.addEventListener("DOMContentLoaded", async function () {

  console.log("Başlatılıyor...");

  // Elementlerin varlığını kontrol et
  const requiredElements = [
    "anaAccounts",
    "avmAccounts",
    "parkAccounts",
    "konseptAccounts",
    "markalarAccounts",
    "testAccounts",
  ];
  let allElementsExist = true;

  requiredElements.forEach((id) => {
    const element = document.getElementById(id);
    if (!element) {
      console.error(`Element bulunamadı: ${id}`);
      allElementsExist = false;
    } else {
      console.log(`Element bulundu: ${id}`);
    }
  });

  if (allElementsExist) {
    setDefaultDate(); // Varsayılan tarihi ayarla
    await loadSharedAccountConfig(); // Yeni arayüzde eklenen hesap/platformlar (Pinterest, Threads, TikTok...)
    initializeAccountSelection();

    // Sistemi ilk açışta bugünün paylaşımları gözüksün
    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
      searchInput.dataset.filter = "today";
    }
    const todayFilterBtn = document.getElementById("todayFilterBtn");
    if (todayFilterBtn) {
      todayFilterBtn.classList.add("active");
    }

    loadPosts();
    setupEventListeners();
    initializeDarkMode(); // Dark mode başlat
    initializeHoldingChecklist(); // Holding Checklist'i başlat
    initializeCommentOff(); // Yorum kapatma listesini başlat
    initializeLateWarning(); // Geç kalmış paylaşım uyarısını başlat
    initRealtimeSync(); // Anlık gerçek zamanlı güncellemeleri başlat

    // Content type filter'da "Tümü" butonunu varsayılan olarak aktif yap
    const allFilterBtn = document.querySelector(
      '.content-type-filter button[data-filter="all"]'
    );
    if (allFilterBtn) {
      allFilterBtn.classList.add("active");
    }

    console.log("Başlatma tamamlandı");
  } else {
    console.error("Gerekli HTML elementleri bulunamadı!");
    showMessage("Sayfa yüklenirken hata oluştu!", "error");
  }
});

// Yeni arayüzün "Hesaplar" ekranında yapılan değişiklikleri (yeni platformlar, yeni hesaplar)
// eski arayüze de yansıtır. Liste sunucuda (data/accounts.json) ya da tarayıcıda saklanır.
// Hiçbiri yoksa eski sabit liste olduğu gibi kullanılır.
async function loadSharedAccountConfig() {
  // Hesap listesi sabit ve herkes için aynı (script.js içindeki liste). Tarayıcıda saklanan eski
  // düzenlemeler artık kullanılmıyor; paylaşımlar "Hesap-Platform" adıyla eşleştiği için liste değişmemeli.
  try { localStorage.removeItem("accountsConfig"); } catch (_) {}
}

let appSocket = null;
function initRealtimeSync() {
  if (typeof io !== "undefined") {
    try {
      appSocket = io();
      console.log("⚡ Real-time Socket.IO bağlantısı kuruldu.");
      
      appSocket.on("postsUpdated", (data) => {
        console.log("⚡ [Realtime] Anlık paylaşım güncellemesi alındı:", data);
        if (data && data.lastUpdate) {
          lastKnownUpdate = data.lastUpdate;
        }
        loadPosts({ skipIfUnchanged: true });
        refreshCommentOffIfOpen();
      });
    } catch (err) {
      console.error("Socket.IO başlatılırken hata:", err);
    }
  } else {
    console.warn("Socket.IO kütüphanesi bulunamadı, varsayılan mod aktif.");
  }
}

// Event listeners
function setupEventListeners() {
  console.log("Event listener'lar kuruluyor...");

  // Late Warning toggle change
  const lateWarningToggle = document.getElementById("lateWarningToggle");
  if (lateWarningToggle) {
    lateWarningToggle.addEventListener("change", function() {
      const isChecked = this.checked;
      localStorage.setItem("lateWarningEnabled", isChecked ? "true" : "false");
      checkLatePosts();
      console.log("Late warning toggled:", isChecked);
    });
  }

  // Form submit
  const form = document.getElementById("postForm");
  if (form) {
    form.addEventListener("submit", handleFormSubmit);
    console.log("Form submit listener eklendi");
  }

  // Dosya seçimi
  const fileInput = document.getElementById("fileInput");
  if (fileInput) {
    fileInput.addEventListener("change", handleFileSelect);
    console.log("File input listener eklendi");
  }

  const filePreview = document.getElementById("filePreview");
  if (filePreview && !filePreview.dataset.listenerAttached) {
    filePreview.addEventListener("click", (event) => {
      const removeBtn = event.target.closest(".file-remove-btn");
      if (removeBtn) {
        const index = Number(removeBtn.dataset.index);
        removeSelectedFile(index);
        return;
      }
      const clearBtn = event.target.closest(".clear-all-files-btn");
      if (clearBtn) {
        clearAllSelectedFiles();
        return;
      }
    });
    filePreview.dataset.listenerAttached = "true";
  }

  // Export butonu
  const exportBtn = document.getElementById("exportBtn");
  if (exportBtn) {
    exportBtn.addEventListener("click", exportData);
    console.log("Export button listener eklendi");
  }

  // Content type radio buttons
  const contentTypeRadios = document.querySelectorAll(
    'input[name="contentType"]'
  );
  contentTypeRadios.forEach((radio) => {
    radio.addEventListener("change", handleContentTypeChange);
  });
  console.log("Content type listeners eklendi");

  // Window resize için event listener
  window.addEventListener("resize", function () {
    clearTimeout(window.resizeTimeout);
    window.resizeTimeout = setTimeout(function () {
      // Sayfa yeniden render et
      if (allPosts.length > 0) {
        renderCurrentPagePosts();
      }
    }, 250);
  });
  console.log("Window resize listener eklendi");

  // Arama ve filtreleme
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    // Her tuşta değil, yazmayı bırakınca ara (sunucuya istek yağmurunu önler)
    let searchTimer = null;
    searchInput.addEventListener("input", () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => loadPosts(), 300);
    });
  }

  const todayFilterBtn = document.getElementById("todayFilterBtn");
  if (todayFilterBtn) {
    todayFilterBtn.addEventListener("click", () => {
      const searchInput = document.getElementById("searchInput");
      if (searchInput.dataset.filter === "today") {
        searchInput.dataset.filter = "";
        todayFilterBtn.classList.remove("active");
      } else {
        searchInput.dataset.filter = "today";
        todayFilterBtn.classList.add("active");
      }
      loadPosts();
    });
  }

  // Content type filter butonları
  const contentTypeFilterBtns = document.querySelectorAll(
    ".content-type-filter button"
  );
  
  // Varsayılan olarak Tümü butonunu aktif yapalım (sayfa ilk yüklendiğinde)
  const allBtn = Array.from(contentTypeFilterBtns).find(b => b.dataset.filter === "all");
  if (allBtn && !Array.from(contentTypeFilterBtns).some(b => b.classList.contains("active"))) {
    allBtn.classList.add("active");
  }

  contentTypeFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      if (filter === "all") {
        // Tümü tıklanırsa, sadece Tümü aktif olsun, diğer tipler deaktif olsun
        contentTypeFilterBtns.forEach((b) => {
          if (b.dataset.filter !== "daily" && b.dataset.filter !== "hide-daily") {
            b.classList.remove("active");
          }
        });
        btn.classList.add("active");
      } else if (filter === "daily") {
        // Günlük plan filtresi toggle olsun
        btn.classList.toggle("active");
        if (btn.classList.contains("active")) {
          const hideDailyBtn = Array.from(contentTypeFilterBtns).find(b => b.dataset.filter === "hide-daily");
          if (hideDailyBtn) hideDailyBtn.classList.remove("active");
        }
      } else if (filter === "hide-daily") {
        // Günlükleri gizle filtresi toggle olsun
        btn.classList.toggle("active");
        if (btn.classList.contains("active")) {
          const dailyBtn = Array.from(contentTypeFilterBtns).find(b => b.dataset.filter === "daily");
          if (dailyBtn) dailyBtn.classList.remove("active");
        }
      } else {
        // Bireysel tipler (post, story, combined) toggle olsun
        btn.classList.toggle("active");
        
        // Tümü butonunu deaktif et
        if (allBtn) {
          allBtn.classList.remove("active");
        }

        // Eğer hiçbir bireysel tip aktif kalmadıysa, Tümü butonunu tekrar aktif et
        const anyTypeActive = Array.from(contentTypeFilterBtns).some(
          (b) => b.classList.contains("active") && b.dataset.filter !== "all" && b.dataset.filter !== "daily" && b.dataset.filter !== "hide-daily"
        );
        if (!anyTypeActive && allBtn) {
          allBtn.classList.add("active");
        }
      }

      // Seçili tipleri ve plan modunu toplayalım
      const activeTypes = [];
      let plannerModeValue = "";

      contentTypeFilterBtns.forEach((b) => {
        if (b.classList.contains("active")) {
          if (b.dataset.filter === "daily") {
            plannerModeValue = "daily";
          } else if (b.dataset.filter === "hide-daily") {
            plannerModeValue = "single";
          } else if (b.dataset.filter !== "all") {
            activeTypes.push(b.dataset.filter);
          }
        }
      });

      // searchInput dataset'ine kaydedelim
      const searchInput = document.getElementById("searchInput");
      if (searchInput) {
        // Eğer hiçbir tip seçilmediyse veya Tümü aktifse contentType boş kalır (bütün tipler listelenir)
        if (activeTypes.length === 0 || (allBtn && allBtn.classList.contains("active"))) {
          searchInput.dataset.contentType = "";
        } else {
          searchInput.dataset.contentType = activeTypes.join(",");
        }
        searchInput.dataset.plannerMode = plannerModeValue;
      }

      // Postları yeniden yükle
      loadPosts();
    });
  });
  console.log("Content type filter listeners eklendi");

  // Status filter butonları
  const statusFilterBtns = document.querySelectorAll(".status-filter button");
  const allStatusBtn = Array.from(statusFilterBtns).find(b => b.dataset.status === "");

  // Varsayılan olarak Tüm Durumlar butonunu aktif yapalım (sayfa ilk yüklendiğinde)
  if (allStatusBtn && !Array.from(statusFilterBtns).some(b => b.classList.contains("active"))) {
    allStatusBtn.classList.add("active");
  }

  statusFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const status = btn.dataset.status;

      if (status === "") {
        // Tüm Durumlar tıklanırsa, sadece o aktif kalsın
        statusFilterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      } else {
        // Bireysel durum toggle olsun
        btn.classList.toggle("active");
        
        // Tüm Durumlar butonunu deaktif et
        if (allStatusBtn) {
          allStatusBtn.classList.remove("active");
        }

        // Eğer hiçbir bireysel durum aktif kalmadıysa, Tüm Durumlar'ı tekrar aktif et
        const anyStatusActive = Array.from(statusFilterBtns).some(
          (b) => b.classList.contains("active") && b.dataset.status !== ""
        );
        if (!anyStatusActive && allStatusBtn) {
          allStatusBtn.classList.add("active");
        }
      }

      // Seçili durumları toplayalım
      const activeStatuses = [];
      statusFilterBtns.forEach((b) => {
        if (b.classList.contains("active") && b.dataset.status !== "") {
          activeStatuses.push(b.dataset.status);
        }
      });

      // searchInput dataset'ine kaydedelim
      const searchInput = document.getElementById("searchInput");
      if (searchInput) {
        if (activeStatuses.length === 0 || (allStatusBtn && allStatusBtn.classList.contains("active"))) {
          searchInput.dataset.status = "";
        } else {
          searchInput.dataset.status = activeStatuses.join(",");
        }
      }

      // Postları yeniden yükle
      loadPosts();
    });
  });
  console.log("Status filter listeners eklendi");

  // Tarih ve saat filtreleme butonları
  const applyDateTimeFilterBtn = document.getElementById("applyDateTimeFilterBtn");
  const clearDateTimeFilterBtn = document.getElementById("clearDateTimeFilterBtn");

  if (applyDateTimeFilterBtn) {
    applyDateTimeFilterBtn.addEventListener("click", () => {
      const filterDate = document.getElementById("filterDate")?.value;
      const filterTime = document.getElementById("filterTime")?.value;

      if (!filterDate && !filterTime) {
        showToast("Lütfen en az bir filtre seçin (Tarih veya Saat)", "warning", 3000);
        return;
      }

      // Postları yeniden yükle (filtreleme loadPosts içinde yapılıyor)
      loadPosts();

      // Buton durumunu güncelle
      applyDateTimeFilterBtn.classList.add("active");
      const filterInfo = [];
      if (filterDate) filterInfo.push(`Tarih: ${filterDate}`);
      if (filterTime) filterInfo.push(`Saat: ${filterTime}`);
      showToast(`Filtreleme uygulandı: ${filterInfo.join(", ")}`, "success", 2000);
    });
  }

  if (clearDateTimeFilterBtn) {
    clearDateTimeFilterBtn.addEventListener("click", () => {
      const filterDate = document.getElementById("filterDate");
      const filterTime = document.getElementById("filterTime");

      if (filterDate) filterDate.value = "";
      if (filterTime) filterTime.value = "";

      // Buton durumunu güncelle
      applyDateTimeFilterBtn?.classList.remove("active");

      // Postları yeniden yükle
      loadPosts();

      showToast("Filtreler temizlendi", "info", 2000);
    });
  }

  initializeSchedulePlanner();
}

// Planlama modülü
function initializeSchedulePlanner() {
  const plannerModeRadios = document.querySelectorAll('input[name="plannerMode"]');
  if (!plannerModeRadios.length) {
    console.warn("Planlama modülü bileşenleri bulunamadı");
    return;
  }

  plannerModeRadios.forEach((radio) => {
    radio.addEventListener("change", (event) =>
      handlePlannerModeChange(event.target.value)
    );
  });

  const plannedDatesList = document.getElementById("plannedDatesList");
  if (plannedDatesList && !plannedDatesList.dataset.listenerAttached) {
    plannedDatesList.addEventListener("click", (event) => {
      const removeBtn = event.target.closest(".remove-date-btn");
      if (removeBtn) {
        const index = Number(removeBtn.dataset.index);
        removePlannedDate(index);
      }
    });

    plannedDatesList.addEventListener("input", (event) => {
      const timeInput = event.target.closest(".planned-date-time-input");
      if (timeInput) {
        const index = Number(timeInput.dataset.index);
        const newTime = timeInput.value;
        if (index >= 0 && index < schedulePlannerState.plannedDates.length && newTime) {
          schedulePlannerState.plannedDates[index].time = newTime;
          schedulePlannerState.plannedDates[index].key = `${schedulePlannerState.plannedDates[index].date}-${newTime}`;
        }
      }
    });

    plannedDatesList.dataset.listenerAttached = "true";
  }

  const scheduledTimeInput = document.getElementById("scheduledTime");
  if (scheduledTimeInput && !scheduledTimeInput.dataset.listenerAttached) {
    scheduledTimeInput.addEventListener("input", (event) => {
      const newTime = event.target.value;
      if (newTime && schedulePlannerState.plannedDates.length > 0) {
        schedulePlannerState.plannedDates.forEach((entry) => {
          entry.time = newTime;
          entry.key = `${entry.date}-${newTime}`;
        });
        updatePlannedDatesUI();
      }
    });
    scheduledTimeInput.dataset.listenerAttached = "true";
  }

  const addManualDateBtn = document.getElementById("addManualDateBtn");
  if (addManualDateBtn) {
    addManualDateBtn.addEventListener("click", addCurrentDateToPlan);
  }

  const generatePlanBtn = document.getElementById("generatePlanBtn");
  if (generatePlanBtn) {
    generatePlanBtn.addEventListener("click", generatePlanFromMode);
  }

  const clearBtn = document.getElementById("clearPlannedDatesBtn");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => clearPlannedDates());
  }

  handlePlannerModeChange(schedulePlannerState.mode);
  updatePlannedDatesUI();
}

function handlePlannerModeChange(mode) {
  schedulePlannerState.mode = mode;
  const fields = document.querySelectorAll(".planner-mode-fields");
  fields.forEach((field) => {
    if (field.dataset.mode === mode) {
      field.classList.add("active");
    } else {
      field.classList.remove("active");
    }
  });

  const plannerWrapper = document.querySelector(".schedule-planner");
  if (plannerWrapper) {
    plannerWrapper.dataset.mode = mode;
  }
}

function addCurrentDateToPlan() {
  const scheduledDate = document.getElementById("scheduledDate").value;
  const scheduledTime = document.getElementById("scheduledTime").value;

  if (!scheduledDate || !scheduledTime) {
    showToast("Tarih ve saat alanlarını doldurun", "warning", 3500);
    return;
  }

  const added = addSinglePlannedDate(scheduledDate, scheduledTime);
  if (added) {
    showToast("Tarih plan listesine eklendi", "success", 3000);
  } else {
    showToast("Bu tarih zaten listede", "warning", 3000);
  }
}

function addSinglePlannedDate(date, time) {
  const key = `${date}-${time}`;
  const existingEntry = schedulePlannerState.plannedDates.find(
    (entry) => entry.date === date
  );
  if (existingEntry) {
    existingEntry.time = time;
    existingEntry.key = key;
    updatePlannedDatesUI();
    return true;
  }

  schedulePlannerState.plannedDates.push({ date, time, key });
  schedulePlannerState.plannedDates.sort(
    (a, b) =>
      new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`)
  );
  updatePlannedDatesUI();
  return true;
}

function generatePlanFromMode() {
  const mode = schedulePlannerState.mode;
  if (mode === "single") {
    showToast("Tek seferlik modda otomatik planlama yoktur", "info", 3500);
    return;
  }

  if (mode !== "daily") {
    showToast("Bu planlama modu artık desteklenmiyor", "warning", 3500);
    return;
  }

  const scheduledTime = document.getElementById("scheduledTime").value;
  if (!scheduledTime) {
    showToast("Önce saat alanını doldurun", "error", 3500);
    return;
  }

  const start = document.getElementById("dailyStartDate").value;
  const end = document.getElementById("dailyEndDate").value;
  if (!start || !end) {
    showToast("Başlangıç ve bitiş tarihlerini girin", "error", 3500);
    return;
  }
  const generatedDates = generateDailyDates(start, end, scheduledTime);

  if (!generatedDates.length) {
    showToast("Kriterlere uygun tarih bulunamadı", "warning", 4000);
    return;
  }

  let addedCount = 0;
  generatedDates.forEach((entry) => {
    if (addSinglePlannedDate(entry.date, entry.time)) {
      addedCount++;
    }
  });

  if (addedCount > 0) {
    showToast(`${addedCount} tarih plan listesine eklendi.`, "success", 4000);
  } else {
    showToast("Tüm tarihler zaten listede ekli", "warning", 4000);
  }
}

function generateDailyDates(start, end, time) {
  const dates = [];
  const startDate = parseDateValue(start);
  const endDate = parseDateValue(end);
  if (!startDate || !endDate || startDate > endDate) {
    return dates;
  }

  for (
    let cursor = new Date(startDate);
    cursor <= endDate;
    cursor.setDate(cursor.getDate() + 1)
  ) {
    dates.push({
      date: formatDateForInput(cursor),
      time,
    });
  }
  return dates;
}

function removePlannedDate(index) {
  if (index < 0 || index >= schedulePlannerState.plannedDates.length) {
    return;
  }
  schedulePlannerState.plannedDates.splice(index, 1);
  updatePlannedDatesUI();
}

function clearPlannedDates() {
  schedulePlannerState.plannedDates = [];
  updatePlannedDatesUI();
}

function updatePlannedDatesUI() {
  const list = document.getElementById("plannedDatesList");
  const countBadge = document.getElementById("plannedDatesCount");
  const wrapper = document.getElementById("plannedDatesWrapper");

  if (!list || !countBadge || !wrapper) return;

  if (schedulePlannerState.plannedDates.length === 0) {
    list.innerHTML =
      '<li class="planned-date-item planned-date-empty">Henüz tarih eklenmedi</li>';
    wrapper.classList.remove("has-items");
  } else {
    list.innerHTML = schedulePlannerState.plannedDates
      .map(
        (entry, index) => `
          <li class="planned-date-item" style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
            <div style="display: flex; align-items: center; gap: 8px; flex: 1;">
              <span style="font-weight: 600; min-width: 110px;">📅 ${formatPlannerDate(entry.date)}</span>
              <input type="time" class="planned-date-time-input" data-index="${index}" value="${entry.time}" style="padding: 3px 8px; font-size: 0.85rem; border-radius: 6px; border: 1px solid var(--border-color, #ccc); background: var(--bg-card, #fff); color: var(--text-primary, #333); width: auto;" />
            </div>
            <button type="button" class="remove-date-btn" data-index="${index}" style="margin-left: 8px;">Sil</button>
          </li>
        `
      )
      .join("");
    wrapper.classList.add("has-items");
  }

  countBadge.textContent = schedulePlannerState.plannedDates.length;
}

function formatPlannerDate(date) {
  const parsedDate = parseDateValue(date);
  if (!parsedDate) return date;
  return parsedDate.toLocaleDateString("tr-TR", {
    weekday: "short",
    day: "2-digit",
    month: "short",
  });
}

function createDateFromInput(value) {
  if (!value) return null;
  const parts = value.split("-");
  if (parts.length !== 3) return null;
  const [yearStr, monthStr, dayStr] = parts;
  const year = parseInt(yearStr, 10);
  const month = parseInt(monthStr, 10);
  const day = parseInt(dayStr, 10);
  if (
    Number.isNaN(year) ||
    Number.isNaN(month) ||
    Number.isNaN(day) ||
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > 31
  ) {
    return null;
  }
  return new Date(year, month - 1, day, 0, 0, 0, 0);
}

// Turkey/Istanbul (UTC+3) saat dilimine göre girilen tarih ve saatin en az 10 dakika sonrası olup olmadığını kontrol eder.
// Fark dakika cinsinden döner (pozitif = gelecek, negatif = geçmiş)
function checkScheduledTime(dateStr, timeStr) {
  if (!dateStr || !timeStr) return 0;
  const [year, month, day] = dateStr.split("-").map(Number);
  const [hours, minutes] = timeStr.split(":").map(Number);
  
  // Turkey is UTC+3, so target UTC time is target time minus 3 hours
  const targetUtc = Date.UTC(year, month - 1, day, hours - 3, minutes, 0);
  const nowUtc = Date.now();
  
  return (targetUtc - nowUtc) / 60000;
}

// Eski hesap isimlerini veritabanını değiştirmeden arayüz ve listelemede yeni isimlerle dinamik olarak eşler.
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

function normalizePostAccounts(post) {
  if (!post) return post;
  const norm = (list) => Array.from(new Set(list.map(normalizeAccountKey)));
  if (Array.isArray(post.selectedAccounts)) post.selectedAccounts = norm(post.selectedAccounts);
  if (Array.isArray(post.completedAccounts)) post.completedAccounts = norm(post.completedAccounts);
  return post;
}

function formatDateForInput(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return "";
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDateValue(value) {
  return createDateFromInput(value);
}

function resetPlannerState() {
  schedulePlannerState.mode = "single";
  schedulePlannerState.plannedDates = [];

  const singleRadio = document.querySelector(
    'input[name="plannerMode"][value="single"]'
  );
  if (singleRadio) {
    singleRadio.checked = true;
  }

  [
    "dailyStartDate",
    "dailyEndDate",
  ].forEach((id) => {
    const input = document.getElementById(id);
    if (input) input.value = "";
  });

  handlePlannerModeChange("single");
  updatePlannedDatesUI();
}

// İçerik türü değiştiğinde
function handleContentTypeChange(event) {
  const contentType = event.target.value;
  const postContent = document.getElementById("postContent");
  const storyContent = document.getElementById("storyContent");
  const contentTextarea = document.getElementById("content");
  const storyLink = document.getElementById("storyLink");
  const storyLinkTitle = document.getElementById("storyLinkTitle");

  if (contentType === "post") {
    postContent.style.display = "block";
    storyContent.style.display = "none";
    contentTextarea.required = true;
    storyLink.required = false;
    storyLinkTitle.required = false;
  } else if (contentType === "story") {
    postContent.style.display = "none";
    storyContent.style.display = "block";
    contentTextarea.required = false;
    storyLink.required = false;
    storyLinkTitle.required = false;
  } else if (contentType === "combined") {
    postContent.style.display = "block";
    storyContent.style.display = "block";
    contentTextarea.required = false; // Hem post hem story olduğu için ayrı ayrı zorunlu kılmıyoruz
    storyLink.required = false;
    storyLinkTitle.required = false;
  }

  updateSystemNote();
  console.log(`İçerik türü değişti: ${contentType}`);
}

// Hesap seçimi UI'ı oluştur
function initializeAccountSelection() {
  console.log("Hesap seçimi başlatılıyor...");

  Object.keys(accountGroups).forEach((groupKey) => {
    const containerId = groupKey + "Accounts";
    const container = document.getElementById(containerId);

    if (!container) {
      console.error(`Container bulunamadı: ${containerId}`);
      return;
    }

    console.log(`${groupKey} grubu oluşturuluyor...`);
    const accounts = accountGroups[groupKey];

    accounts.forEach((account) => {
      const accountDiv = createAccountItem(account);
      container.appendChild(accountDiv);
    });

    console.log(`${accounts.length} hesap eklendi: ${groupKey}`);
  });

  updateSelectedCount();
}

// Hesap item'ı oluştur
function createAccountItem(account) {
  const div = document.createElement("div");
  div.className = "account-item";

  const nameDiv = document.createElement("div");
  nameDiv.className = "account-name";
  nameDiv.textContent = account;

  const platformsDiv = document.createElement("div");
  platformsDiv.className = "platforms";

  // Tümü checkbox'ı ekle
  const selectAllDiv = document.createElement("div");
  selectAllDiv.className = "platform-checkbox select-all-checkbox";

  const selectAllCheckbox = document.createElement("input");
  selectAllCheckbox.type = "checkbox";
  selectAllCheckbox.id = `${account}-selectAll`;
  selectAllCheckbox.addEventListener("change", (e) =>
    handleSelectAllForAccount(e, account)
  );

  const selectAllLabel = document.createElement("label");
  selectAllLabel.htmlFor = `${account}-selectAll`;
  selectAllLabel.textContent = "Tümü";
  selectAllLabel.className = "select-all-label";

  selectAllDiv.appendChild(selectAllCheckbox);
  selectAllDiv.appendChild(selectAllLabel);
  platformsDiv.appendChild(selectAllDiv);

  // Platform checkbox'larını ekle - sadece bu hesabın sahip olduğu platformlar
  const accountAvailablePlatforms = accountPlatforms[account] || [];

  accountAvailablePlatforms.forEach((platform) => {
    const checkboxDiv = document.createElement("div");
    checkboxDiv.className = "platform-checkbox";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = `${account}-${platform}`;
    checkbox.addEventListener("change", (e) =>
      handleAccountSelection(e, account)
    );

    const label = document.createElement("label");
    label.htmlFor = `${account}-${platform}`;
    label.textContent = platform;

    checkboxDiv.appendChild(checkbox);
    checkboxDiv.appendChild(label);
    platformsDiv.appendChild(checkboxDiv);
  });

  div.appendChild(nameDiv);
  div.appendChild(platformsDiv);

  return div;
}

// Her hesap için "Tümü" checkbox'ı tıklandığında
function handleSelectAllForAccount(event, account) {
  const isChecked = event.target.checked;

  // O hesabın sahip olduğu platformları al
  const accountAvailablePlatforms = accountPlatforms[account] || [];

  // O hesabın tüm platform checkbox'larını seç/seçme
  accountAvailablePlatforms.forEach((platform) => {
    const platformCheckbox = document.getElementById(`${account}-${platform}`);
    if (platformCheckbox) {
      platformCheckbox.checked = isChecked;
    }
  });

  // Seçili hesapları güncelle
  updateSelectedAccountsForAccount(account);
  updateSelectedCount();
}

// Tek platform checkbox'ı değiştiğinde "Tümü" checkbox'ını güncelle
function updateSelectAllCheckbox(account) {
  const selectAllCheckbox = document.getElementById(`${account}-selectAll`);
  if (!selectAllCheckbox) return;

  // O hesabın sahip olduğu platformları al
  const accountAvailablePlatforms = accountPlatforms[account] || [];

  // O hesabın mevcut platform checkbox'larının durumunu kontrol et
  const platformCheckboxes = accountAvailablePlatforms
    .map((platform) => document.getElementById(`${account}-${platform}`))
    .filter((cb) => cb !== null);

  const checkedCount = platformCheckboxes.filter((cb) => cb.checked).length;
  const totalCount = platformCheckboxes.length;

  if (checkedCount === 0) {
    // Hiçbiri seçili değil
    selectAllCheckbox.checked = false;
    selectAllCheckbox.indeterminate = false;
  } else if (checkedCount === totalCount) {
    // Hepsi seçili
    selectAllCheckbox.checked = true;
    selectAllCheckbox.indeterminate = false;
  } else {
    // Bazıları seçili
    selectAllCheckbox.checked = false;
    selectAllCheckbox.indeterminate = true;
  }
}

// Bir hesabın seçili platform sayısını güncelle
function updateSelectedAccountsForAccount(account) {
  // O hesaba ait olan mevcut seçimleri temizle
  selectedAccounts = selectedAccounts.filter(
    (accountKey) => !accountKey.startsWith(`${account}-`)
  );

  // O hesabın sahip olduğu platformları al
  const accountAvailablePlatforms = accountPlatforms[account] || [];

  // Seçili platformları yeniden ekle
  accountAvailablePlatforms.forEach((platform) => {
    const checkbox = document.getElementById(`${account}-${platform}`);
    if (checkbox && checkbox.checked) {
      selectedAccounts.push(`${account}-${platform}`);
    }
  });
}

// Hesap seçimi değiştiğinde
function handleAccountSelection(event, account) {
  const accountKey = event.target.id;

  if (event.target.checked) {
    if (!selectedAccounts.includes(accountKey)) {
      selectedAccounts.push(accountKey);
    }
  } else {
    selectedAccounts = selectedAccounts.filter((acc) => acc !== accountKey);
  }

  // "Tümü" checkbox'ını güncelle
  updateSelectAllCheckbox(account);
  updateSelectedCount();
  console.log(`Seçili hesaplar: ${selectedAccounts.length}`);
}

// Seçili hesap sayısını güncelle
function updateSelectedCount() {
  const countElement = document.getElementById("selectedCount");
  if (countElement) {
    countElement.textContent = `${selectedAccounts.length} hesap seçili`;
  }
  updateSystemNote();
}

// Tümü seç
function selectAll() {
  console.log("Tümü seçiliyor...");
  selectedAccounts = [];
  Object.values(accountGroups)
    .flat()
    .forEach((account) => {
      // O hesabın sahip olduğu platformları al
      const accountAvailablePlatforms = accountPlatforms[account] || [];

      accountAvailablePlatforms.forEach((platform) => {
        const accountKey = `${account}-${platform}`;
        selectedAccounts.push(accountKey);
        const checkbox = document.getElementById(accountKey);
        if (checkbox) checkbox.checked = true;
      });
      // "Tümü" checkbox'larını da seç
      const selectAllCheckbox = document.getElementById(`${account}-selectAll`);
      if (selectAllCheckbox) {
        selectAllCheckbox.checked = true;
        selectAllCheckbox.indeterminate = false;
      }
    });
  updateSelectedCount();
}

// Temizle
function clearAll() {
  console.log("Seçimler temizleniyor...");
  selectedAccounts = [];
  Object.values(accountGroups)
    .flat()
    .forEach((account) => {
      // O hesabın sahip olduğu platformları al
      const accountAvailablePlatforms = accountPlatforms[account] || [];

      accountAvailablePlatforms.forEach((platform) => {
        const checkbox = document.getElementById(`${account}-${platform}`);
        if (checkbox) checkbox.checked = false;
      });
      // "Tümü" checkbox'larını da temizle
      const selectAllCheckbox = document.getElementById(`${account}-selectAll`);
      if (selectAllCheckbox) {
        selectAllCheckbox.checked = false;
        selectAllCheckbox.indeterminate = false;
      }
    });
  updateSelectedCount();
}

// Grup seç
function selectGroup(groupKey) {
  console.log(`${groupKey} grubu seçiliyor...`);
  if (!accountGroups[groupKey]) return;

  accountGroups[groupKey].forEach((account) => {
    // O hesabın sahip olduğu platformları al
    const accountAvailablePlatforms = accountPlatforms[account] || [];

    accountAvailablePlatforms.forEach((platform) => {
      const accountKey = `${account}-${platform}`;
      if (!selectedAccounts.includes(accountKey)) {
        selectedAccounts.push(accountKey);
      }
      const checkbox = document.getElementById(accountKey);
      if (checkbox) checkbox.checked = true;
    });
    // "Tümü" checkbox'larını da güncelle
    const selectAllCheckbox = document.getElementById(`${account}-selectAll`);
    if (selectAllCheckbox) {
      selectAllCheckbox.checked = true;
      selectAllCheckbox.indeterminate = false;
    }
  });
  updateSelectedCount();
}

// Dosya seçimi ve yönetimi
let selectedUploadFiles = [];

function handleFileSelect(event) {
  console.log("Dosya(lar) seçildi");
  const newFiles = Array.from(event.target.files || []);
  if (newFiles.length > 0) {
    newFiles.forEach((file) => {
      const alreadyExists = selectedUploadFiles.some(
        (f) => f.name === file.name && f.size === file.size
      );
      if (!alreadyExists) {
        selectedUploadFiles.push(file);
      }
    });
    syncFileInputFiles();
  }
  renderFilePreview();
}

function removeSelectedFile(index) {
  if (index >= 0 && index < selectedUploadFiles.length) {
    selectedUploadFiles.splice(index, 1);
    syncFileInputFiles();
    renderFilePreview();
  }
}

function clearAllSelectedFiles() {
  selectedUploadFiles = [];
  syncFileInputFiles();
  renderFilePreview();
}

function syncFileInputFiles() {
  const fileInput = document.getElementById("fileInput");
  if (!fileInput) return;
  try {
    const dt = new DataTransfer();
    selectedUploadFiles.forEach((file) => dt.items.add(file));
    fileInput.files = dt.files;
  } catch (err) {
    console.error("DataTransfer sync hatası:", err);
  }
}

function renderFilePreview() {
  const preview = document.getElementById("filePreview");
  if (!preview) return;

  if (selectedUploadFiles && selectedUploadFiles.length > 0) {
    let previewHTML = '<div class="file-list">';

    for (let i = 0; i < selectedUploadFiles.length; i++) {
      const file = selectedUploadFiles[i];
      const fileSize = (file.size / 1024 / 1024).toFixed(2);
      const fileType = fileTypeIcon(file.type, file.name);

      previewHTML += `
        <div class="file-item" style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
          <div style="display: flex; align-items: center; gap: 8px; flex: 1; min-width: 0;">
            <span class="file-icon">${fileType}</span>
            <span class="file-name" style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${file.name}</span>
            <span class="file-size" style="flex-shrink: 0;">(${fileSize} MB)</span>
          </div>
          <button type="button" class="file-remove-btn" data-index="${i}" title="Dosyayı kaldır" style="background: none; border: none; cursor: pointer; color: #e74c3c; font-size: 15px; padding: 2px 6px; border-radius: 4px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">🗑️</button>
        </div>
      `;
    }

    previewHTML += "</div>";
    previewHTML += `
      <div class="file-count" style="display: flex; justify-content: space-between; align-items: center; margin-top: 6px;">
        <span>📎 Toplam ${selectedUploadFiles.length} dosya seçildi</span>
        <button type="button" class="clear-all-files-btn" style="background: none; border: 1px solid #e74c3c; color: #e74c3c; padding: 2px 8px; border-radius: 4px; font-size: 11px; cursor: pointer;">Tümünü Kaldır</button>
      </div>
    `;

    preview.innerHTML = previewHTML;
    preview.style.display = "block";
  } else {
    preview.innerHTML = "";
    preview.style.display = "none";
    const fileInput = document.getElementById("fileInput");
    if (fileInput) fileInput.value = "";
  }
}

// Form submit
async function handleFormSubmit(event) {
  event.preventDefault();
  console.log("Form gönderiliyor...");

  const submitButton = document.querySelector('button[type="submit"]');
  const originalButtonText = submitButton.innerHTML;

  const resetSubmitButton = () => {
    submitButton.disabled = false;
    submitButton.innerHTML = originalButtonText;
    submitButton.style.opacity = "1";
  };

  submitButton.disabled = true;
  submitButton.innerHTML = "⏳ Biraz bekleyin...";
  submitButton.style.opacity = "0.7";

  const contentType = document.querySelector(
    'input[name="contentType"]:checked'
  ).value;
  const title = document.getElementById("title").value;
  let content = document.getElementById("content").value;
  const isAiGenerated = document.getElementById("isAiGenerated")?.checked;
  if (isAiGenerated && content.trim()) {
    content = content.trim() + "\n\u2800\n\u2800\n\u2800\nBu içerikte yapay zekâ teknolojilerinden faydalanılmıştır. Ürünlerin orijinalliğine tamamen sadık kalınmıştır.";
  }
  const notes = document.getElementById("notes").value;
  const storyLink = document.getElementById("storyLink").value;
  const storyLinkTitle = document.getElementById("storyLinkTitle").value;
  const scheduledDate = document.getElementById("scheduledDate").value;
  const scheduledTime = document.getElementById("scheduledTime").value;
  const fileInput = document.getElementById("fileInput");

  console.log("Form verileri:", {
    contentType,
    title,
    content,
    notes,
    storyLink,
    storyLinkTitle,
    scheduledDate,
    scheduledTime,
    selectedAccounts: selectedAccounts.length,
    planCount: schedulePlannerState.plannedDates.length,
  });

  if (!title.trim()) {
    resetSubmitButton();
    showMessage("Lütfen paylaşım başlığını yazın!", "error");
    return;
  }

  if (!scheduledDate || !scheduledTime) {
    resetSubmitButton();
    showMessage("Lütfen tarih ve saat alanlarını doldurun!", "error");
    return;
  }

  if (contentType === "post" && !content.trim()) {
    resetSubmitButton();
    showMessage("Lütfen post içeriğini yazın!", "error");
    showToast("❌ Lütfen post içeriğini yazın!", "error", 4000);
    return;
  } else if (
    contentType === "post-story" &&
    !content.trim() &&
    !storyLink.trim()
  ) {
    resetSubmitButton();
    showMessage("Lütfen post içeriğini veya story linkini yazın!", "error");
    showToast(
      "❌ Lütfen post içeriğini veya story linkini yazın!",
      "error",
      4000
    );
    return;
  }

  if (selectedAccounts.length === 0) {
    resetSubmitButton();
    showMessage("En az bir hesap seçin!", "error");
    showToast("❌ Lütfen en az bir hesap seçin!", "error", 4000);
    return;
  }

  const scheduleEntries =
    schedulePlannerState.plannedDates.length > 0
      ? [...schedulePlannerState.plannedDates]
      : [{ date: scheduledDate, time: scheduledTime }];

  // Tarih ve saat 10 dakika gelecek kontrolü (İstanbul UTC+3)
  for (let i = 0; i < scheduleEntries.length; i++) {
    const entry = scheduleEntries[i];
    const diff = checkScheduledTime(entry.date, entry.time);
    if (diff < 10) {
      resetSubmitButton();
      const errorMsg = scheduleEntries.length > 1 
        ? `Planlanan tarihlerden biri (${entry.date} ${entry.time}) en az 10 dakika sonrası olmalıdır!`
        : "Planlama tarihi en az 10 dakika sonrası olmalıdır!";
      showMessage(errorMsg, "error");
      showToast("⚠️ " + errorMsg, "error", 4000);
      return;
    }
  }

  const isPlanBatch = schedulePlannerState.plannedDates.length > 0;
  const planBatchId = isPlanBatch
    ? `plan-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
    : "";
  const planGeneratedAt = isPlanBatch ? new Date().toISOString() : "";
  const planTotal = scheduleEntries.length;
  const basePlannerMode = isPlanBatch
    ? schedulePlannerState.mode || "single"
    : "single";

  const progressElements = {
    container: document.getElementById("uploadProgress"),
    fill: document.getElementById("progressFill"),
    text: document.getElementById("progressText"),
    percent: document.getElementById("progressPercent"),
    speed: document.getElementById("uploadSpeed"),
  };

  const hasFiles = fileInput.files && fileInput.files.length > 0;

  if (hasFiles && progressElements.container) {
    progressElements.container.style.display = "block";
    progressElements.fill.style.width = "0%";
    progressElements.percent.textContent = "0%";
    progressElements.text.textContent = "Dosyalar yükleniyor...";
    progressElements.speed.textContent = "";
  }

  try {
    // Çoklu gün / planlı paylaşımlarda dosyalar 1 kere yüklenir ve tüm planlanan gönderilere tek seferde atanır
    const formData = buildPostFormData(
      {
        contentType,
        title,
        content,
        notes,
        storyLink,
        storyLinkTitle,
        scheduledDate: scheduleEntries[0].date,
        scheduledTime: scheduleEntries[0].time,
        fileInput,
      },
      {
        plannerMode: planBatchId ? basePlannerMode : "single",
        planBatchId: planBatchId || "",
        planSequence: planBatchId ? 1 : "",
        planTotal: planBatchId ? planTotal : "",
        planGeneratedAt: planBatchId ? planGeneratedAt : "",
        scheduleEntries: scheduleEntries,
      }
    );

    const result = await submitPostRequest(formData, {
      progressElements,
      hasFiles,
      current: 1,
      total: 1,
      totalPlans: scheduleEntries.length,
    });

    if (result?.lastUpdate) {
      lastKnownUpdate = result.lastUpdate;
    }

    const successMessage =
      scheduleEntries.length === 1
        ? "Paylaşım başarıyla planlandı!"
        : `${scheduleEntries.length} paylaşım başarıyla planlandı!`;

    showMessage(successMessage, "success");
    showToast(`🎉 ${successMessage}`, "success", 5000);
    playNotificationSound('newPost');
    resetForm();

    currentPage = 1;
    await loadPosts();
  } catch (error) {
    console.error("Planlama hatası:", error);
    showMessage(error.message || "Sunucu hatası!", "error");
    showToast(`❌ ${error.message || "Sunucu hatası"}`, "error", 5000);
  } finally {
    resetSubmitButton();
    if (progressElements.container) {
      setTimeout(() => {
        progressElements.container.style.display = "none";
      }, 1500);
    }
  }
}

function buildPostFormData(
  {
    contentType,
    title,
    content,
    notes,
    storyLink,
    storyLinkTitle,
    scheduledDate,
    scheduledTime,
    fileInput,
    existingFiles,
  },
  plannerInfo = {}
) {
  const formData = new FormData();
  formData.append("contentType", contentType);
  formData.append("title", title.trim());
  formData.append("content", content.trim());
  formData.append("notes", notes.trim());
  formData.append("storyLink", storyLink.trim());
  formData.append("storyLinkTitle", storyLinkTitle.trim());
  formData.append("scheduledDate", scheduledDate);
  formData.append("scheduledTime", scheduledTime);
  formData.append("selectedAccounts", JSON.stringify(selectedAccounts));
  formData.append("plannerMode", plannerInfo.plannerMode || "single");
  formData.append("planBatchId", plannerInfo.planBatchId || "");
  formData.append("planSequence", plannerInfo.planSequence || "");
  formData.append("planTotal", plannerInfo.planTotal || "");
  formData.append("planGeneratedAt", plannerInfo.planGeneratedAt || "");

  if (plannerInfo.scheduleEntries && plannerInfo.scheduleEntries.length > 0) {
    formData.append("scheduleEntries", JSON.stringify(plannerInfo.scheduleEntries));
  }

  if (existingFiles && existingFiles.length > 0) {
    formData.append("existingFiles", JSON.stringify(existingFiles));
  } else if (fileInput && fileInput.files && fileInput.files.length > 0) {
    for (let i = 0; i < fileInput.files.length; i++) {
      formData.append("files", fileInput.files[i]);
    }
    console.log(`${fileInput.files.length} dosya eklendi (tek seferlik yükleme)`);
  }

  return formData;
}

function submitPostRequest(formData, options = {}) {
  const { progressElements, hasFiles, current = 1, total = 1, totalPlans = 1 } = options;
  const planLabel = totalPlans > 1 ? `${totalPlans} Plan` : (total > 1 ? `Plan ${current}/${total}` : "Plan");

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    let startTime = Date.now();

    if (hasFiles && progressElements?.text) {
      progressElements.text.textContent = `${planLabel} • Dosyalar yükleniyor...`;
    }

    xhr.upload.addEventListener("progress", function (e) {
      if (!hasFiles || !progressElements || !progressElements.fill) return;
      if (e.lengthComputable) {
        const percentComplete = Math.round((e.loaded / e.total) * 100);
        const currentTime = Date.now();
        const timeElapsed = (currentTime - startTime) / 1000;
        const bytesPerSecond = e.loaded / Math.max(timeElapsed, 1);
        const mbPerSecond = (bytesPerSecond / (1024 * 1024)).toFixed(2);

        progressElements.fill.style.width = percentComplete + "%";
        progressElements.percent.textContent = percentComplete + "%";

        if (percentComplete < 100) {
          progressElements.text.textContent = `${planLabel} • ${formatFileSize(
            e.loaded
          )} / ${formatFileSize(e.total)}`;
          if (progressElements.speed) {
            progressElements.speed.textContent = `Yükleme hızı: ${mbPerSecond} MB/s`;
          }
        } else {
          progressElements.text.textContent = totalPlans > 1
            ? `${planLabel} • Dosyalar işlendi, planlamalar kaydediliyor...`
            : `${planLabel} • Dosyalar işlendi`;
          if (progressElements.speed) {
            progressElements.speed.textContent = "";
          }
        }
      }
    });

    xhr.onload = function () {
      if (xhr.status !== 200) {
        console.error("HTTP Hatası:", xhr.status, xhr.statusText);
        console.error("Sunucu yanıtı:", xhr.responseText);
        reject(new Error(`Sunucu hatası (${xhr.status})`));
        return;
      }

      let result;
      try {
        result = JSON.parse(xhr.responseText);
      } catch (parseError) {
        console.error("JSON parse hatası:", parseError);
        reject(new Error("Sunucu yanıtı okunamadı"));
        return;
      }

      if (result.success) {
        resolve(result);
      } else {
        reject(new Error(result.message || "Sunucu hatası"));
      }
    };

    xhr.onerror = function () {
      reject(new Error("Yükleme hatası"));
    };

    xhr.onabort = function () {
      reject(new Error("Yükleme iptal edildi"));
    };

    xhr.timeout = 1800000;
    xhr.ontimeout = function () {
      reject(new Error("İstek zaman aşımına uğradı"));
    };

    xhr.open("POST", "/api/posts");
    xhr.send(formData);
  });
}

// Form sıfırla
function resetForm() {
  console.log("Form sıfırlanıyor...");

  // Submit butonunu eski haline döndür (güvenlik için)
  const submitButton = document.querySelector('button[type="submit"]');
  if (submitButton) {
    submitButton.disabled = false;
    submitButton.innerHTML = "📤 Paylaşımı Planla";
    submitButton.style.opacity = "1";
  }

  document.getElementById("postForm").reset();
  selectedAccounts = [];
  clearAll();
  resetPlannerState();
  clearAllSelectedFiles();
  const isAiGenerated = document.getElementById("isAiGenerated");
  if (isAiGenerated) isAiGenerated.checked = false;

  // Post/Story alanlarını sıfırla
  const postContent = document.getElementById("postContent");
  const storyContent = document.getElementById("storyContent");
  postContent.style.display = "block";
  storyContent.style.display = "none";

  // Radyo butonunu "post" olarak işaretle
  const postRadio = document.querySelector(
    'input[name="contentType"][value="post"]'
  );
  if (postRadio) {
    postRadio.checked = true;
  }

  // Required alanlarını sıfırla
  const contentTextarea = document.getElementById("content");
  const storyLink = document.getElementById("storyLink");
  const storyLinkTitle = document.getElementById("storyLinkTitle");
  contentTextarea.required = true;
  storyLink.required = false;
  storyLinkTitle.required = false;

  // File preview ve progress bar'ı gizle
  const preview = document.getElementById("filePreview");
  if (preview) preview.style.display = "none";

  const progressContainer = document.getElementById("uploadProgress");
  if (progressContainer) progressContainer.style.display = "none";
}

// Dosya boyutunu formatla
function formatFileSize(bytes) {
  if (bytes === 0) return "0 Bytes";

  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

// Mesaj göster
function showMessage(message, type) {
  console.log(`Mesaj: ${type} - ${message}`);

  // Eski mesajları temizle
  const oldMessages = document.querySelectorAll(".message");
  oldMessages.forEach((msg) => msg.remove());

  const messageDiv = document.createElement("div");
  messageDiv.className = `message ${type}`;
  messageDiv.textContent = message;

  // Mesaj container'ına ekle
  let container = document.getElementById("messageContainer");
  if (!container) {
    container = document.querySelector(".container");
    container.insertBefore(messageDiv, container.firstChild);
  } else {
    container.appendChild(messageDiv);
  }

  setTimeout(() => {
    messageDiv.remove();
  }, 5000);
}

// Toast bildirimi göster (daha görünür)
function showToast(message, type, duration = 4000) {
  console.log(`Toast: ${type} - ${message}`);

  // Eski toast'ları temizle
  const oldToasts = document.querySelectorAll(".toast-notification");
  oldToasts.forEach((toast) => toast.remove());

  // Toast container'ı oluştur (yoksa)
  let toastContainer = document.getElementById("toastContainer");
  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.id = "toastContainer";
    toastContainer.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 10000;
      pointer-events: none;
    `;
    document.body.appendChild(toastContainer);
  }

  // Toast element'i oluştur
  const toast = document.createElement("div");
  toast.className = `toast-notification toast-${type}`;

  // Icon belirleme
  let icon = "ℹ️";
  if (type === "success") icon = "✅";
  if (type === "error") icon = "❌";
  if (type === "warning") icon = "⚠️";

  toast.innerHTML = `
    <div style="display: flex; align-items: center; gap: 10px;">
      <span style="font-size: 18px;">${icon}</span>
      <span style="font-weight: 500;">${message}</span>
    </div>
  `;

  // Toast stil
  toast.style.cssText = `
    background: ${type === "success" ? "#27ae60" : type === "error" ? "#e74c3c" : "#3498db"
    };
    color: white;
    padding: 15px 20px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    margin-bottom: 10px;
    transform: translateX(100%);
    opacity: 0;
    transition: all 0.3s ease;
    pointer-events: auto;
    cursor: pointer;
    max-width: 350px;
    word-wrap: break-word;
  `;

  // Toast'ı container'a ekle
  toastContainer.appendChild(toast);

  // Animasyon
  setTimeout(() => {
    toast.style.transform = "translateX(0)";
    toast.style.opacity = "1";
  }, 100);

  // Tıklayınca kapat
  toast.addEventListener("click", () => {
    toast.style.transform = "translateX(100%)";
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 300);
  });

  // Otomatik kapat
  setTimeout(() => {
    if (toast.parentNode) {
      toast.style.transform = "translateX(100%)";
      toast.style.opacity = "0";
      setTimeout(() => toast.remove(), 300);
    }
  }, duration);
}

// Hesap seçim durumunu güncelle
function updateSelectedAccountsDisplay() {
  const selectedCount = selectedAccounts.length;
  const countElement = document.getElementById("selectedCount");
  if (countElement) {
    countElement.textContent = `${selectedCount} hesap seçili`;
  }
}

async function toggleAccountComplete(postId, accountKey, checkbox, event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }

  // Checkbox'ın yanındaki etiketten veya accountKey'den hesap adını al
  const accountLabel = checkbox.closest ? checkbox.closest('label') : null;
  const accountName = accountLabel ? accountLabel.textContent.trim() : accountKey.split("-")[0];
  const targetCompleted = !checkbox.checked; // Tıklamadan sonra olması gereken durum

  // Optimistik Güncelleme: UI'da kutucuğu hemen işaretle
  checkbox.checked = targetCompleted;

  try {
    const response = await fetch(`/api/posts/${postId}/complete`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        accountKey: accountKey,
        completed: targetCompleted,
      }),
    });

    const result = await response.json();

    if (result.success) {
      if (result.lastUpdate) {
        lastKnownUpdate = result.lastUpdate;
      }
      // Post'u dinamik olarak güncelle
      updatePostInList(result.post);

      // Hesap durumuna göre toast mesajı
      const message = targetCompleted
        ? `✅ ${accountName} tamamlandı olarak işaretlendi!`
        : `⏳ ${accountName} beklemede olarak işaretlendi!`;
      showToast(message, "success", 2000);
      playNotificationSound('statusChange');
    } else {
      checkbox.checked = !targetCompleted; // Hata durumunda geri al
      showMessage("Hata: " + result.message, "error");
    }
  } catch (error) {
    checkbox.checked = !targetCompleted; // Hata durumunda geri al
    console.error("Error:", error);
    showMessage("Güncelleme hatası!", "error");
  }
}

// Bu fonksiyonlar artık kullanılmıyor - updatePostInList ile değiştirildi
// Progress display güncelle (DEPRECATED - updatePostInList kullanın)
function updateProgressDisplay(postId) {
  console.warn(
    "updateProgressDisplay kullanımdan kaldırıldı, updatePostInList kullanın"
  );
}

// Sadece progress sayısını güncelle (DEPRECATED - updatePostInList kullanın)
async function updateProgressCount(postId) {
  console.warn(
    "updateProgressCount kullanımdan kaldırıldı, updatePostInList kullanın"
  );
}

// Post tablosunu render et (yeni modern card-based tasarım)
function renderPostsTable(posts) {
  const postsContainer = document.getElementById("postsContainer");
  const noPostsMessage = document.getElementById("noPostsMessage");

  if (!postsContainer) {
    console.error("Posts container bulunamadı");
    return;
  }

  // Temizle
  postsContainer.innerHTML = "";

  // Tüm postları saklayalım (server'dan gelen sıralama korunur)
  allPosts = posts;

  // Toplam sayfa sayısını hesaplayalım
  totalPages = Math.ceil(posts.length / postsPerPage);

  // Sayfa kontrolleri güncelleyelim
  updatePaginationControls();

  if (posts.length === 0) {
    // No posts message'ı göster
    postsContainer.innerHTML = `
      <div class="no-posts-message">
        <div class="no-posts-icon">📝</div>
        <h3>Henüz paylaşım yok</h3>
        <p>İlk paylaşımınızı oluşturmak için yukarıdaki formu kullanın.</p>
      </div>
    `;

    // Sayfalama konteynerini gizleyelim
    const paginationContainer = document.getElementById("paginationContainer");
    if (paginationContainer) {
      paginationContainer.style.display = "none";
    }
    return;
  }

  // Sayfalama kontenerini gösterelim
  const paginationContainer = document.getElementById("paginationContainer");
  if (paginationContainer) {
    paginationContainer.style.display = "flex";
  }

  // Server'dan gelen sıralamayı koruyoruz (artık yeniden sıralamıyoruz)
  // Kullanıcı drag & drop ile özel sıralama yapmış olabilir

  // Mevcut sayfa için postları filtreleyelim
  const startIndex = (currentPage - 1) * postsPerPage;
  const endIndex = startIndex + postsPerPage;
  const currentPagePosts = posts.slice(startIndex, endIndex);

  // Modern card-based render
  currentPagePosts.forEach((post) => {
    const postCard = createModernPostCard(post);
    postsContainer.appendChild(postCard);

    // Kart daha önce açık bırakıldıysa (accordion expanded) durumunu koru
    const isExpanded =
      expandedPostIds.has(post.id) ||
      expandedPostIds.has(String(post.id)) ||
      expandedPostIds.has(Number(post.id));

    if (isExpanded) {
      postCard.classList.add("expanded");
      const topButton = postCard.querySelector(`#accordion-toggle-top-${post.id}`);
      const bottomButton = postCard.querySelector(`#accordion-toggle-bottom-${post.id}`);
      if (topButton) topButton.style.display = "none";
      if (bottomButton) bottomButton.style.display = "flex";
    }

    // Kart daha önce düzenleme modundaysa durumunu koru
    if (currentEditPostId == post.id) {
      postCard.classList.add("edit-mode");
      postCard.setAttribute("data-edit-mode", "true");
      const editForm = postCard.querySelector(`#edit-form-${post.id}`);
      const accordionContent = postCard.querySelector(`#accordion-content-${post.id}`);
      const editIndicator = postCard.querySelector(`#edit-indicator-${post.id}`);
      if (editForm) editForm.style.display = "block";
      if (accordionContent) accordionContent.style.display = "none";
      if (editIndicator) editIndicator.style.display = "block";
    }
  });

  console.log("Modern post kartları güncellendi");
}

// Dosya türüne göre simge (zip/rar/7z ve pdf de desteklenir)
function fileTypeIcon(mime, name) {
  const m = String(mime || "");
  const n = String(name || "").toLowerCase();
  if (m.startsWith("image/") || /\.(jpe?g|png|gif|webp|heic|avif)$/.test(n)) return "🖼️";
  if (m.startsWith("video/") || /\.(mp4|mov|webm|m4v|avi)$/.test(n)) return "🎬";
  if (/\.(zip|rar|7z)$/.test(n) || /zip|rar|7z/.test(m)) return "🗜️";
  if (/\.pdf$/.test(n) || m === "application/pdf") return "📕";
  return "📄";
}

// Kartları sürükleyerek sıralama sadece fareli cihazlarda
const CAN_DRAG_CARDS = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

// Modern post kartı oluştur (Accordion Version)
function createModernPostCard(post) {
  const card = document.createElement("div");
  card.className = "post-card";
  card.id = `post-card-${post.id}`;

  // Drag and Drop: sadece masaüstünde (fare) ve metin/buton dışından tutunca.
  // Böylece metin seçilebilir, mobilde uzun basınca sürükleme yerine seçim olur.
  card.draggable = false;
  if (CAN_DRAG_CARDS) {
    card.addEventListener("mousedown", (e) => {
      card.draggable = !e.target.closest(
        ".post-card-accordion-content, .edit-form-container, .post-summary-content, input, textarea, select, a, button, label"
      );
    });
  }
  card.addEventListener("dragstart", handleDragStart);
  card.addEventListener("dragover", handleDragOver);
  card.addEventListener("drop", handleDrop);
  card.addEventListener("dragend", handleDragEnd);
  card.addEventListener("dragenter", handleDragEnter);
  card.addEventListener("dragleave", handleDragLeave);

  // Mobil scroll koruması
  let scrollTimeout;
  card.addEventListener("touchstart", () => {
    card.removeAttribute("data-is-scrolling");
  }, { passive: true });

  card.addEventListener("touchmove", () => {
    if (!card.hasAttribute("data-is-scrolling")) card.setAttribute("data-is-scrolling", "true");
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      card.removeAttribute("data-is-scrolling");
    }, 150);
  }, { passive: true });

  card.addEventListener("touchend", () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      card.removeAttribute("data-is-scrolling");
    }, 100);
  }, { passive: true });

  const completedCount = post.completedAccounts
    ? post.completedAccounts.length
    : 0;
  const totalCount = post.selectedAccounts ? post.selectedAccounts.length : 0;

  // İçerik türüne göre içerik metni
  let contentDisplay = "";
  let contentPreview = "";
  if (post.contentType === "story") {
    if (post.storyLinkTitle) {
      contentDisplay = post.storyLinkTitle;
      contentPreview =
        post.storyLinkTitle.length > 80
          ? post.storyLinkTitle.substring(0, 80) + "..."
          : post.storyLinkTitle;
    } else {
      contentDisplay = "Story içeriği";
      contentPreview = "Story içeriği";
    }
  } else if (post.contentType === "combined") {
    const postPart = post.content && post.content.trim() ? post.content : "";
    const storyPart =
      post.storyLinkTitle && post.storyLinkTitle.trim()
        ? post.storyLinkTitle
        : "";
    contentDisplay = postPart;
    contentPreview = `Post: ${postPart.substring(
      0,
      40
    )}... Story: ${storyPart.substring(0, 40)}...`;
  } else {
    contentDisplay = post.content && post.content.trim() ? post.content : "";
    contentPreview =
      contentDisplay.length > 120
        ? contentDisplay.substring(0, 120) + "..."
        : contentDisplay;
  }

  copyTextCache.set(`${post.id}:content`, contentDisplay || "");

  // Dosyalar HTML
  let filesHtml = "";
  let fileCount = 0;
  if (post.files && Array.isArray(post.files) && post.files.length > 0) {
    fileCount = post.files.length;
    filesHtml = `
      <div class="post-files-section">
        <span class="post-content-label">📎 Dosyalar (${post.files.length
      })</span>
        <div class="post-files-list">
          ${post.files
        .map((file) => {
          const fileType = fileTypeIcon(file.mimetype, file.originalName || file.fileName);
          const fileSize = file.size
            ? `${(file.size / 1024 / 1024).toFixed(2)} MB`
            : "";
          const fileName = file.originalName || file.fileName;

          return `
              <div class="post-file-item">
                <span class="post-file-icon">${fileType}</span>
                <div class="post-file-info">
                  <div class="post-file-name" title="${fileName}">${fileName}</div>
                  <div class="post-file-size">${fileSize}</div>
                </div>
                <div class="post-file-actions">
                  <a href="/uploads/${file.fileName}" target="_blank" class="file-action-btn view">👁️ Görüntüle</a>
                  <a href="/api/download/${file.fileName}" download class="file-action-btn download">⬇️ İndir</a>
                </div>
              </div>
            `;
        })
        .join("")}
        </div>
        ${post.files.length > 1
        ? `
          <div style="margin-top: 12px;">
            <a href="/api/download-all/${post.id}" class="file-action-btn download">📦 Tümünü İndir (ZIP)</a>
          </div>
        `
        : ""
      }
      </div>
    `;
  } else if (post.fileName) {
    // Eski format için geriye uyumluluk
    fileCount = 1;
    const fileName = post.originalName || post.fileName;
    filesHtml = `
      <div class="post-files-section">
        <span class="post-content-label">📎 Dosya</span>
        <div class="post-files-list">
          <div class="post-file-item">
            <span class="post-file-icon">📎</span>
            <div class="post-file-info">
              <div class="post-file-name" title="${fileName}">${fileName}</div>
            </div>
            <div class="post-file-actions">
              <a href="/uploads/${post.fileName}" target="_blank" class="file-action-btn view">👁️ Görüntüle</a>
              <a href="/api/download/${post.fileName}" download class="file-action-btn download">⬇️ İndir</a>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Progress section
  let progressHtml = "";
  if (post.selectedAccounts && post.selectedAccounts.length > 0) {
    // Hesapları platform bazında grupla
    const groupedAccounts = {};
    post.selectedAccounts.forEach((accountKey) => {
      const [accountName, platform] = accountKey.split("-");
      const groupKey =
        platform === "Instagram" || platform === "Facebook"
          ? "Instagram/Facebook"
          : platform;
      if (!groupedAccounts[groupKey]) {
        groupedAccounts[groupKey] = [];
      }
      groupedAccounts[groupKey].push({ accountKey, accountName, platform });
    });

    const groupsHtml = Object.keys(groupedAccounts)
      .map((groupName) => {
        const accounts = groupedAccounts[groupName];
        const accountsHtml = accounts
          .map(({ accountKey, accountName, platform }) => {
            const isCompleted =
              post.completedAccounts &&
              post.completedAccounts.includes(accountKey);
            return `
          <div class="progress-account-item ${isCompleted ? "completed" : ""}">
            <input type="checkbox" 
                   class="progress-account-checkbox"
                   ${isCompleted ? "checked" : ""} 
                   onclick="event.stopPropagation();"
                   onchange="toggleAccountComplete(${post.id
              }, '${accountKey}', this, event)">
            <label class="progress-account-label" onclick="event.stopPropagation();">${accountName} - ${platform}</label>
          </div>
        `;
          })
          .join("");

        return `
        <div class="progress-platform-group">
          <div class="progress-platform-title">${groupName}</div>
          <div class="progress-accounts">
            ${accountsHtml}
          </div>
        </div>
      `;
      })
      .join("");

    progressHtml = `
      <div class="post-progress-section">
        <div class="progress-summary" onclick="toggleProgressDetails(${post.id})">
          <div class="progress-summary-text">
            <span>📊 Progress</span>
            <span class="progress-count">${completedCount}/${totalCount}</span>
          </div>
          <span class="progress-toggle" id="progress-toggle-${post.id}">▶</span>
        </div>
        <div class="progress-details" id="progress-details-${post.id}">
          ${groupsHtml}
        </div>
      </div>
    `;
  }

  // Story link HTML
  // Story link ve başlık HTML
  let storyLinkHtml = "";
  if (post.contentType === "story" || post.contentType === "combined") {
    // Story Başlığı
    if (post.storyLinkTitle && post.storyLinkTitle.trim()) {
      storyLinkHtml += `
        <div class="post-content-section">
          <span class="post-content-label">🏷️ Story Başlığı</span>
          <div class="post-content-value">
            ${escapeHtml(post.storyLinkTitle)}
            <button type="button" class="copy-content-btn" data-copy-post="${post.id}" data-copy-field="storyLinkTitle" title="Kopyala">📋 Kopyala</button>
          </div>
        </div>
      `;
    }

    // Story Link
    if (post.storyLink && post.storyLink.trim()) {
      storyLinkHtml += `
        <div class="post-content-section">
          <span class="post-content-label">🔗 Story Link</span>
          <div class="post-content-value">
            <a href="${post.storyLink
        }" target="_blank" style="color: var(--primary-color); text-decoration: none; word-break: break-all;">${post.storyLink
        }</a>
            <button type="button" class="copy-content-btn" data-copy-post="${post.id}" data-copy-field="storyLink" title="Kopyala">📋 Kopyala</button>
          </div>
        </div>
      `;
    }
  }

  // Status class belirleme
  const statusInfo = {
    planlandı: { icon: "📅", text: "Planlandı" },
    yapılıyor: { icon: "⚙️", text: "Yapılıyor" },
    yapıldı: { icon: "✅", text: "Yapıldı" },
    beklemede: { icon: "⏳", text: "Beklemede" },
    iptal: { icon: "❌", text: "İptal" },
  };
  const currentStatus = statusInfo[post.status] || statusInfo["planlandı"];
  const planSummaryText = getPlanSummaryText(post);
  const planDetailText = getPlanDetailText(post);
  const planEntries = getPlanEntries(post);

  card.innerHTML = `
    <!-- Edit Mode Indicator -->
    <div class="edit-mode-indicator" id="edit-indicator-${post.id
    }" style="display: none;"></div>

    <!-- Düzenlendi Banner -->
    <div class="edited-banner" id="edited-banner-${post.id
    }" style="display: none; background: #f39c12; color: white; padding: 8px 15px; font-size: 0.9rem; font-weight: 500; text-align: center; border-radius: 5px 5px 0 0;">
      ✏️ Bu paylaşım düzenlendi
    </div>

    <!-- Status Header - En üst kısım -->
    <div class="post-status-header">
      <div style="display: flex; align-items: center; gap: 8px;">
        <span class="status-label">DURUM</span>
        ${post.selectedAccounts && post.selectedAccounts.length > 20
          ? `<span class="bulk-share-badge" style="margin-left: 0;">📦 Toplu Paylaşım</span>`
          : ""
        }
      </div>
      <div class="post-title-header">
        <strong>${escapeHtml(post.title)}</strong>
      </div>
      <div class="status-dropdown-container" style="display: flex; align-items: center; gap: 8px;">
        <span class="edit-warning-text" id="edit-warning-${post.id}">
          ⚠️ Şu an başka bir kullanıcı düzenliyor
        </span>
        <span class="view-warning-text" id="view-warning-${post.id}">
          👁️ Şu anda başka bir kullanıcı bunu paylaşıyor
        </span>
        <select class="status-dropdown-header status-${post.status
    }" onchange="updateStatus(${post.id
    }, this.value)" onclick="event.stopPropagation();">
          <option value="planlandı" ${post.status === "planlandı" ? "selected" : ""
    }>📅 Planlandı</option>
          <option value="yapılıyor" ${post.status === "yapılıyor" ? "selected" : ""
    }>⚙️ Yapılıyor</option>
          <option value="yapıldı" ${post.status === "yapıldı" ? "selected" : ""
    }>✅ Yapıldı</option>
          <option value="beklemede" ${post.status === "beklemede" ? "selected" : ""
    }>⏳ Beklemede</option>
          <option value="iptal" ${post.status === "iptal" ? "selected" : ""
    }>❌ İptal</option>
        </select>
      </div>
    </div>

    <!-- Accordion Header - Always Visible -->
    <div class="post-card-accordion-header">
      <div class="post-card-header">
        <div class="post-card-title">
          <span class="content-type-badge-modern ${post.contentType}">
            ${post.contentType === "story"
      ? "📱 Story"
      : post.contentType === "combined"
        ? "📝📱 Post ve Story"
        : "📝 Post"
    }
          </span>
          <span class="post-card-id">#${post.id}</span>
        </div>
        <div class="post-card-actions">
          <button class="btn btn-warning btn-icon" onclick="event.stopPropagation(); startEditMode(${post.id
    })" title="Düzenle">✏️</button>
          <button class="btn btn-danger btn-icon" onclick="event.stopPropagation(); deletePost(${post.id
    })" title="Sil">🗑️</button>
        </div>
      </div>

      <div class="post-card-summary">
        <div class="post-summary-content ${!contentPreview ? "empty" : ""}">
          ${escapeHtml(contentPreview) || "İçerik bulunmuyor"}
        </div>
        
        <div class="post-summary-meta">
          <div class="post-summary-meta-item">
            📅 ${new Date(post.scheduledDate).toLocaleDateString("tr-TR")} • ${post.scheduledTime
    }
          </div>
          
          <div class="post-summary-meta-item">
            ${currentStatus.icon} ${currentStatus.text}
          </div>

          ${planSummaryText
      ? `
            <div class="post-summary-meta-item plan-meta">
              🗓️ ${planSummaryText}
            </div>
          `
      : ""
    }
          
          ${fileCount > 0
      ? `
            <div class="post-summary-meta-item has-files">
              📎 ${fileCount} dosya
            </div>
          `
      : ""
    }
          
          ${totalCount > 0
      ? `
            <div class="post-summary-meta-item has-progress">
              📊 ${completedCount}/${totalCount}
            </div>
          `
      : ""
    }
        </div>
        
        <!-- Accordion açıkken butonu göstermeyeceğiz, altta olacak -->
        <button class="accordion-toggle-btn" onclick="toggleAccordion(${post.id
    }, event)" type="button" id="accordion-toggle-top-${post.id}">
          <span class="accordion-toggle-text" id="accordion-text-${post.id
    }">Detayları göster</span>
          <span class="accordion-toggle-icon" id="accordion-icon-${post.id
    }">▶</span>
        </button>
      </div>
    </div>

    <!-- Edit Form (Hidden by default) -->
    <div class="edit-form-container" id="edit-form-${post.id
    }" style="display: none;">
      ${createEditForm(post)}
    </div>

    <!-- Accordion Content - Collapsible -->
    <div class="post-card-accordion-content" id="accordion-content-${post.id}">
      <div class="post-card-content">
        ${contentDisplay
      ? `
          <div class="post-content-section">
            <span class="post-content-label">${post.contentType === "story" ? "📱 Story Başlığı" : "📝 İçerik"
      }</span>
            <div class="post-content-value">
              ${escapeHtml(contentDisplay)}
              <button type="button" class="copy-content-btn" data-copy-post="${post.id}" data-copy-field="content" title="Kopyala">📋 Kopyala</button>
            </div>
          </div>
        `
      : ""
    }

        ${storyLinkHtml}

        ${post.notes && post.notes.trim()
      ? `
          <div class="post-content-section">
            <span class="post-content-label">📝 Notlar</span>
            <div class="post-content-value">
              ${escapeHtml(post.notes)}
              <button type="button" class="copy-content-btn" data-copy-post="${post.id}" data-copy-field="notes" title="Kopyala">📋 Kopyala</button>
            </div>
          </div>
        `
      : ""
    }

        ${systemNoteHtml(post.selectedAccounts, post.contentType)}

        <div class="post-card-grid">
          <div class="post-card-grid-item">
            <span class="post-content-label">📅 Tarih</span>
            <div class="post-content-value">${new Date(
      post.scheduledDate
    ).toLocaleDateString("tr-TR")}</div>
          </div>
          <div class="post-card-grid-item">
            <span class="post-content-label">🕐 Saat</span>
            <div class="post-content-value">${post.scheduledTime}</div>
          </div>
          <div class="post-card-grid-item">
            <span class="post-content-label">📆 Oluşturulma</span>
            <div class="post-content-value">${post.createdAt || "-"}</div>
          </div>
          ${planDetailText
      ? `
            <div class="post-card-grid-item">
              <span class="post-content-label">🗂️ Plan Bilgisi</span>
              <div class="post-content-value plan-detail">${planDetailText}</div>
            </div>
          `
      : ""
    }
        </div>

        ${filesHtml}
        ${planEntries.length > 0
      ? `
        <div class="plan-entries-section">
          <div class="plan-entries-header">
            <span>📅 Plan Kayıtları</span>
            <span>${planEntries.length} paylaşım</span>
          </div>
          <div class="plan-entries-list">
            ${planEntries
        .map(
          (entry) => `
              <div class="plan-entry-item ${entry.id === post.id ? "plan-entry-current" : ""
            }">
                <div class="plan-entry-info">
                  <div class="plan-entry-date">${formatPlanEntryDate(
              entry.scheduledDate
            )} • ${entry.scheduledTime}</div>
                  ${entry.sequenceLabel
              ? `<span class="plan-entry-seq">${entry.sequenceLabel}</span>`
              : ""
            }
                </div>
                <div class="plan-entry-actions">
                  <button type="button" class="plan-entry-btn" title="Göster" onclick="showPlanEntry(${entry.id})">👁️</button>
                  <button type="button" class="plan-entry-btn" title="Düzenle" onclick="editPlanEntry(${entry.id})">✏️</button>
                  <button type="button" class="plan-entry-btn danger" title="Sil" onclick="deletePlanEntry(${entry.id})">🗑️</button>
                </div>
              </div>
            `
        )
        .join("")}
          </div>
        </div>
        `
      : ""
    }
        ${progressHtml}
        
        <!-- Accordion content'in sonunda detayları gizle butonu -->
        <button class="accordion-toggle-btn" onclick="toggleAccordion(${post.id
    }, event)" type="button" id="accordion-toggle-bottom-${post.id
    }" style="display: none;">
          <span class="accordion-toggle-text">Detayları gizle</span>
          <span class="accordion-toggle-icon">▼</span>
        </button>
      </div>
    </div>
  `;

  return card;
}

function getPlanModeLabel(mode) {
  if (!mode || mode === "single") return "";
  const labels = {
    daily: "Günlük",
    weekly: "Haftalık",
    monthly: "Aylık",
    dailyRecurring: "Günlük",
  };
  return labels[mode] || mode;
}

function getPlanSummaryText(post) {
  if (!post || !post.planBatchId) return "";
  const mode =
    post.plannerMode ||
    post.planMode ||
    (post.planBatchId ? "plan" : "single");
  const label = getPlanModeLabel(mode);
  const parts = [];
  parts.push(label ? `${label} planı` : "Planlı paylaşım");

  const sequence = parseInt(post.planSequence, 10);
  const total = parseInt(post.planTotal, 10);
  if (
    !Number.isNaN(sequence) &&
    !Number.isNaN(total) &&
    total > 0 &&
    sequence > 0
  ) {
    parts.push(`${sequence}/${total}`);
  }

  return parts.join(" • ");
}

function getPlanDetailText(post) {
  if (!post || !post.planBatchId) return "";
  const summary = getPlanSummaryText(post);
  const generatedAt = post.planGeneratedAt
    ? new Date(post.planGeneratedAt).toLocaleString("tr-TR")
    : "";

  return [summary, generatedAt ? `Oluşturulma: ${generatedAt}` : ""]
    .filter(Boolean)
    .join(" • ");
}

function getPlanEntries(post) {
  if (!post || !post.planBatchId || !Array.isArray(allPosts)) return [];
  const entries = allPosts
    .filter((p) => p.planBatchId === post.planBatchId)
    .map((item) => ({
      id: item.id,
      scheduledDate: item.scheduledDate,
      scheduledTime: item.scheduledTime,
      sequenceLabel:
        item.planSequence && item.planTotal
          ? `${item.planSequence}/${item.planTotal}`
          : item.planSequence
            ? `${item.planSequence}`
            : "",
    }));

  entries.sort((a, b) => {
    const aDate = new Date(`${a.scheduledDate}T${a.scheduledTime}`);
    const bDate = new Date(`${b.scheduledDate}T${b.scheduledTime}`);
    return aDate - bDate;
  });

  return entries;
}

function formatPlanEntryDate(date) {
  return formatPlannerDate(date);
}

function showPlanEntry(postId) {
  focusPlanEntry(postId);
}

function editPlanEntry(postId) {
  const card = focusPlanEntry(postId);
  if (card) {
    startEditMode(postId);
  }
}

function deletePlanEntry(postId) {
  const cardExists = focusPlanEntry(postId);
  if (!cardExists) {
    showToast(
      "Paylaşım bu sayfada değil, mevcut sayfada işlem yapılamaz.",
      "warning",
      4000
    );
    return;
  }
  deletePost(postId);
}

function focusPlanEntry(postId) {
  const card = document.getElementById(`post-card-${postId}`);
  if (!card) {
    console.warn("Plan kartı mevcut sayfada bulunamadı:", postId);
    return null;
  }
  card.scrollIntoView({ behavior: "smooth", block: "center" });
  card.classList.add("plan-highlight");
  setTimeout(() => card.classList.remove("plan-highlight"), 2000);
  return card;
}

// Drag and Drop değişkenleri
let draggedElement = null;
let draggedPostId = null;

// Drag Start - Sürükleme başladığında
function handleDragStart(e) {
  // Edit mode'dayken drag and drop'u engelle
  if (this.classList.contains("edit-mode")) {
    e.preventDefault();
    return false;
  }

  draggedElement = this;
  draggedPostId = this.id.replace("post-card-", "");
  this.style.opacity = "0.5";
  this.classList.add("dragging");

  // Drag data ayarla
  e.dataTransfer.effectAllowed = "move";
  e.dataTransfer.setData("text/html", this.outerHTML);

  console.log("Drag başladı:", draggedPostId);
}

// Drag Over - Sürükleme alanı üzerindeyken
function handleDragOver(e) {
  if (e.preventDefault) {
    e.preventDefault();
  }

  e.dataTransfer.dropEffect = "move";
  return false;
}

// Drag Enter - Sürükleme alanına girerken
function handleDragEnter(e) {
  if (this !== draggedElement) {
    this.classList.add("drag-over");
  }
}

// Drag Leave - Sürükleme alanından çıkarken
function handleDragLeave(e) {
  this.classList.remove("drag-over");
}

// Drop - Bırakma işlemi
function handleDrop(e) {
  if (e.stopPropagation) {
    e.stopPropagation();
  }

  if (draggedElement !== this) {
    const draggedPostId = draggedElement.id.replace("post-card-", "");
    const targetPostId = this.id.replace("post-card-", "");

    // Post'ları yeniden sırala
    reorderPosts(draggedPostId, targetPostId);

    console.log(`Post ${draggedPostId} -> ${targetPostId} konumuna taşındı`);

    // Toast mesajı göster
    showToast("📋 Paylaşım sıralaması güncellendi!", "success", 2000);
  }

  this.classList.remove("drag-over");
  return false;
}

// Drag End - Sürükleme bittiğinde
function handleDragEnd(e) {
  this.style.opacity = "";
  this.classList.remove("dragging");

  // Tüm drag-over sınıflarını temizle
  const allCards = document.querySelectorAll(".post-card");
  allCards.forEach((card) => {
    card.classList.remove("drag-over");
  });

  draggedElement = null;
  draggedPostId = null;
}

// Post'ları yeniden sırala
function reorderPosts(draggedId, targetId) {
  // Sürüklenen ve hedef post'ları bul
  const draggedIndex = allPosts.findIndex((post) => post.id == draggedId);
  const targetIndex = allPosts.findIndex((post) => post.id == targetId);

  if (draggedIndex === -1 || targetIndex === -1) {
    console.error("Post bulunamadı:", { draggedId, targetId });
    return;
  }

  // Array'den sürüklenen elementi kaldır
  const draggedPost = allPosts.splice(draggedIndex, 1)[0];

  // Hedef konuma ekle
  allPosts.splice(targetIndex, 0, draggedPost);

  // Sayfayı yeniden render et
  renderCurrentPagePosts();

  // Yeni sıralamayı server'a kaydet
  savePostsOrder();

  console.log("Post sıralaması güncellendi");
}

// Post sıralamasını server'a kaydet
async function savePostsOrder() {
  try {
    const postIds = allPosts.map((post) => post.id);

    console.log("🔄 Sıralama kaydediliyor...");
    console.log("📝 Post ID'leri:", postIds);

    const response = await fetch("/api/posts/reorder", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ postIds }),
    });

    console.log("🌐 Server response status:", response.status);
    const result = await response.json();
    console.log("📤 Server response:", result);

    if (!result.success) {
      console.error("❌ Sıralama kaydedilemedi:", result.message);
      showToast("❌ Sıralama kaydedilemedi!", "error", 3000);
    } else {
      if (result.lastUpdate) {
        lastKnownUpdate = result.lastUpdate;
      }
      console.log("✅ Sıralama başarıyla kaydedildi");
      showToast("💾 Sıralama kaydedildi!", "success", 2000);
    }
  } catch (error) {
    console.error("❌ Sıralama kaydetme hatası:", error);
    showToast("❌ Sıralama kaydedilemedi!", "error", 3000);
  }
}

// Edit formu oluştur
function createEditForm(post) {
  const existingFiles =
    post.files && Array.isArray(post.files)
      ? post.files
      : post.fileName
        ? [{ fileName: post.fileName, originalName: post.originalName }]
        : [];

  return `
    <div class="edit-form-section">
      <form id="edit-form-data-${post.id}">
        <input type="hidden" name="plannerMode" value="${escapeHtml(
    post.plannerMode || "single"
  )}">
        <input type="hidden" name="planBatchId" value="${escapeHtml(
    post.planBatchId || ""
  )}">
        <input type="hidden" name="planSequence" value="${post.planSequence ?? ""}">
        <input type="hidden" name="planTotal" value="${post.planTotal ?? ""}">
        <input type="hidden" name="planGeneratedAt" value="${escapeHtml(
    post.planGeneratedAt || ""
  )}">

        ${post.planBatchId
      ? `
        <div class="edit-form-group plan-info-banner">
          <div class="plan-info-badge">🗓️ Planlı Paylaşım</div>
          <p>${getPlanDetailText(post)}</p>
        </div>
        `
      : ""
    }
        <!-- Content Type Selection -->
        <div class="edit-form-group">
          <label class="edit-form-label">İçerik Türü</label>
          <div class="edit-content-type-options">
            <label class="edit-radio-option">
              <input type="radio" name="contentType" value="post" ${post.contentType === "post" ? "checked" : ""
    } onchange="toggleEditContentType(${post.id})">
              <span>📝 Post</span>
            </label>
            <label class="edit-radio-option">
              <input type="radio" name="contentType" value="story" ${post.contentType === "story" ? "checked" : ""
    } onchange="toggleEditContentType(${post.id})">
              <span>📱 Story</span>              </label>
              <label class="edit-radio-option">
                <input type="radio" name="contentType" value="combined" ${post.contentType === "combined" ? "checked" : ""
    } onchange="toggleEditContentType(${post.id})">
                <span>📝📱 Post ve Story</span>
              </label>
          </div>
        </div>

        <!-- Title -->
        <div class="edit-form-group">
          <label class="edit-form-label">📝 Paylaşım Başlığı</label>
          <input type="text" name="title" class="edit-form-input" value="${post.title || ""
    }" required>
        </div>

        <!-- Content Fields -->
        <div id="edit-content-fields-${post.id}">
          <!-- Post Content -->
          <div class="edit-form-group" id="edit-post-content-${post.id}" ${post.contentType === "story" ? 'style="display:none"' : ""
    }>
            <label class="edit-form-label">📝 Post İçeriği</label>
            <textarea name="content" class="edit-form-textarea" rows="4">${post.content || ""
    }</textarea>
          </div>

          <!-- Story Fields -->
          <div id="edit-story-content-${post.id}" ${post.contentType === "post" ? 'style="display:none"' : ""
    }>
            <div class="edit-form-group">
              <label class="edit-form-label">📱 Story Başlığı</label>
              <input type="text" name="storyLinkTitle" class="edit-form-input" value="${post.storyLinkTitle || ""
    }">
            </div>
            <div class="edit-form-group">
              <label class="edit-form-label">🔗 Story Link URL'si</label>
              <input type="url" name="storyLink" class="edit-form-input" value="${post.storyLink || ""
    }">
            </div>
          </div>
        </div>

        <!-- Notes -->
        <div class="edit-form-group">
          <label class="edit-form-label">📝 Notlar</label>
          <textarea name="notes" class="edit-form-textarea" rows="3">${post.notes || ""
    }</textarea>
        </div>

        <!-- Date and Time -->
        <div class="edit-form-grid">
          <div class="edit-form-group">
            <label class="edit-form-label">📅 Tarih</label>
            <input type="date" name="scheduledDate" class="edit-form-input" value="${post.scheduledDate
    }" required>
          </div>
          <div class="edit-form-group">
            <label class="edit-form-label">🕐 Saat</label>
            <input type="time" name="scheduledTime" class="edit-form-input" value="${post.scheduledTime
    }" required>
          </div>
        </div>

        <!-- File Upload -->
        <div class="edit-form-group">
          <label class="edit-form-label">📎 Dosyalar</label>
          <div class="edit-file-upload-section">
            <input type="file" name="files" id="edit-file-input-${post.id}" class="edit-file-input" multiple accept="image/*,video/*,.zip,.rar,.7z,application/zip,application/x-zip-compressed,application/x-rar-compressed,application/vnd.rar,application/x-7z-compressed,.pdf,application/pdf" onchange="handleEditFileSelect(${post.id}, event)">
            <p style="margin: 8px 0 4px 0; font-size: 0.85rem; color: #6c757d;">Yeni dosyalar eklemek için seçin:</p>
            <div id="edit-new-files-preview-${post.id}" style="margin-top: 5px;"></div>
          </div>
          
          ${existingFiles.length > 0
            ? `
            <div class="edit-existing-files" style="margin-top: 10px;">
              <div class="edit-existing-files-title" style="font-weight: 600; font-size: 0.9rem; margin-bottom: 6px;">Mevcut Dosyalar:</div>
              ${existingFiles
                .map(
                  (file, index) => `
                <div class="edit-existing-file-item" id="edit-file-${post.id}-${index}" style="display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 6px 10px; background: var(--bg-card, #fff); border: 1px solid var(--border-color, #e5e7eb); border-radius: 6px; margin-bottom: 6px;">
                  <div style="display: flex; align-items: center; gap: 6px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1;">
                    <span>📎</span>
                    <span class="file-name" style="font-weight: 500; font-size: 0.85rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${file.originalName || file.fileName}</span>
                  </div>
                  <input type="hidden" name="existingFile" value="${escapeHtml(file.fileName)}" class="existing-file-input" />
                  <button type="button" class="btn-text" onclick="removeExistingFileFromEdit(${post.id}, ${index})" title="Bu mevcut dosyayı kaldır" style="color: #e74c3c; cursor: pointer; border: none; background: none; font-size: 15px; padding: 2px 6px;">🗑️</button>
                </div>
              `
                )
                .join("")}
            </div>
          `
            : ""
          }
        </div>

        <!-- Account Selection -->
        <div class="edit-form-group">
          <label class="edit-form-label">👥 Hesap Seçimi</label>
          <div class="edit-accounts-section" onchange="updateEditSystemNote(${post.id})">
            <div class="edit-accounts-grid">
              ${createEditAccountGroups(post.selectedAccounts || [])}
            </div>
          </div>
        </div>
        <div id="edit-system-note-${post.id}">${systemNoteHtml(post.selectedAccounts, post.contentType)}</div>

        <!-- Actions -->
        <div class="edit-actions">
          <button type="button" class="edit-btn cancel" onclick="cancelEditMode(${post.id
    })">
            ❌ İptal
          </button>
          <button type="button" class="edit-btn save" onclick="savePost(${post.id
    })">
            💾 Kaydet
          </button>
        </div>
      </form>
    </div>
  `;
}

// Edit hesap grupları oluştur
function createEditAccountGroups(selectedAccounts) {
  const accountGroups = {
    ana: "🏛️ Ana Hesaplar",
    avm: "🏢 AVM Hesapları",
    park: "🌳 Park Hesapları",
    konsept: "🍴 Konsept Hesapları",
    markalar: "🏷️ Marka Hesapları",
  };

  // Aynı hesap birden fazla grupta olabilir (örn. ÖzdilekPark): her hesap bir kez gösterilir
  const shownAccounts = new Set();
  return Object.keys(accountGroups)
    .map((groupKey) => {
      const groupTitle = accountGroups[groupKey];
      const accounts = getAccountsByGroup(groupKey).filter((a) => {
        if (shownAccounts.has(a)) return false;
        shownAccounts.add(a);
        return true;
      });
      if (!accounts.length) return "";

      return `
      <div class="edit-account-group">
        <div class="edit-account-group-title">${groupTitle}</div>
        ${accounts
          .map((account) => {
            const platforms = accountPlatforms[account] || [];
            return platforms
              .map((platform) => {
                const accountKey = `${account}-${platform}`;
                const isSelected = selectedAccounts.includes(accountKey);
                return `
              <div class="edit-account-item">
                <input type="checkbox" name="selectedAccounts" value="${accountKey}" ${isSelected ? "checked" : ""
                  }>
                <label>${account} - ${platform}</label>
              </div>
            `;
              })
              .join("");
          })
          .join("")}
      </div>
    `;
    })
    .join("");
}

// Edit durumu yönetimi ve Heartbeat fonksiyonları
function startEditHeartbeat(postId) {
  stopEditHeartbeat();
  sendEditStatus(postId, true);
  editHeartbeatInterval = setInterval(() => {
    if (currentEditPostId === postId) {
      sendEditStatus(postId, true);
    } else {
      stopEditHeartbeat();
    }
  }, 4000); // 4 saniyede bir heartbeat gönder
}

function stopEditHeartbeat() {
  if (editHeartbeatInterval) {
    clearInterval(editHeartbeatInterval);
    editHeartbeatInterval = null;
  }
}

async function sendEditStatus(postId, isEditing) {
  try {
    const response = await fetch(`/api/posts/${postId}/editing`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ clientId, isEditing }),
    });
    
    // Eğer sunucu bu postun başkası tarafından düzenlendiğini dönerse
    const result = await response.json();
    if (isEditing && result.success === false && result.isEditing) {
      showToast("⚠️ Bu paylaşım başka bir kullanıcı tarafından düzenleniyor!", "error", 4000);
      cancelEditMode(postId);
    }
  } catch (error) {
    console.error("Edit durumu gönderme hatası:", error);
  }
}

// Görüntüleme durumu yönetimi (detaylar açıldığında)
async function sendViewStatus(postId, isViewing) {
  try {
    await fetch(`/api/posts/${postId}/viewing`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ clientId, isViewing }),
    });
  } catch (error) {
    console.error("Görüntüleme durumu gönderme hatası:", error);
  }
}

// Tüm açık kartların görüntüleme durumunu periyodik olarak yenileyelim (Heartbeat)
setInterval(() => {
  expandedPostIds.forEach((postId) => {
    sendViewStatus(postId, true);
  });
}, 4000);

// Edit mode başlat
function startEditMode(postId) {
  // Kart zaten edit-modundaysa tekrar işlem yapma
  const existingCard = document.getElementById(`post-card-${postId}`);
  if (existingCard && existingCard.classList.contains("edit-mode")) {
    return; // Zaten edit modunda
  }

  // Aktif düzenlenen post'u kaydet (mobilde yeniden render durumunda korunur)
  currentEditPostId = postId;
  startEditHeartbeat(postId);

  const card = document.getElementById(`post-card-${postId}`);
  const editForm = document.getElementById(`edit-form-${postId}`);
  const accordionContent = document.getElementById(
    `accordion-content-${postId}`
  );
  const editIndicator = document.getElementById(`edit-indicator-${postId}`);

  if (card && editForm) {
    // Edit mode'u aktive et
    card.classList.add("edit-mode", "expanded");
    editForm.style.display = "block";

    // Accordion içeriğini gizle
    if (accordionContent) accordionContent.style.display = "none";
    if (editIndicator) editIndicator.style.display = "block";

    // Accordion toggle ikonunu güncelle
    const icon = document.getElementById(`accordion-icon-${postId}`);
    const toggleText = document.getElementById(`accordion-text-${postId}`);
    if (icon) icon.textContent = "▼";
    if (toggleText) toggleText.textContent = "Düzenleme modunda";

    // Edit mode'dayken accordion toggle butonlarını devre dışı bırak
    const toggleButtons = card.querySelectorAll(".accordion-toggle-btn");
    toggleButtons.forEach((btn) => {
      btn.disabled = true;
      btn.style.opacity = "0.5";
      btn.style.cursor = "not-allowed";
      btn.style.pointerEvents = "none"; // Mobil dokunmatik olayları da engelle
      btn.style.display = "none"; // Butonları tamamen gizle
    });

    // Kart başlığına tıklama olayını da engelle
    const cardHeader = card.querySelector(".post-card-accordion-header");
    if (cardHeader) {
      cardHeader.style.pointerEvents = "none";
      cardHeader.style.cursor = "default";
    }

    // Kartın tümüne click event'lerini engelle
    card.style.pointerEvents = "auto"; // Kart içeriğini aktif bırak
    card.addEventListener("click", preventAccordionToggle, true);

    // Edit mode indicator'ını göster
    card.setAttribute("data-edit-mode", "true");

    console.log(`Post ${postId} edit mode'a geçti`);
  }
}

// Accordion toggle'ı engelleyen fonksiyon
function preventAccordionToggle(event) {
  const card = event.currentTarget;
  if (card.classList.contains("edit-mode")) {
    // Edit form içindeki elementlere tıklamaya izin ver
    const editForm = card.querySelector('[id^="edit-form-"]');
    if (editForm && editForm.contains(event.target)) {
      return; // Edit form içindeki elementlere dokunma
    }

    // Accordion toggle butonlarına tıklamayı engelle
    const isToggleButton = event.target.closest(".accordion-toggle-btn");
    if (isToggleButton) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      console.log("Edit mode'da accordion toggle engellendi");
      return false;
    }
  }
}

// Edit mode iptal et
function cancelEditMode(postId) {
  // ... existing code ...

  // Düzenleme modu kapatıldığında takip değişkenini sıfırla
  if (currentEditPostId === postId) {
    currentEditPostId = null;
    stopEditHeartbeat();
    sendEditStatus(postId, false);
  }

  // ... existing code ...

  const card = document.getElementById(`post-card-${postId}`);
  const editForm = document.getElementById(`edit-form-${postId}`);
  const accordionContent = document.getElementById(
    `accordion-content-${postId}`
  );
  const editIndicator = document.getElementById(`edit-indicator-${postId}`);

  if (card && editForm) {
    // Edit mode'u deaktive et
    card.classList.remove("edit-mode");
    editForm.style.display = "none";

    // Accordion içeriğini tekrar göster
    if (accordionContent) accordionContent.style.display = "";
    if (editIndicator) editIndicator.style.display = "none";

    // Accordion toggle butonlarını yeniden aktive et
    const toggleButtons = card.querySelectorAll(".accordion-toggle-btn");
    toggleButtons.forEach((btn) => {
      btn.disabled = false;
      btn.style.opacity = "";
      btn.style.cursor = "";
      btn.style.pointerEvents = ""; // Mobil dokunmatik olayları tekrar aktive et
      btn.style.display = ""; // Butonları tekrar göster
    });

    // Kart başlığına tıklama olayını da tekrar aktive et
    const cardHeader = card.querySelector(".post-card-accordion-header");
    if (cardHeader) {
      cardHeader.style.pointerEvents = "";
      cardHeader.style.cursor = "";
    }

    // Click event listener'ı kaldır
    card.removeEventListener("click", preventAccordionToggle, true);
    card.removeAttribute("data-edit-mode");

    // Accordion toggle ikonunu ve metnini resetle
    const icon = document.getElementById(`accordion-icon-${postId}`);
    const toggleText = document.getElementById(`accordion-text-${postId}`);
    if (card.classList.contains("expanded")) {
      if (icon) icon.textContent = "▼";
      if (toggleText) toggleText.textContent = "Detayları gizle";
    } else {
      if (icon) icon.textContent = "▶";
      if (toggleText) toggleText.textContent = "Detayları göster";
    }

    console.log(`Post ${postId} edit mode'dan çıktı`);
    editFormSelectedFiles.delete(postId);
  }
}

// Edit Formu Dosya Yönetimi
const editFormSelectedFiles = new Map();

function handleEditFileSelect(postId, event) {
  const newFiles = Array.from(event.target.files || []);
  if (!editFormSelectedFiles.has(postId)) {
    editFormSelectedFiles.set(postId, []);
  }
  const currentFiles = editFormSelectedFiles.get(postId);
  newFiles.forEach((file) => {
    const alreadyExists = currentFiles.some(
      (f) => f.name === file.name && f.size === file.size
    );
    if (!alreadyExists) {
      currentFiles.push(file);
    }
  });
  syncEditFileInput(postId);
  renderEditNewFilesPreview(postId);
}

function removeEditNewFile(postId, index) {
  if (editFormSelectedFiles.has(postId)) {
    const currentFiles = editFormSelectedFiles.get(postId);
    if (index >= 0 && index < currentFiles.length) {
      currentFiles.splice(index, 1);
      syncEditFileInput(postId);
      renderEditNewFilesPreview(postId);
    }
  }
}

function syncEditFileInput(postId) {
  const input = document.getElementById(`edit-file-input-${postId}`);
  if (!input) return;
  try {
    const dt = new DataTransfer();
    const currentFiles = editFormSelectedFiles.get(postId) || [];
    currentFiles.forEach((file) => dt.items.add(file));
    input.files = dt.files;
  } catch (err) {
    console.error("Edit DataTransfer sync hatası:", err);
  }
}

function renderEditNewFilesPreview(postId) {
  const preview = document.getElementById(`edit-new-files-preview-${postId}`);
  if (!preview) return;
  const currentFiles = editFormSelectedFiles.get(postId) || [];
  if (currentFiles.length > 0) {
    let html = '<div class="file-list" style="margin-top: 5px;">';
    for (let i = 0; i < currentFiles.length; i++) {
      const file = currentFiles[i];
      const fileSize = (file.size / 1024 / 1024).toFixed(2);
      const fileType = fileTypeIcon(file.type, file.name);
      html += `
        <div class="file-item" style="display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 4px 8px; background: rgba(52, 152, 219, 0.08); border: 1px dashed #3498db; border-radius: 6px; margin-bottom: 4px;">
          <div style="display: flex; align-items: center; gap: 6px; flex: 1; min-width: 0;">
            <span>${fileType}</span>
            <span style="font-size: 0.85rem; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${file.name}</span>
            <span style="font-size: 0.75rem; color: #666; flex-shrink: 0;">(${fileSize} MB - Yeni)</span>
          </div>
          <button type="button" onclick="removeEditNewFile(${postId}, ${i})" title="Yeni seçilen dosyayı kaldır" style="background: none; border: none; cursor: pointer; color: #e74c3c; font-size: 14px; padding: 2px 6px;">🗑️</button>
        </div>
      `;
    }
    html += '</div>';
    preview.innerHTML = html;
  } else {
    preview.innerHTML = "";
    const input = document.getElementById(`edit-file-input-${postId}`);
    if (input) input.value = "";
  }
}

function removeExistingFileFromEdit(postId, index) {
  const fileElem = document.getElementById(`edit-file-${postId}-${index}`);
  if (fileElem) {
    fileElem.remove();
    const container = document.querySelector(`#edit-form-data-${postId} .edit-existing-files`);
    const remaining = container ? container.querySelectorAll(".edit-existing-file-item") : [];
    if (remaining.length === 0 && container) {
      container.innerHTML = '<div style="font-size: 0.85rem; color: #888; font-style: italic; padding: 4px 0;">Mevcut dosya kalmadı (Tümü kaldırılacak).</div>';
    }
  }
}

// Content type toggle (edit mode)
function toggleEditContentType(postId) {
  updateEditSystemNote(postId);
  const form = document.getElementById(`edit-form-data-${postId}`);
  const contentType = form.querySelector(
    'input[name="contentType"]:checked'
  ).value;
  const postContentDiv = form.querySelector(`#edit-post-content-${postId}`);
  const storyContentDiv = form.querySelector(`#edit-story-content-${postId}`);

  if (contentType === "post") {
    postContentDiv.style.display = "block";
    storyContentDiv.style.display = "none";
  } else if (contentType === "story") {
    postContentDiv.style.display = "none";
    storyContentDiv.style.display = "block";
  } else if (contentType === "combined") {
    postContentDiv.style.display = "block";
    storyContentDiv.style.display = "block";
  }
}

// Post kaydet (edit)
async function savePost(postId) {
  const form = document.getElementById(`edit-form-data-${postId}`);
  const saveButton = document.querySelector(
    `#edit-form-${postId} .edit-btn.save`
  );

  if (!form) {
    console.error("Edit form bulunamadı");
    return;
  }

  // Button'u deaktive et
  if (saveButton) {
    saveButton.disabled = true;
    saveButton.innerHTML = "⏳ Kaydediliyor...";
  }

  try {
    const formData = new FormData();

    // Form verilerini topla
    const formElements = form.elements;
    for (let element of formElements) {
      if (element.name) {
        if (
          element.type === "checkbox" &&
          element.name === "selectedAccounts"
        ) {
          // Checkbox'ları ayrı işle
          continue;
        } else if (element.type === "file") {
          // Dosyaları ayrı işle
          if (element.files && element.files.length > 0) {
            for (let file of element.files) {
              formData.append("files", file);
            }
          }
        } else if (element.type === "radio") {
          if (element.checked) {
            formData.append(element.name, element.value);
          }
        } else if (element.name !== "existingFile") {
          formData.append(element.name, element.value);
        }
      }
    }

    // Selected accounts'ları topla
    const selectedAccounts = [];
    const accountCheckboxes = form.querySelectorAll(
      'input[name="selectedAccounts"]:checked'
    );
    accountCheckboxes.forEach((checkbox) => {
      selectedAccounts.push(checkbox.value);
    });
    formData.append("selectedAccounts", JSON.stringify(selectedAccounts));

    // Mevcut dosyalardan silinmeyenleri (kalanları) topla
    const existingFileInputs = form.querySelectorAll('input.existing-file-input');
    const keptExistingFiles = [];
    existingFileInputs.forEach(input => {
      if (input.value) keptExistingFiles.push(input.value);
    });
    formData.append("keptExistingFiles", JSON.stringify(keptExistingFiles));
    formData.append("keepExistingFiles", keptExistingFiles.length > 0 ? "true" : "false");

    console.log("Edit formu gönderiliyor:", postId, "Kalan mevcut dosyalar:", keptExistingFiles);

    const response = await fetch(`/api/posts/${postId}`, {
      method: "PUT",
      body: formData,
    });

    const result = await response.json();

    if (result.success) {
      if (result.lastUpdate) {
        lastKnownUpdate = result.lastUpdate;
      }
      showMessage("Paylaşım başarıyla güncellendi!", "success");
      showToast("🟠 Paylaşım başarıyla düzenlendi!", "warning", 5000);
      playNotificationSound('editPost');

      // Edit mode'dan çık
      cancelEditMode(postId);

      // Post'u dinamik olarak güncelle
      updatePostInList(result.post);

      // Düzenlendi banner'ını göster
      const editedBanner = document.getElementById(`edited-banner-${postId}`);
      if (editedBanner) {
        editedBanner.style.display = "block";

        // 5 saniye sonra banner'ı gizle
        setTimeout(() => {
          editedBanner.style.display = "none";
        }, 5000);
      }
    } else {
      console.error("Güncelleme hatası:", result.message);
      showMessage("Hata: " + result.message, "error");
    }
  } catch (error) {
    console.error("Edit kaydetme hatası:", error);
    showMessage("Güncelleme sırasında hata oluştu!", "error");
  } finally {
    // Button'u yeniden aktive et
    if (saveButton) {
      saveButton.disabled = false;
      saveButton.innerHTML = "💾 Kaydet";
    }
  }
}

// Accordion açma/kapama fonksiyonu
function toggleAccordion(postId, event) {
  const card = document.getElementById(`post-card-${postId}`);

  // Edit mode'dayken accordion kapatılmasın - MUTLAK ENGEL
  if (
    card &&
    (card.classList.contains("edit-mode") ||
      card.hasAttribute("data-edit-mode"))
  ) {
    console.log(
      `Post ${postId} edit mode'da, accordion işlemi MUTLAK OLARAK iptal edildi`
    );
    if (event) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
    }
    return false;
  }

  // Event'i kontrol et - mobil scroll event'lerini engelle
  if (event && event.type === "touchmove") {
    console.log(
      `Post ${postId} scroll event'i tespit edildi, accordion işlemi iptal edildi`
    );
    return;
  }

  const content = document.getElementById(`accordion-content-${postId}`);
  const topButton = document.getElementById(`accordion-toggle-top-${postId}`);
  const bottomButton = document.getElementById(
    `accordion-toggle-bottom-${postId}`
  );

  // Buton devre dışıysa işlem yapma
  if (topButton && topButton.disabled) {
    console.log(`Post ${postId} accordion butonu devre dışı`);
    return;
  }

  // Mobil scroll koruması - kart üzerinde scroll event'i aktifse accordion'u tetikleme
  if (card && card.hasAttribute("data-is-scrolling")) {
    console.log(
      `Post ${postId} şu anda scroll yapılıyor, accordion işlemi iptal edildi`
    );
    return;
  }

  if (card && content && topButton && bottomButton) {
    if (card.classList.contains("expanded")) {
      // Kapat
      card.classList.remove("expanded");
      topButton.style.display = "flex";
      bottomButton.style.display = "none";

      // Üstteki buton text'ini güncelle
      const topText = topButton.querySelector(".accordion-toggle-text");
      const topIcon = topButton.querySelector(".accordion-toggle-icon");
      if (topText && topIcon) {
        topText.textContent = "Detayları göster";
        topIcon.textContent = "▶";
      }
    } else {
      // Aç
      card.classList.add("expanded");
      topButton.style.display = "none";
      bottomButton.style.display = "flex";
      
      // Detaylar açıldığında hemen en güncel düzenleme kilidi durumunu getir
      checkForUpdates();
    }
  }

  // Accordion durumuna göre Set'i güncelle ve sunucuya bildir
  if (card) {
    if (card.classList.contains("expanded")) {
      expandedPostIds.add(postId);
      sendViewStatus(postId, true);
    } else {
      expandedPostIds.delete(postId);
      sendViewStatus(postId, false);
    }
  }
}

// Progress detaylarını aç/kapat
function toggleProgressDetails(postId) {
  const details = document.getElementById(`progress-details-${postId}`);
  const toggle = document.getElementById(`progress-toggle-${postId}`);

  if (details && toggle) {
    if (details.classList.contains("show")) {
      details.classList.remove("show");
      toggle.classList.remove("expanded");
    } else {
      details.classList.add("show");
      toggle.classList.add("expanded");

      // Scroll indicator'ları güncelle
      setTimeout(() => {
        updateScrollIndicators(details);

        // Scroll event listener ekle
        details.addEventListener("scroll", () => {
          updateScrollIndicators(details);
        });
      }, 100);
    }
  }
}

// Scroll indicator'ları güncelle
function updateScrollIndicators(element) {
  if (!element) return;

  const canScrollUp = element.scrollTop > 5;
  const canScrollDown =
    element.scrollTop < element.scrollHeight - element.clientHeight - 5;

  if (canScrollUp) {
    element.classList.add("can-scroll-up");
  } else {
    element.classList.remove("can-scroll-up");
  }

  if (canScrollDown) {
    element.classList.add("can-scroll-down");
  } else {
    element.classList.remove("can-scroll-down");
  }
}

// Sayfa render fonksiyonu (modern kartlar için)
function renderCurrentPagePosts() {
  if (allPosts.length === 0) {
    return;
  }

  const postsContainer = document.getElementById("postsContainer");
  if (!postsContainer) {
    console.error("Posts container bulunamadı");
    return;
  }

  postsContainer.innerHTML = "";

  // Mevcut sayfa için postları filtreleyelim
  const startIndex = (currentPage - 1) * postsPerPage;
  const endIndex = startIndex + postsPerPage;
  const currentPagePosts = allPosts.slice(startIndex, endIndex);

  currentPagePosts.forEach((post) => {
    const postCard = createModernPostCard(post);
    postsContainer.appendChild(postCard);

    // Kart daha önce açık bırakıldıysa tekrar genişlet
    if (expandedPostIds.has(post.id)) {
      postCard.classList.add("expanded");
      const topButton = document.getElementById(
        `accordion-toggle-top-${post.id}`
      );
      const bottomButton = document.getElementById(
        `accordion-toggle-bottom-${post.id}`
      );
      if (topButton && bottomButton) {
        topButton.style.display = "none";
        bottomButton.style.display = "flex";
      }
    }
  });

  // Eğer bir gönderi düzenleniyorsa yeniden göster
  if (currentEditPostId) {
    const editCard = document.getElementById(`post-card-${currentEditPostId}`);
    if (editCard && !editCard.classList.contains("edit-mode")) {
      startEditMode(currentEditPostId);
    }
  }

  console.log("Mevcut sayfa modern kartları güncellendi");
}

// HTML escape fonksiyonu - metinlerdeki özel karakterleri güvenli hale getirir
function escapeHtml(text) {
  if (!text) return "";
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// Kopyalama: tek, delege edilmiş dinleyici (metindeki tırnak/ters tırnak artık butonu bozmaz)
const copyTextCache = new Map();
document.addEventListener("click", (e) => {
  const btn = e.target.closest && e.target.closest("[data-copy-post]");
  if (!btn) return;
  e.preventDefault();
  e.stopPropagation();
  const id = btn.dataset.copyPost;
  const field = btn.dataset.copyField;
  const post = allPosts.find((p) => String(p.id) === String(id));
  let text = field === "content" ? copyTextCache.get(`${id}:content`) : post && post[field];
  if (field === "content" && !text && post) text = post.content;
  copyToClipboard(String(text || ""), btn);
});

// Kopyalama fonksiyonu
function copyToClipboard(text, button) {
  // Modern tarayıcılarda clipboard API'sini dene
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showSuccessState(button);
      })
      .catch(() => {
        fallbackCopyToClipboard(text, button);
      });
  } else {
    // Clipboard API kullanılamazsa fallback kullan
    fallbackCopyToClipboard(text, button);
  }
}

// Fallback kopyalama fonksiyonu
function fallbackCopyToClipboard(text, button) {
  try {
    // Textarea oluştur
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.setAttribute("readonly", "");
    textArea.style.position = "fixed";
    textArea.style.top = "0";
    textArea.style.left = "0";
    textArea.style.opacity = "0";
    textArea.style.fontSize = "16px"; // iOS zoom önleme
    document.body.appendChild(textArea);

    // Metni seç ve kopyala (iOS için setSelectionRange gerekir)
    textArea.focus();
    textArea.select();
    textArea.setSelectionRange(0, text.length);

    const successful = document.execCommand("copy");
    document.body.removeChild(textArea);

    if (successful) {
      showSuccessState(button);
    } else {
      showErrorState(button);
    }
  } catch (err) {
    console.error("Kopyalama hatası:", err);
    showErrorState(button);
  }
}

// Başarılı durum göster
function showSuccessState(button) {
  const originalText = button.textContent;
  const originalBackground = button.style.background;

  button.textContent = "✅ Kopyalandı";
  button.style.background = "#27ae60";
  if (typeof showToast === "function") showToast("📋 Panoya kopyalandı", "success", 1500);

  setTimeout(() => {
    button.textContent = originalText;
    button.style.background = originalBackground;
  }, 1500);
}

// Hata durumu göster
function showErrorState(button) {
  const originalText = button.textContent;
  const originalBackground = button.style.background;

  button.textContent = "❌";
  button.style.background = "#e74c3c";

  setTimeout(() => {
    button.textContent = originalText;
    button.style.background = originalBackground || "#3498db";
  }, 1500);
}

// Durum güncelle
async function updateStatus(postId, newStatus) {
  console.log(`Post ${postId} durumu güncelleniyor: ${newStatus}`);

  // Optimistik Güncelleme: Dropdown rengini anında değiştir
  const statusDropdown = document.querySelector(
    `#post-card-${postId} .status-dropdown-header`
  );
  let oldStatus = "";
  if (statusDropdown) {
    const statusClasses = ['status-planlandı', 'status-yapılıyor', 'status-yapıldı', 'status-beklemede', 'status-iptal'];
    statusClasses.forEach(cls => {
      if (statusDropdown.classList.contains(cls)) {
        oldStatus = cls.replace("status-", "");
        statusDropdown.classList.remove(cls);
      }
    });
    statusDropdown.classList.add(`status-${newStatus}`);
  }

  try {
    const response = await fetch(`/api/posts/${postId}/status`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status: newStatus }),
    });

    const result = await response.json();

    if (result.success) {
      if (result.lastUpdate) {
        lastKnownUpdate = result.lastUpdate;
      }
      showMessage("Durum güncellendi!", "success");
      showToast("📝 Paylaşım durumu güncellendi!", "success", 3000);
      playNotificationSound('statusChange');

      // Post'u dinamik olarak güncelle (accordion durumunu koruyarak)
      updatePostInList(result.post);
      // Geciken paylaşımları ve alarmı anında kontrol et
      checkLatePosts();
    } else {
      showMessage("Hata: " + result.message, "error");
      // Status'u eski haline döndür
      if (statusDropdown && oldStatus) {
        statusDropdown.classList.remove(`status-${newStatus}`);
        statusDropdown.classList.add(`status-${oldStatus}`);
        statusDropdown.value = oldStatus;
      }
    }
  } catch (error) {
    console.error("Durum güncelleme hatası:", error);
    showMessage("Durum güncellenemedi!", "error");
    // Status'u eski haline döndür
    if (statusDropdown && oldStatus) {
      statusDropdown.classList.remove(`status-${newStatus}`);
      statusDropdown.classList.add(`status-${oldStatus}`);
      statusDropdown.value = oldStatus;
    }
  }
}

// Post sil
async function deletePost(postId) {
  if (!confirm("Bu paylaşımı silmek istediğinizden emin misiniz?")) {
    return;
  }

  console.log(`Post siliniyor: ${postId}`);
  try {
    const response = await fetch(`/api/posts/${postId}`, {
      method: "DELETE",
    });

    const result = await response.json();

    if (result.success) {
      if (result.lastUpdate) {
        lastKnownUpdate = result.lastUpdate;
      }
      showMessage("Paylaşım silindi!", "success");
      showToast("🗑️ Paylaşım başarıyla silindi!", "error", 3000);

      // Post'u dinamik olarak listeden kaldır
      removePostFromList(postId);
    } else {
      showMessage("Hata: " + result.message, "error");
    }
  } catch (error) {
    console.error("Post silme hatası:", error);
    showMessage("Paylaşım silinemedi!", "error");
  }
}

// Yeni post'u dinamik olarak listeye ekle
function addNewPostToList(newPost) {
  console.log("Yeni post eklendi, ilk sayfaya gidiliyor:", newPost.id);

  // İlk sayfaya git
  currentPage = 1;

  // Post listesini yeniden yükle
  loadPosts();

  console.log(`Yeni post eklendi. Post ID: ${newPost.id}`);
}

// Post'u dinamik olarak listeden kaldır
function removePostFromList(postId) {
  console.log("Post listeden kaldırılıyor:", postId);

  // Post'u listeden kaldır
  const originalLength = allPosts.length;
  allPosts = allPosts.filter((post) => post.id != postId);

  if (allPosts.length < originalLength) {
    // Post sayısını güncelle
    const countElement = document.getElementById("postCount");
    if (countElement) {
      countElement.textContent = allPosts.length;
    }
    const totalShareCountElement = document.getElementById("totalShareCount");
    if (totalShareCountElement) {
      let totalShares = 0;
      allPosts.forEach((p) => {
        if (p.selectedAccounts && Array.isArray(p.selectedAccounts)) {
          totalShares += p.selectedAccounts.length;
        }
      });
      totalShareCountElement.textContent = totalShares;
    }

    // Sayfalama bilgilerini güncelle
    totalPages = Math.ceil(allPosts.length / postsPerPage);

    // Eğer mevcut sayfa artık mevcut değilse son sayfaya git
    if (currentPage > totalPages && totalPages > 0) {
      currentPage = totalPages;
    }

    // Eğer hiç post kalmadıysa ilk sayfaya git
    if (allPosts.length === 0) {
      currentPage = 1;
    }

    // Sayfa görünümünü güncelle
    renderCurrentPagePosts();
    updatePaginationControls();

    console.log(`Post silindi. Kalan: ${allPosts.length}`);
  } else {
    console.warn("Post listede bulunamadı:", postId);
  }
}

// Post'u dinamik olarak listede güncelle
function updatePostInList(updatedPost) {
  updatedPost = normalizePostAccounts(updatedPost);
  console.log("Post listede güncelleniyor:", updatedPost.id);

  // Aktif filtreleri kontrol et
  const searchInput = document.getElementById("searchInput");
  const activeStatusFilter = searchInput ? searchInput.dataset.status : "";
  const activeContentTypeFilter = searchInput ? searchInput.dataset.contentType : "";
  const activeTodayFilter = searchInput ? searchInput.dataset.filter : "";
  const filterDate = document.getElementById("filterDate")?.value;
  const filterTime = document.getElementById("filterTime")?.value;

  let stillMatches = true;

  if (activeStatusFilter) {
    // "Yapılıyor" ayrı bir bölüm değil, "Planlandı" ile birlikte listelenir
    const allowedStatuses = activeStatusFilter.split(",");
    if (allowedStatuses.includes("planlandı") && !allowedStatuses.includes("yapılıyor")) {
      allowedStatuses.push("yapılıyor");
    }
    if (!allowedStatuses.includes(updatedPost.status)) {
      stillMatches = false;
    }
  }
  if (activeContentTypeFilter && updatedPost.contentType !== activeContentTypeFilter) {
    stillMatches = false;
  }
  if (activeTodayFilter === "today") {
    const today = new Date().toISOString().slice(0, 10);
    if (updatedPost.scheduledDate !== today) {
      stillMatches = false;
    }
  }
  if (filterDate && updatedPost.scheduledDate !== filterDate) {
    stillMatches = false;
  }
  if (filterTime && updatedPost.scheduledTime !== filterTime) {
    stillMatches = false;
  }
  if (searchInput && searchInput.value) {
    const term = searchInput.value.toLowerCase();
    const titleMatch = updatedPost.title && updatedPost.title.toLowerCase().includes(term);
    const contentMatch = updatedPost.content && updatedPost.content.toLowerCase().includes(term);
    const notesMatch = updatedPost.notes && updatedPost.notes.toLowerCase().includes(term);
    if (!titleMatch && !contentMatch && !notesMatch) {
      stillMatches = false;
    }
  }

  if (!stillMatches) {
    console.log("Post artık aktif filtrelere uymuyor, liste yeniden yükleniyor...");
    loadPosts();
    return;
  }

  // Post'u listede bul ve güncelle
  const postIndex = allPosts.findIndex((post) => post.id == updatedPost.id);

  if (postIndex !== -1) {
    allPosts[postIndex] = updatedPost;

    // Mevcut accordion durumunu kaydet
    const postCard = document.getElementById(`post-card-${updatedPost.id}`);
    const isExpanded = postCard && postCard.classList.contains("expanded");
    const isEditMode = postCard && postCard.classList.contains("edit-mode");
    const progressDetailsOpen =
      document.getElementById(`progress-details-${updatedPost.id}`) &&
      document
        .getElementById(`progress-details-${updatedPost.id}`)
        .classList.contains("show");

    // Sadece ilgili post kartını güncelle
    updateSinglePostCard(
      updatedPost,
      isExpanded,
      isEditMode,
      progressDetailsOpen
    );

    console.log(`Post güncellendi: ${updatedPost.id}`);
  } else {
    console.warn("Güncellenecek post listede bulunamadı:", updatedPost.id);
    // Fallback olarak tam listeyi yeniden yükle
    loadPosts();
  }
}

// Tek bir post kartını güncelle (accordion durumunu korur)
function updateSinglePostCard(
  post,
  wasExpanded = false,
  wasEditMode = false,
  progressWasOpen = false
) {
  const existingCard = document.getElementById(`post-card-${post.id}`);
  if (!existingCard) {
    console.warn("Güncellenecek post kartı bulunamadı:", post.id);
    return;
  }

  // Yeni kartı oluştur
  const newCard = createModernPostCard(post);

  // Eski durumları geri yükle
  if (wasExpanded) {
    newCard.classList.add("expanded");
    const topButton = newCard.querySelector(`#accordion-toggle-top-${post.id}`);
    const bottomButton = newCard.querySelector(`#accordion-toggle-bottom-${post.id}`);
    if (topButton) topButton.style.display = "none";
    if (bottomButton) bottomButton.style.display = "flex";
  }

  if (wasEditMode) {
    newCard.classList.add("edit-mode");
    const editForm = newCard.querySelector(`#edit-form-${post.id}`);
    const accordionContent = newCard.querySelector(
      `#accordion-content-${post.id}`
    );
    const editIndicator = newCard.querySelector(`#edit-indicator-${post.id}`);

    if (editForm) editForm.style.display = "block";
    if (accordionContent) accordionContent.style.display = "none";
    if (editIndicator) editIndicator.style.display = "block";
  }

  if (progressWasOpen) {
    setTimeout(() => {
      const progressDetails = newCard.querySelector(
        `#progress-details-${post.id}`
      );
      const progressToggle = newCard.querySelector(
        `#progress-toggle-${post.id}`
      );
      if (progressDetails) progressDetails.classList.add("show");
      if (progressToggle) progressToggle.classList.add("expanded");
    }, 50);
  }

  // Eski kartı yeni kartla değiştir
  existingCard.parentNode.replaceChild(newCard, existingCard);

  console.log(`Post kartı güncellendi ve durum korundu: ${post.id}`);

  // Accordion Set senkronizasyonu
  if (wasExpanded) {
    expandedPostIds.add(post.id);
  } else {
    expandedPostIds.delete(post.id);
  }
}

// Verileri dışa aktar
function exportData() {
  console.log("Veriler dışa aktarılıyor...");
  window.open("/api/export", "_blank");
}

let lastPostsSignature = "";
async function loadPosts(options = {}) {
  const searchInput = document.getElementById("searchInput");
  const searchTerm = searchInput ? searchInput.value : "";
  const filter = searchInput ? searchInput.dataset.filter : "";
  const contentType = searchInput ? searchInput.dataset.contentType : "";
  const status = searchInput ? searchInput.dataset.status : "";
  const plannerMode = searchInput ? searchInput.dataset.plannerMode : "";

  console.log("Postlar yükleniyor...");
  try {
    let url = "/api/posts?";
    if (searchTerm) {
      url += `search=${encodeURIComponent(searchTerm)}&`;
    }
    if (filter) {
      url += `filter=${encodeURIComponent(filter)}&`;
    }
    if (contentType) {
      url += `contentType=${encodeURIComponent(contentType)}&`;
    }
    if (status) {
      url += `status=${encodeURIComponent(status)}&`;
    }
    if (plannerMode) {
      url += `plannerMode=${encodeURIComponent(plannerMode)}&`;
    }

    const response = await fetch(url);
    const rawText = await response.text();
    // Anlık senkron/yoklama ile gelen yeniden yüklemede veri aynıysa kartları baştan çizme
    const signature = url + "|" + (document.getElementById("filterDate")?.value || "") + "|" + (document.getElementById("filterTime")?.value || "") + "|" + rawText;
    if (options.skipIfUnchanged && signature === lastPostsSignature) return;
    lastPostsSignature = signature;
    let posts = JSON.parse(rawText);
    posts = posts.map(normalizePostAccounts);
    console.log(`${posts.length} post yüklendi`);

    // Tarih ve saat filtreleme (frontend'de)
    const filterDate = document.getElementById("filterDate")?.value;
    const filterTime = document.getElementById("filterTime")?.value;

    if (filterDate || filterTime) {
      posts = posts.filter((post) => {
        let matches = true;

        // Tarih filtresi
        if (filterDate && post.scheduledDate !== filterDate) {
          matches = false;
        }

        // Saat filtresi
        if (filterTime && post.scheduledTime !== filterTime) {
          matches = false;
        }

        return matches;
      });
      console.log(`Tarih/saat filtresinden sonra ${posts.length} post kaldı`);
    }

    // Server'dan gelen sıralama zaten doğru (manuel sıralama varsa korunur, yoksa ID'ye göre sıralı)
    // Client tarafında tekrar sıralamaya gerek yok

    renderPostsTable(posts);
    const countElement = document.getElementById("postCount");
    if (countElement) {
      countElement.textContent = posts.length;
    }
    const totalShareCountElement = document.getElementById("totalShareCount");
    if (totalShareCountElement) {
      let totalShares = 0;
      posts.forEach((p) => {
        if (p.selectedAccounts && Array.isArray(p.selectedAccounts)) {
          totalShares += p.selectedAccounts.length;
        }
      });
      totalShareCountElement.textContent = totalShares;
    }
    // Geciken paylaşımları kontrol et
    checkLatePosts();
  } catch (error) {
    console.error("Post yükleme hatası:", error);
    showMessage("Postlar yüklenemedi!", "error");
  }
}

// Sayfalama fonksiyonları
function goToPage(page) {
  if (page < 1 || page > totalPages) {
    return;
  }

  currentPage = page;

  // Sadece tabloyu yeniden render et (tüm postları yeniden yüklemeden)
  renderCurrentPagePosts();
  updatePaginationControls();

  console.log(`Sayfa ${currentPage}'e geçildi`);
}

function updatePaginationControls() {
  // Sayfa bilgilerini güncelle
  const pageInfo = document.getElementById("pageInfo");
  if (pageInfo) {
    pageInfo.textContent = `Sayfa ${currentPage} / ${totalPages}`;
  }

  const showingInfo = document.getElementById("showingInfo");
  if (showingInfo) {
    const startItem = (currentPage - 1) * postsPerPage + 1;
    const endItem = Math.min(currentPage * postsPerPage, allPosts.length);
    showingInfo.textContent = `${startItem}-${endItem} arası gösteriliyor, toplam ${allPosts.length} paylaşım`;
  }

  // Buton durumlarını güncelle
  const firstPageBtn = document.getElementById("firstPageBtn");
  const prevPageBtn = document.getElementById("prevPageBtn");
  const nextPageBtn = document.getElementById("nextPageBtn");
  const lastPageBtn = document.getElementById("lastPageBtn");

  if (firstPageBtn) firstPageBtn.disabled = currentPage === 1;
  if (prevPageBtn) prevPageBtn.disabled = currentPage === 1;
  if (nextPageBtn) nextPageBtn.disabled = currentPage === totalPages;
  if (lastPageBtn) lastPageBtn.disabled = currentPage === totalPages;

  // Sayfa numaralarını oluştur
  updatePageNumbers();
}

function updatePageNumbers() {
  const pageNumbers = document.getElementById("pageNumbers");
  if (!pageNumbers) return;

  pageNumbers.innerHTML = "";

  // Sayfa numarası göstermek için mantık
  let startPage = Math.max(1, currentPage - 2);
  let endPage = Math.min(totalPages, currentPage + 2);

  // İlk sayfalar
  if (startPage > 1) {
    pageNumbers.appendChild(createPageButton(1));
    if (startPage > 2) {
      const dots = document.createElement("span");
      dots.textContent = "...";
      dots.className = "page-dots";
      pageNumbers.appendChild(dots);
    }
  }

  // Orta sayfalar
  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.appendChild(createPageButton(i));
  }

  // Son sayfalar
  if (endPage < totalPages) {
    if (endPage < totalPages - 1) {
      const dots = document.createElement("span");
      dots.textContent = "...";
      dots.className = "page-dots";
      pageNumbers.appendChild(dots);
    }
    pageNumbers.appendChild(createPageButton(totalPages));
  }
}

function createPageButton(pageNum) {
  const button = document.createElement("button");
  button.textContent = pageNum;
  button.className = `page-number ${pageNum === currentPage ? "active" : ""}`;
  button.onclick = () => goToPage(pageNum);
  return button;
}

// ============================================================================
// POLLING MEKANİZMASI - Çoklu sekme desteği için
// ============================================================================

// Polling değişkenleri
let lastKnownUpdate = Date.now();
let pollingInterval = null;
let isPageActive = true;

// Diğer kullanıcıların düzenleme durumunu güncelle
function updateActiveEditsUI(activeEdits) {
  const cards = document.querySelectorAll(".post-card");
  cards.forEach((card) => {
    const postId = card.id.replace("post-card-", "");
    const warningEl = document.getElementById(`edit-warning-${postId}`);
    if (!warningEl) return;

    const editorClientId = activeEdits[postId];
    if (editorClientId && editorClientId !== clientId) {
      warningEl.style.display = "inline-flex";
    } else {
      warningEl.style.display = "none";
    }
  });
}

// Diğer kullanıcıların görüntüleme durumunu güncelle
function updateActiveViewsUI(activeViews) {
  const cards = document.querySelectorAll(".post-card");
  cards.forEach((card) => {
    const postId = card.id.replace("post-card-", "");
    const warningEl = document.getElementById(`view-warning-${postId}`);
    if (!warningEl) return;

    const viewerClientId = activeViews[postId];
    if (viewerClientId && viewerClientId !== clientId) {
      warningEl.style.display = "inline-flex";
    } else {
      warningEl.style.display = "none";
    }
  });
}

// Son güncelleme zamanını kontrol et
async function checkForUpdates() {
  try {
    const response = await fetch("/api/last-update");
    const result = await response.json();

    if (result.activeEdits) {
      updateActiveEditsUI(result.activeEdits);
    }
    if (result.activeViews) {
      updateActiveViewsUI(result.activeViews);
    }

    if (result.lastUpdate > lastKnownUpdate) {
      console.log(
        "Veri değişikliği tespit edildi, postlar yeniden yükleniyor..."
      );
      lastKnownUpdate = result.lastUpdate;
      await loadPosts({ skipIfUnchanged: true });
      showToast("📄 Veriler güncellendi!", "info", 2000);
      playNotificationSound('dataUpdate');
    }
  } catch (error) {
    console.error("Güncelleme kontrol hatası:", error);
  }
}

// Polling'i başlat
function startPolling() {
  // Önceki interval'i temizle
  if (pollingInterval) {
    clearInterval(pollingInterval);
  }

  // Sayfa aktifse daha sık kontrol et (5 saniye), pasifse daha seyrek (30 saniye)
  const interval = isPageActive ? 5000 : 30000;

  pollingInterval = setInterval(() => {
    checkForUpdates();
  }, interval);

  console.log(`Polling başlatıldı: ${interval / 1000} saniye aralık`);
}

// Polling'i durdur
function stopPolling() {
  if (pollingInterval) {
    clearInterval(pollingInterval);
    pollingInterval = null;
    console.log("Polling durduruldu");
  }
}

// ============================================================================
// BİLDİRİM SESLERİ
// ============================================================================

const NOTIFICATION_SOUNDS = {
  updated: "",
  success: ""
};

// Web Audio API ile ses üretme (Base64 yerine daha temiz ve hafif)
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
// Tarayıcılar sesi ancak kullanıcı sayfaya bir kez dokunduktan/tıkladıktan sonra açar:
// ilk etkileşimde ses motorunu uyandır ki geciken alarmı duyulsun.
["pointerdown", "keydown", "touchstart"].forEach((evt) =>
  document.addEventListener(evt, () => {
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
  }, { passive: true })
);

function playNotificationSound(type) {
  if (!audioCtx) return;

  // Tarayıcı kısıtlamaları için context'i resume et
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  const playTone = (frequency, duration, typeOfOscillator = 'sine', gainStart = 0.1, delay = 0) => {
    setTimeout(() => {
      try {
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        osc.type = typeOfOscillator;
        osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);

        gainNode.gain.setValueAtTime(gainStart, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);

        osc.start();
        osc.stop(audioCtx.currentTime + duration);
      } catch (err) {
        console.error("Ses çalma hatası:", err);
      }
    }, delay * 1000);
  };

  if (type === 'newPost') {
    // Yeni post girişi: Yukarı doğru giden neşeli double-chime (Ding-Dong)
    playTone(523, 0.15, 'sine', 0.12, 0);
    playTone(659, 0.15, 'sine', 0.12, 0.08);
    playTone(784, 0.25, 'sine', 0.12, 0.16);
  } else if (type === 'editPost') {
    // Düzenleme: Yumuşak bir geçiş melodisi (Triangle dalga ile E5 -> A4)
    playTone(659, 0.18, 'triangle', 0.1, 0);
    playTone(440, 0.25, 'triangle', 0.1, 0.10);
  } else if (type === 'statusChange') {
    // Durum güncelleme: Kısa, dinamik bir pop / sweep tonu
    try {
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(400, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(800, audioCtx.currentTime + 0.12);
      gainNode.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.12);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.12);
    } catch (err) {
      console.error(err);
    }
  } else if (type === 'dataUpdate') {
    // Arka plan polling güncellemesi: Çok hafif ve rahatsız etmeyen kısa bir ses
    playTone(350, 0.08, 'sine', 0.04, 0);
  } else if (type === 'lateWarningAlarm') {
    // Rahatsız edici ve sürekli çalan klasik siren/alarm sesi (Tiz, sert ve yüksek sesli sawtooth dalga ile)
    playTone(987.77, 0.15, 'sawtooth', 0.25, 0);      // Tiz Si (B5) tonu
    playTone(987.77, 0.15, 'sawtooth', 0.25, 0.2);    // İkinci Tiz Beep
    playTone(783.99, 0.25, 'sawtooth', 0.25, 0.4);    // Kalın Sol (G5) tonu - Siren hissi
  }
}

// Sayfa görünürlük durumu değişikliklerini dinle
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    // Sayfa gizlendi (başka sekmeye geçildi)
    isPageActive = false;
    console.log("Sayfa pasif duruma geçti");
    startPolling(); // Daha seyrek polling başlat
  } else {
    // Sayfa aktif hale geldi
    isPageActive = true;
    console.log("Sayfa aktif duruma geçti");
    // Hemen bir kontrol yap
    checkForUpdates();
    // Daha sık polling başlat
    startPolling();
  }
});

// Window focus/blur eventi dinle (ek güvenlik)
window.addEventListener("focus", () => {
  isPageActive = true;
  console.log("Window focus alındı");
  checkForUpdates();
  startPolling();
});

window.addEventListener("blur", () => {
  isPageActive = false;
  console.log("Window focus kaybedildi");
  startPolling();
});

// Sayfa yüklendiğinde polling'i başlat
document.addEventListener("DOMContentLoaded", () => {
  // Kullanıcı etkileşimi sonrası ses çalabilmek için bir yere tıklanmasını bekle
  document.body.addEventListener('click', function () {
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }, { once: true });

  // Mevcut DOMContentLoaded event'ine ek olarak çalışacak
  setTimeout(() => {
    console.log("Polling mekanizması başlatılıyor...");
    startPolling();
  }, 2000); // 2 saniye bekle ki sayfa tamamen yüklensin
});

// Sayfa kapatılırken polling'i temizle
window.addEventListener("beforeunload", () => {
  stopPolling();
});

// ============================================================================
// DARK MODE
// ============================================================================

function initializeDarkMode() {
  const toggleBtn = document.getElementById("darkModeToggle");
  if (!toggleBtn) return;

  // Kayıtlı tercihi kontrol et
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
    document.body.classList.add("dark-mode");
    toggleBtn.textContent = "☀️";
    toggleBtn.title = "Aydınlık Mod";
  } else {
    document.body.classList.remove("dark-mode");
    toggleBtn.textContent = "🌙";
    toggleBtn.title = "Karanlık Mod";
  }

  // Event listener ekle
  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");

    // Tercihi kaydet
    localStorage.setItem("theme", isDark ? "dark" : "light");

    // Buton ikonunu güncelle
    toggleBtn.textContent = isDark ? "☀️" : "🌙";
    toggleBtn.title = isDark ? "Aydınlık Mod" : "Karanlık Mod";
  });
}

// ============================================================================
// HOLDİNG PAYLAŞIMI CHECKLIST MODAL & LOGIC
// ============================================================================

const holdingQuestions = {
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
    "AÇIKLAMADAKİ ETİKETLER HER SOSYAL MEDYA PLATFORMUNA GÖRE DÜZENLENDİ Mİ?"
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
    "ANA IZGARADA OLACAK MI?"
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
    "FACEBOOKDA 3LÜ OLARAK PAYLAŞMASIN, PAYLAŞMIŞSA SİL"
  ],
  story: [
    "STORY'E GİZLİ ETİKETLENECEK HESAPLAR VAR MI"
  ]
};

function renderHoldingChecklist(tabName) {
  const container = document.getElementById("holdingChecklistContainer");
  if (!container) return;
  container.innerHTML = "";

  const questions = holdingQuestions[tabName] || [];
  if (questions.length === 0) {
    container.innerHTML = "<p>Soru bulunmuyor.</p>";
    return;
  }

  const ul = document.createElement("ul");
  ul.className = "holding-checklist";

  questions.forEach((q, index) => {
    const li = document.createElement("li");
    li.className = "holding-checklist-item";
    const checkboxId = `holding-check-${tabName}-${index}`;

    li.innerHTML = `
      <input type="checkbox" id="${checkboxId}" />
      <label for="${checkboxId}">${escapeHtml(q)}</label>
    `;

    const checkbox = li.querySelector("input");
    checkbox.addEventListener("change", function () {
      if (this.checked) {
        li.classList.add("checked");
      } else {
        li.classList.remove("checked");
      }
    });

    ul.appendChild(li);
  });

  container.appendChild(ul);
}

function initializeHoldingChecklist() {
  const modal = document.getElementById("holdingModal");
  const btn = document.getElementById("holdingSharingBtn");
  const closeSpan = document.getElementById("holdingModalClose");
  const closeBtn = document.getElementById("closeChecklistBtn");
  const resetBtn = document.getElementById("resetChecklistBtn");

  if (!modal || !btn) return;

  btn.addEventListener("click", () => {
    modal.style.display = "block";
    setActiveTab("post");
  });

  const closeModal = () => {
    modal.style.display = "none";
  };

  if (closeSpan) closeSpan.addEventListener("click", closeModal);
  if (closeBtn) closeBtn.addEventListener("click", closeModal);

  window.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  // Tab click listeners
  const tabs = document.querySelectorAll(".holding-tab-btn");
  tabs.forEach(tab => {
    tab.addEventListener("click", function () {
      tabs.forEach(t => t.classList.remove("active"));
      this.classList.add("active");
      const tabName = this.getAttribute("data-tab");
      renderHoldingChecklist(tabName);
    });
  });

  function setActiveTab(tabName) {
    tabs.forEach(t => {
      if (t.getAttribute("data-tab") === tabName) {
        t.classList.add("active");
      } else {
        t.classList.remove("active");
      }
    });
    renderHoldingChecklist(tabName);
  }

  // Reset checklist
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      const checkboxes = document.querySelectorAll("#holdingChecklistContainer input[type='checkbox']");
      checkboxes.forEach(cb => {
        cb.checked = false;
        cb.dispatchEvent(new Event("change"));
      });
    });
  }
}

// ============================================================================
// YORUM KAPATMA: bugün Facebook / LinkedIn'de paylaşımı yapılan hesaplar
// (yeni arayüzdeki commentOffAccounts ile aynı kurallar)
// ============================================================================
function getCommentOffAccounts(posts, today, time) {
  // Planın 1. günü = en erken tarihi
  const batchFirst = {};
  posts.forEach((p) => {
    if (!p.planBatchId || !p.scheduledDate) return;
    const first = batchFirst[p.planBatchId];
    if (!first || p.scheduledDate < first) batchFirst[p.planBatchId] = p.scheduledDate;
  });

  const map = new Map(); // hesap adı -> [{ post, platforms }]
  posts
    .filter((p) => p.scheduledDate === today && p.status !== "iptal")
    .filter((p) => p.contentType !== "story") // Story'lerde yorum yok
    .filter((p) => !p.planBatchId || batchFirst[p.planBatchId] === today) // Günlük planlarda sadece 1. gün
    .sort((a, b) => (a.scheduledTime || "").localeCompare(b.scheduledTime || ""))
    .forEach((post) => {
      const selected = post.selectedAccounts || [];
      const completed = post.completedAccounts || [];
      // "Yapıldı" ise tüm hesapları, değilse sadece tek tek işaretlenen hesapları alınır.
      // Toplu paylaşımlar (20'den fazla hesap) saati gelince ya da "Yapılıyor" olunca, "Yapıldı" beklenmeden tüm hesaplarıyla girer.
      const bulkStarted = selected.length > 20 &&
        (post.status === "yapılıyor" || (post.status === "planlandı" && (post.scheduledTime || "") <= time));
      const keys = post.status === "yapıldı" || bulkStarted ? selected : selected.filter((k) => completed.includes(k));
      const byName = new Map();
      keys.forEach((key) => {
        const i = key.lastIndexOf("-");
        const name = key.slice(0, i);
        const platform = key.slice(i + 1);
        if (!COMMENT_OFF_PLATFORMS.includes(platform)) return;
        if (!byName.has(name)) byName.set(name, []);
        byName.get(name).push(platform);
      });
      byName.forEach((pls, name) => {
        if (!map.has(name)) map.set(name, []);
        map.get(name).push({ post, platforms: COMMENT_OFF_PLATFORMS.filter((pl) => pls.includes(pl)) });
      });
    });
  return Array.from(map, ([name, items]) => ({ name, items })).sort((a, b) => a.name.localeCompare(b.name, "tr"));
}

async function renderCommentOffList() {
  const box = document.getElementById("commentOffList");
  if (!box) return;
  try {
    const response = await fetch("/api/posts");
    if (!response.ok) throw new Error("HTTP " + response.status);
    const posts = (await response.json()).map(normalizePostAccounts);
    const now = new Date().toLocaleString("sv-SE", { timeZone: "Europe/Istanbul" });
    const today = now.slice(0, 10);
    const time = now.slice(11, 16);
    const list = getCommentOffAccounts(posts, today, time);
    const intro = `<p class="comment-off-intro">Bugün (${today.split("-").reverse().join(".")}) Facebook ve LinkedIn'de paylaşım yapılan <strong>${list.length} hesap</strong>. Yorumlarını kapatmayı unutmayın.</p>`;
    box.innerHTML = list.length
      ? intro + list.map((a) => `<div class="comment-off-row"><strong>${escapeHtml(a.name)}</strong>${a.items
          .map(({ post, platforms: pls }) => `<button type="button" class="comment-off-post" data-comment-post="${post.id}">
            ${pls.map((pl) => `<span class="comment-off-plat">${pl}</span>`).join("")}
            <span>${escapeHtml(post.scheduledTime || "")} · ${escapeHtml(post.title || "Başlıksız")}</span></button>`)
          .join("")}</div>`).join("")
      : `<p class="comment-off-intro">Şu an kapatılacak yorum yok. Paylaşımlar "Yapıldı" olunca hesaplar burada görünür.</p>`;
  } catch (error) {
    console.error("Yorum kapatma listesi yüklenemedi:", error);
    box.innerHTML = `<p class="comment-off-intro">Liste yüklenemedi, sayfayı yenileyip tekrar deneyin.</p>`;
  }
}

function refreshCommentOffIfOpen() {
  const modal = document.getElementById("commentOffModal");
  if (modal && modal.style.display === "block") renderCommentOffList();
}

function initializeCommentOff() {
  const modal = document.getElementById("commentOffModal");
  const btn = document.getElementById("commentOffBtn");
  if (!modal || !btn) return;
  const close = () => { modal.style.display = "none"; };

  btn.addEventListener("click", () => {
    document.getElementById("commentOffList").innerHTML = '<p class="comment-off-intro">Yükleniyor...</p>';
    modal.style.display = "block";
    renderCommentOffList();
  });
  document.getElementById("commentOffClose").addEventListener("click", close);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) return close();
    const row = event.target.closest("[data-comment-post]");
    if (row) {
      close();
      focusOnPost(row.dataset.commentPost);
    }
  });
}

// ============================================================================
// GEÇ KALINMIŞ PAYLAŞIM UYARISI MEKANİZMASI (Europe/Istanbul Timezone)
// ============================================================================

let latePostIds = [];
let previousLatePostIds = [];
let currentLateIndex = 0;
let lateWarningInterval = null;
let alarmInterval = null;

function initializeLateWarning() {
  const lateWarningToggle = document.getElementById("lateWarningToggle");
  if (lateWarningToggle) {
    const isEnabled = localStorage.getItem("lateWarningEnabled") === "true";
    lateWarningToggle.checked = isEnabled;
  }

  // Floating button click listener
  const floatingBtn = document.getElementById("lateWarningFloatingBtn");
  if (floatingBtn) {
    floatingBtn.addEventListener("click", () => {
      if (latePostIds.length === 0) return;

      const postId = latePostIds[currentLateIndex % latePostIds.length];
      currentLateIndex++;

      console.log(`Geciken paylaşıma odaklanılıyor: ${postId}`);
      focusOnPost(postId);
    });
  }

  // Her 30 saniyede bir otomatik kontrol et
  if (lateWarningInterval) {
    clearInterval(lateWarningInterval);
  }
  lateWarningInterval = setInterval(checkLatePosts, 30000);
  // İlk kontrolü 30 sn beklemeden hemen yap
  checkLatePosts();
}

async function focusOnPost(postId) {
  // Check if post card is currently in the DOM
  let card = document.getElementById(`post-card-${postId}`);
  
  if (!card) {
    // Reset all filters to load all posts
    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
      searchInput.value = "";
      searchInput.dataset.filter = "";
      searchInput.dataset.contentType = "";
      searchInput.dataset.status = "";
      searchInput.dataset.plannerMode = "";
    }
    
    const filterDate = document.getElementById("filterDate");
    if (filterDate) filterDate.value = "";
    
    const filterTime = document.getElementById("filterTime");
    if (filterTime) filterTime.value = "";
    
    document.querySelectorAll(".content-type-filter button").forEach(b => b.classList.remove("active"));
    const allFilterBtn = document.querySelector('.content-type-filter button[data-filter="all"]');
    if (allFilterBtn) allFilterBtn.classList.add("active");
    
    document.querySelectorAll(".status-filter button").forEach(b => b.classList.remove("active"));
    const allStatusBtn = document.querySelector('.status-filter button[data-status=""]');
    if (allStatusBtn) allStatusBtn.classList.add("active");
    
    const todayFilterBtn = document.getElementById("todayFilterBtn");
    if (todayFilterBtn) todayFilterBtn.classList.remove("active");

    console.log("Filtreler sıfırlanıyor ve postlar yeniden yükleniyor...");
    await loadPosts();
  }

  // Find post in allPosts array
  const postIndex = allPosts.findIndex(p => p.id == postId);
  if (postIndex !== -1) {
    const page = Math.floor(postIndex / postsPerPage) + 1;
    goToPage(page);
    
    setTimeout(() => {
      const targetCard = document.getElementById(`post-card-${postId}`);
      if (targetCard) {
        if (!targetCard.classList.contains("expanded")) {
          const toggleBtn = document.getElementById(`accordion-toggle-top-${postId}`);
          if (toggleBtn) toggleBtn.click();
        }
        // Kart açıldıktan sonra kartın en üstüne kaydır (uzun kartta ortalamak başlığı ekran dışında bırakıyordu)
        setTimeout(() => {
          const top = targetCard.getBoundingClientRect().top + window.scrollY - 12;
          window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
        }, 50);
        targetCard.classList.add("plan-highlight");
        setTimeout(() => {
          targetCard.classList.remove("plan-highlight");
        }, 3000);
      }
    }, 150);
  }
}

// Ses kapalı/engelli olsa bile fark edilsin diye sekme başlığı yanıp söner
const baseDocTitle = document.title;
let titleBlinkTimer = null;
function startTitleBlink() {
  if (titleBlinkTimer) return;
  let on = false;
  titleBlinkTimer = setInterval(() => {
    on = !on;
    document.title = on ? `🚨 ${latePostIds.length} geciken paylaşım` : baseDocTitle;
  }, 1000);
}
function stopTitleBlink() {
  if (titleBlinkTimer) { clearInterval(titleBlinkTimer); titleBlinkTimer = null; }
  document.title = baseDocTitle;
}

function startAlarmLoop() {
  startTitleBlink();
  if (alarmInterval) return; // Zaten çalıyor
  
  // İlk çalma
  playNotificationSound('lateWarningAlarm');
  
  // Her 3 saniyede bir tekrarla (sürekli siren alarmı)
  alarmInterval = setInterval(() => {
    playNotificationSound('lateWarningAlarm');
  }, 3000);
}

function stopAlarmLoop() {
  stopTitleBlink();
  if (alarmInterval) {
    clearInterval(alarmInterval);
    alarmInterval = null;
  }
}

// Planlı (günlük/seri) paylaşımda bu kayıt planın 1. günü mü?
// planSequence varsa ona bakılır; yoksa planın en erken tarihi 1. gün sayılır.
function isFirstPlanDayPost(post, posts) {
  if (!post.planBatchId) return true;
  const seq = parseInt(post.planSequence, 10);
  if (!isNaN(seq)) return seq <= 1;
  let first = post.scheduledDate || "";
  (posts || []).forEach((p) => {
    if (p.planBatchId === post.planBatchId && p.scheduledDate && p.scheduledDate < first) first = p.scheduledDate;
  });
  return (post.scheduledDate || "") <= first;
}

async function checkLatePosts() {
  const isEnabled = localStorage.getItem("lateWarningEnabled") === "true";
  const floatingBtn = document.getElementById("lateWarningFloatingBtn");
  
  if (!isEnabled) {
    if (floatingBtn) floatingBtn.style.display = "none";
    latePostIds = [];
    previousLatePostIds = [];
    stopAlarmLoop();
    return;
  }

  try {
    const response = await fetch("/api/posts");
    const posts = await response.json();
    
    let currentDateStr = "";
    let currentTimeStr = "";
    try {
      const svStr = new Date().toLocaleString("sv-SE", { timeZone: "Europe/Istanbul" });
      const parts = svStr.split(" ");
      if (parts.length >= 2) {
        currentDateStr = parts[0];
        currentTimeStr = parts[1].substring(0, 5); // HH:mm
      }
    } catch (err) {
      console.error("İstanbul saati alınamadı, yerel saat kullanılacak:", err);
      const now = new Date();
      currentDateStr = now.toISOString().slice(0, 10);
      currentTimeStr = String(now.getHours()).padStart(2, '0') + ":" + String(now.getMinutes()).padStart(2, '0');
    }

    if (!currentDateStr || !currentTimeStr) return;

    latePostIds = posts
      .filter(post => {
        if (post.status !== "planlandı") return false;
        
        // Sadece bugünün paylaşımları için kontrol et
        if (post.scheduledDate === currentDateStr) {
          // Günlük planlarda gecikme uyarısı sadece 1. gün verilir, 2. günden sonrası için verilmez.
          if (!isFirstPlanDayPost(post, posts)) return false;
          return post.scheduledTime < currentTimeStr;
        }
        return false;
      })
      .map(post => post.id);

    previousLatePostIds = [...latePostIds];

    console.log(`Geciken post sayısı (Global): ${latePostIds.length}`, latePostIds);

    if (floatingBtn) {
      if (latePostIds.length > 0) {
        floatingBtn.style.display = "flex";
        const countEl = document.getElementById("lateWarningCount");
        if (countEl) {
          countEl.textContent = latePostIds.length;
        }
        startAlarmLoop();
      } else {
        floatingBtn.style.display = "none";
        stopAlarmLoop();
      }
    }
  } catch (err) {
    console.error("Geciken postları kontrol ederken hata oluştu:", err);
  }
}
