(function () {
  const GA_MEASUREMENT_ID = "G-CRC9ZPSS4W";
  const homeUrl = "https://zaidsa9.github.io/index.html";

  const SITE_LANGS = [
    { code: "ar", label: "🇸🇦 العربية", locale: "ar-SA", dir: "rtl" },
    { code: "en", label: "🇺🇸 English", locale: "en-US", dir: "ltr" },
    { code: "es", label: "🇪🇸 Español", locale: "es-ES", dir: "ltr" },
    { code: "it", label: "🇮🇹 Italiano", locale: "it-IT", dir: "ltr" },
    { code: "de", label: "🇩🇪 Deutsch", locale: "de-DE", dir: "ltr" },
    { code: "fr", label: "🇫🇷 Français", locale: "fr-FR", dir: "ltr" },
    { code: "tr", label: "🇹🇷 Türkçe", locale: "tr-TR", dir: "ltr" },
    { code: "pt", label: "🇵🇹 Português", locale: "pt-BR", dir: "ltr" },
    { code: "id", label: "🇮🇩 Indonesia", locale: "id-ID", dir: "ltr" },
    { code: "ru", label: "🇷🇺 Русский", locale: "ru-RU", dir: "ltr" },
    { code: "ja", label: "🇯🇵 日本語", locale: "ja-JP", dir: "ltr" },
    { code: "ko", label: "🇰🇷 한국어", locale: "ko-KR", dir: "ltr" },
    { code: "th", label: "🇹🇭 ไทย", locale: "th-TH", dir: "ltr" },
    { code: "ur", label: "🇵🇰 اردو", locale: "ur-PK", dir: "rtl" },
    { code: "hi", label: "🇮🇳 हिन्दी", locale: "hi-IN", dir: "ltr" },
  ];

  const ALL_SITE_LANG_CODES = SITE_LANGS.map((l) => l.code);
  const APP_ONLY_LANG_CODES = ALL_SITE_LANG_CODES;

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
      privacyPolicy: "سياسة الخصوصية وإخلاء المسؤولية",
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
      privacyPolicy: "Privacy Policy & Disclaimer",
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
      privacyPolicy: "Política de Privacidad y Aviso Legal",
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
      privacyPolicy: "Privacy e Note legali",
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
      privacyPolicy: "Datenschutz & Haftungsausschluss",
      playAvailableTag: "Verfügbar",
      playAvailableBtn: "Jetzt bei Google Play",
      playAvailableTitle: "Auf Google Play herunterladen",
      playSoonTag: "Bald",
      playSoonBtn: "Im geschlossenen Test",
      playSoonTitle: "Wartet auf Google Play-Freigabe",
      badgeLive: "Verfügbar bei Google Play",
      badgeTesting: "Im Test (Google Play)",
    },
    fr: {
      home: "Accueil",
      views: "Vues :",
      privacyPolicy: "Confidentialité et Mentions légales",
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
      privacyPolicy: "Gizlilik Politikası ve Yasal Uyarı",
      playAvailableTag: "Mevcut",
      playAvailableBtn: "Google Play'de İndir",
      playAvailableTitle: "Google Play'den İndir",
      playSoonTag: "Yakında",
      playSoonBtn: "Kapalı testte",
      playSoonTitle: "Google Play onayı bekleniyor",
      badgeLive: "Google Play'de Mevcut",
      badgeTesting: "Test Aşamasında (Google Play)",
    },
    pt: {
      home: "Início",
      views: "Visualizações:",
      privacyPolicy: "Política de Privacidade e Aviso Legal",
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
      privacyPolicy: "Kebijakan Privasi & Penafian",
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
      privacyPolicy: "Политика конфиденциальности и отказ от ответственности",
      playAvailableTag: "Доступно",
      playAvailableBtn: "Скачать в Google Play",
      playAvailableTitle: "Скачать в Google Play",
      playSoonTag: "Скоро",
      playSoonBtn: "Закрытое тестирование",
      playSoonTitle: "Ожидает одобрения в Google Play",
      badgeLive: "Доступно в Google Play",
      badgeTesting: "На тестировании (Google Play)",
    },
    ja: {
      home: "ホーム",
      views: "閲覧数：",
      privacyPolicy: "プライバシーポリシー・免責事項",
      playAvailableTag: "配信中",
      playAvailableBtn: "Google Play で手に入れよう",
      playAvailableTitle: "Google Play からダウンロード",
      playSoonTag: "近日公開",
      playSoonBtn: "クローズドテスト中",
      playSoonTitle: "Google Play の承認待ち",
      badgeLive: "Google Play で配信中",
      badgeTesting: "テスト中 (Google Play)",
    },
    ko: {
      home: "홈",
      views: "조회수:",
      privacyPolicy: "개인정보 처리방침 및 면책조항",
      playAvailableTag: "이용 가능",
      playAvailableBtn: "Google Play에서 보기",
      playAvailableTitle: "Google Play에서 다운로드",
      playSoonTag: "출시 예정",
      playSoonBtn: "비공개 테스트 중",
      playSoonTitle: "Google Play 승인 대기 중",
      badgeLive: "Google Play에서 이용 가능",
      badgeTesting: "테스트 중 (Google Play)",
    },
    th: {
      home: "หน้าแรก",
      views: "จำนวนการเข้าชม:",
      privacyPolicy: "นโยบายความเป็นส่วนตัวและข้อจำกัดความรับผิดชอบ",
      playAvailableTag: "พร้อมใช้งาน",
      playAvailableBtn: "ดาวน์โหลดบน Google Play",
      playAvailableTitle: "ดาวน์โหลดบน Google Play",
      playSoonTag: "เร็วๆ นี้",
      playSoonBtn: "อยู่ในช่วงทดสอบแบบปิด",
      playSoonTitle: "รอการอนุมัติจาก Google Play",
      badgeLive: "พร้อมใช้งานบน Google Play",
      badgeTesting: "อยู่ระหว่างทดสอบ (Google Play)",
    },
    ur: {
      home: "صفحہ اول",
      views: "مناظر:",
      privacyPolicy: "رازداری کی پالیسی اور دستبرداری",
      playAvailableTag: "دستیاب",
      playAvailableBtn: "Google Play سے حاصل کریں",
      playAvailableTitle: "Google Play سے ڈاؤن لوڈ کریں",
      playSoonTag: "جلد آرہا ہے",
      playSoonBtn: "بند ٹیسٹنگ میں",
      playSoonTitle: "Google Play کی منظوری زیر التواء ہے",
      badgeLive: "Google Play پر دستیاب",
      badgeTesting: "ٹیسٹنگ میں (Google Play)",
    },
    hi: {
      home: "होम",
      views: "दृश्य:",
      privacyPolicy: "गोपनीयता नीति और अस्वीकरण",
      playAvailableTag: "उपलब्ध",
      playAvailableBtn: "Google Play पर प्राप्त करें",
      playAvailableTitle: "Google Play से डाउनलोड करें",
      playSoonTag: "जल्द आ रहा है",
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

  function isAppSectionPage() {
    if (!isSubfolder) return false;
    const folder = (pathSegments[0] || "").toLowerCase();
    return (
      folder === "prayertimes" ||
      folder === "shoppingcalculator" ||
      folder === "travelerdiary" ||
      folder === "timecounter" ||
      Boolean(document.querySelector("[data-app-store-btn], #privacy-content, #policy-sections"))
    );
  }

  function getAllowedLangs() {
    return isAppSectionPage() ? APP_ONLY_LANG_CODES : ALL_SITE_LANG_CODES;
  }

  function normalizeLangForPage(lang) {
    const allowed = getAllowedLangs();
    if (allowed.includes(lang)) return lang;
    return lang && lang.toLowerCase().startsWith("ar") ? "ar" : "en";
  }

  const langStorageKey = "zaidsa9_site_lang";
  const manualLangStorageKey = "zaidsa9_site_lang_manual";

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
      if (normalized.startsWith("it")) return "it";
      if (normalized.startsWith("de")) return "de";
      if (normalized.startsWith("fr")) return "fr";
      if (normalized.startsWith("tr")) return "tr";
      if (normalized.startsWith("pt")) return "pt";
      if (normalized.startsWith("id") || normalized.startsWith("in")) return "id";
      if (normalized.startsWith("ru")) return "ru";
      if (normalized.startsWith("ja")) return "ja";
      if (normalized.startsWith("ko")) return "ko";
      if (normalized.startsWith("th")) return "th";
      if (normalized.startsWith("ur")) return "ur";
      if (normalized.startsWith("hi")) return "hi";
      if (normalized.startsWith("en")) return "en";
    }
    return "ar";
  }

  function getSavedSiteLang() {
    try {
      const isManual = localStorage.getItem(manualLangStorageKey) === "1";
      const saved = localStorage.getItem(langStorageKey);
      if (isManual && ALL_SITE_LANG_CODES.includes(saved)) {
        return normalizeLangForPage(saved);
      }
      const detected = detectDeviceLang();
      localStorage.setItem(langStorageKey, detected);
      return normalizeLangForPage(detected);
    } catch (e) {
      return normalizeLangForPage(detectDeviceLang());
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

    const meta = SITE_LANGS.find((l) => l.code === lang) || SITE_LANGS[1];
    const locale = meta.locale;
    const now = new Date();

    const weekday = now.toLocaleDateString(locale, { weekday: "long" });
    const day = now.toLocaleDateString("en-US", { day: "numeric" });
    const month = now.toLocaleDateString(locale, { month: "short" });
    const year = now.toLocaleDateString("en-US", { year: "numeric" });

    if (lang === "ar" || lang === "ur") {
      badgeEl.textContent = `📅 ${weekday}، ${day} ${month} ${year}`;
    } else if (lang === "pt") {
      badgeEl.textContent = `📅 ${weekday}, ${day} de ${month} de ${year}`;
    } else if (lang === "es" || lang === "it" || lang === "id" || lang === "fr" || lang === "de" || lang === "tr" || lang === "ru" || lang === "th") {
      badgeEl.textContent = `📅 ${weekday}, ${day} ${month} ${year}`;
    } else {
      badgeEl.textContent = `📅 ${weekday}, ${month} ${day}, ${year}`;
    }
  }

  function applyLayoutLanguage() {
    siteLang = normalizeLangForPage(siteLang);
    const meta = SITE_LANGS.find((l) => l.code === siteLang) || SITE_LANGS[0];
    const isAr = siteLang === "ar";
    const t = LAYOUT_TEXTS[siteLang] || LAYOUT_TEXTS.ar;

    document.documentElement.lang = siteLang;
    document.documentElement.dir = meta.dir;

    const homeLinkEl = document.getElementById("nav-home-link");
    const langSelectEl = document.getElementById("lang-select");
    const viewsLabelEl = document.getElementById("views-label");
    const footerPrivacyEl =
      document.getElementById("footer-privacy-link") ||
      document.querySelector('[data-privacy-link], [data-site-footer] a[href*="privacy"], #site-footer-slot a[href*="privacy"], .site-footer a[href*="privacy"]');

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
    if (footerPrivacyEl) {
      footerPrivacyEl.textContent = t.privacyPolicy;
    }

    updateSiteDateBadge(siteLang);
    syncAppStoreElements(siteLang);

    if (typeof window.onSiteLangChangeMulti === "function") {
      window.onSiteLangChangeMulti(siteLang);
    } else if (typeof window.onSiteLangChange === "function") {
      window.onSiteLangChange(isAr);
    }
  }

  window.setSiteLang = function (lang) {
    if (!ALL_SITE_LANG_CODES.includes(lang)) return;
    const resolved = normalizeLangForPage(lang);
    siteLang = resolved;
    saveSiteLang(lang, true);
    applyLayoutLanguage();
  };

  window.toggleSiteLang = function () {
    const allowed = getAllowedLangs();
    const idx = allowed.indexOf(siteLang);
    const nextLang = allowed[(idx + 1) % allowed.length];
    window.setSiteLang(nextLang);
  };

  function formatCompactViews(num) {
    if (num < 1000) {
      return num.toLocaleString("en-US");
    }
    const units = [
      { value: 1e9, suffix: "B" },
      { value: 1e6, suffix: "M" },
      { value: 1e3, suffix: "K" },
    ];
    for (const unit of units) {
      if (num >= unit.value) {
        const scaled = Math.floor((num / unit.value) * 10) / 10;
        const formatted = Number.isInteger(scaled) ? String(scaled) : scaled.toFixed(1);
        return `${formatted}${unit.suffix}`;
      }
    }
    return num.toLocaleString("en-US");
  }

  function initGoatCounterForCurrentPage() {
    const namespace = "zaidsa9-github-io";
    const pageKey = "total";
    const countEl = document.getElementById("views-count");
    const counterWrapEl = document.getElementById("views-counter");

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
          const fullFormatted = rawCount.toLocaleString("en-US");
          countEl.textContent = formatCompactViews(rawCount);
          countEl.setAttribute("title", fullFormatted);
          countEl.setAttribute("aria-label", fullFormatted);
          countEl.style.cursor = "help";
          if (counterWrapEl) {
            counterWrapEl.setAttribute("title", fullFormatted);
          }
        } else if (countEl) {
          countEl.textContent = "—";
        }
      })
      .catch(() => {
        if (countEl) {
          countEl.textContent = "—";
        }
      });
  }

  function bindLanguageSelect(select) {
    if (!select) return;
    const allowedCodes = getAllowedLangs();
    const expectedList = SITE_LANGS.filter((item) => allowedCodes.includes(item.code));
    const existingOptions = Array.from(select.options);
    const matchesOrderAndValues =
      existingOptions.length === expectedList.length &&
      expectedList.every(
        (item, idx) =>
          existingOptions[idx].value === item.code &&
          existingOptions[idx].textContent.trim() === item.label
      );

    if (!matchesOrderAndValues) {
      select.innerHTML = expectedList
        .map((item) => `<option value="${item.code}">${item.label}</option>`)
        .join("");
    }

    select.value = normalizeLangForPage(siteLang);
    if (!select.__langBound) {
      select.__langBound = true;
      select.addEventListener("change", (e) => {
        window.setSiteLang(e.target.value);
      });
    }
  }

  function createLanguageSelectElement() {
    const select = document.createElement("select");
    select.id = "lang-select";
    select.className = "lang-select";
    select.setAttribute("aria-label", "Language");
    bindLanguageSelect(select);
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

    const homeLink = container.querySelector("#nav-home-link");
    const dateBadge = container.querySelector("#site-date-badge");
    const oldLangBtn = container.querySelector("#lang-toggle");
    let langControl = container.querySelector("#lang-select");

    if (!langControl) {
      langControl = createLanguageSelectElement();
      if (oldLangBtn && oldLangBtn.parentElement) {
        oldLangBtn.replaceWith(langControl);
      }
    } else {
      bindLanguageSelect(langControl);
    }

    const actions = container.querySelector(".topbar-actions") || (homeLink && homeLink.parentElement);
    if (actions && homeLink && dateBadge && langControl) {
      homeLink.style.order = "1";
      dateBadge.style.order = "2";
      langControl.style.order = "3";
      if (!actions.contains(homeLink)) actions.appendChild(homeLink);
      if (!actions.contains(dateBadge)) actions.appendChild(dateBadge);
      if (!actions.contains(langControl)) actions.appendChild(langControl);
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
      </footer>
    `;
  }

  async function loadPartials() {
    const headerSlot = document.getElementById("site-header-slot");
    const footerSlot = document.getElementById("site-footer-slot");

    try {
      if (headerSlot) {
        const hRes = await fetch(`${depthPrefix}header.html`, { cache: "no-store" });
        if (hRes.ok) {
          headerSlot.innerHTML = await hRes.text();
          fixRelativeLinks(headerSlot);
          styleTopbarLayout(headerSlot);
        } else {
          renderFallbackHeader(headerSlot);
        }
      }
      if (footerSlot) {
        const fRes = await fetch(`${depthPrefix}footer.html`, { cache: "no-store" });
        if (fRes.ok) {
          footerSlot.innerHTML = await fRes.text();
        } else {
          renderFallbackFooter(footerSlot);
        }
      }
    } catch (e) {
      if (headerSlot && !headerSlot.innerHTML.trim()) {
        renderFallbackHeader(headerSlot);
      }
      if (footerSlot && !footerSlot.innerHTML.trim()) {
        renderFallbackFooter(footerSlot);
      }
    } finally {
      siteLang = getSavedSiteLang();
      applyLayoutLanguage();
      initGoatCounterForCurrentPage();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadPartials);
  } else {
    loadPartials();
  }
})();
