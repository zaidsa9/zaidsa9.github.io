(function () {
  const GA_MEASUREMENT_ID = "G-CRC9ZPSS4W";
  const homeUrl = "https://zaidsa9.github.io/index.html";

  const TRANSLATIONS = window.SITE_TRANSLATIONS || {};
  const FALLBACK_LANGS = [
    { code: "ar", label: "🇸🇦 العربية", locale: "ar-SA", dir: "rtl" },
    { code: "en", label: "🇺🇸 English", locale: "en-US", dir: "ltr" },
  ];
  const SITE_LANGS =
    Array.isArray(TRANSLATIONS.languages) && TRANSLATIONS.languages.length
      ? TRANSLATIONS.languages
      : FALLBACK_LANGS;

  const ALL_SITE_LANG_CODES = SITE_LANGS.map((l) => l.code);

  const CANONICAL_APP_FOLDERS = {
    prayertimes: "PrayerTimes",
    shoppingcalculator: "ShoppingCalculator",
    travelerdiary: "TravelerDiary",
    timecounter: "TimeCounter",
  };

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

  const FALLBACK_LAYOUT_TEXTS = {
    ar: {
      home: "الرئيسية",
      views: "عدد المشاهدات:",
      privacyPolicy: "سياسة الخصوصية وإخلاء المسؤولية",
      termsOfService: "بنود الخدمة",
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
      termsOfService: "Terms of Service",
      playAvailableTag: "Available",
      playAvailableBtn: "Get it on Google Play",
      playAvailableTitle: "Download on Google Play",
      playSoonTag: "Soon",
      playSoonBtn: "In Closed Testing",
      playSoonTitle: "Pending Google Play approval",
      badgeLive: "Available on Google Play",
      badgeTesting: "In Testing (Google Play)",
    },
  };
  const LAYOUT_TEXTS = TRANSLATIONS.layout || FALLBACK_LAYOUT_TEXTS;

  // حل آمن لمسارات الجذر يعمل على أي عمق (بما فيه صفحات 404 العميقة والفتح المحلي)
  const pathSegments = window.location.pathname.split("/").filter(Boolean);
  const isFileProtocol = window.location.protocol === "file:";
  const isSubfolder =
    pathSegments.length > 1 ||
    (pathSegments.length === 1 && !pathSegments[0].endsWith(".html"));
  const depthPrefix = isSubfolder ? "../" : "./";

  function getRootAssetUrl(assetPath) {
    const clean = String(assetPath || "").replace(/^\/+/, "");
    return isFileProtocol ? `${depthPrefix}${clean}` : `/${clean}`;
  }

  function normalizeLangForPage(lang) {
    if (ALL_SITE_LANG_CODES.includes(lang)) return lang;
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
      if (normalized.startsWith("zh")) return "zh";
      if (normalized.startsWith("th")) return "th";
      if (normalized.startsWith("ur")) return "ur";
      if (normalized.startsWith("hi")) return "hi";
      if (normalized.startsWith("en")) return "en";
    }
    return "en";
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

    if (lang === "zh") {
      badgeEl.textContent = `📅 ${now.toLocaleDateString(locale, {
        year: "numeric",
        month: "long",
        day: "numeric",
        weekday: "long",
      })}`;
    } else if (lang === "ar" || lang === "ur") {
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
      document.getElementById("site-legal-link") ||
      document.querySelector('[data-privacy-link], [data-site-footer] a[href*="privacy"], #site-footer-slot a[href*="privacy"], .site-footer a[href*="privacy"]');
    const footerTermsEl = document.getElementById("site-terms-link");
    const footerTermsSepEl =
      document.getElementById("site-terms-sep") ||
      (footerTermsEl && footerTermsEl.previousElementSibling && footerTermsEl.previousElementSibling.tagName === "SPAN"
        ? footerTermsEl.previousElementSibling
        : null);
    const appTermsEl = document.getElementById("btn-terms");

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
    if (footerTermsEl) {
      footerTermsEl.textContent = t.termsOfService || "Terms of Service";
      const appTermsMatch = window.location.pathname.match(
        /^\/(PrayerTimes|ShoppingCalculator|TravelerDiary|TimeCounter)(?:\/(?:index\.html|privacy\.html|terms\.html)?)?$/i
      );
      if (appTermsMatch) {
        const appFolder = CANONICAL_APP_FOLDERS[appTermsMatch[1].toLowerCase()];
        footerTermsEl.setAttribute("href", `https://zaidsa9.github.io/${appFolder}/terms.html`);
        footerTermsEl.hidden = false;
        if (footerTermsSepEl) footerTermsSepEl.hidden = false;
      } else {
        footerTermsEl.hidden = true;
        footerTermsEl.removeAttribute("href");
        if (footerTermsSepEl) footerTermsSepEl.hidden = true;
      }
    }
    if (appTermsEl) {
      appTermsEl.textContent = t.termsOfService || "Terms of Service";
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
    siteLang = lang;
    saveSiteLang(lang, true);
    applyLayoutLanguage();
  };

  window.toggleSiteLang = function () {
    const idx = ALL_SITE_LANG_CODES.indexOf(siteLang);
    const nextLang = ALL_SITE_LANG_CODES[(idx + 1) % ALL_SITE_LANG_CODES.length];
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
    const expectedList = SITE_LANGS;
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
    const hiFontUrl = getRootAssetUrl("font/noto-sans-devanagari.woff2");
    const thFontUrl = getRootAssetUrl("font/noto-sans-thai.woff2");
    const urFontUrl = getRootAssetUrl("font/noto-nastaliq-urdu.woff2");
    styleEl.textContent = `
      @font-face {
        font-family: "Noto Sans Devanagari";
        font-style: normal;
        font-weight: 400 800;
        font-display: swap;
        src: url("${hiFontUrl}") format("woff2");
        unicode-range: U+0900-097F, U+1CD0-1CF4, U+1CF7-1CF9, U+200C-200D, U+20A8, U+20B9, U+20F0, U+25CC, U+A830-A839, U+A8E0-A8FF, U+11B00-11B0A;
      }
      @font-face {
        font-family: "Noto Sans Thai";
        font-style: normal;
        font-weight: 400 800;
        font-display: swap;
        src: url("${thFontUrl}") format("woff2");
        unicode-range: U+02D7, U+0303, U+0331, U+0E01-0E5B, U+200C-200D, U+25CC;
      }
      @font-face {
        font-family: "Noto Nastaliq Urdu";
        font-style: normal;
        font-weight: 400 700;
        font-display: swap;
        src: url("${urFontUrl}") format("woff2");
        unicode-range: U+0600-06FF, U+0750-077F, U+0870-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC, U+102E0-102FB, U+10E60-10E7E, U+10EC2-10EC7, U+10EC9-10EEE, U+10EF0-10EFF, U+1EE00-1EE03, U+1EE05-1EE1F, U+1EE21-1EE22, U+1EE24, U+1EE27, U+1EE29-1EE32, U+1EE34-1EE37, U+1EE39, U+1EE3B, U+1EE42, U+1EE47, U+1EE49, U+1EE4B, U+1EE4D-1EE4F, U+1EE51-1EE52, U+1EE54, U+1EE57, U+1EE59, U+1EE5B, U+1EE5D, U+1EE5F, U+1EE61-1EE62, U+1EE64, U+1EE67-1EE6A, U+1EE6C-1EE72, U+1EE74-1EE77, U+1EE79-1EE7C, U+1EE7E, U+1EE80-1EE89, U+1EE8B-1EE9B, U+1EEA1-1EEA3, U+1EEA5-1EEA9, U+1EEAB-1EEBB, U+1EEF0-1EEF1;
      }
      html[dir="ltr"] body {
        font-family: "Plus Jakarta Sans", "Cairo", -apple-system, BlinkMacSystemFont, "Segoe UI", Tahoma, Arial, sans-serif;
      }
      html:lang(zh) body {
        font-family: "Noto Sans SC", "Noto Sans CJK SC", "Microsoft YaHei", "PingFang SC", "Plus Jakarta Sans", "Cairo", sans-serif;
      }
      html:lang(hi) body {
        font-family: "Noto Sans Devanagari", "Plus Jakarta Sans", "Cairo", -apple-system, BlinkMacSystemFont, "Segoe UI", Tahoma, Arial, sans-serif;
      }
      html:lang(th) body {
        font-family: "Noto Sans Thai", "Plus Jakarta Sans", "Cairo", -apple-system, BlinkMacSystemFont, "Segoe UI", Tahoma, Arial, sans-serif;
      }
      html:lang(ur) body {
        font-family: "Noto Nastaliq Urdu", "Cairo", -apple-system, BlinkMacSystemFont, "Segoe UI", Tahoma, Arial, sans-serif;
        line-height: 2.2;
      }
      html:lang(hi) .hero-banner-content {
        font-family: "Noto Sans Devanagari", "Plus Jakarta Sans", "Cairo", sans-serif;
      }
      html:lang(th) .hero-banner-content {
        font-family: "Noto Sans Thai", "Plus Jakarta Sans", "Cairo", sans-serif;
      }
      html:lang(ur) .hero-banner-content {
        font-family: "Noto Nastaliq Urdu", "Cairo", sans-serif;
      }
      html:lang(zh) .hero-banner-content {
        font-family: "Noto Sans SC", "Noto Sans CJK SC", "Microsoft YaHei", "PingFang SC", sans-serif;
      }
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
        width: clamp(96px, 30vw, 128px);
        min-width: 0;
        max-width: 128px;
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
      .topbar .nav-pill {
        min-width: 88px;
        text-align: center;
        white-space: normal;
        overflow-wrap: anywhere;
        line-height: 1.35;
      }
      .topbar .date-badge {
        min-width: 0;
        text-align: center;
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
        <p class="footer-legal-row" style="margin-top:6px;">
          <a id="site-legal-link" href="https://zaidsa9.github.io/privacy.html" style="color:var(--accent, #38bdf8);text-decoration:none;font-weight:700;font-size:0.86rem;">سياسة الخصوصية وإخلاء المسؤولية</a>
          <span id="site-terms-sep" aria-hidden="true" hidden> · </span>
          <a id="site-terms-link" hidden style="color:var(--accent, #38bdf8);text-decoration:none;font-weight:700;font-size:0.86rem;">بنود الخدمة</a>
        </p>
      </footer>
    `;
  }

  async function loadPartials() {
    const headerSlot = document.getElementById("site-header-slot");
    const footerSlot = document.getElementById("site-footer-slot");

    try {
      if (headerSlot) {
        const hRes = await fetch(getRootAssetUrl("header.html"), { cache: "no-store" });
        if (hRes.ok) {
          headerSlot.innerHTML = await hRes.text();
          fixRelativeLinks(headerSlot);
          styleTopbarLayout(headerSlot);
        } else {
          renderFallbackHeader(headerSlot);
        }
      }
      if (footerSlot) {
        const fRes = await fetch(getRootAssetUrl("footer.html"), { cache: "no-store" });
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
