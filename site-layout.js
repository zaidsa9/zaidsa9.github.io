(function () {
  const GA_MEASUREMENT_ID = "G-CRC9ZPSS4W";
  const homeUrl = "https://zaidsa9.github.io/index.html";
  const privacyUrl = "https://zaidsa9.github.io/privacy.html";
  const SUPPORTED_LANGS = ["ar", "en", "es", "it", "de", "fr", "tr", "pt", "id", "ru", "ja", "ko", "th", "ur", "hi"];

  // =========================================================
  // مركز التحكم المركزي بحالة التطبيقات والتوجيه الذكي للمتجر
  // غيّر status من "testing" إلى "live" فور اعتماد التطبيق
  // =========================================================
  const APPS_REGISTRY = {
    TravelerDiary: {
      packageName: "com.zaid.travelerdiary",
      status: "testing", // "testing" | "live"
    },
    ShoppingCalculator: {
      packageName: "com.zaid.shoppingcalculator",
      status: "testing", // "testing" | "live"
    },
    PrayerTimes: {
      packageName: "com.zaid.prayertimes",
      status: "testing", // "testing" | "live"
    },
    TimeCounter: {
      packageName: "com.zaid.timecounter",
      status: "testing", // "testing" | "live"
    },
  };

  const LAYOUT_TEXTS = {
    ar: {
      home: "الرئيسية",
      views: "عدد المشاهدات:",
      legalLink: "سياسة الخصوصية وإخلاء المسؤولية",
      legalTitle: "سياسة الخصوصية وإخلاء المسؤولية للموقع والتطبيقات",
      playAvailableTag: "متاح",
      playAvailableBtn: "حمّل من Google Play",
      playAvailableTitle: "التحميل من Google Play",
      playSoonTag: "قريباً",
      playSoonBtn: "قيد الاختبار المغلق حالياً",
      playSoonTitle: "بانتظار اعتماد التطبيق على Google Play",
      badgeLive: "متاح على Google Play",
      badgeTesting: "قيد الاختبار (Google Play)",
    },
    en: {
      home: "Home",
      views: "Views:",
      legalLink: "Privacy Policy & Disclaimer",
      legalTitle: "Website & Apps Privacy Policy and Disclaimer",
      playAvailableTag: "Available",
      playAvailableBtn: "Get it on Google Play",
      playAvailableTitle: "Download on Google Play",
      playSoonTag: "Soon",
      playSoonBtn: "In Closed Testing",
      playSoonTitle: "Pending Google Play approval",
      badgeLive: "Available on Google Play",
      badgeTesting: "In Testing (Google Play)",
    },
    es: {
      home: "Inicio",
      views: "Vistas:",
      legalLink: "Política de Privacidad y Aviso Legal",
      legalTitle: "Política de Privacidad y Aviso Legal del Sitio y las Apps",
      playAvailableTag: "Disponible",
      playAvailableBtn: "Disponible en Google Play",
      playAvailableTitle: "Descargar en Google Play",
      playSoonTag: "Próximamente",
      playSoonBtn: "En prueba cerrada",
      playSoonTitle: "Pendiente de aprobación en Google Play",
      badgeLive: "Disponible en Google Play",
      badgeTesting: "En pruebas (Google Play)",
    },
    it: {
      home: "Home",
      views: "Visualizzazioni:",
      legalLink: "Privacy e Note legali",
      legalTitle: "Informativa sulla privacy e note legali del sito e delle app",
      playAvailableTag: "Disponibile",
      playAvailableBtn: "Disponibile su Google Play",
      playAvailableTitle: "Scarica su Google Play",
      playSoonTag: "Presto",
      playSoonBtn: "In test chiuso",
      playSoonTitle: "In attesa di approvazione su Google Play",
      badgeLive: "Disponibile su Google Play",
      badgeTesting: "In fase di test (Google Play)",
    },
    de: {
      home: "Startseite",
      views: "Aufrufe:",
      legalLink: "Datenschutz & Haftungsausschluss",
      legalTitle: "Datenschutzerklärung und Haftungsausschluss für Website und Apps",
      playAvailableTag: "Verfügbar",
      playAvailableBtn: "Jetzt bei Google Play",
      playAvailableTitle: "Bei Google Play herunterladen",
      playSoonTag: "Bald",
      playSoonBtn: "Im geschlossenen Test",
      playSoonTitle: "Wartet auf Freigabe bei Google Play",
      badgeLive: "Verfügbar bei Google Play",
      badgeTesting: "Im Test (Google Play)",
    },
    fr: {
      home: "Accueil",
      views: "Vues :",
      legalLink: "Confidentialité et Mentions légales",
      legalTitle: "Politique de confidentialité et mentions légales du site et des applications",
      playAvailableTag: "Disponible",
      playAvailableBtn: "Disponible sur Google Play",
      playAvailableTitle: "Télécharger sur Google Play",
      playSoonTag: "Bientôt",
      playSoonBtn: "En test fermé",
      playSoonTitle: "En attente d'approbation sur Google Play",
      badgeLive: "Disponible sur Google Play",
      badgeTesting: "En test (Google Play)",
    },
    tr: {
      home: "Ana Sayfa",
      views: "Görüntüleme:",
      legalLink: "Gizlilik Politikası ve Yasal Uyarı",
      legalTitle: "Web Sitesi ve Uygulamalar Gizlilik Politikası ve Yasal Uyarı",
      playAvailableTag: "Mevcut",
      playAvailableBtn: "Google Play'den Alın",
      playAvailableTitle: "Google Play'den İndir",
      playSoonTag: "Yakında",
      playSoonBtn: "Kapalı Testte",
      playSoonTitle: "Google Play onayı bekleniyor",
      badgeLive: "Google Play'de Mevcut",
      badgeTesting: "Test Aşamasında (Google Play)",
    },
    pt: {
      home: "Início",
      views: "Visualizações:",
      legalLink: "Política de Privacidade e Aviso Legal",
      legalTitle: "Política de Privacidade e Aviso Legal do Site e dos Apps",
      playAvailableTag: "Disponível",
      playAvailableBtn: "Disponível no Google Play",
      playAvailableTitle: "Baixar no Google Play",
      playSoonTag: "Em breve",
      playSoonBtn: "Em teste fechado",
      playSoonTitle: "Aguardando aprovação no Google Play",
      badgeLive: "Disponível no Google Play",
      badgeTesting: "Em testes (Google Play)",
    },
    id: {
      home: "Beranda",
      views: "Dilihat:",
      legalLink: "Kebijakan Privasi & Penafian",
      legalTitle: "Kebijakan Privasi & Penafian Situs dan Aplikasi",
      playAvailableTag: "Tersedia",
      playAvailableBtn: "Dapatkan di Google Play",
      playAvailableTitle: "Unduh di Google Play",
      playSoonTag: "Segera",
      playSoonBtn: "Dalam Uji Tertutup",
      playSoonTitle: "Menunggu persetujuan Google Play",
      badgeLive: "Tersedia di Google Play",
      badgeTesting: "Dalam Pengujian (Google Play)",
    },
    ru: {
      home: "Главная",
      views: "Просмотры:",
      legalLink: "Конфиденциальность и отказ от ответственности",
      legalTitle: "Политика конфиденциальности и отказ от ответственности сайта и приложений",
      playAvailableTag: "Доступно",
      playAvailableBtn: "Доступно в Google Play",
      playAvailableTitle: "Скачать в Google Play",
      playSoonTag: "Скоро",
      playSoonBtn: "В закрытом тестировании",
      playSoonTitle: "Ожидает одобрения в Google Play",
      badgeLive: "Доступно в Google Play",
      badgeTesting: "На тестировании (Google Play)",
    },
    ja: {
      home: "ホーム",
      views: "閲覧数:",
      legalLink: "プライバシーポリシー・免責事項",
      legalTitle: "ウェブサイトおよびアプリのプライバシーポリシーと免責事項",
      playAvailableTag: "公開中",
      playAvailableBtn: "Google Play で手に入れよう",
      playAvailableTitle: "Google Play でダウンロード",
      playSoonTag: "近日公開",
      playSoonBtn: "クローズドテスト実施中",
      playSoonTitle: "Google Play の承認待ち",
      badgeLive: "Google Play で公開中",
      badgeTesting: "テスト中 (Google Play)",
    },
    ko: {
      home: "홈",
      views: "조회수:",
      legalLink: "개인정보 처리방침 및 면책조항",
      legalTitle: "웹사이트 및 앱 개인정보 처리방침 및 면책조항",
      playAvailableTag: "출시됨",
      playAvailableBtn: "Google Play에서 다운로드",
      playAvailableTitle: "Google Play에서 다운로드",
      playSoonTag: "출시 예정",
      playSoonBtn: "비공개 테스트 진행 중",
      playSoonTitle: "Google Play 승인 대기 중",
      badgeLive: "Google Play에서 이용 가능",
      badgeTesting: "테스트 중 (Google Play)",
    },
    th: {
      home: "หน้าหลัก",
      views: "ยอดเข้าชม:",
      legalLink: "นโยบายความเป็นส่วนตัวและข้อจำกัดความรับผิดชอบ",
      legalTitle: "นโยบายความเป็นส่วนตัวและข้อจำกัดความรับผิดชอบของเว็บไซต์และแอป",
      playAvailableTag: "พร้อมใช้งาน",
      playAvailableBtn: "ดาวน์โหลดบน Google Play",
      playAvailableTitle: "ดาวน์โหลดบน Google Play",
      playSoonTag: "เร็วๆ นี้",
      playSoonBtn: "อยู่ระหว่างการทดสอบแบบปิด",
      playSoonTitle: "รอการอนุมัติจาก Google Play",
      badgeLive: "พร้อมใช้งานบน Google Play",
      badgeTesting: "อยู่ระหว่างการทดสอบ (Google Play)",
    },
    ur: {
      home: "ہوم",
      views: "مشاہدات:",
      legalLink: "رازداری کی پالیسی اور دستبرداری",
      legalTitle: "ویب سائٹ اور ایپس کی رازداری کی پالیسی اور دستبرداری",
      playAvailableTag: "دستیاب",
      playAvailableBtn: "Google Play سے حاصل کریں",
      playAvailableTitle: "Google Play سے ڈاؤن لوڈ کریں",
      playSoonTag: "جلد آرہا ہے",
      playSoonBtn: "کلوزڈ ٹیسٹنگ میں ہے",
      playSoonTitle: "Google Play کی منظوری کا منتظر",
      badgeLive: "Google Play پر دستیاب",
      badgeTesting: "ٹیسٹنگ کے مرحلے میں (Google Play)",
    },
    hi: {
      home: "होम",
      views: "व्यूज़:",
      legalLink: "गोपनीयता नीति और अस्वीकरण",
      legalTitle: "वेबसाइट और ऐप्स की गोपनीयता नीति और अस्वीकरण",
      playAvailableTag: "उपलब्ध",
      playAvailableBtn: "Google Play से प्राप्त करें",
      playAvailableTitle: "Google Play से डाउनलोड करें",
      playSoonTag: "शीघ्र",
      playSoonBtn: "क्लोज़्ड टेस्टिंग में",
      playSoonTitle: "Google Play स्वीकृति की प्रतीक्षा में",
      badgeLive: "Google Play पर उपलब्ध",
      badgeTesting: "परीक्षण में (Google Play)",
    },
  };

  // اكتشاف تلقائي لعمق المجلد ليعمل مع أي تطبيق مستقبلي دون تعديل
  const pathSegments = window.location.pathname.split("/").filter(Boolean);
  const isSubfolder =
    pathSegments.length > 1 ||
    (pathSegments.length === 1 && !pathSegments[0].endsWith(".html"));
  const depthPrefix = isSubfolder ? "../" : "./";

  const langStorageKey = "zaidsa9_site_lang";
  const manualLangStorageKey = "zaidsa9_site_lang_manual";
  let appsCatalogCache = null;

  function initGoogleAnalytics() {
    if (!GA_MEASUREMENT_ID || GA_MEASUREMENT_ID === "G-XXXXXXXXXX") return;
    if (window.__gaLoaded) return;
    window.__gaLoaded = true;

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    window.gtag = gtag;

    gtag("js", new Date());
    gtag("config", GA_MEASUREMENT_ID, {
      page_path: window.location.pathname + window.location.search,
    });
  }

  initGoogleAnalytics();

  function isAndroidDevice() {
    return /android/i.test(navigator.userAgent || "");
  }

  window.openGooglePlay = function (packageName) {
    if (!packageName) return;
    const webUrl = `https://play.google.com/store/apps/details?id=${encodeURIComponent(packageName)}`;
    const marketUrl = `market://details?id=${encodeURIComponent(packageName)}`;

    if (typeof window.gtag === "function") {
      window.gtag("event", "play_store_click", {
        app_package: packageName,
        platform: isAndroidDevice() ? "android" : "web",
      });
    }

    if (isAndroidDevice()) {
      window.location.href = marketUrl;
      setTimeout(() => {
        if (!document.hidden) {
          window.open(webUrl, "_blank", "noopener,noreferrer");
        }
      }, 1200);
    } else {
      window.open(webUrl, "_blank", "noopener,noreferrer");
    }
  };

  function syncAppStoreElements(lang) {
    const t = LAYOUT_TEXTS[lang] || LAYOUT_TEXTS.ar;

    document.querySelectorAll("[data-app-store-btn]").forEach((btn) => {
      const appKey = btn.getAttribute("data-app-store-btn");
      const app = APPS_REGISTRY[appKey];
      if (!app) return;

      const isLive = app.status === "live";
      const webUrl = `https://play.google.com/store/apps/details?id=${encodeURIComponent(app.packageName)}`;
      const statusTag = btn.querySelector(".play-status-tag");

      if (isLive) {
        if (statusTag) {
          statusTag.textContent = t.playAvailableTag;
        } else if (!btn.hasAttribute("data-keep-label")) {
          btn.textContent = t.playAvailableBtn;
        }
        btn.setAttribute("href", webUrl);
        btn.setAttribute("target", "_blank");
        btn.setAttribute("rel", "noopener noreferrer");
        btn.setAttribute("title", t.playAvailableTitle);
        btn.removeAttribute("aria-disabled");
        btn.removeAttribute("tabindex");
        btn.classList.remove("btn-play-pending", "is-disabled");
        btn.classList.add("btn-play-live");

        if (!btn.__playBound) {
          btn.__playBound = true;
          btn.addEventListener("click", (e) => {
            e.preventDefault();
            window.openGooglePlay(app.packageName);
          });
        }
      } else {
        if (statusTag) {
          statusTag.textContent = t.playSoonTag;
        } else if (!btn.hasAttribute("data-keep-label")) {
          btn.textContent = t.playSoonBtn;
        }
        btn.removeAttribute("href");
        btn.removeAttribute("target");
        btn.removeAttribute("rel");
        btn.setAttribute("title", t.playSoonTitle);
        btn.setAttribute("aria-disabled", "true");
        btn.setAttribute("tabindex", "-1");
        btn.classList.remove("btn-play-live");
        btn.classList.add("btn-play-pending", "is-disabled");
      }
    });

    document.querySelectorAll("[data-app-status-badge]").forEach((badge) => {
      const appKey = badge.getAttribute("data-app-status-badge");
      const app = APPS_REGISTRY[appKey];
      if (!app) return;

      const isLive = app.status === "live";
      badge.textContent = isLive ? t.badgeLive : t.badgeTesting;
    });
  }

  function syncAppsCatalogElements(lang) {
    if (!appsCatalogCache) return;

    document.querySelectorAll("[data-app-name]").forEach((el) => {
      const appKey = el.getAttribute("data-app-name");
      const entry = appsCatalogCache[appKey];
      if (!entry) return;
      const localized = entry[lang] || entry.ar || entry.en;
      if (localized && typeof localized.name === "string") {
        el.textContent = localized.name;
      }
    });

    document.querySelectorAll("[data-app-tagline]").forEach((el) => {
      const appKey = el.getAttribute("data-app-tagline");
      const entry = appsCatalogCache[appKey];
      if (!entry) return;
      const localized = entry[lang] || entry.ar || entry.en;
      if (localized && typeof localized.tagline === "string") {
        el.textContent = localized.tagline;
      }
    });
  }

  async function loadAppsCatalog() {
    if (appsCatalogCache) {
      syncAppsCatalogElements(siteLang);
      return;
    }
    try {
      const res = await fetch(`${depthPrefix}apps-i18n.json`, { cache: "no-store" });
      if (!res.ok) return;
      const json = await res.json();
      if (json && typeof json === "object") {
        appsCatalogCache = json;
        syncAppsCatalogElements(siteLang);
      }
    } catch (e) {}
  }

  function syncFooterLegalLink(lang) {
    const t = LAYOUT_TEXTS[lang] || LAYOUT_TEXTS.ar;
    const footerSlot = document.getElementById("site-footer-slot");
    const footerEl =
      document.querySelector("[data-site-footer], .site-footer") ||
      (footerSlot && (footerSlot.querySelector("footer") || footerSlot));
    if (!footerEl) return;

    let legalLink = footerEl.querySelector("#site-legal-link");
    if (!legalLink) {
      const p = document.createElement("p");
      p.className = "footer-legal-row";
      p.style.marginTop = "6px";

      legalLink = document.createElement("a");
      legalLink.id = "site-legal-link";
      legalLink.style.color = "var(--accent, #38bdf8)";
      legalLink.style.textDecoration = "none";
      legalLink.style.fontWeight = "700";
      legalLink.style.fontSize = "0.86rem";

      p.appendChild(legalLink);
      footerEl.appendChild(p);
    }

    legalLink.textContent = t.legalLink;
    legalLink.setAttribute("title", t.legalTitle);
    legalLink.setAttribute("href", privacyUrl);
  }

  function detectDeviceLang() {
    const candidates = [];
    if (Array.isArray(navigator.languages)) {
      candidates.push(...navigator.languages);
    }
    if (navigator.language) {
      candidates.push(navigator.language);
    }

    for (const lang of candidates) {
      if (typeof lang !== "string") continue;
      const normalized = lang.trim().toLowerCase();
      if (normalized.startsWith("ar")) return "ar";
      if (normalized.startsWith("es")) return "es";
      if (normalized.startsWith("pt")) return "pt";
      if (normalized.startsWith("id") || normalized.startsWith("in")) return "id";
      if (normalized.startsWith("hi")) return "hi";
      if (normalized.startsWith("de")) return "de";
      if (normalized.startsWith("fr")) return "fr";
      if (normalized.startsWith("tr")) return "tr";
      if (normalized.startsWith("th")) return "th";
      if (normalized.startsWith("ru")) return "ru";
      if (normalized.startsWith("ko")) return "ko";
      if (normalized.startsWith("ja")) return "ja";
      if (normalized.startsWith("ur")) return "ur";
      if (normalized.startsWith("it")) return "it";
      if (normalized.startsWith("en")) return "en";
    }
    return "ar";
  }

  function getSavedSiteLang() {
    try {
      const isManual = localStorage.getItem(manualLangStorageKey) === "1";
      const saved = localStorage.getItem(langStorageKey);
      if (isManual && SUPPORTED_LANGS.includes(saved)) {
        return saved;
      }
      const detected = detectDeviceLang();
      localStorage.setItem(langStorageKey, detected);
      return detected;
    } catch (e) {
      return detectDeviceLang();
    }
  }

  function saveSiteLang(lang, isManual = false) {
    try {
      localStorage.setItem(langStorageKey, lang);
      if (isManual) {
        localStorage.setItem(manualLangStorageKey, "1");
      }
    } catch (e) {}
  }

  let siteLang = getSavedSiteLang();

  function updateSiteDateBadge(lang) {
    const badgeEl = document.getElementById("site-date-badge");
    if (!badgeEl) return;

    const now = new Date();
    const localeMap = {
      ar: "ar-SA",
      en: "en-US",
      es: "es-ES",
      it: "it-IT",
      de: "de-DE",
      fr: "fr-FR",
      tr: "tr-TR",
      pt: "pt-BR",
      id: "id-ID",
      ru: "ru-RU",
      ja: "ja-JP",
      ko: "ko-KR",
      th: "th-TH",
      ur: "ur-PK",
      hi: "hi-IN",
    };
    const locale = localeMap[lang] || "en-US";

    const weekday = now.toLocaleDateString(locale, { weekday: "long" });
    const day = now.toLocaleDateString("en-US", { day: "numeric" });
    const month = now.toLocaleDateString(locale, { month: "short" });
    const year = now.toLocaleDateString("en-US", { year: "numeric" });

    if (lang === "ar" || lang === "ur") {
      badgeEl.textContent = `📅 ${weekday}، ${day} ${month} ${year}`;
    } else if (lang === "pt") {
      badgeEl.textContent = `📅 ${weekday}, ${day} de ${month} de ${year}`;
    } else if (lang === "es" || lang === "id" || lang === "fr" || lang === "tr" || lang === "it" || lang === "ru" || lang === "th") {
      badgeEl.textContent = `📅 ${weekday}, ${day} ${month} ${year}`;
    } else if (lang === "de") {
      badgeEl.textContent = `📅 ${weekday}, ${day}. ${month} ${year}`;
    } else if (lang === "hi") {
      badgeEl.textContent = `📅 ${weekday}, ${day} ${month} ${year}`;
    } else if (lang === "ja") {
      badgeEl.textContent = `📅 ${year}年${month}${day}日 (${weekday})`;
    } else if (lang === "ko") {
      badgeEl.textContent = `📅 ${year}년 ${month} ${day}일 (${weekday})`;
    } else {
      badgeEl.textContent = `📅 ${weekday}, ${month} ${day}, ${year}`;
    }
  }

  function applyLayoutLanguage() {
    const isAr = siteLang === "ar";
    const isRtl = siteLang === "ar" || siteLang === "ur";
    const t = LAYOUT_TEXTS[siteLang] || LAYOUT_TEXTS.ar;

    document.documentElement.lang = siteLang;
    document.documentElement.dir = isRtl ? "rtl" : "ltr";

    const homeLinkEl = document.getElementById("nav-home-link");
    const langSelectEl = document.getElementById("lang-select");
    const viewsLabelEl = document.getElementById("views-label");

    if (homeLinkEl) {
      homeLinkEl.textContent = t.home;
      homeLinkEl.setAttribute("href", homeUrl);
    }
    if (langSelectEl) {
      langSelectEl.value = siteLang;
    }
    if (viewsLabelEl) {
      viewsLabelEl.textContent = t.views;
    }

    updateSiteDateBadge(siteLang);
    syncAppStoreElements(siteLang);
    syncAppsCatalogElements(siteLang);
    syncFooterLegalLink(siteLang);

    if (typeof window.onSiteLangChangeMulti === "function") {
      window.onSiteLangChangeMulti(siteLang);
    } else if (typeof window.onSiteLangChange === "function") {
      window.onSiteLangChange(isAr);
    }
  }

  window.setSiteLang = function (lang) {
    if (!SUPPORTED_LANGS.includes(lang)) return;
    siteLang = lang;
    saveSiteLang(siteLang, true);
    applyLayoutLanguage();
  };

  window.toggleSiteLang = function () {
    const idx = SUPPORTED_LANGS.indexOf(siteLang);
    const nextLang = SUPPORTED_LANGS[(idx + 1) % SUPPORTED_LANGS.length];
    window.setSiteLang(nextLang);
  };

  function formatCompactViews(count) {
    if (typeof count !== "number" || !Number.isFinite(count)) {
      return "—";
    }
    if (count < 1000) {
      return count.toLocaleString("en-US");
    }
    if (count < 1000000) {
      const thousands = count / 1000;
      const rounded = Math.round(thousands * 10) / 10;
      const formatted = Number.isInteger(rounded) ? rounded.toFixed(0) : rounded.toFixed(1);
      return `${formatted}K`;
    }
    const millions = count / 1000000;
    const roundedMillions = Math.round(millions * 10) / 10;
    const formattedMillions = Number.isInteger(roundedMillions)
      ? roundedMillions.toFixed(0)
      : roundedMillions.toFixed(1);
    return `${formattedMillions}M`;
  }

  function initGoatCounterForCurrentPage() {
    const namespace = "zaidsa9-github-io";
    const pageKey = "total";
    const countEl = document.getElementById("views-count");

    fetch(`https://abacus.jasoncameron.dev/hit/${namespace}/${encodeURIComponent(pageKey)}`, {
      cache: "no-store"
    })
      .then((res) => {
        if (!res.ok) throw new Error("Abacus response was not ok");
        return res.json();
      })
      .then((data) => {
        const rawCount = data && (typeof data.value === "number" ? data.value : data.count);
        if (countEl && typeof rawCount === "number" && Number.isFinite(rawCount)) {
          countEl.textContent = formatCompactViews(rawCount);
          countEl.setAttribute("title", rawCount.toLocaleString("en-US"));
        } else if (countEl) {
          countEl.textContent = "—";
          countEl.removeAttribute("title");
        }
      })
      .catch(() => {
        if (countEl) {
          countEl.textContent = "—";
          countEl.removeAttribute("title");
        }
      });
  }

  function createLanguageSelectElement() {
    const select = document.createElement("select");
    select.id = "lang-select";
    select.className = "lang-select";
    select.setAttribute("aria-label", "Language");
    select.innerHTML = `
      <option value="ar">🇸🇦 العربية</option>
      <option value="en">🇺🇸 English</option>
      <option value="es">🇪🇸 Español</option>
      <option value="it">🇮🇹 Italiano</option>
      <option value="de">🇩🇪 Deutsch</option>
      <option value="fr">🇫🇷 Français</option>
      <option value="tr">🇹🇷 Türkçe</option>
      <option value="pt">🇵🇹 Português</option>
      <option value="id">🇮🇩 Indonesia</option>
      <option value="ru">🇷🇺 Русский</option>
      <option value="ja">🇯🇵 日本語</option>
      <option value="ko">🇰🇷 한국어</option>
      <option value="th">🇹🇭 ไทย</option>
      <option value="ur">🇵🇰 اردو</option>
      <option value="hi">🇮🇳 हिन्दी</option>
    `;
    select.value = siteLang;
    select.addEventListener("change", (e) => {
      window.setSiteLang(e.target.value);
    });
    return select;
  }

  function injectTopbarResponsiveStyles() {
    if (document.getElementById("zaidsa9-topbar-responsive-style")) return;
    const styleEl = document.createElement("style");
    styleEl.id = "zaidsa9-topbar-responsive-style";
    styleEl.textContent = `
      .topbar,
      .topbar-actions {
        flex-wrap: nowrap !important;
      }
      .lang-select {
        background: rgba(56, 189, 248, 0.14);
        color: var(--accent, #38bdf8);
        border: 1px solid rgba(56, 189, 248, 0.38);
        padding: 6px 10px;
        border-radius: 10px;
        font-family: inherit;
        font-size: 0.86rem;
        font-weight: 700;
        cursor: pointer;
        white-space: nowrap;
        flex-shrink: 0;
        outline: none;
      }
      .lang-select:hover,
      .lang-select:focus {
        background: rgba(56, 189, 248, 0.24);
        border-color: rgba(56, 189, 248, 0.65);
      }
      .lang-select option {
        background: #0f172a;
        color: #f8fafc;
        font-weight: 600;
      }
      @media (max-width: 600px) {
        .topbar {
          padding: 10px 10px !important;
          gap: 6px !important;
        }
        .topbar-actions {
          gap: 6px !important;
        }
        .topbar .nav-pill,
        .topbar .lang-btn,
        .topbar .lang-select {
          padding: 5px 8px !important;
          font-size: 0.76rem !important;
          white-space: nowrap !important;
        }
        .topbar .date-badge {
          padding: 5px 7px !important;
          font-size: 0.72rem !important;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      }
    `;
    document.head.appendChild(styleEl);
  }

  function styleTopbarLayout(container) {
    if (!container) return;
    injectTopbarResponsiveStyles();

    const topbar = container.querySelector(".topbar");
    const homeLink = container.querySelector("#nav-home-link");
    const dateBadge = container.querySelector("#site-date-badge");
    const oldLangBtn = container.querySelector("#lang-toggle");
    let langControl = container.querySelector("#lang-select");

    if (!langControl) {
      langControl = createLanguageSelectElement();
      if (oldLangBtn && oldLangBtn.parentElement) {
        oldLangBtn.replaceWith(langControl);
      }
    }

    const actions = container.querySelector(".topbar-actions") || (homeLink && homeLink.parentElement);

    if (topbar) {
      topbar.style.display = "flex";
      topbar.style.alignItems = "center";
      topbar.style.justifyContent = "space-between";
      topbar.style.flexWrap = "nowrap";
      topbar.style.width = "100%";
      topbar.style.boxSizing = "border-box";
    }
    if (actions) {
      actions.style.display = "flex";
      actions.style.alignItems = "center";
      actions.style.justifyContent = "space-between";
      actions.style.flexWrap = "nowrap";
      actions.style.width = "100%";
      actions.style.flex = "1 1 100%";
      actions.style.gap = "8px";
      actions.style.boxSizing = "border-box";

      if (homeLink && dateBadge && langControl) {
        actions.appendChild(homeLink);
        actions.appendChild(dateBadge);
        actions.appendChild(langControl);

        homeLink.style.order = "1";
        homeLink.style.flexShrink = "0";

        dateBadge.style.order = "2";
        dateBadge.style.flex = "1 1 auto";
        dateBadge.style.minWidth = "0";
        dateBadge.style.margin = "0 auto";
        dateBadge.style.textAlign = "center";

        langControl.style.order = "3";
        langControl.style.flexShrink = "0";
      }
    }
  }

  function fixRelativeLinks(container) {
    if (!container) return;
    container.querySelectorAll("[data-home-link], #nav-home-link").forEach((el) => {
      el.setAttribute("href", homeUrl);
    });
  }

  function renderFallbackHeader(headerSlot) {
    headerSlot.innerHTML = `
      <nav class="topbar" data-site-header>
        <div class="topbar-actions">
          <a href="${homeUrl}" class="nav-pill" data-home-link id="nav-home-link">الرئيسية</a>
          <span class="date-badge" id="site-date-badge" aria-live="polite"></span>
        </div>
      </nav>
    `;
    const actions = headerSlot.querySelector(".topbar-actions");
    if (actions) {
      actions.appendChild(createLanguageSelectElement());
    }
    fixRelativeLinks(headerSlot);
    styleTopbarLayout(headerSlot);
  }

  function renderFallbackFooter(footerSlot) {
    footerSlot.innerHTML = `
      <footer class="site-footer" data-site-footer>
        <p>&copy; 2026 ZAID BIN SAEED. All Rights Reserved.</p>
        <p id="views-counter" class="views-counter">
          <span id="views-label">عدد المشاهدات:</span> <span id="views-count">...</span>
        </p>
        <p class="footer-legal-row" style="margin-top:6px;">
          <a id="site-legal-link" href="${privacyUrl}" style="color:var(--accent, #38bdf8);text-decoration:none;font-weight:700;font-size:0.86rem;">سياسة الخصوصية وإخلاء المسؤولية</a>
        </p>
      </footer>
    `;
  }

  async function loadPartials() {
    const headerSlot = document.getElementById("site-header-slot");
    const footerSlot = document.getElementById("site-footer-slot");

    try {
      if (headerSlot) {
        const hRes = await fetch(`${depthPrefix}header.html`);
        if (hRes.ok) {
          headerSlot.innerHTML = await hRes.text();
          fixRelativeLinks(headerSlot);
          styleTopbarLayout(headerSlot);
        } else {
          renderFallbackHeader(headerSlot);
        }
      }
      if (footerSlot) {
        const fRes = await fetch(`${depthPrefix}footer.html`);
        if (fRes.ok) {
          footerSlot.innerHTML = await fRes.text();
        } else {
          renderFallbackFooter(footerSlot);
        }
        syncFooterLegalLink(siteLang);
      }
    } catch (e) {
      if (headerSlot && !headerSlot.innerHTML.trim()) {
        renderFallbackHeader(headerSlot);
      }
      if (footerSlot && !footerSlot.innerHTML.trim()) {
        renderFallbackFooter(footerSlot);
      }
      syncFooterLegalLink(siteLang);
    } finally {
      siteLang = getSavedSiteLang();
      applyLayoutLanguage();
      loadAppsCatalog();
      initGoatCounterForCurrentPage();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadPartials);
  } else {
    loadPartials();
  }
})();
