(function () {
  const GA_MEASUREMENT_ID = "G-CRC9ZPSS4W";
  const homeUrl = "https://zaidsa9.github.io/";

  const TRANSLATIONS = window.SITE_TRANSLATIONS || {};
  const FALLBACK_LANGS = [
    { code: "ar", label: "🇸🇦 العربية", locale: "ar-SA", dir: "rtl" },
    { code: "en", label: "🇺🇸 English", locale: "en-US", dir: "ltr" },
  ];
  const SITE_LANGS =
    Array.isArray(TRANSLATIONS.languages) && TRANSLATIONS.languages.length
      ? TRANSLATIONS.languages.filter((l) => l.code === "ar" || l.code === "en")
      : FALLBACK_LANGS;

  const ALL_SITE_LANG_CODES = SITE_LANGS.map((l) => l.code);

  const CANONICAL_APP_FOLDERS = {
    prayertimes: "PrayerTimes",
    shoppingcalculator: "ShoppingCalculator",
    travelerdiary: "TravelerDiary",
    timecounter: "TimeCounter",
    zaidtv: "ZaidTV",
  };

  const COUNTER_NAMESPACE = "zaidsa9-github-io";
  const APP_COUNTER_KEYS = {
    PrayerTimes: "app-prayer-times",
    ShoppingCalculator: "app-shopping-calculator",
    TimeCounter: "app-time-counter",
    TravelerDiary: "app-traveler-diary",
    ZaidTV: "app-zaid-tv",
  };

  // =========================================================
  // مركز التحكم المركزي بحالة التطبيقات والتوجيه الذكي للمتاجر
  // غيّر status / huaweiStatus / microsoftStatus من "testing" إلى "live" فور اعتماد التطبيق
  // =========================================================
  const APPS_REGISTRY = {
    TravelerDiary: {
      packageName: "com.zaid.travelerdiary",
      status: "live", // Google Play: "testing" | "live"
      huaweiAppId: "", // معرّف AppGallery (مثال: "C10XXXXXXX")
      huaweiUrl: "", // رابط مخصص اختياري على AppGallery
      huaweiStatus: "testing", // AppGallery: "testing" | "live"
      microsoftAppId: "", // معرّف Microsoft Store (مثال: "9NXXXXXXXXXX")
      microsoftUrl: "", // رابط مخصص اختياري على Microsoft Store
      microsoftStatus: "testing", // Microsoft Store: "testing" | "live"
    },
    ShoppingCalculator: {
      packageName: "com.zaid.shoppingcalculator",
      status: "live", // Google Play: "testing" | "live"
      huaweiAppId: "",
      huaweiUrl: "",
      huaweiStatus: "testing", // AppGallery: "testing" | "live"
      microsoftAppId: "",
      microsoftUrl: "",
      microsoftStatus: "testing", // Microsoft Store: "testing" | "live"
    },
    PrayerTimes: {
      packageName: "com.zaid.prayertimes",
      status: "testing", // Google Play: "testing" | "live"
      huaweiAppId: "",
      huaweiUrl: "",
      huaweiStatus: "testing", // AppGallery: "testing" | "live"
      microsoftAppId: "",
      microsoftUrl: "",
      microsoftStatus: "testing", // Microsoft Store: "testing" | "live"
    },
    TimeCounter: {
      packageName: "com.zaid.timecounter",
      status: "testing", // Google Play: "testing" | "live"
      huaweiAppId: "",
      huaweiUrl: "",
      huaweiStatus: "testing", // AppGallery: "testing" | "live"
      microsoftAppId: "",
      microsoftUrl: "",
      microsoftStatus: "testing", // Microsoft Store: "testing" | "live"
    },
  };

  const FALLBACK_LAYOUT_TEXTS = {
    ar: {
      home: "الرئيسية",
      views: "عدد المشاهدات:",
      privacyPolicy: "سياسة الخصوصية",
      faqLink: "الأسئلة الشائعة",
      termsOfService: "بنود الخدمة",
      xAccountAria: "حساب ZAID BIN SAEED على X",
      telegramAccountAria: "حساب ZAID BIN SAEED على Telegram",
      tiktokAccountAria: "حساب ZAID BIN SAEED على TikTok",
      pinterestAccountAria: "حساب ZAID BIN SAEED على Pinterest",
      facebookAccountAria: "حساب ZAID BIN SAEED على Facebook",
      threadsAccountAria: "حساب ZAID BIN SAEED على Threads",
      instagramAccountAria: "حساب ZAID BIN SAEED على Instagram",
      youtubeAccountAria: "حساب ZAID BIN SAEED على YouTube",
      emailAccountAria: "تواصل عبر البريد الإلكتروني",
      shareBtn: "مشاركة",
      linkCopied: "تم نسخ الرابط",
      backToTop: "العودة للأعلى",
      screenshotsHeading: "لقطات من داخل التطبيق",
      lightboxClose: "إغلاق",
      lightboxPrev: "السابق",
      lightboxNext: "التالي",
      playAvailableTag: "متاح",
      playAvailableBtn: "حمّل من Google Play",
      playAvailableTitle: "التحميل من Google Play",
      playSoonTag: "قريباً",
      playSoonBtn: "قيد الاختبار المغلق حالياً",
      playSoonTitle: "بانتظار اعتماد التطبيق على Google Play",
      huaweiAvailableTag: "متاح",
      huaweiAvailableBtn: "حمّل من AppGallery",
      huaweiAvailableTitle: "التحميل من AppGallery",
      huaweiSoonTag: "قريباً",
      huaweiSoonBtn: "قريباً على AppGallery",
      huaweiSoonTitle: "بانتظار اعتماد التطبيق على AppGallery",
      microsoftAvailableTag: "متاح",
      microsoftAvailableBtn: "حمّل من Microsoft Store",
      microsoftAvailableTitle: "التحميل من Microsoft Store",
      microsoftSoonTag: "قريباً",
      microsoftSoonBtn: "قريباً على Microsoft Store",
      microsoftSoonTitle: "Microsoft Store - قريباً",
      microsoftSoonAria: "Microsoft Store - قريباً",
      mostVisitedBadge: "الأكثر زيارة",
      notifAria: "التنبيهات",
      notifHeading: "التنبيهات",
      notifEmpty: "لا توجد إشعارات جديدة حالياً",
      notifNewLabel: "جديد",
      notifOpenLink: "عرض التفاصيل",
      notifViewAll: "عرض جميع التنبيهات",
    },
    en: {
      home: "Home",
      views: "Views:",
      privacyPolicy: "Privacy Policy",
      faqLink: "FAQ",
      termsOfService: "Terms of Service",
      xAccountAria: "ZAID BIN SAEED on X",
      telegramAccountAria: "ZAID BIN SAEED on Telegram",
      tiktokAccountAria: "ZAID BIN SAEED on TikTok",
      pinterestAccountAria: "ZAID BIN SAEED on Pinterest",
      facebookAccountAria: "ZAID BIN SAEED on Facebook",
      threadsAccountAria: "ZAID BIN SAEED on Threads",
      instagramAccountAria: "ZAID BIN SAEED on Instagram",
      youtubeAccountAria: "ZAID BIN SAEED on YouTube",
      emailAccountAria: "Contact via Email",
      shareBtn: "Share",
      linkCopied: "Link copied",
      backToTop: "Back to top",
      screenshotsHeading: "App Screenshots",
      lightboxClose: "Close",
      lightboxPrev: "Previous",
      lightboxNext: "Next",
      playAvailableTag: "Available",
      playAvailableBtn: "Get it on Google Play",
      playAvailableTitle: "Download on Google Play",
      playSoonTag: "Soon",
      playSoonBtn: "In Closed Testing",
      playSoonTitle: "Pending Google Play approval",
      huaweiAvailableTag: "Available",
      huaweiAvailableBtn: "Explore it on AppGallery",
      huaweiAvailableTitle: "Download on AppGallery",
      huaweiSoonTag: "Soon",
      huaweiSoonBtn: "Coming Soon on AppGallery",
      huaweiSoonTitle: "Pending AppGallery approval",
      microsoftAvailableTag: "Available",
      microsoftAvailableBtn: "Get it from Microsoft Store",
      microsoftAvailableTitle: "Download from Microsoft Store",
      microsoftSoonTag: "Soon",
      microsoftSoonBtn: "Coming Soon on Microsoft Store",
      microsoftSoonTitle: "Microsoft Store - Coming Soon",
      microsoftSoonAria: "Microsoft Store - Coming Soon",
      mostVisitedBadge: "Most Visited",
      notifAria: "Notifications",
      notifHeading: "Notifications",
      notifEmpty: "No new notifications",
      notifNewLabel: "new",
      notifOpenLink: "View details",
      notifViewAll: "View all updates",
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

  window.openAppGallery = function (appId, customUrl, packageName) {
    const webUrl =
      customUrl ||
      (appId
        ? `https://appgallery.huawei.com/app/${encodeURIComponent(appId)}`
        : packageName
          ? `https://appgallery.huawei.com/search/${encodeURIComponent(packageName)}`
          : "");
    if (!webUrl) return;
    const marketUrl = packageName
      ? `appmarket://details?id=${encodeURIComponent(packageName)}`
      : "";

    if (typeof window.gtag === "function") {
      window.gtag("event", "appgallery_click", {
        app_package: packageName || appId,
        platform: isAndroidDevice() ? "android" : "web",
      });
    }

    if (isAndroidDevice() && marketUrl) {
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

  window.openMicrosoftStore = function (appId, customUrl) {
    const webUrl =
      customUrl ||
      (appId ? `https://apps.microsoft.com/detail/${encodeURIComponent(appId)}` : "");
    if (!webUrl) return;

    if (typeof window.gtag === "function") {
      window.gtag("event", "microsoft_store_click", {
        app_id: appId || webUrl,
        platform: "web",
      });
    }

    window.open(webUrl, "_blank", "noopener,noreferrer");
  };

  function syncAppStoreElements(lang) {
    const fallbackT = FALLBACK_LAYOUT_TEXTS[lang] || FALLBACK_LAYOUT_TEXTS.ar;
    const t = Object.assign({}, fallbackT, LAYOUT_TEXTS[lang] || LAYOUT_TEXTS.ar);

    document.querySelectorAll("[data-app-store-btn]").forEach((btn) => {
      const appKey = btn.getAttribute("data-app-store-btn");
      const app = APPS_REGISTRY[appKey];
      if (!app) return;

      const store = (btn.getAttribute("data-store") || "google").toLowerCase();
      const isHuawei = store === "huawei";
      const isMicrosoft = store === "microsoft";
      const isLive = isHuawei
        ? app.huaweiStatus === "live"
        : isMicrosoft
          ? app.microsoftStatus === "live"
          : app.status === "live";
      const webUrl = isHuawei
        ? app.huaweiUrl ||
          (app.huaweiAppId
            ? `https://appgallery.huawei.com/app/${encodeURIComponent(app.huaweiAppId)}`
            : `https://appgallery.huawei.com/search/${encodeURIComponent(app.packageName)}`)
        : isMicrosoft
          ? app.microsoftUrl ||
            (app.microsoftAppId
              ? `https://apps.microsoft.com/detail/${encodeURIComponent(app.microsoftAppId)}`
              : "")
          : `https://play.google.com/store/apps/details?id=${encodeURIComponent(app.packageName)}`;
      const statusTag = btn.querySelector(".play-status-tag");

      const availableTag = isHuawei
        ? t.huaweiAvailableTag
        : isMicrosoft
          ? t.microsoftAvailableTag
          : t.playAvailableTag;
      const availableBtn = isHuawei
        ? t.huaweiAvailableBtn
        : isMicrosoft
          ? t.microsoftAvailableBtn
          : t.playAvailableBtn;
      const availableTitle = isHuawei
        ? t.huaweiAvailableTitle
        : isMicrosoft
          ? t.microsoftAvailableTitle
          : t.playAvailableTitle;
      const soonTag = isHuawei
        ? t.huaweiSoonTag
        : isMicrosoft
          ? t.microsoftSoonTag
          : t.playSoonTag;
      const soonBtn = isHuawei
        ? t.huaweiSoonBtn
        : isMicrosoft
          ? t.microsoftSoonBtn
          : t.playSoonBtn;
      const soonTitle = isHuawei
        ? t.huaweiSoonTitle
        : isMicrosoft
          ? t.microsoftSoonTitle
          : t.playSoonTitle;

      if (isLive) {
        if (statusTag) {
          statusTag.textContent = availableTag;
        } else if (!btn.hasAttribute("data-keep-label") && !btn.querySelector("svg")) {
          btn.textContent = availableBtn;
        }
        btn.setAttribute("href", webUrl);
        btn.setAttribute("target", "_blank");
        btn.setAttribute("rel", "noopener noreferrer");
        btn.setAttribute("title", availableTitle);
        if (isMicrosoft) {
          btn.setAttribute("aria-label", availableTitle);
        }
        btn.removeAttribute("aria-disabled");
        btn.removeAttribute("tabindex");
        btn.classList.remove("btn-play-pending", "is-disabled");
        btn.classList.add("btn-play-live");

        if (!btn.__storeBound) {
          btn.__storeBound = true;
          btn.addEventListener("click", (e) => {
            e.preventDefault();
            if (isHuawei) {
              window.openAppGallery(app.huaweiAppId, app.huaweiUrl, app.packageName);
            } else if (isMicrosoft) {
              window.openMicrosoftStore(app.microsoftAppId, app.microsoftUrl);
            } else {
              window.openGooglePlay(app.packageName);
            }
          });
        }
      } else {
        if (statusTag) {
          statusTag.textContent = soonTag;
        } else if (!btn.hasAttribute("data-keep-label") && !btn.querySelector("svg")) {
          btn.textContent = soonBtn;
        }
        btn.removeAttribute("href");
        btn.removeAttribute("target");
        btn.removeAttribute("rel");
        btn.setAttribute("title", soonTitle);
        if (isMicrosoft) {
          btn.setAttribute("aria-label", t.microsoftSoonAria || soonTitle);
        }
        btn.setAttribute("aria-disabled", "true");
        btn.setAttribute("tabindex", "-1");
        btn.classList.remove("btn-play-live");
        btn.classList.add("btn-play-pending", "is-disabled");
      }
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

    const meta = SITE_LANGS.find((l) => l.code === lang) || SITE_LANGS[1] || SITE_LANGS[0];
    const locale = meta.locale;
    const now = new Date();

    const weekday = now.toLocaleDateString(locale, { weekday: "long" });
    const day = now.toLocaleDateString("en-US", { day: "numeric" });
    const month = now.toLocaleDateString(locale, { month: "short" });
    const year = now.toLocaleDateString("en-US", { year: "numeric" });

    const dateText =
      lang === "ar"
        ? `${weekday}، ${day} ${month} ${year}`
        : `${weekday}, ${month} ${day}, ${year}`;

    badgeEl.innerHTML =
      '<svg class="site-date-icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>' +
      `<span class="site-date-text">${dateText}</span>`;
  }

  function applyLayoutLanguage(options) {
    const opts = options || {};
    siteLang = normalizeLangForPage(siteLang);
    const meta = SITE_LANGS.find((l) => l.code === siteLang) || SITE_LANGS[0];
    const isAr = siteLang === "ar";
    const fallbackT = FALLBACK_LAYOUT_TEXTS[siteLang] || FALLBACK_LAYOUT_TEXTS.ar;
    const t = Object.assign({}, fallbackT, LAYOUT_TEXTS[siteLang] || LAYOUT_TEXTS.ar);

    document.documentElement.lang = siteLang;
    document.documentElement.dir = meta.dir;
    applyFooterCopyright(document.getElementById("site-footer-slot") || document);

    const homeLinkEl = document.getElementById("nav-home-link");
    const langToggleEl = document.getElementById("lang-toggle");
    const viewsLabelEl = document.getElementById("views-label");
    const footerPrivacyEl =
      document.getElementById("site-legal-link") ||
      document.querySelector('[data-privacy-link], [data-site-footer] a[href*="privacy"], #site-footer-slot a[href*="privacy"], .site-footer a[href*="privacy"]');
    const footerFaqEl = document.getElementById("site-faq-link");
    const footerFaqSepEl =
      document.getElementById("site-faq-sep") ||
      (footerFaqEl && footerFaqEl.previousElementSibling && footerFaqEl.previousElementSibling.tagName === "SPAN"
        ? footerFaqEl.previousElementSibling
        : null);
    const footerTermsEl = document.getElementById("site-terms-link");
    const footerTermsSepEl =
      document.getElementById("site-terms-sep") ||
      (footerTermsEl && footerTermsEl.previousElementSibling && footerTermsEl.previousElementSibling.tagName === "SPAN"
        ? footerTermsEl.previousElementSibling
        : null);
    const footerSocialMap = [
      ["site-instagram-link", "instagramAccountAria"],
      ["site-threads-link", "threadsAccountAria"],
      ["site-facebook-link", "facebookAccountAria"],
      ["site-pinterest-link", "pinterestAccountAria"],
      ["site-tiktok-link", "tiktokAccountAria"],
      ["site-x-link", "xAccountAria"],
      ["site-telegram-link", "telegramAccountAria"],
      ["site-youtube-link", "youtubeAccountAria"],
      ["site-email-link", "emailAccountAria"],
    ];
    const backToTopEl = document.getElementById("site-back-to-top");
    const shareBtnEl = document.getElementById("btn-share-page");
    const shareBtnTextEl = document.getElementById("share-btn-text");

    if (homeLinkEl) {
      homeLinkEl.textContent = t.home;
      homeLinkEl.setAttribute("href", homeUrl);
    }
    if (langToggleEl) {
      updateLanguageToggleButton(langToggleEl, siteLang);
    }
    if (viewsLabelEl) {
      viewsLabelEl.textContent = t.views;
    }
    const cleanPathname = (window.location.pathname || "/").replace(/\/+$/, "").toLowerCase();
    const isAppPrivacyPage = /\/(prayertimes|shoppingcalculator|travelerdiary|timecounter)\/privacy\.html$/i.test(cleanPathname);
    const isRootPrivacyPage = !isAppPrivacyPage && /(?:^|\/)privacy\.html$/i.test(cleanPathname);
    const isFaqPage = /(?:^|\/)faq\.html$/i.test(cleanPathname);
    const isTermsPage = /(?:^|\/)terms\.html$/i.test(cleanPathname);

    const showPrivacy = Boolean(footerPrivacyEl) && !isRootPrivacyPage;
    const showFaq = Boolean(footerFaqEl) && !isFaqPage;
    const showTerms = Boolean(footerTermsEl) && !isTermsPage;

    if (footerPrivacyEl) {
      footerPrivacyEl.textContent = t.privacyPolicy;
      if (showPrivacy) {
        footerPrivacyEl.setAttribute("href", "https://zaidsa9.github.io/privacy.html");
        footerPrivacyEl.hidden = false;
      } else {
        footerPrivacyEl.hidden = true;
        footerPrivacyEl.removeAttribute("href");
      }
    }
    if (footerFaqEl) {
      footerFaqEl.textContent = t.faqLink || fallbackT.faqLink;
      if (showFaq) {
        const faqHref =
          pathSegments.length > 2 && !isFileProtocol
            ? "/faq.html"
            : isSubfolder
              ? "../faq.html"
              : "faq.html";
        footerFaqEl.setAttribute("href", faqHref);
        footerFaqEl.hidden = false;
      } else {
        footerFaqEl.hidden = true;
        footerFaqEl.removeAttribute("href");
      }
    }
    if (footerTermsEl) {
      footerTermsEl.textContent = t.termsOfService || "Terms of Service";
      if (showTerms) {
        const termsHref =
          pathSegments.length > 2 && !isFileProtocol
            ? "/terms.html"
            : isSubfolder
              ? "../terms.html"
              : "terms.html";
        footerTermsEl.setAttribute("href", termsHref);
        footerTermsEl.hidden = false;
      } else {
        footerTermsEl.hidden = true;
        footerTermsEl.removeAttribute("href");
      }
    }
    if (footerFaqSepEl) {
      footerFaqSepEl.hidden = !(showPrivacy && (showFaq || showTerms));
    }
    if (footerTermsSepEl) {
      footerTermsSepEl.hidden = !(showFaq && showTerms);
    }
    footerSocialMap.forEach(([elId, textKey]) => {
      const linkEl = document.getElementById(elId);
      if (!linkEl) return;
      const label = t[textKey] || fallbackT[textKey];
      if (!label) return;
      linkEl.setAttribute("aria-label", label);
      linkEl.setAttribute("title", label);
    });
    if (backToTopEl) {
      const backLabel = t.backToTop || fallbackT.backToTop;
      backToTopEl.setAttribute("aria-label", backLabel);
      backToTopEl.setAttribute("title", backLabel);
    }
    if (shareBtnEl) {
      const shareLabel = t.shareBtn || fallbackT.shareBtn;
      shareBtnEl.setAttribute("aria-label", shareLabel);
      shareBtnEl.setAttribute("title", shareLabel);
      if (shareBtnTextEl) shareBtnTextEl.textContent = shareLabel;
    }
    updateLightboxLanguage();
    updatePromoLanguage();
    updateNotificationsLanguage();

    updateSiteDateBadge(siteLang);
    syncAppStoreElements(siteLang);

    if (!opts.skipPageHandler) {
      if (typeof window.onSiteLangChangeMulti === "function") {
        window.onSiteLangChangeMulti(siteLang);
      } else if (typeof window.onSiteLangChange === "function") {
        window.onSiteLangChange(isAr);
      }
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
    const n = Math.floor(Number(num));
    if (!Number.isFinite(n) || n < 0) return "—";
    if (n < 1000) {
      return String(n);
    }
    if (n < 1000000) {
      const k = Math.round((n / 1000) * 10) / 10;
      if (k >= 1000) return "1M";
      return `${Number.isInteger(k) ? String(k) : k.toFixed(1)}K`;
    }
    const m = Math.round((n / 1000000) * 10) / 10;
    return `${Number.isInteger(m) ? String(m) : m.toFixed(1)}M`;
  }

  function fetchJsonWithTimeout(url, timeoutMs) {
    const hasAbort = typeof AbortController === "function";
    const controller = hasAbort ? new AbortController() : null;
    const timer = hasAbort ? setTimeout(() => controller.abort(), timeoutMs) : null;
    const options = { cache: "no-store" };
    if (controller) options.signal = controller.signal;

    return fetch(url, options)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .finally(() => {
        if (timer) clearTimeout(timer);
      });
  }

  function extractViewCount(data) {
    if (!data || typeof data !== "object") return NaN;
    const candidate = data.value !== undefined ? data.value : data.count;
    const num = typeof candidate === "number" ? candidate : Number(candidate);
    return Number.isFinite(num) && num >= 0 ? num : NaN;
  }

  function fetchCounterReadOnly(url, timeoutMs) {
    const hasAbort = typeof AbortController === "function";
    const controller = hasAbort ? new AbortController() : null;
    const timer = hasAbort ? setTimeout(() => controller.abort(), timeoutMs) : null;
    const options = { cache: "no-store" };
    if (controller) options.signal = controller.signal;

    return fetch(url, options)
      .then((res) => {
        if (res.status === 404) return { ok: true, value: 0 };
        if (!res.ok) return { ok: false, value: 0 };
        return res.json().then((data) => {
          const val = extractViewCount(data);
          return Number.isFinite(val) ? { ok: true, value: val } : { ok: false, value: 0 };
        });
      })
      .catch(() => ({ ok: false, value: 0 }))
      .finally(() => {
        if (timer) clearTimeout(timer);
      });
  }

  async function hitHiddenCounter(counterKey) {
    const url = `https://abacus.jasoncameron.dev/hit/${COUNTER_NAMESPACE}/${encodeURIComponent(counterKey)}`;
    try {
      const data = await fetchJsonWithTimeout(url, 5000);
      if (Number.isFinite(extractViewCount(data))) {
        return true;
      }
    } catch (e) {}
    return false;
  }

  async function readHiddenCounter(counterKey) {
    const url = `https://abacus.jasoncameron.dev/get/${COUNTER_NAMESPACE}/${encodeURIComponent(counterKey)}`;
    const res = await fetchCounterReadOnly(url, 5000);
    return res.ok ? res.value : NaN;
  }

  function trackCurrentAppPageView() {
    if (isFileProtocol) return;
    const appPageMatch = window.location.pathname.match(
      /^\/(PrayerTimes|ShoppingCalculator|TravelerDiary|TimeCounter|zaidtv)(?:\/(?:index\.html|privacy\.html|terms\.html)?)?$/i
    );
    if (!appPageMatch) return;

    const appFolder = CANONICAL_APP_FOLDERS[appPageMatch[1].toLowerCase()];
    const counterKey = appFolder && APP_COUNTER_KEYS[appFolder];
    if (!counterKey) return;

    const sessionKey = `zaidsa9_app_view_hit_${appFolder}`;
    try {
      if (sessionStorage.getItem(sessionKey) === "1") return;
      sessionStorage.setItem(sessionKey, "1");
    } catch (e) {}

    hitHiddenCounter(counterKey).then((ok) => {
      if (!ok) {
        try {
          sessionStorage.removeItem(sessionKey);
        } catch (e) {}
      }
    });
  }

  function applyMostVisitedCard(winnerAppFolder) {
    const grid = document.getElementById("apps-grid");
    if (!grid || !winnerAppFolder) return;

    const targetTitle = grid.querySelector(`[data-app-name="${winnerAppFolder}"]`);
    const winnerCard = targetTitle && targetTitle.closest(".app-item");
    if (!winnerCard) return;

    grid.querySelectorAll(".app-item[data-most-visited]").forEach((card) => {
      if (card !== winnerCard) {
        card.removeAttribute("data-most-visited");
      }
    });
    winnerCard.setAttribute("data-most-visited", "true");

    let mvBadge =
      winnerCard.querySelector("[data-most-visited-badge]") ||
      grid.querySelector("[data-most-visited-badge]");
    if (!mvBadge) {
      mvBadge = document.createElement("span");
      mvBadge.className = "badge-most-visited";
      mvBadge.setAttribute("data-most-visited-badge", "");
      mvBadge.innerHTML =
        '<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg><span data-most-visited-text></span>';
    }
    if (mvBadge.parentElement !== winnerCard) {
      winnerCard.insertBefore(mvBadge, winnerCard.firstChild);
    }

    const mvText = mvBadge.querySelector("[data-most-visited-text]");
    if (mvText) {
      const langKey = normalizeLangForPage(siteLang);
      const fallbackT = FALLBACK_LAYOUT_TEXTS[langKey] || FALLBACK_LAYOUT_TEXTS.ar;
      const layoutT = LAYOUT_TEXTS[langKey] || LAYOUT_TEXTS.ar;
      mvText.textContent = layoutT.mostVisitedBadge || fallbackT.mostVisitedBadge;
    }
  }

  async function syncMostVisitedAppCard() {
    const grid = document.getElementById("apps-grid");
    if (!grid) return;

    const entries = Object.entries(APP_COUNTER_KEYS);
    const settled = await Promise.allSettled(
      entries.map(async ([appFolder, counterKey]) => ({
        appFolder,
        count: await readHiddenCounter(counterKey),
      }))
    );

    const counts = settled
      .filter((r) => r.status === "fulfilled" && Number.isFinite(r.value.count))
      .map((r) => r.value);
    if (!counts.length) return;

    let maxCount = 0;
    for (const item of counts) {
      if (item.count > maxCount) maxCount = item.count;
    }
    if (maxCount <= 0) return;

    const leaders = counts.filter((item) => item.count === maxCount);
    if (leaders.length === entries.length) return;

    const currentCard = grid.querySelector('.app-item[data-most-visited="true"]');
    const currentTitle = currentCard && currentCard.querySelector("[data-app-name]");
    const currentApp = currentTitle && currentTitle.getAttribute("data-app-name");
    if (currentApp && leaders.some((item) => item.appFolder === currentApp)) {
      return;
    }

    applyMostVisitedCard(leaders[0].appFolder);
  }

  async function initGoatCounterForCurrentPage() {
    const namespace = COUNTER_NAMESPACE;
    const pageKey = "total";
    const cacheKey = "zaidsa9_views_last_count";
    const cacheSourceKey = "zaidsa9_views_last_source";
    const countEl = document.getElementById("views-count");
    const counterWrapEl = document.getElementById("views-counter");
    if (!countEl) return;

    const renderCount = (rawCount) => {
      const fullFormatted = rawCount.toLocaleString("en-US");
      countEl.setAttribute("dir", "ltr");
      countEl.style.display = "inline-block";
      countEl.style.unicodeBidi = "isolate";
      countEl.textContent = formatCompactViews(rawCount);
      countEl.setAttribute("title", fullFormatted);
      countEl.setAttribute("aria-label", fullFormatted);
      countEl.style.cursor = "help";
      if (counterWrapEl) {
        counterWrapEl.setAttribute("title", fullFormatted);
      }
    };

    const endpoints = [
      {
        url: `https://abacus.jasoncameron.dev/hit/${namespace}/${encodeURIComponent(pageKey)}`,
        timeoutMs: 6000,
      },
      {
        url: `https://abacus.jasoncameron.dev/get/${namespace}/${encodeURIComponent(pageKey)}`,
        timeoutMs: 4500,
      },
    ];

    for (const ep of endpoints) {
      try {
        const data = await fetchJsonWithTimeout(ep.url, ep.timeoutMs);
        const rawCount = extractViewCount(data);
        if (Number.isFinite(rawCount)) {
          renderCount(rawCount);
          try {
            localStorage.setItem(cacheKey, String(rawCount));
            localStorage.setItem(cacheSourceKey, "abacus");
          } catch (e) {}
          return;
        }
      } catch (e) {}
    }

    try {
      const cachedSource = localStorage.getItem(cacheSourceKey);
      const cached = Number(localStorage.getItem(cacheKey));
      if (cachedSource === "abacus" && Number.isFinite(cached) && cached > 0) {
        renderCount(cached);
        return;
      }
    } catch (e) {}

    countEl.textContent = "—";
  }

  function updateLanguageToggleButton(btn, lang) {
    if (!btn) return;
    const isAr = normalizeLangForPage(lang) === "ar";
    const nextLang = isAr ? "en" : "ar";
    const label = isAr ? "EN" : "ع";
    const tooltip = isAr ? "Switch to English" : "التبديل إلى العربية";
    btn.textContent = label;
    btn.setAttribute("data-target-lang", nextLang);
    btn.setAttribute("aria-label", tooltip);
    btn.setAttribute("title", tooltip);
    btn.setAttribute("dir", isAr ? "ltr" : "rtl");
  }

  function bindLanguageToggle(btn) {
    if (!btn) return;
    btn.type = "button";
    btn.id = "lang-toggle";
    btn.className = "lang-toggle-btn";
    updateLanguageToggleButton(btn, siteLang);
    if (!btn.__langBound) {
      btn.__langBound = true;
      btn.addEventListener("click", () => {
        const nextLang = normalizeLangForPage(siteLang) === "ar" ? "en" : "ar";
        window.setSiteLang(nextLang);
      });
    }
  }

  function createLanguageToggleElement() {
    const btn = document.createElement("button");
    bindLanguageToggle(btn);
    return btn;
  }

  function injectTopbarResponsiveStyles() {
    if (document.getElementById("zaidsa9-topbar-responsive-style")) return;
    const styleEl = document.createElement("style");
    styleEl.id = "zaidsa9-topbar-responsive-style";
    styleEl.textContent = `
      html[dir="ltr"] body {
        font-family: "Plus Jakarta Sans", "Cairo", -apple-system, BlinkMacSystemFont, "Segoe UI", Tahoma, Arial, sans-serif;
      }
      #site-header-slot {
        min-height: 58px;
        margin-bottom: 20px;
      }
      #site-header-slot .topbar {
        margin-bottom: 0;
      }
      .topbar {
        position: relative;
        z-index: 90;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 16px !important;
        min-height: 58px;
        flex-wrap: nowrap !important;
      }
      .topbar-actions {
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        flex: 1 1 100%;
        gap: 12px;
        min-width: 0;
        flex-wrap: nowrap !important;
      }
      .topbar-end-group {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        flex-shrink: 0;
      }
      .lang-toggle-btn {
        box-sizing: border-box;
        position: relative;
        width: 36px;
        height: 36px;
        padding: 0;
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.04);
        color: #e2e8f0;
        border: 1px solid rgba(226, 232, 240, 0.16);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        font-family: "Plus Jakarta Sans", "Cairo", -apple-system, BlinkMacSystemFont, "Segoe UI", Tahoma, Arial, sans-serif;
        font-size: 0.78rem;
        font-weight: 800;
        letter-spacing: 0.02em;
        line-height: 1;
        cursor: pointer;
        outline: none;
        transition: color 0.18s ease, background 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
      }
      .lang-toggle-btn[data-target-lang="ar"] {
        font-family: "Cairo", -apple-system, BlinkMacSystemFont, "Segoe UI", Tahoma, Arial, sans-serif;
        font-size: 0.94rem;
        letter-spacing: 0;
        padding-bottom: 2px;
      }
      .lang-toggle-btn:hover,
      .lang-toggle-btn:focus-visible {
        color: var(--accent, #38bdf8);
        background: rgba(56, 189, 248, 0.14);
        border-color: rgba(56, 189, 248, 0.55);
        box-shadow: 0 0 12px rgba(56, 189, 248, 0.16);
      }
      .topbar .nav-pill {
        box-sizing: border-box;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 36px;
        min-width: 82px;
        padding: 0 14px;
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.04);
        color: #e2e8f0;
        border: 1px solid rgba(226, 232, 240, 0.16);
        text-align: center;
        white-space: nowrap;
        line-height: 1;
        flex-shrink: 0;
        outline: none;
        transition: color 0.18s ease, background 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
      }
      .topbar .nav-pill:hover,
      .topbar .nav-pill:focus-visible {
        color: var(--accent, #38bdf8);
        background: rgba(56, 189, 248, 0.14);
        border-color: rgba(56, 189, 248, 0.55);
        box-shadow: 0 0 12px rgba(56, 189, 248, 0.16);
      }
      .topbar .date-badge {
        display: flex !important;
        align-items: center;
        justify-content: center;
        gap: 6px;
        flex: 1 1 auto;
        min-width: 0;
        height: 36px;
        line-height: 1;
        padding: 0 6px !important;
        border: none !important;
        background: transparent !important;
        box-shadow: none !important;
        border-radius: 0 !important;
        color: #94a3b8 !important;
        font-size: 0.84rem;
        font-weight: 600;
        text-align: center;
        overflow: hidden;
        white-space: nowrap;
      }
      .topbar .site-date-icon {
        width: 15px;
        height: 15px;
        flex-shrink: 0;
        display: block;
        opacity: 0.88;
      }
      .topbar .site-date-text {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .site-notif-wrap {
        position: relative;
        display: inline-flex;
        align-items: center;
        flex-shrink: 0;
      }
      .site-notif-btn {
        box-sizing: border-box;
        position: relative;
        width: 36px;
        height: 36px;
        padding: 0;
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.04);
        color: #e2e8f0;
        border: 1px solid rgba(226, 232, 240, 0.16);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: color 0.18s ease, background 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
        outline: none;
      }
      .site-notif-btn:hover,
      .site-notif-btn:focus-visible,
      .site-notif-btn[aria-expanded="true"] {
        color: var(--accent, #38bdf8);
        background: rgba(56, 189, 248, 0.14);
        border-color: rgba(56, 189, 248, 0.55);
        box-shadow: 0 0 12px rgba(56, 189, 248, 0.16);
      }
      .site-notif-btn svg {
        width: 17px;
        height: 17px;
        display: block;
      }
      .site-notif-badge {
        position: absolute;
        top: -5px;
        inset-inline-end: -5px;
        min-width: 17px;
        height: 17px;
        padding: 0 4px;
        border-radius: 999px;
        background: linear-gradient(135deg, #d97706, #b45309);
        color: #fffbeb;
        border: 1.5px solid #0b1324;
        font-size: 0.64rem;
        font-weight: 800;
        line-height: 14px;
        text-align: center;
        pointer-events: none;
        box-shadow: 0 2px 6px rgba(2, 6, 23, 0.48);
      }
      .site-notif-badge[hidden] {
        display: none !important;
      }
      .site-notif-popover {
        position: absolute;
        top: calc(100% + 10px);
        left: 0;
        right: auto;
        width: 320px;
        max-width: calc(100vw - 24px);
        background: rgba(11, 19, 36, 0.96);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        border: 1px solid rgba(56, 189, 248, 0.3);
        border-radius: 16px;
        box-shadow: 0 18px 42px rgba(2, 6, 23, 0.58);
        z-index: 120;
        overflow: hidden;
        text-align: start;
        opacity: 0;
        transform: translateY(-6px);
        transition: opacity 0.18s ease, transform 0.18s ease;
      }
      html[dir="ltr"] .site-notif-popover {
        left: auto;
        right: 0;
      }
      .site-notif-popover.is-open {
        opacity: 1;
        transform: translateY(0);
      }
      .site-notif-popover[hidden] {
        display: none !important;
      }
      .site-notif-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 12px 14px;
        border-bottom: 1px solid rgba(148, 163, 184, 0.16);
      }
      .site-notif-heading {
        margin: 0;
        color: #f8fafc;
        font-size: 0.9rem;
        font-weight: 800;
        line-height: 1.3;
      }
      .site-notif-head-badge {
        display: inline-flex;
        align-items: center;
        padding: 2px 8px;
        border-radius: 999px;
        background: rgba(66, 48, 12, 0.92);
        color: #f3d26b;
        border: 1px solid rgba(212, 175, 55, 0.45);
        font-size: 0.72rem;
        font-weight: 700;
        line-height: 1.35;
        white-space: nowrap;
      }
      .site-notif-head-badge[hidden] {
        display: none !important;
      }
      .site-notif-list {
        max-height: min(380px, 70vh);
        overflow-y: auto;
        overscroll-behavior: contain;
        padding: 10px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        scrollbar-width: thin;
        scrollbar-color: rgba(148, 163, 184, 0.28) transparent;
      }
      .site-notif-list::-webkit-scrollbar {
        width: 5px;
      }
      .site-notif-list::-webkit-scrollbar-track {
        background: transparent;
      }
      .site-notif-list::-webkit-scrollbar-thumb {
        background: rgba(148, 163, 184, 0.28);
        border-radius: 999px;
      }
      .site-notif-list::-webkit-scrollbar-thumb:hover {
        background: rgba(56, 189, 248, 0.50);
      }
      .site-notif-item {
        padding: 11px 12px;
        border-radius: 12px;
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.04), rgba(15, 23, 42, 0.50));
        border: 1px solid rgba(226, 232, 240, 0.14);
        border-inline-start: 3px solid rgba(148, 163, 184, 0.30);
        display: flex;
        flex-direction: column;
        gap: 5px;
        transition: border-color 0.18s ease, box-shadow 0.18s ease;
      }
      .site-notif-item.is-unread {
        border-color: rgba(212, 175, 55, 0.35);
      }
      .site-notif-item:nth-child(1) {
        background: linear-gradient(135deg, rgba(56, 189, 248, 0.14), rgba(15, 23, 42, 0.70));
        border: 1px solid rgba(56, 189, 248, 0.35);
        border-inline-start: 3px solid var(--accent, #38bdf8);
      }
      .site-notif-item:nth-child(2) {
        background: linear-gradient(135deg, rgba(148, 163, 184, 0.10), rgba(15, 23, 42, 0.62));
        border: 1px solid rgba(148, 163, 184, 0.22);
        border-inline-start: 3px solid rgba(148, 163, 184, 0.55);
      }
      .site-notif-item:nth-child(n+3) {
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.04), rgba(15, 23, 42, 0.50));
        border: 1px solid rgba(226, 232, 240, 0.14);
        border-inline-start: 3px solid rgba(148, 163, 184, 0.30);
      }
      .site-notif-item:nth-child(1):hover {
        border-color: rgba(56, 189, 248, 0.58);
        border-inline-start-color: var(--accent, #38bdf8);
        box-shadow: 0 4px 14px rgba(56, 189, 248, 0.10);
      }
      .site-notif-item:nth-child(2):hover {
        border-color: rgba(148, 163, 184, 0.42);
        border-inline-start-color: rgba(148, 163, 184, 0.78);
        box-shadow: 0 4px 12px rgba(2, 6, 23, 0.24);
      }
      .site-notif-item:nth-child(n+3):hover {
        border-color: rgba(226, 232, 240, 0.28);
        border-inline-start-color: rgba(148, 163, 184, 0.50);
        box-shadow: 0 4px 12px rgba(2, 6, 23, 0.20);
      }
      .site-notif-item-top {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .site-notif-title-wrap {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        width: 100%;
        min-width: 0;
      }
      .site-notif-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #f3d26b;
        box-shadow: 0 0 8px rgba(243, 210, 107, 0.65);
        flex-shrink: 0;
      }
      .site-notif-title {
        margin: 0;
        color: #f8fafc;
        font-size: 0.85rem;
        font-weight: 800;
        line-height: 1.4;
        text-wrap: balance;
      }
      .site-notif-item-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-top: 4px;
        flex-wrap: wrap;
      }
      .site-notif-date {
        color: #94a3b8;
        font-size: 0.72rem;
        font-weight: 600;
        white-space: nowrap;
        flex-shrink: 0;
        margin-inline-start: auto;
      }
      .site-notif-msg {
        margin: 0;
        color: #cbd5e1;
        font-size: 0.8rem;
        line-height: 1.55;
      }
      .site-notif-link {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 5px 12px;
        border-radius: 9px;
        background: rgba(56, 189, 248, 0.10);
        color: var(--accent, #38bdf8);
        border: 1px solid rgba(56, 189, 248, 0.35);
        font-size: 0.77rem;
        font-weight: 800;
        text-decoration: none;
        white-space: nowrap;
        outline: none;
        transition: color 0.18s ease, background 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
      }
      .site-notif-link:hover,
      .site-notif-link:focus-visible {
        color: #ffffff;
        background: rgba(255, 255, 255, 0.10);
        border-color: rgba(255, 255, 255, 0.55);
        box-shadow: 0 0 10px rgba(255, 255, 255, 0.12);
      }
      .site-notif-empty {
        padding: 20px 12px;
        text-align: center;
        color: #94a3b8;
        font-size: 0.83rem;
        font-weight: 600;
        line-height: 1.5;
      }
      .site-notif-foot {
        padding: 10px 12px;
        border-top: 1px solid rgba(148, 163, 184, 0.16);
        background: rgba(15, 23, 42, 0.55);
      }
      .site-notif-all-link {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        width: 100%;
        padding: 7px 12px;
        border-radius: 10px;
        background: rgba(56, 189, 248, 0.08);
        color: var(--accent, #38bdf8);
        border: 1px solid rgba(56, 189, 248, 0.28);
        font-size: 0.8rem;
        font-weight: 700;
        text-decoration: none;
        outline: none;
        transition: color 0.18s ease, background 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
      }
      .site-notif-all-link svg {
        width: 14px;
        height: 14px;
        flex-shrink: 0;
      }
      html[dir="rtl"] .site-notif-all-link svg {
        transform: scaleX(-1);
      }
      .site-notif-all-link:hover,
      .site-notif-all-link:focus-visible {
        color: #ffffff;
        background: rgba(255, 255, 255, 0.10);
        border-color: rgba(255, 255, 255, 0.50);
        box-shadow: 0 0 10px rgba(255, 255, 255, 0.10);
      }
      @media (prefers-reduced-motion: reduce) {
        .topbar .nav-pill,
        .lang-toggle-btn,
        .site-notif-btn,
        .site-notif-popover,
        .site-notif-item,
        .site-notif-link,
        .site-notif-all-link {
          transition: none;
        }
      }
      .footer-legal-row {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 4px 8px;
        line-height: 1.5;
      }
      .footer-legal-row a {
        white-space: nowrap;
      }
      .footer-legal-sep {
        color: var(--text-dim, #94a3b8);
        opacity: 0.65;
        user-select: none;
      }
      .footer-legal-sep[hidden] {
        display: none;
      }
      .footer-social-row {
        margin-top: 10px;
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 10px;
        flex-wrap: wrap;
      }
      .footer-social-link {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 34px;
        height: 34px;
        padding: 0;
        border-radius: 50%;
        background: rgba(15, 23, 42, 0.6);
        border: 1px solid rgba(56, 189, 248, 0.3);
        color: var(--accent, #38bdf8);
        text-decoration: none;
        line-height: 1;
        transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
      }
      .footer-social-link:hover,
      .footer-social-link:focus-visible {
        background: rgba(56, 189, 248, 0.16);
        border-color: rgba(56, 189, 248, 0.7);
        color: #f8fafc;
        transform: translateY(-1px);
        box-shadow: 0 4px 14px rgba(56, 189, 248, 0.2);
        outline: none;
      }
      .footer-social-icon {
        width: 15px;
        height: 15px;
        flex-shrink: 0;
        display: block;
      }
      .site-read-progress {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        height: 2px;
        z-index: 9999;
        pointer-events: none;
        background: rgba(56, 189, 248, 0.12);
      }
      .site-read-progress-bar {
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, #0ea5e9, #38bdf8, #7dd3fc);
        box-shadow: 0 0 8px rgba(56, 189, 248, 0.55);
        transform: scaleX(0);
        transform-origin: right center;
        will-change: transform;
      }
      html[dir="ltr"] .site-read-progress-bar {
        transform-origin: left center;
      }
      .site-back-to-top {
        position: fixed;
        bottom: 22px;
        left: 20px;
        right: auto;
        width: 40px;
        height: 40px;
        padding: 0;
        border-radius: 50%;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: rgba(15, 23, 42, 0.88);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        border: 1px solid rgba(56, 189, 248, 0.45);
        color: var(--accent, #38bdf8);
        box-shadow: 0 6px 20px rgba(2, 6, 23, 0.45);
        cursor: pointer;
        z-index: 9990;
        opacity: 0;
        pointer-events: none;
        transform: translateY(10px);
        transition: opacity 0.22s ease, transform 0.22s ease, background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
      }
      html[dir="ltr"] .site-back-to-top {
        left: auto;
        right: 20px;
      }
      .site-back-to-top.is-visible {
        opacity: 1;
        pointer-events: auto;
        transform: translateY(0);
      }
      .site-back-to-top:hover,
      .site-back-to-top:focus-visible {
        background: rgba(56, 189, 248, 0.18);
        border-color: rgba(56, 189, 248, 0.82);
        color: #f8fafc;
        transform: translateY(-2px);
        outline: none;
      }
      .site-toast {
        position: fixed;
        bottom: 26px;
        left: 50%;
        transform: translate(-50%, 12px);
        background: rgba(15, 23, 42, 0.96);
        color: #f8fafc;
        border: 1px solid rgba(56, 189, 248, 0.65);
        border-radius: 999px;
        padding: 8px 18px;
        font-family: inherit;
        font-size: 0.86rem;
        font-weight: 700;
        box-shadow: 0 10px 28px rgba(2, 6, 23, 0.55), 0 0 14px rgba(56, 189, 248, 0.22);
        z-index: 9998;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.2s ease, transform 0.2s ease;
      }
      .site-toast.is-visible {
        opacity: 1;
        transform: translate(-50%, 0);
      }
      .site-lightbox {
        position: fixed;
        inset: 0;
        z-index: 10050;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px 16px;
        background: rgba(7, 12, 24, 0.88);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
        transition: opacity 0.22s ease, visibility 0.22s ease;
      }
      .site-lightbox.is-open {
        opacity: 1;
        visibility: visible;
        pointer-events: auto;
      }
      .site-lightbox-dialog {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 12px;
        max-width: min(92vw, 540px);
        max-height: 92vh;
      }
      .site-lightbox-img {
        display: block;
        max-width: min(86vw, 480px);
        max-height: calc(88vh - 58px);
        width: auto;
        height: auto;
        object-fit: contain;
        border-radius: 18px;
        border: 1px solid rgba(56, 189, 248, 0.5);
        box-shadow: 0 22px 56px rgba(2, 6, 23, 0.72), 0 0 24px rgba(56, 189, 248, 0.18);
        background: #0b1324;
        user-select: none;
        -webkit-user-drag: none;
        touch-action: pan-y;
        transform: scale(0.96);
        transition: transform 0.22s ease, opacity 0.18s ease;
      }
      .site-lightbox.is-open .site-lightbox-img {
        transform: scale(1);
      }
      .site-lightbox-close,
      .site-lightbox-nav {
        position: fixed;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0;
        border-radius: 50%;
        background: rgba(15, 23, 42, 0.88);
        border: 1px solid rgba(56, 189, 248, 0.45);
        color: #f8fafc;
        box-shadow: 0 8px 24px rgba(2, 6, 23, 0.55);
        cursor: pointer;
        z-index: 10052;
        transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
      }
      .site-lightbox-close {
        top: 18px;
        left: 18px;
        right: auto;
        width: 42px;
        height: 42px;
      }
      html[dir="ltr"] .site-lightbox-close {
        left: auto;
        right: 18px;
      }
      .site-lightbox-nav {
        top: 50%;
        width: 44px;
        height: 44px;
        transform: translateY(-50%);
      }
      .site-lightbox-prev {
        right: 18px;
        left: auto;
      }
      .site-lightbox-next {
        left: 18px;
        right: auto;
      }
      html[dir="ltr"] .site-lightbox-prev {
        left: 18px;
        right: auto;
      }
      html[dir="ltr"] .site-lightbox-next {
        right: 18px;
        left: auto;
      }
      html[dir="ltr"] .site-lightbox-nav svg {
        transform: scaleX(-1);
      }
      .site-lightbox-close:hover,
      .site-lightbox-close:focus-visible {
        background: rgba(56, 189, 248, 0.22);
        border-color: rgba(56, 189, 248, 0.85);
        color: #ffffff;
        transform: scale(1.06);
        outline: none;
      }
      .site-lightbox-nav:hover,
      .site-lightbox-nav:focus-visible {
        background: rgba(56, 189, 248, 0.22);
        border-color: rgba(56, 189, 248, 0.85);
        color: #ffffff;
        transform: translateY(-50%) scale(1.06);
        outline: none;
      }
      .site-lightbox-nav[hidden] {
        display: none;
      }
      .site-lightbox-counter {
        background: rgba(15, 23, 42, 0.88);
        border: 1px solid rgba(56, 189, 248, 0.38);
        color: #e2e8f0;
        border-radius: 999px;
        padding: 4px 14px;
        font-size: 0.84rem;
        font-weight: 700;
        letter-spacing: 0.03em;
        box-shadow: 0 6px 18px rgba(2, 6, 23, 0.45);
      }
      @media (prefers-reduced-motion: reduce) {
        .site-back-to-top,
        .site-toast,
        .site-lightbox,
        .site-lightbox-img,
        .site-lightbox-close,
        .site-lightbox-nav {
          transition: none;
        }
        .site-back-to-top:hover,
        .site-back-to-top:focus-visible,
        .site-lightbox-close:hover,
        .site-lightbox-close:focus-visible {
          transform: none;
        }
        .site-lightbox-nav:hover,
        .site-lightbox-nav:focus-visible {
          transform: translateY(-50%);
        }
      }
      .site-promo-bar {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        flex-wrap: wrap;
        padding: 10px 14px;
        margin-bottom: 14px;
        border-radius: 14px;
        background: linear-gradient(135deg, rgba(11, 19, 36, 0.96) 0%, rgba(15, 23, 42, 0.94) 100%);
        border: 1px solid rgba(56, 189, 248, 0.28);
        border-bottom: 2px solid rgba(56, 189, 248, 0.72);
        box-shadow: 0 8px 24px rgba(2, 6, 23, 0.42), 0 0 16px rgba(56, 189, 248, 0.12);
        color: #f8fafc;
        animation: sitePromoFadeIn 0.28s ease-out both;
      }
      .site-promo-bar-body {
        display: flex;
        align-items: center;
        gap: 10px;
        flex: 1 1 260px;
        min-width: 0;
      }
      .site-promo-bar-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        border-radius: 8px;
        background: rgba(56, 189, 248, 0.15);
        border: 1px solid rgba(56, 189, 248, 0.35);
        color: #38bdf8;
        flex-shrink: 0;
      }
      .site-promo-bar-text {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 4px 10px;
        min-width: 0;
        font-size: 0.88rem;
        line-height: 1.5;
      }
      .site-promo-bar-title {
        font-weight: 800;
        color: #7dd3fc;
      }
      .site-promo-bar-msg {
        color: #e2e8f0;
        font-weight: 500;
      }
      .site-promo-bar-actions {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-shrink: 0;
      }
      .site-promo-cta {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 6px 14px;
        border-radius: 999px;
        background: #38bdf8;
        color: #0f172a;
        text-decoration: none;
        font-size: 0.82rem;
        font-weight: 800;
        white-space: nowrap;
        transition: background 0.2s ease, transform 0.18s ease, box-shadow 0.2s ease;
      }
      .site-promo-cta:hover,
      .site-promo-cta:focus-visible {
        background: #7dd3fc;
        transform: translateY(-1px);
        box-shadow: 0 4px 14px rgba(56, 189, 248, 0.35);
        outline: none;
      }
      .site-promo-close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 30px;
        height: 30px;
        padding: 0;
        border-radius: 50%;
        background: rgba(15, 23, 42, 0.72);
        border: 1px solid rgba(56, 189, 248, 0.32);
        color: #cbd5e1;
        cursor: pointer;
        flex-shrink: 0;
        transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
      }
      .site-promo-close:hover,
      .site-promo-close:focus-visible {
        background: rgba(56, 189, 248, 0.18);
        border-color: rgba(56, 189, 248, 0.75);
        color: #ffffff;
        outline: none;
      }
      .site-promo-overlay {
        position: fixed;
        inset: 0;
        z-index: 10040;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px 16px;
        background: rgba(7, 12, 24, 0.84);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
        transition: opacity 0.24s ease, visibility 0.24s ease;
      }
      .site-promo-overlay.is-open {
        opacity: 1;
        visibility: visible;
        pointer-events: auto;
      }
      .site-promo-modal {
        position: relative;
        width: 100%;
        max-width: 440px;
        padding: 28px 24px 24px;
        border-radius: 22px;
        background: linear-gradient(160deg, rgba(15, 23, 42, 0.98) 0%, rgba(11, 19, 36, 0.98) 100%);
        border: 1px solid rgba(56, 189, 248, 0.52);
        box-shadow: 0 24px 60px rgba(2, 6, 23, 0.75), 0 0 28px rgba(56, 189, 248, 0.18);
        color: #f8fafc;
        text-align: center;
        transform: translateY(10px) scale(0.97);
        transition: transform 0.24s ease;
      }
      .site-promo-overlay.is-open .site-promo-modal {
        transform: translateY(0) scale(1);
      }
      .site-promo-modal-close {
        position: absolute;
        top: 14px;
        left: 14px;
        right: auto;
        width: 34px;
        height: 34px;
      }
      html[dir="ltr"] .site-promo-modal-close {
        left: auto;
        right: 14px;
      }
      .site-promo-modal-badge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 48px;
        height: 48px;
        border-radius: 14px;
        margin: 0 auto 14px;
        background: linear-gradient(135deg, rgba(56, 189, 248, 0.22), rgba(56, 189, 248, 0.08));
        border: 1px solid rgba(56, 189, 248, 0.42);
        color: #38bdf8;
      }
      .site-promo-modal-title {
        font-size: 1.2rem;
        font-weight: 800;
        color: #f8fafc;
        line-height: 1.4;
        margin: 0 0 10px;
      }
      .site-promo-modal-msg {
        font-size: 0.94rem;
        color: #cbd5e1;
        line-height: 1.7;
        margin: 0 0 20px;
      }
      .site-promo-modal .site-promo-cta {
        padding: 10px 24px;
        font-size: 0.92rem;
      }
      @keyframes sitePromoFadeIn {
        from {
          opacity: 0;
          transform: translateY(-6px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .site-promo-bar {
          animation: none;
        }
        .site-promo-overlay,
        .site-promo-modal,
        .site-promo-cta,
        .site-promo-close {
          transition: none;
        }
        .site-promo-cta:hover,
        .site-promo-cta:focus-visible {
          transform: none;
        }
      }
      @media (max-width: 640px) {
        .site-promo-bar {
          padding: 10px 12px;
          gap: 10px;
        }
        .site-promo-bar-text {
          font-size: 0.82rem;
        }
        .site-promo-bar-actions {
          width: 100%;
          justify-content: space-between;
        }
        .site-promo-modal {
          padding: 24px 18px 20px;
          border-radius: 18px;
        }
        .footer-legal-row {
          gap: 4px 6px;
        }
        .footer-legal-row a {
          font-size: 0.8rem !important;
        }
        .site-lightbox {
          padding: 18px 10px;
        }
        .site-lightbox-img {
          max-width: 92vw;
          max-height: calc(86vh - 54px);
          border-radius: 14px;
        }
        .site-lightbox-close {
          top: 12px;
          left: 12px;
          width: 38px;
          height: 38px;
        }
        html[dir="ltr"] .site-lightbox-close {
          left: auto;
          right: 12px;
        }
        .site-lightbox-nav {
          width: 38px;
          height: 38px;
        }
        .site-lightbox-prev {
          right: 10px;
        }
        .site-lightbox-next {
          left: 10px;
        }
        html[dir="ltr"] .site-lightbox-prev {
          left: 10px;
          right: auto;
        }
        html[dir="ltr"] .site-lightbox-next {
          right: 10px;
          left: auto;
        }
        #site-header-slot {
          min-height: 52px;
          margin-bottom: 20px;
        }
        .topbar {
          padding: 9px 10px !important;
          min-height: 52px;
          gap: 6px !important;
        }
        .topbar-actions {
          gap: 6px !important;
        }
        .topbar-end-group {
          gap: 6px !important;
        }
        .topbar .nav-pill {
          min-width: 62px !important;
          height: 32px !important;
          padding: 0 10px !important;
          border-radius: 9px !important;
          font-size: 0.76rem !important;
          white-space: nowrap !important;
        }
        .topbar .lang-toggle-btn {
          width: 32px !important;
          height: 32px !important;
          padding: 0 !important;
          border-radius: 9px !important;
          font-size: 0.72rem !important;
        }
        .topbar .lang-toggle-btn[data-target-lang="ar"] {
          font-size: 0.86rem !important;
          padding-bottom: 1px !important;
        }
        .site-notif-wrap {
          position: static;
        }
        .site-notif-btn {
          width: 32px;
          height: 32px;
          border-radius: 9px;
        }
        .site-notif-btn svg {
          width: 15px;
          height: 15px;
        }
        .site-notif-popover,
        html[dir="ltr"] .site-notif-popover {
          top: calc(100% + 8px);
          left: 0;
          right: 0;
          width: auto;
          max-width: none;
        }
        .topbar .date-badge {
          height: 32px;
          line-height: 1;
          gap: 5px;
          padding: 0 4px !important;
          font-size: 0.73rem !important;
          overflow: hidden;
          white-space: nowrap;
        }
        .topbar .site-date-icon {
          width: 13px;
          height: 13px;
        }
        .footer-social-row {
          gap: 6px;
        }
        .footer-social-link {
          width: 31px;
          height: 31px;
        }
        .footer-social-icon {
          width: 14px;
          height: 14px;
        }
      }
      @media (max-width: 360px) {
        .footer-social-row {
          gap: 5px;
        }
        .footer-social-link {
          width: 29px;
          height: 29px;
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
    const oldLangSelect = container.querySelector("#lang-select");
    let langControl = container.querySelector("#lang-toggle");

    if (!langControl) {
      langControl = createLanguageToggleElement();
      if (oldLangSelect && oldLangSelect.parentElement) {
        oldLangSelect.replaceWith(langControl);
      }
    } else {
      if (oldLangSelect) oldLangSelect.remove();
      bindLanguageToggle(langControl);
    }

    const actions = container.querySelector(".topbar-actions") || (homeLink && homeLink.parentElement);
    if (actions && homeLink && dateBadge && langControl) {
      let endGroup = actions.querySelector(".topbar-end-group");
      if (!endGroup) {
        endGroup = document.createElement("div");
        endGroup.className = "topbar-end-group";
      }
      const notifWrap = ensureNotificationControl(endGroup);
      homeLink.style.order = "1";
      dateBadge.style.order = "2";
      endGroup.style.order = "3";
      if (notifWrap) notifWrap.style.order = "1";
      langControl.style.order = "2";

      if (!actions.contains(homeLink)) actions.appendChild(homeLink);
      if (!actions.contains(dateBadge)) actions.appendChild(dateBadge);
      if (notifWrap && !endGroup.contains(notifWrap)) endGroup.appendChild(notifWrap);
      if (!endGroup.contains(langControl)) endGroup.appendChild(langControl);
      if (!actions.contains(endGroup)) actions.appendChild(endGroup);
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
      <nav class="topbar" data-site-header style="display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: nowrap;">
        <div class="topbar-actions" style="display: flex; align-items: center; justify-content: space-between; width: 100%; flex: 1 1 100%; gap: 8px; flex-wrap: nowrap; min-width: 0;">
          <a href="${homeUrl}" class="nav-pill" data-home-link id="nav-home-link" style="order: 1; flex-shrink: 0;">الرئيسية</a>
          <span class="date-badge" id="site-date-badge" aria-live="polite" style="order: 2; flex: 1 1 auto; min-width: 0; text-align: center; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;"></span>
        </div>
      </nav>
    `;
    const actions = headerSlot.querySelector(".topbar-actions");
    if (actions) {
      const toggleBtn = createLanguageToggleElement();
      toggleBtn.style.order = "3";
      toggleBtn.style.flexShrink = "0";
      actions.appendChild(toggleBtn);
    }
    fixRelativeLinks(headerSlot);
    styleTopbarLayout(headerSlot);
  }

  function getCopyrightHtml(isAr) {
    const startYear = 2026;
    const currentYear = new Date().getFullYear();
    const yearText = currentYear > startYear ? `${startYear}\u2013${currentYear}` : `${startYear}`;
    if (isAr) {
      return `\u062c\u0645\u064a\u0639 \u0627\u0644\u062d\u0642\u0648\u0642 \u0645\u062d\u0641\u0648\u0638\u0629 <bdi dir="ltr">\u00A9 ${yearText} ZAID BIN SAEED</bdi>`;
    }
    return `\u00A9 ${yearText} ZAID BIN SAEED. All Rights Reserved.`;
  }

  function applyFooterCopyright(footerSlot) {
    if (!footerSlot) return;
    const copyEl = footerSlot.querySelector("#site-copyright") || footerSlot.querySelector("footer > p:first-of-type");
    if (!copyEl) return;
    const isAr = String(document.documentElement.lang || siteLang || "ar").toLowerCase().startsWith("ar");
    copyEl.setAttribute("dir", isAr ? "rtl" : "ltr");
    copyEl.style.unicodeBidi = "isolate";
    copyEl.innerHTML = getCopyrightHtml(isAr);
  }

  function renderFallbackFooter(footerSlot) {
    const isAr = String(document.documentElement.lang || siteLang || "ar").toLowerCase().startsWith("ar");
    footerSlot.innerHTML = `
      <footer class="site-footer" data-site-footer>
        <p id="site-copyright" dir="${isAr ? "rtl" : "ltr"}" style="unicode-bidi: isolate;">${getCopyrightHtml(isAr)}</p>
        <p id="views-counter" class="views-counter">
          <span id="views-label">عدد المشاهدات:</span> <span id="views-count" dir="ltr">...</span>
        </p>
        <p class="footer-legal-row" style="margin-top:6px;">
          <a id="site-legal-link" href="https://zaidsa9.github.io/privacy.html" style="color:var(--accent, #38bdf8);text-decoration:none;font-weight:700;font-size:0.86rem;">سياسة الخصوصية</a>
          <span id="site-faq-sep" class="footer-legal-sep" aria-hidden="true"> | </span>
          <a id="site-faq-link" href="${isSubfolder ? "../faq.html" : "faq.html"}" style="color:var(--accent, #38bdf8);text-decoration:none;font-weight:700;font-size:0.86rem;">الأسئلة الشائعة</a>
          <span id="site-terms-sep" class="footer-legal-sep" aria-hidden="true" hidden> | </span>
          <a id="site-terms-link" hidden style="color:var(--accent, #38bdf8);text-decoration:none;font-weight:700;font-size:0.86rem;">بنود الخدمة</a>
        </p>
        <div class="footer-social-row">
          <a id="site-instagram-link" class="footer-social-link" href="https://www.instagram.com/zaidsa09/" target="_blank" rel="noopener noreferrer" aria-label="حساب ZAID BIN SAEED على Instagram" title="حساب ZAID BIN SAEED على Instagram">
            <svg class="footer-social-icon" viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
            </svg>
          </a>
          <a id="site-threads-link" class="footer-social-link" href="https://www.threads.com/@zaidsa09" target="_blank" rel="noopener noreferrer" aria-label="حساب ZAID BIN SAEED على Threads" title="حساب ZAID BIN SAEED على Threads">
            <svg class="footer-social-icon" viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
              <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z"/>
            </svg>
          </a>
          <a id="site-facebook-link" class="footer-social-link" href="https://www.facebook.com/zaidsa09" target="_blank" rel="noopener noreferrer" aria-label="حساب ZAID BIN SAEED على Facebook" title="حساب ZAID BIN SAEED على Facebook">
            <svg class="footer-social-icon" viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
              <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971H15.83c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
            </svg>
          </a>
          <a id="site-pinterest-link" class="footer-social-link" href="https://www.pinterest.com/zaidsa9/" target="_blank" rel="noopener noreferrer" aria-label="حساب ZAID BIN SAEED على Pinterest" title="حساب ZAID BIN SAEED على Pinterest">
            <svg class="footer-social-icon" viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
              <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z"/>
            </svg>
          </a>
          <a id="site-tiktok-link" class="footer-social-link" href="https://www.tiktok.com/@zaidsa9" target="_blank" rel="noopener noreferrer" aria-label="حساب ZAID BIN SAEED على TikTok" title="حساب ZAID BIN SAEED على TikTok">
            <svg class="footer-social-icon" viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
            </svg>
          </a>
          <a id="site-x-link" class="footer-social-link" href="https://x.com/zaidsa9" target="_blank" rel="noopener noreferrer" aria-label="حساب ZAID BIN SAEED على X" title="حساب ZAID BIN SAEED على X">
            <svg class="footer-social-icon" viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
          <a id="site-telegram-link" class="footer-social-link" href="https://t.me/zaidsa9" target="_blank" rel="noopener noreferrer" aria-label="حساب ZAID BIN SAEED على Telegram" title="حساب ZAID BIN SAEED على Telegram">
            <svg class="footer-social-icon" viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
              <path d="M20.665 3.717l-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701h-.002l.002.001-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434z"/>
            </svg>
          </a>
          <a id="site-youtube-link" class="footer-social-link" href="https://www.youtube.com/@zaidsa9" target="_blank" rel="noopener noreferrer" aria-label="حساب ZAID BIN SAEED على YouTube" title="حساب ZAID BIN SAEED على YouTube">
            <svg class="footer-social-icon" viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
          </a>
          <a id="site-email-link" class="footer-social-link" href="mailto:zaidsa9@gmail.com" aria-label="تواصل عبر البريد الإلكتروني" title="تواصل عبر البريد الإلكتروني">
            <svg class="footer-social-icon" viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
              <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/>
            </svg>
          </a>
        </div>
      </footer>
    `;
  }

  let toastTimer = null;
  function showSiteToast(message) {
    if (!message || !document.body) return;
    let toast = document.getElementById("site-share-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "site-share-toast";
      toast.className = "site-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2000);
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (e) {}
    }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      ta.style.pointerEvents = "none";
      document.body.appendChild(ta);
      ta.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(ta);
      return copied;
    } catch (e) {
      return false;
    }
  }

  function initShareButtons() {
    document.querySelectorAll("[data-share-page], #btn-share-page").forEach((btn) => {
      if (btn.__shareBound) return;
      btn.__shareBound = true;
      btn.addEventListener("click", async () => {
        const shareUrl = window.location.href;
        const shareTitle = document.title;
        const langKey = normalizeLangForPage(siteLang);
        const fallbackT = FALLBACK_LAYOUT_TEXTS[langKey] || FALLBACK_LAYOUT_TEXTS.ar;
        const t = Object.assign({}, fallbackT, LAYOUT_TEXTS[langKey] || LAYOUT_TEXTS.ar);

        if (typeof navigator.share === "function") {
          try {
            await navigator.share({ title: shareTitle, url: shareUrl });
            return;
          } catch (err) {
            if (err && err.name === "AbortError") return;
          }
        }

        const ok = await copyTextToClipboard(shareUrl);
        if (ok) {
          showSiteToast(t.linkCopied || fallbackT.linkCopied);
        }
      });
    });
  }

  function initScrollEnhancements() {
    if (!document.body) return;

    let progressBar = document.getElementById("site-read-progress-bar");
    if (!progressBar) {
      const wrap = document.createElement("div");
      wrap.id = "site-read-progress";
      wrap.className = "site-read-progress";
      wrap.setAttribute("aria-hidden", "true");
      progressBar = document.createElement("div");
      progressBar.id = "site-read-progress-bar";
      progressBar.className = "site-read-progress-bar";
      wrap.appendChild(progressBar);
      document.body.appendChild(wrap);
    }

    let backBtn = document.getElementById("site-back-to-top");
    if (!backBtn) {
      backBtn = document.createElement("button");
      backBtn.type = "button";
      backBtn.id = "site-back-to-top";
      backBtn.className = "site-back-to-top";
      backBtn.innerHTML =
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>';
      backBtn.addEventListener("click", () => {
        const reduceMotion =
          typeof window.matchMedia === "function" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      });
      document.body.appendChild(backBtn);
    }

    if (window.__zaidsa9ScrollBound) return;
    window.__zaidsa9ScrollBound = true;

    let ticking = false;
    const updateScrollUi = () => {
      ticking = false;
      const docEl = document.documentElement;
      const scrollTop = window.scrollY || docEl.scrollTop || 0;
      const maxScroll = Math.max(0, docEl.scrollHeight - window.innerHeight);
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
      if (scrollTop > 300) {
        backBtn.classList.add("is-visible");
      } else {
        backBtn.classList.remove("is-visible");
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScrollUi);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateScrollUi();
  }

  const lightboxState = {
    overlay: null,
    img: null,
    counter: null,
    closeBtn: null,
    prevBtn: null,
    nextBtn: null,
    items: [],
    index: 0,
    isOpen: false,
    prevBodyOverflow: "",
    lastTrigger: null,
    touchStartX: 0,
    touchStartY: 0,
  };

  function getLightboxTexts() {
    const langKey = normalizeLangForPage(siteLang);
    const fallbackT = FALLBACK_LAYOUT_TEXTS[langKey] || FALLBACK_LAYOUT_TEXTS.ar;
    return Object.assign({}, fallbackT, LAYOUT_TEXTS[langKey] || LAYOUT_TEXTS.ar);
  }

  function updateLightboxLanguage() {
    if (!lightboxState.overlay) return;
    const t = getLightboxTexts();
    if (lightboxState.closeBtn) {
      lightboxState.closeBtn.setAttribute("aria-label", t.lightboxClose);
      lightboxState.closeBtn.setAttribute("title", t.lightboxClose);
    }
    if (lightboxState.prevBtn) {
      lightboxState.prevBtn.setAttribute("aria-label", t.lightboxPrev);
      lightboxState.prevBtn.setAttribute("title", t.lightboxPrev);
    }
    if (lightboxState.nextBtn) {
      lightboxState.nextBtn.setAttribute("aria-label", t.lightboxNext);
      lightboxState.nextBtn.setAttribute("title", t.lightboxNext);
    }
    if (lightboxState.isOpen && lightboxState.items[lightboxState.index] && lightboxState.img) {
      const currentEl = lightboxState.items[lightboxState.index];
      lightboxState.img.alt = currentEl.getAttribute("alt") || "";
    }
  }

  function ensureLightboxDom() {
    if (lightboxState.overlay || !document.body) return lightboxState.overlay;

    const overlay = document.createElement("div");
    overlay.id = "site-lightbox";
    overlay.className = "site-lightbox";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-hidden", "true");

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "site-lightbox-close";
    closeBtn.innerHTML =
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';

    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "site-lightbox-nav site-lightbox-prev";
    prevBtn.innerHTML =
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>';

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "site-lightbox-nav site-lightbox-next";
    nextBtn.innerHTML =
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>';

    const dialog = document.createElement("div");
    dialog.className = "site-lightbox-dialog";

    const img = document.createElement("img");
    img.className = "site-lightbox-img";
    img.alt = "";

    const counter = document.createElement("div");
    counter.className = "site-lightbox-counter";
    counter.setAttribute("dir", "ltr");
    counter.setAttribute("aria-live", "polite");

    dialog.appendChild(img);
    dialog.appendChild(counter);
    overlay.appendChild(closeBtn);
    overlay.appendChild(prevBtn);
    overlay.appendChild(nextBtn);
    overlay.appendChild(dialog);
    document.body.appendChild(overlay);

    lightboxState.overlay = overlay;
    lightboxState.img = img;
    lightboxState.counter = counter;
    lightboxState.closeBtn = closeBtn;
    lightboxState.prevBtn = prevBtn;
    lightboxState.nextBtn = nextBtn;

    updateLightboxLanguage();
    updatePromoLanguage();

    closeBtn.addEventListener("click", closeLightbox);
    prevBtn.addEventListener("click", () => stepLightbox(-1));
    nextBtn.addEventListener("click", () => stepLightbox(1));

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay || e.target === dialog) {
        closeLightbox();
      }
    });

    overlay.addEventListener(
      "touchstart",
      (e) => {
        if (!lightboxState.isOpen || !e.touches || e.touches.length !== 1) return;
        lightboxState.touchStartX = e.touches[0].clientX;
        lightboxState.touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );

    overlay.addEventListener(
      "touchend",
      (e) => {
        if (!lightboxState.isOpen || !e.changedTouches || e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - lightboxState.touchStartX;
        const dy = e.changedTouches[0].clientY - lightboxState.touchStartY;
        if (Math.abs(dx) < 45 || Math.abs(dx) <= Math.abs(dy)) return;
        const isRtl = document.documentElement.dir === "rtl";
        if (dx < 0) {
          stepLightbox(isRtl ? -1 : 1);
        } else {
          stepLightbox(isRtl ? 1 : -1);
        }
      },
      { passive: true }
    );

    return overlay;
  }

  function renderLightboxSlide() {
    if (!lightboxState.items.length || !lightboxState.img) return;
    const current = lightboxState.items[lightboxState.index];
    const src = current.getAttribute("data-lightbox-src") || current.currentSrc || current.getAttribute("src") || "";
    lightboxState.img.src = src;
    lightboxState.img.alt = current.getAttribute("alt") || "";
    if (lightboxState.counter) {
      lightboxState.counter.textContent = `${lightboxState.index + 1} / ${lightboxState.items.length}`;
    }
    const multi = lightboxState.items.length > 1;
    if (lightboxState.prevBtn) lightboxState.prevBtn.hidden = !multi;
    if (lightboxState.nextBtn) lightboxState.nextBtn.hidden = !multi;
  }

  function openLightbox(triggerImg) {
    if (!triggerImg) return;
    const group = triggerImg.getAttribute("data-lightbox-group");
    if (!group) return;
    const items = Array.from(document.querySelectorAll("img[data-lightbox-group]")).filter(
      (el) => el.getAttribute("data-lightbox-group") === group
    );
    if (!items.length) return;

    ensureLightboxDom();
    if (!lightboxState.overlay) return;

    lightboxState.items = items;
    lightboxState.index = Math.max(0, items.indexOf(triggerImg));
    lightboxState.lastTrigger = triggerImg;
    lightboxState.isOpen = true;
    lightboxState.prevBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    updateLightboxLanguage();
    updatePromoLanguage();
    renderLightboxSlide();

    lightboxState.overlay.classList.add("is-open");
    lightboxState.overlay.setAttribute("aria-hidden", "false");
    if (lightboxState.closeBtn) {
      lightboxState.closeBtn.focus();
    }
  }

  function closeLightbox() {
    if (!lightboxState.isOpen || !lightboxState.overlay) return;
    lightboxState.isOpen = false;
    lightboxState.overlay.classList.remove("is-open");
    lightboxState.overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = lightboxState.prevBodyOverflow || "";
    if (lightboxState.lastTrigger && typeof lightboxState.lastTrigger.focus === "function") {
      lightboxState.lastTrigger.focus();
    }
  }

  function stepLightbox(delta) {
    if (!lightboxState.isOpen || lightboxState.items.length < 2) return;
    lightboxState.index = (lightboxState.index + delta + lightboxState.items.length) % lightboxState.items.length;
    renderLightboxSlide();
  }

  function initLightbox() {
    if (window.__zaidsa9LightboxBound) return;
    window.__zaidsa9LightboxBound = true;

    document.addEventListener("click", (e) => {
      const target = e.target && e.target.closest ? e.target.closest("img[data-lightbox-group]") : null;
      if (!target) return;
      e.preventDefault();
      openLightbox(target);
    });

    document.addEventListener("keydown", (e) => {
      if (lightboxState.isOpen) {
        if (e.key === "Escape") {
          e.preventDefault();
          closeLightbox();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          stepLightbox(document.documentElement.dir === "rtl" ? 1 : -1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          stepLightbox(document.documentElement.dir === "rtl" ? -1 : 1);
        }
        return;
      }

      if (e.key === "Enter" || e.key === " ") {
        const active = document.activeElement;
        if (active && active.matches && active.matches("img[data-lightbox-group]")) {
          e.preventDefault();
          openLightbox(active);
        }
      }
    });
  }

  const promoState = {
    config: null,
    promoId: "",
    type: "bar",
    barEl: null,
    barTitleEl: null,
    barMsgEl: null,
    barCtaEl: null,
    barCloseEl: null,
    overlayEl: null,
    modalTitleEl: null,
    modalMsgEl: null,
    modalCtaEl: null,
    modalCloseEl: null,
    isPopupOpen: false,
    popupTimer: null,
    prevBodyOverflow: "",
    keyBound: false,
  };

  function pickPromoText(obj, lang) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[lang] || obj.ar || obj.en || "";
  }

  function isPromoTimeActive(promo) {
    const now = Date.now();
    if (promo.startAt) {
      const startMs = Date.parse(promo.startAt);
      if (Number.isFinite(startMs) && now < startMs) return false;
    }
    if (promo.endAt) {
      const endMs = Date.parse(promo.endAt);
      if (Number.isFinite(endMs) && now > endMs) return false;
    }
    return true;
  }

  function isPromoPageMatched(showOnPages) {
    if (!Array.isArray(showOnPages) || !showOnPages.length) return true;
    const normalized = showOnPages.map((p) => String(p || "").trim().toLowerCase());
    if (normalized.includes("all")) return true;

    const cleanPath = (window.location.pathname || "/").replace(/\/+$/, "").toLowerCase();
    const appMatch = cleanPath.match(
      /\/(prayertimes|shoppingcalculator|travelerdiary|timecounter)(?:\/(?:index\.html|privacy\.html|terms\.html)?)?$/i
    );
    const isAppPage = Boolean(appMatch);
    const isHomePage =
      !isAppPage &&
      (cleanPath === "" ||
        cleanPath === "/" ||
        cleanPath === "/index.html" ||
        cleanPath.endsWith("/index.html"));

    if (isHomePage && normalized.includes("home")) return true;
    if (isAppPage && normalized.includes("apps")) return true;
    if (appMatch && normalized.includes(appMatch[1].toLowerCase())) return true;
    return false;
  }

  function getPromoDismissKey(promoId, surface) {
    return surface
      ? `zaidsa9_promo_dismissed_${promoId}_${surface}`
      : `zaidsa9_promo_dismissed_${promoId}`;
  }

  function isPromoDismissed(promoId, surface) {
    try {
      if (localStorage.getItem(getPromoDismissKey(promoId)) === "1") return true;
      if (surface && localStorage.getItem(getPromoDismissKey(promoId, surface)) === "1") return true;
    } catch (e) {}
    return false;
  }

  function markPromoDismissed(promoId, surface) {
    try {
      if (promoState.type === "both" && surface) {
        localStorage.setItem(getPromoDismissKey(promoId, surface), "1");
      } else {
        localStorage.setItem(getPromoDismissKey(promoId), "1");
      }
    } catch (e) {}
  }

  function resolvePromoCtaUrl(rawUrl) {
    const url = String(rawUrl || "").trim();
    if (!url) return "";
    if (url.startsWith("#")) {
      const targetId = url.slice(1);
      if (targetId && document.getElementById(targetId)) {
        return url;
      }
      return `${homeUrl}${url}`;
    }
    return url;
  }

  function applyPromoCtaLink(el, rawUrl) {
    if (!el) return;
    const resolved = resolvePromoCtaUrl(rawUrl);
    if (!resolved) {
      el.hidden = true;
      el.removeAttribute("href");
      return;
    }
    el.hidden = false;
    el.setAttribute("href", resolved);
    const isExternal = /^https?:\/\//i.test(resolved) && !resolved.startsWith(homeUrl);
    if (isExternal) {
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    } else {
      el.removeAttribute("target");
      el.removeAttribute("rel");
    }
  }

  function updatePromoLanguage() {
    if (!promoState.config) return;
    const langKey = normalizeLangForPage(siteLang);
    const t = getLightboxTexts();
    const closeLabel = t.lightboxClose || (langKey === "en" ? "Close" : "إغلاق");
    const titleText = pickPromoText(promoState.config.title, langKey);
    const msgText = pickPromoText(promoState.config.message, langKey);
    const ctaText = pickPromoText(promoState.config.ctaLabel, langKey);

    if (promoState.barEl) {
      if (promoState.barTitleEl) {
        promoState.barTitleEl.textContent = titleText;
        promoState.barTitleEl.hidden = !titleText;
      }
      if (promoState.barMsgEl) {
        promoState.barMsgEl.textContent = msgText;
        promoState.barMsgEl.hidden = !msgText;
      }
      if (promoState.barCtaEl) {
        promoState.barCtaEl.textContent = ctaText;
        if (!ctaText) {
          promoState.barCtaEl.hidden = true;
        } else {
          applyPromoCtaLink(promoState.barCtaEl, promoState.config.ctaUrl);
        }
      }
      if (promoState.barCloseEl) {
        promoState.barCloseEl.setAttribute("aria-label", closeLabel);
        promoState.barCloseEl.setAttribute("title", closeLabel);
      }
    }

    if (promoState.overlayEl) {
      if (promoState.modalTitleEl) {
        promoState.modalTitleEl.textContent = titleText;
        promoState.modalTitleEl.hidden = !titleText;
      }
      if (promoState.modalMsgEl) {
        promoState.modalMsgEl.textContent = msgText;
        promoState.modalMsgEl.hidden = !msgText;
      }
      if (promoState.modalCtaEl) {
        promoState.modalCtaEl.textContent = ctaText;
        if (!ctaText) {
          promoState.modalCtaEl.hidden = true;
        } else {
          applyPromoCtaLink(promoState.modalCtaEl, promoState.config.ctaUrl);
        }
      }
      if (promoState.modalCloseEl) {
        promoState.modalCloseEl.setAttribute("aria-label", closeLabel);
        promoState.modalCloseEl.setAttribute("title", closeLabel);
      }
    }
  }

  function renderPromoBar() {
    if (promoState.barEl || !document.body) return;
    const bar = document.createElement("aside");
    bar.id = "site-promo-bar";
    bar.className = "site-promo-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-live", "polite");

    const body = document.createElement("div");
    body.className = "site-promo-bar-body";

    const icon = document.createElement("span");
    icon.className = "site-promo-bar-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML =
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>';

    const textWrap = document.createElement("div");
    textWrap.className = "site-promo-bar-text";

    const titleEl = document.createElement("strong");
    titleEl.className = "site-promo-bar-title";

    const msgEl = document.createElement("span");
    msgEl.className = "site-promo-bar-msg";

    textWrap.appendChild(titleEl);
    textWrap.appendChild(msgEl);
    body.appendChild(icon);
    body.appendChild(textWrap);

    const actions = document.createElement("div");
    actions.className = "site-promo-bar-actions";

    const ctaEl = document.createElement("a");
    ctaEl.className = "site-promo-cta";

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "site-promo-close";
    closeBtn.innerHTML =
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
    closeBtn.addEventListener("click", () => {
      markPromoDismissed(promoState.promoId, "bar");
      bar.remove();
      promoState.barEl = null;
    });

    actions.appendChild(ctaEl);
    actions.appendChild(closeBtn);
    bar.appendChild(body);
    bar.appendChild(actions);

    const container = document.querySelector(".container");
    if (container) {
      container.insertBefore(bar, container.firstChild);
    } else {
      document.body.insertBefore(bar, document.body.firstChild);
    }

    promoState.barEl = bar;
    promoState.barTitleEl = titleEl;
    promoState.barMsgEl = msgEl;
    promoState.barCtaEl = ctaEl;
    promoState.barCloseEl = closeBtn;
    updatePromoLanguage();
  }

  function closePromoPopup(persistDismiss = true) {
    if (!promoState.isPopupOpen || !promoState.overlayEl) return;
    promoState.isPopupOpen = false;
    promoState.overlayEl.classList.remove("is-open");
    promoState.overlayEl.setAttribute("aria-hidden", "true");
    if (!lightboxState.isOpen) {
      document.body.style.overflow = promoState.prevBodyOverflow || "";
    }
    if (persistDismiss) {
      markPromoDismissed(promoState.promoId, "popup");
    }
  }

  function openPromoPopup() {
    if (!promoState.overlayEl || promoState.isPopupOpen) return;
    if (lightboxState.isOpen) {
      promoState.popupTimer = setTimeout(openPromoPopup, 1500);
      return;
    }
    promoState.isPopupOpen = true;
    promoState.prevBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    promoState.overlayEl.classList.add("is-open");
    promoState.overlayEl.setAttribute("aria-hidden", "false");
    if (promoState.modalCloseEl) {
      promoState.modalCloseEl.focus();
    }
  }

  function renderPromoPopup() {
    if (promoState.overlayEl || !document.body) return;
    const overlay = document.createElement("div");
    overlay.id = "site-promo-overlay";
    overlay.className = "site-promo-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-hidden", "true");

    const modal = document.createElement("div");
    modal.className = "site-promo-modal";

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "site-promo-close site-promo-modal-close";
    closeBtn.innerHTML =
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
    closeBtn.addEventListener("click", () => closePromoPopup(true));

    const badge = document.createElement("div");
    badge.className = "site-promo-modal-badge";
    badge.setAttribute("aria-hidden", "true");
    badge.innerHTML =
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>';

    const titleEl = document.createElement("h3");
    titleEl.className = "site-promo-modal-title";

    const msgEl = document.createElement("p");
    msgEl.className = "site-promo-modal-msg";

    const ctaEl = document.createElement("a");
    ctaEl.className = "site-promo-cta";
    ctaEl.addEventListener("click", () => closePromoPopup(true));

    modal.appendChild(closeBtn);
    modal.appendChild(badge);
    modal.appendChild(titleEl);
    modal.appendChild(msgEl);
    modal.appendChild(ctaEl);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closePromoPopup(true);
    });

    if (!promoState.keyBound) {
      promoState.keyBound = true;
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && promoState.isPopupOpen && !lightboxState.isOpen) {
          e.preventDefault();
          closePromoPopup(true);
        }
      });
    }

    promoState.overlayEl = overlay;
    promoState.modalTitleEl = titleEl;
    promoState.modalMsgEl = msgEl;
    promoState.modalCtaEl = ctaEl;
    promoState.modalCloseEl = closeBtn;
    updatePromoLanguage();

    const delayMs = Number(promoState.config && promoState.config.popupDelayMs);
    const waitMs = Number.isFinite(delayMs) && delayMs >= 0 ? delayMs : 3500;
    if (promoState.popupTimer) clearTimeout(promoState.popupTimer);
    promoState.popupTimer = setTimeout(openPromoPopup, waitMs);
  }

  const NOTIF_SEEN_STORAGE_KEY = "zaidsa9_seen_notif_ids";
  const NOTIF_MAX_ITEMS = 3;
  const NOTIF_DEFAULT_DURATION_DAYS = 30;
  const NOTIF_DAY_MS = 24 * 60 * 60 * 1000;

  const notifState = {
    items: [],
    allItems: [],
    isOpen: false,
    unreadAtOpen: 0,
    newIdsAtOpen: new Set(),
    wrapEl: null,
    btnEl: null,
    badgeEl: null,
    popoverEl: null,
    headingEl: null,
    headBadgeEl: null,
    listEl: null,
    allLinkEl: null,
    allLinkTextEl: null,
    eventsBound: false,
  };

  window.SITE_NOTIFICATIONS = Array.isArray(window.SITE_NOTIFICATIONS)
    ? window.SITE_NOTIFICATIONS
    : [];
  window.SITE_NOTIFICATIONS_LOADED = Boolean(window.SITE_NOTIFICATIONS_LOADED);

  function getUpdatesPageHref() {
    return pathSegments.length > 2 && !isFileProtocol
      ? "/updates.html"
      : isSubfolder
        ? "../updates.html"
        : "updates.html";
  }

  function getNotifTexts(lang) {
    const langKey = normalizeLangForPage(lang || siteLang);
    const fallbackT = FALLBACK_LAYOUT_TEXTS[langKey] || FALLBACK_LAYOUT_TEXTS.ar;
    return Object.assign({}, fallbackT, LAYOUT_TEXTS[langKey] || LAYOUT_TEXTS.ar);
  }

  function getSeenNotifIds() {
    try {
      const raw = localStorage.getItem(NOTIF_SEEN_STORAGE_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return new Set();
      return new Set(parsed.map((id) => String(id).trim()).filter(Boolean));
    } catch (e) {
      return new Set();
    }
  }

  function saveSeenNotifIds(idsSet) {
    try {
      localStorage.setItem(NOTIF_SEEN_STORAGE_KEY, JSON.stringify(Array.from(idsSet)));
    } catch (e) {}
  }

  function isSafeNotifLink(rawUrl) {
    const clean = String(rawUrl || "").trim();
    if (!clean) return "";
    if (/^(?:https?:\/\/|\/|#|\.\/|\.\.\/)/i.test(clean)) return clean;
    if (/^[a-z0-9][a-z0-9/_-]*\.html(?:[?#].*)?$/i.test(clean)) return clean;
    return "";
  }

  function resolveNotifLink(rawLink) {
    const clean = isSafeNotifLink(rawLink);
    if (!clean) return "";
    if (isFileProtocol && clean.startsWith("/")) {
      const stripped = clean.replace(/^\/+/, "");
      if (stripped.endsWith("/")) return getRootAssetUrl(`${stripped}index.html`);
      return getRootAssetUrl(stripped || "index.html");
    }
    return clean;
  }

  function isExternalNotifLink(url) {
    if (!/^https?:\/\//i.test(url)) return false;
    try {
      const parsed = new URL(url);
      const host = parsed.hostname.toLowerCase();
      if (
        host === "zaidsa9.github.io" ||
        (window.location.hostname && host === window.location.hostname.toLowerCase())
      ) {
        return false;
      }
      return true;
    } catch (e) {
      return true;
    }
  }

  function formatNotifDate(rawDate, lang) {
    const clean = String(rawDate || "").trim();
    if (!clean) return "";
    const isoMatch = clean.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!isoMatch) return clean;
    const d = new Date(Number(isoMatch[1]), Number(isoMatch[2]) - 1, Number(isoMatch[3]));
    if (Number.isNaN(d.getTime())) return clean;
    const isAr = normalizeLangForPage(lang || siteLang) === "ar";
    try {
      return new Intl.DateTimeFormat(isAr ? "ar-u-ca-gregory-nu-latn" : "en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(d);
    } catch (e) {
      return clean;
    }
  }

  function parseNotifDateMs(rawValue, endOfDay) {
    const clean = String(rawValue || "").trim();
    if (!clean) return NaN;
    const isoDateMatch = clean.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (isoDateMatch) {
      const y = Number(isoDateMatch[1]);
      const m = Number(isoDateMatch[2]) - 1;
      const d = Number(isoDateMatch[3]);
      const dt = endOfDay
        ? new Date(y, m, d, 23, 59, 59, 999)
        : new Date(y, m, d, 0, 0, 0, 0);
      return Number.isNaN(dt.getTime()) ? NaN : dt.getTime();
    }
    const parsed = Date.parse(clean);
    return Number.isFinite(parsed) ? parsed : NaN;
  }

  function isNotifExpired(item, nowMs) {
    if (!item || typeof item !== "object") return true;
    const rawExpires = String(item.expiresAt || "").trim();
    if (rawExpires) {
      const expiresMs = parseNotifDateMs(rawExpires, true);
      if (Number.isFinite(expiresMs)) {
        return nowMs > expiresMs;
      }
    }

    const hasDuration =
      item.durationDays !== undefined &&
      item.durationDays !== null &&
      String(item.durationDays).trim() !== "";
    const parsedDuration = hasDuration ? Number(item.durationDays) : NaN;
    const durationDays =
      Number.isFinite(parsedDuration) && parsedDuration >= 0
        ? parsedDuration
        : NOTIF_DEFAULT_DURATION_DAYS;

    const baseEndMs = parseNotifDateMs(item.date, true);
    if (!Number.isFinite(baseEndMs)) return false;

    const expiryMs = baseEndMs + durationDays * NOTIF_DAY_MS;
    return nowMs > expiryMs;
  }

  function normalizeArchiveNotifications(rawList) {
    if (!Array.isArray(rawList)) return [];
    const seen = new Set();
    const validItems = [];
    rawList.forEach((item, idx) => {
      if (!item || typeof item !== "object") return;
      const id = String(item.id || "").trim();
      if (!id || seen.has(id)) return;
      const hasTitle = Boolean(
        item.title &&
          (typeof item.title === "string"
            ? item.title.trim()
            : String(item.title.ar || item.title.en || "").trim())
      );
      const hasMsg = Boolean(
        item.message &&
          (typeof item.message === "string"
            ? item.message.trim()
            : String(item.message.ar || item.message.en || "").trim())
      );
      if (!hasTitle && !hasMsg) return;

      seen.add(id);
      const cleanDate = String(item.date || "").trim();
      const sortMs = parseNotifDateMs(cleanDate, false);
      validItems.push({
        id,
        title: item.title || "",
        message: item.message || "",
        date: cleanDate,
        link: isSafeNotifLink(item.link),
        linkLabel: item.linkLabel || "",
        _sortMs: Number.isFinite(sortMs) ? sortMs : -Infinity,
        _origIdx: idx,
      });
    });

    validItems.sort((a, b) => {
      if (b._sortMs !== a._sortMs) return b._sortMs - a._sortMs;
      return a._origIdx - b._origIdx;
    });

    return validItems.map((item) => ({
      id: item.id,
      title: item.title,
      message: item.message,
      date: item.date,
      link: item.link,
      linkLabel: item.linkLabel,
    }));
  }

  function normalizeNotificationsList(rawList) {
    if (!Array.isArray(rawList)) return [];
    const nowMs = Date.now();
    const seen = new Set();
    const validItems = [];
    rawList.forEach((item, idx) => {
      if (!item || typeof item !== "object") return;
      const id = String(item.id || "").trim();
      if (!id || seen.has(id)) return;
      const hasTitle = Boolean(
        item.title &&
          (typeof item.title === "string"
            ? item.title.trim()
            : String(item.title.ar || item.title.en || "").trim())
      );
      const hasMsg = Boolean(
        item.message &&
          (typeof item.message === "string"
            ? item.message.trim()
            : String(item.message.ar || item.message.en || "").trim())
      );
      if (!hasTitle && !hasMsg) return;
      if (isNotifExpired(item, nowMs)) return;

      seen.add(id);
      const cleanDate = String(item.date || "").trim();
      const sortMs = parseNotifDateMs(cleanDate, false);
      validItems.push({
        id,
        title: item.title || "",
        message: item.message || "",
        date: cleanDate,
        link: isSafeNotifLink(item.link),
        linkLabel: item.linkLabel || "",
        _sortMs: Number.isFinite(sortMs) ? sortMs : -Infinity,
        _origIdx: idx,
      });
    });

    validItems.sort((a, b) => {
      if (b._sortMs !== a._sortMs) return b._sortMs - a._sortMs;
      return a._origIdx - b._origIdx;
    });

    return validItems.slice(0, NOTIF_MAX_ITEMS).map((item) => ({
      id: item.id,
      title: item.title,
      message: item.message,
      date: item.date,
      link: item.link,
      linkLabel: item.linkLabel,
    }));
  }

  function getUnreadNotifIds() {
    if (!notifState.items.length) return [];
    const seenIds = getSeenNotifIds();
    return notifState.items.filter((item) => !seenIds.has(item.id)).map((item) => item.id);
  }

  function updateNotifBellBadge() {
    if (!notifState.badgeEl) return;
    const unreadCount = getUnreadNotifIds().length;
    if (unreadCount > 0) {
      notifState.badgeEl.textContent = unreadCount > 9 ? "9+" : String(unreadCount);
      notifState.badgeEl.hidden = false;
    } else {
      notifState.badgeEl.textContent = "";
      notifState.badgeEl.hidden = true;
    }
  }

  function renderNotificationsPopover() {
    if (!notifState.listEl || !notifState.headingEl || !notifState.headBadgeEl) return;
    const langKey = normalizeLangForPage(siteLang);
    const t = getNotifTexts(langKey);

    notifState.headingEl.textContent = t.notifHeading;
    if (notifState.btnEl) {
      notifState.btnEl.setAttribute("aria-label", t.notifAria);
      notifState.btnEl.setAttribute("title", t.notifAria);
    }
    if (notifState.popoverEl) {
      notifState.popoverEl.setAttribute("aria-label", t.notifHeading);
    }
    if (notifState.allLinkEl) {
      notifState.allLinkEl.setAttribute("href", getUpdatesPageHref());
    }
    if (notifState.allLinkTextEl) {
      notifState.allLinkTextEl.textContent = t.notifViewAll;
    }

    if (notifState.unreadAtOpen > 0) {
      notifState.headBadgeEl.textContent = `${notifState.unreadAtOpen} ${t.notifNewLabel}`;
      notifState.headBadgeEl.hidden = false;
    } else {
      notifState.headBadgeEl.textContent = "";
      notifState.headBadgeEl.hidden = true;
    }

    notifState.listEl.innerHTML = "";
    if (!notifState.items.length) {
      const emptyEl = document.createElement("div");
      emptyEl.className = "site-notif-empty";
      emptyEl.textContent = t.notifEmpty;
      notifState.listEl.appendChild(emptyEl);
      return;
    }

    notifState.items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "site-notif-item";
      const isNew = notifState.newIdsAtOpen.has(item.id);
      if (isNew) card.classList.add("is-unread");

      const topRow = document.createElement("div");
      topRow.className = "site-notif-item-top";

      const titleWrap = document.createElement("div");
      titleWrap.className = "site-notif-title-wrap";

      if (isNew) {
        const dot = document.createElement("span");
        dot.className = "site-notif-dot";
        dot.setAttribute("aria-hidden", "true");
        titleWrap.appendChild(dot);
      }

      const titleText = pickPromoText(item.title, langKey);
      if (titleText) {
        const h4 = document.createElement("h4");
        h4.className = "site-notif-title";
        h4.textContent = titleText;
        titleWrap.appendChild(h4);
      }
      topRow.appendChild(titleWrap);
      card.appendChild(topRow);

      const msgText = pickPromoText(item.message, langKey);
      if (msgText) {
        const p = document.createElement("p");
        p.className = "site-notif-msg";
        p.textContent = msgText;
        card.appendChild(p);
      }

      const resolvedLink = item.link ? resolveNotifLink(item.link) : "";
      if (resolvedLink || item.date) {
        const footRow = document.createElement("div");
        footRow.className = "site-notif-item-foot";

        if (resolvedLink) {
          const linkEl = document.createElement("a");
          linkEl.className = "site-notif-link";
          linkEl.href = resolvedLink;
          linkEl.textContent = pickPromoText(item.linkLabel, langKey) || t.notifOpenLink;
          if (isExternalNotifLink(resolvedLink)) {
            linkEl.target = "_blank";
            linkEl.rel = "noopener noreferrer";
          } else {
            linkEl.addEventListener("click", () => closeNotifPopover(false));
          }
          footRow.appendChild(linkEl);
        }

        if (item.date) {
          const dateEl = document.createElement("time");
          dateEl.className = "site-notif-date";
          dateEl.setAttribute("datetime", item.date);
          dateEl.textContent = formatNotifDate(item.date, langKey);
          footRow.appendChild(dateEl);
        }

        card.appendChild(footRow);
      }

      notifState.listEl.appendChild(card);
    });
  }

  function openNotifPopover() {
    if (!notifState.popoverEl || !notifState.btnEl) return;
    const unreadIds = getUnreadNotifIds();
    notifState.unreadAtOpen = unreadIds.length;
    notifState.newIdsAtOpen = new Set(unreadIds);

    if (notifState.items.length) {
      const seenIds = getSeenNotifIds();
      notifState.items.forEach((item) => seenIds.add(item.id));
      saveSeenNotifIds(seenIds);
    }

    updateNotifBellBadge();
    renderNotificationsPopover();

    notifState.isOpen = true;
    notifState.popoverEl.hidden = false;
    if (notifState.listEl) {
      notifState.listEl.scrollTop = 0;
    }
    notifState.btnEl.setAttribute("aria-expanded", "true");
    requestAnimationFrame(() => {
      if (notifState.popoverEl && notifState.isOpen) {
        if (notifState.listEl) {
          notifState.listEl.scrollTop = 0;
        }
        notifState.popoverEl.classList.add("is-open");
      }
    });
  }

  function closeNotifPopover(returnFocus) {
    if (!notifState.popoverEl || !notifState.btnEl) return;
    notifState.isOpen = false;
    notifState.unreadAtOpen = 0;
    notifState.newIdsAtOpen.clear();
    notifState.popoverEl.classList.remove("is-open");
    notifState.popoverEl.hidden = true;
    notifState.btnEl.setAttribute("aria-expanded", "false");
    if (returnFocus) {
      notifState.btnEl.focus();
    }
  }

  function updateNotificationsLanguage() {
    if (!notifState.btnEl) return;
    renderNotificationsPopover();
    updateNotifBellBadge();
  }

  function setSiteNotifications(rawList) {
    notifState.allItems = normalizeArchiveNotifications(rawList);
    window.SITE_NOTIFICATIONS = notifState.allItems.slice();
    window.SITE_NOTIFICATIONS_LOADED = true;
    notifState.items = normalizeNotificationsList(rawList);
    updateNotifBellBadge();
    if (notifState.isOpen) {
      const seenIds = getSeenNotifIds();
      notifState.items.forEach((item) => seenIds.add(item.id));
      saveSeenNotifIds(seenIds);
      updateNotifBellBadge();
    }
    renderNotificationsPopover();
    try {
      window.dispatchEvent(
        new CustomEvent("site:notifications-updated", {
          detail: window.SITE_NOTIFICATIONS,
        })
      );
    } catch (e) {}
  }

  window.SITE_NOTIF_UTILS = {
    resolveLink: resolveNotifLink,
    isExternal: isExternalNotifLink,
    formatDate: formatNotifDate,
  };

  function ensureNotificationControl(actions) {
    if (!actions) return null;
    let wrap = actions.querySelector("#site-notif-wrap");
    if (wrap && notifState.wrapEl === wrap) {
      return wrap;
    }

    wrap = document.createElement("div");
    wrap.id = "site-notif-wrap";
    wrap.className = "site-notif-wrap";

    const t = getNotifTexts(siteLang);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "site-notif-btn";
    btn.className = "site-notif-btn";
    btn.setAttribute("aria-haspopup", "dialog");
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "site-notif-popover");
    btn.setAttribute("aria-label", t.notifAria);
    btn.setAttribute("title", t.notifAria);
    btn.innerHTML =
      '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>';

    const badge = document.createElement("span");
    badge.id = "site-notif-badge";
    badge.className = "site-notif-badge";
    badge.setAttribute("dir", "ltr");
    badge.hidden = true;
    btn.appendChild(badge);

    const popover = document.createElement("div");
    popover.id = "site-notif-popover";
    popover.className = "site-notif-popover";
    popover.setAttribute("role", "dialog");
    popover.setAttribute("aria-label", t.notifHeading);
    popover.hidden = true;

    const head = document.createElement("div");
    head.className = "site-notif-head";

    const heading = document.createElement("h3");
    heading.className = "site-notif-heading";
    heading.textContent = t.notifHeading;

    const headBadge = document.createElement("span");
    headBadge.id = "site-notif-head-badge";
    headBadge.className = "site-notif-head-badge";
    headBadge.hidden = true;

    head.appendChild(heading);
    head.appendChild(headBadge);

    const list = document.createElement("div");
    list.className = "site-notif-list";

    const foot = document.createElement("div");
    foot.className = "site-notif-foot";

    const allLink = document.createElement("a");
    allLink.id = "site-notif-all-link";
    allLink.className = "site-notif-all-link";
    allLink.setAttribute("href", getUpdatesPageHref());

    const allLinkText = document.createElement("span");
    allLinkText.textContent = t.notifViewAll;
    allLink.appendChild(allLinkText);
    allLink.insertAdjacentHTML(
      "beforeend",
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>'
    );
    allLink.addEventListener("click", () => closeNotifPopover(false));

    foot.appendChild(allLink);

    popover.appendChild(head);
    popover.appendChild(list);
    popover.appendChild(foot);

    wrap.appendChild(btn);
    wrap.appendChild(popover);

    notifState.wrapEl = wrap;
    notifState.btnEl = btn;
    notifState.badgeEl = badge;
    notifState.popoverEl = popover;
    notifState.headingEl = heading;
    notifState.headBadgeEl = headBadge;
    notifState.listEl = list;
    notifState.allLinkEl = allLink;
    notifState.allLinkTextEl = allLinkText;

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (notifState.isOpen) {
        closeNotifPopover(false);
      } else {
        openNotifPopover();
      }
    });

    popover.addEventListener("click", (e) => {
      e.stopPropagation();
    });

    if (!notifState.eventsBound) {
      notifState.eventsBound = true;
      document.addEventListener("click", (e) => {
        if (notifState.isOpen && notifState.wrapEl && !notifState.wrapEl.contains(e.target)) {
          closeNotifPopover(false);
        }
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && notifState.isOpen && !lightboxState.isOpen) {
          e.preventDefault();
          closeNotifPopover(true);
        }
      });
    }

    renderNotificationsPopover();
    updateNotifBellBadge();
    return wrap;
  }

  async function initSitePromo() {
    try {
      const promoUrl = `${getRootAssetUrl("promo.json")}?t=${Math.floor(Date.now() / 60000)}`;
      const res = await fetch(promoUrl, { cache: "no-store" });
      if (!res.ok) return;
      const promo = await res.json();
      if (promo && Array.isArray(promo.notifications)) {
        setSiteNotifications(promo.notifications);
      }
      if (!promo || promo.enabled !== true) return;
      if (!isPromoTimeActive(promo)) return;
      if (!isPromoPageMatched(promo.showOnPages)) return;

      const promoId = String(promo.id || "default").trim() || "default";
      const type = String(promo.type || "bar").trim().toLowerCase();
      if (type !== "bar" && type !== "popup" && type !== "both") return;

      promoState.config = promo;
      promoState.promoId = promoId;
      promoState.type = type;

      if ((type === "bar" || type === "both") && !isPromoDismissed(promoId, "bar")) {
        renderPromoBar();
      }
      if ((type === "popup" || type === "both") && !isPromoDismissed(promoId, "popup")) {
        renderPromoPopup();
      }
    } catch (e) {
    } finally {
      if (!window.SITE_NOTIFICATIONS_LOADED) {
        window.SITE_NOTIFICATIONS_LOADED = true;
        try {
          window.dispatchEvent(
            new CustomEvent("site:notifications-updated", {
              detail: window.SITE_NOTIFICATIONS,
            })
          );
        } catch (e) {}
      }
    }
  }

  async function loadPartials() {
    injectTopbarResponsiveStyles();
    initScrollEnhancements();
    initShareButtons();
    initLightbox();
    const headerSlot = document.getElementById("site-header-slot");
    const footerSlot = document.getElementById("site-footer-slot");

    const loadHeader = async () => {
      if (!headerSlot) return;
      try {
        const hRes = await fetch(getRootAssetUrl("header.html"), { cache: "no-store" });
        if (hRes.ok) {
          headerSlot.innerHTML = await hRes.text();
          fixRelativeLinks(headerSlot);
          styleTopbarLayout(headerSlot);
          return;
        }
      } catch (e) {}
      if (!headerSlot.innerHTML.trim()) {
        renderFallbackHeader(headerSlot);
      }
    };

    const loadFooter = async () => {
      if (!footerSlot) return;
      try {
        const fRes = await fetch(getRootAssetUrl("footer.html"), { cache: "no-store" });
        if (fRes.ok) {
          footerSlot.innerHTML = await fRes.text();
          applyFooterCopyright(footerSlot);
          return;
        }
      } catch (e) {}
      if (!footerSlot.innerHTML.trim()) {
        renderFallbackFooter(footerSlot);
      }
      applyFooterCopyright(footerSlot);
    };

    await Promise.all([loadHeader(), loadFooter()]);

    siteLang = getSavedSiteLang();
    try {
      applyLayoutLanguage({ skipPageHandler: initialLangSynced && initialSyncedLang === siteLang });
    } catch (e) {}
    const scheduleDeferredCounters = () => {
      const runCounters = () => {
        initGoatCounterForCurrentPage().finally(() => {
          trackCurrentAppPageView();
          syncMostVisitedAppCard();
        });
      };
      const scheduleIdle = () => {
        if (typeof window.requestIdleCallback === "function") {
          window.requestIdleCallback(runCounters, { timeout: 1500 });
        } else {
          setTimeout(runCounters, 300);
        }
      };
      if (document.readyState === "complete") {
        scheduleIdle();
      } else {
        window.addEventListener("load", scheduleIdle, { once: true });
      }
    };
    scheduleDeferredCounters();
    initSitePromo();
  }

  let initialLangSynced = false;
  let initialSyncedLang = null;
  function syncInitialLanguageBeforePaint() {
    if (initialLangSynced) return;
    injectTopbarResponsiveStyles();
    siteLang = getSavedSiteLang();
    initialLangSynced = true;
    initialSyncedLang = siteLang;
    try {
      applyLayoutLanguage();
    } catch (e) {}
  }

  syncInitialLanguageBeforePaint();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadPartials);
  } else {
    loadPartials();
  }
})();
