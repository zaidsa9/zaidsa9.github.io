/* =====================================================================
   Site translations — Arabic (ar) & English (en) only
   ===================================================================== */
window.SITE_TRANSLATIONS = window.SITE_TRANSLATIONS || {};

window.SITE_TRANSLATIONS.languages = [
  { code: "ar", label: "🇸🇦 العربية", locale: "ar-SA", dir: "rtl" },
  { code: "en", label: "🇺🇸 English", locale: "en-US", dir: "ltr" },
];

window.SITE_TRANSLATIONS.layout = {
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

(function () {
  "use strict";

  /* -------------------------------------------------------------------
     Core helpers
     ------------------------------------------------------------------- */
  const handlers = Object.create(null);

  window.registerSiteTranslationHandler = function (key, handler) {
    handlers[key] = handler;
  };

  const pick = (obj, lang) => (obj && obj[lang] !== undefined ? obj[lang] : obj && obj.ar);
  const byId = (id) => document.getElementById(id);
  const setText = (id, value) => { const el = byId(id); if (el) el.textContent = value; };
  const setHtml = (id, value) => { const el = byId(id); if (el) el.innerHTML = value; };
  const esc = (s) => String(s).replace(/&/g, "&amp;");
  const bannerAlt = (name, lang) => (lang === "en" ? `${name} Banner` : `بنر تطبيق ${name}`);

  function getPageHandler(pathname) {
    const path = (pathname || "/").replace(/\/+$/, "") || "/";
    const lowerPath = path.toLowerCase();
    if (lowerPath === "/" || lowerPath === "/index.html") return "home";
    if (lowerPath === "/privacy.html") return "legal";
    if (lowerPath === "/faq.html") return "faq";
    if (lowerPath === "/updates.html") return "updates";
    if (lowerPath === "/terms.html") return "terms";
    if (lowerPath === "/404.html") return "notFound";

    const appMatch = path.match(/^\/(PrayerTimes|ShoppingCalculator|TravelerDiary|TimeCounter|zaidtv)(?:\/(index\.html|privacy\.html)?)?$/i);
    if (appMatch) {
      return {
        prayertimes: "prayerTimes",
        shoppingcalculator: "shoppingCalculator",
        travelerdiary: "travelerDiary",
        timecounter: "timeCounter",
        zaidtv: "zaidTv",
      }[appMatch[1].toLowerCase()];
    }
    return "notFound";
  }

  window.onSiteLangChangeMulti = function (lang) {
    const handler = handlers[getPageHandler(window.location.pathname)];
    if (handler) handler(lang);
  };

  /* -------------------------------------------------------------------
     Icons & shared renderers
     ------------------------------------------------------------------- */
  const ICONS = {
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    pinTrip: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    pinMosque: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    wifiOff: '<line x1="1" y1="1" x2="23" y2="23"/><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"/><path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"/><path d="M10.71 5.05A16 16 0 0 1 22.58 9"/><path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
    scale: '<path d="M12 3v18"/><path d="M5 7h14"/><path d="M5 7l-3 6h6l-3-6z"/><path d="M19 7l-3 6h6l-3-6z"/>',
    doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    compare: '<polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/>',
    bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    widget: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 17V8h10v9"/><path d="M10 12h4"/>',
    categories: '<path d="M4 4h6v6H4z"/><path d="M14 4h6v6h-6z"/><path d="M4 14h6v6H4z"/><path d="M14 14h6v6h-6z"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/><path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    smartphone: '<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  };
  const svg = (name) => `<svg viewBox="0 0 24 24">${ICONS[name] || ""}</svg>`;
  const policySvg = (name) => `<svg class="policy-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;

  // feature = [icon, tag, title, description, highlight?]
  const renderFeatureCards = (features) =>
    features
      .map(
        (f) => `<div class="feature-box${f[4] ? " feature-highlight" : ""}">
            <div class="feature-head">
              <span class="feature-icon">${svg(f[0])}</span>
              <span class="feature-tag">${f[1]}</span>
            </div>
            <h3>${f[2]}</h3>
            <p>${f[3]}</p>
          </div>`
      )
      .join("");

  // badge = [text, isGold]
  const renderBadges = (badges) =>
    badges.map((b) => `<span class="badge${b[1] ? " badge-gold" : ""}">${b[0]}</span>`).join("");

  const featuresCountLabel = (n, lang) =>
    lang === "en" ? `${n} Core Features` : `${n} ${n >= 11 ? "ميزة" : "مزايا"} رئيسية`;

  const screenshotsCountLabel = (n, lang) =>
    lang === "en" ? `${n} Screenshots` : `${n} ${n >= 11 ? "لقطة" : "لقطات"}`;

  const SHARED = {
    privacyBtn: { ar: "سياسة الخصوصية", en: "Privacy Policy" },
    featuresHeading: { ar: "أبرز المزايا", en: "Key Features" },
  };

  /* -------------------------------------------------------------------
     Apps registry (names, banners, links) — single source of truth
     ------------------------------------------------------------------- */
  const APPS = {
    prayer: {
      slug: "PrayerTimes",
      pkg: "com.zaid.prayertimes",
      banner: "banner_PrayerTimes.jpg",
      name: { ar: "مواقيت و تقويم", en: "Prayer & Calendar" },
      subtitle: {
        ar: "مواقيت دقيقة وتقويم وودجت للشاشة الرئيسية وتنبيهات بدون تعقيد.",
        en: "Accurate prayer times, calendar, home-screen widget, and simple alerts.",
      },
    },
    traveler: {
      slug: "TravelerDiary",
      pkg: "com.zaid.travelerdiary",
      banner: "banner_traveler_diary.jpg",
      name: { ar: "مذكرة المسافر", en: "Traveler Diary" },
      subtitle: {
        ar: "رحلاتك وذكرياتك في مكان واحد<span>رفيقك الرقمي لكل مغامرة</span>",
        en: "Your Trips &amp; Memories in One Place<span>Your Digital Travel Companion</span>",
      },
    },
    shopping: {
      slug: "ShoppingCalculator",
      pkg: "com.zaid.shoppingcalculator",
      banner: "banner_shopping_calculator.jpg",
      name: { ar: "التسوق والمقارنة", en: "Shopping & Compare" },
      subtitle: {
        ar: "تسوق بذكاء وقارن الأسعار بدقة<span>مجموعك الفوري والأوفر سعراً في مكان واحد</span>",
        en: "Shop Smart &amp; Compare Unit Prices<span>Instant Totals &amp; Best Value in One Place</span>",
      },
    },
    time: {
      slug: "TimeCounter",
      pkg: "com.zaid.timecounter",
      banner: "banner_TimeCounter.jpg",
      name: { ar: "سجل الذكريات", en: "Time Counter" },
      subtitle: {
        ar: "احسب عمر لحظاتك وقارن تواريخك بدقة<span>الزمن المنقضي والمتبقي والتقارير المطبوعة في مكان واحد</span>",
        en: "Track the age of your memories and compare dates precisely<span>Elapsed time, countdowns and printable reports in one place</span>",
      },
    },
  };

  const SITE_URL = "https://zaidsa9.github.io";
  const CONTACT_EMAIL = "zaidsa9@gmail.com";

  /* -------------------------------------------------------------------
     App landing pages (features) — data
     ------------------------------------------------------------------- */
  const INDEX = {
    traveler: {
      pageTitle: { ar: "مذكرة المسافر | Traveler Diary", en: "Traveler Diary | ZAID BIN SAEED" },
      badges: {
        ar: [["جوال وسطح مكتب", false], ["يعمل بدون إنترنت", true], ["بدون حساب", false]],
        en: [["Mobile &amp; Desktop", false], ["Offline-First", true], ["No Account Needed", false]],
      },
      lead: {
        ar: "تطبيق متكامل للجوال وسطح المكتب لتنظيم الرحلات وتوثيق الذكريات اليومية وتسجيل المصاريف بإحصائيات تفاعلية ومقارنة الرحلات، مع تصدير تقارير PDF والطباعة المباشرة وحفظ الصور محلياً على جهازك بنسخ احتياطي شامل بصيغة ZIP دون الحاجة لاتصال إنترنت أو حسابات سحابية.",
        en: "A complete offline-first mobile and desktop app to organize trips, document daily memories, track expenses with interactive charts and compare trips, with PDF exports and direct printing, plus a complete ZIP backup for photos and trip data stored locally without internet or cloud accounts.",
      },
      features: {
        ar: [
          ["calendar", "التخطيط", "تنظيم ومقارنة الرحلات", "إدارة تفاصيل رحلاتك وتواريخ السفر وعدد وأسماء المسافرين، مع إمكانية تثبيت الرحلات المهمة ومقارنة الرحلات من حيث المدة والمتوسط اليومي وتكلفة الفرد."],
          ["pinTrip", "التوثيق", "الذكريات والمواقع الجغرافية", "توثيق لحظاتك بصور متعددة عالية الجودة مع حفظ الإحداثيات والمواقع على خرائط جوجل وملاحظات كل محطة."],
          ["card", "المالية", "إدارة المصاريف والتقارير والطباعة", "تتبع النفقات حسب التصنيف واليوم بإحصائيات ورسوم بيانية تفاعلية، مع إمكانية تصدير فاتورة PDF مفصلة، أو الطباعة المباشرة، أو مشاركة ملخص نصي سريع."],
          ["download", "ZIP + الصور", "نسخ احتياطي شامل (بيانات وصور)", "تصدير واستعادة نسخة احتياطية كاملة بملف ZIP واحد يضم جميع الرحلات والمصاريف والصور لنقلها بسهولة لأي جهاز، مع عرض تاريخ ووقت آخر نسخة محفوظة.", true],
          ["wifiOff", "بدون اتصال", "عمل كامل بدون إنترنت", "استخدام فوري وسريع أثناء السفر والتنقل الدولي دون أي اعتماد على الشبكة أو استهلاك للبيانات."],
          ["lock", "الخصوصية", "خصوصية محلية 100%", "جميع بياناتك وصورك محفوظة داخل جهازك فقط دون إنشاء حسابات أو إرسال أي بيانات لخوادم خارجية."],
          ["globe", "اللغات والمظهر", "دعم اللغتين والمظهر الفاتح والداكن", "واجهة متكاملة باللغتين العربية (RTL) والإنجليزية (LTR) مع دعم الوضعين الفاتح والداكن وإمكانية التبديل الفوري بينهما وتنسيق ذكي للتواريخ والنصوص."],
        ],
        en: [
          ["calendar", "Planning", "Organize & Compare Trips", "Manage trip details, travel dates, traveler names and counts, pin important trips, and compare duration, daily average, and cost per traveler."],
          ["pinTrip", "Memories", "Memories & Map Locations", "Document moments with multiple high-quality photos, Google Maps coordinates, and notes for every stop."],
          ["card", "Finance", "Expense Management, Reports & Printing", "Track spending by category and day with interactive statistics and charts; export a detailed PDF invoice, print directly, or share a quick text summary."],
          ["download", "ZIP + Photos", "Complete Backup (Data & Photos)", "Export and restore all trips, expenses, and photos in one ZIP backup for easy transfer to any device, with a built-in last backup timestamp.", true],
          ["wifiOff", "Offline", "100% Offline Operation", "Use instantly while traveling internationally without network access or mobile data consumption."],
          ["lock", "Privacy", "100% Local Privacy", "All records and photos remain on your device with no accounts or data sent to external servers."],
          ["globe", "Languages & Theme", "Two Languages & Light/Dark Mode", "A complete Arabic (RTL) and English (LTR) interface with light and dark themes, instant switching, and smart date and text formatting."],
        ],
      },
    },

    shopping: {
      pageTitle: { ar: "التسوق والمقارنة | Shopping & Compare", en: "Shopping & Compare | ZAID BIN SAEED" },
      badges: {
        ar: [["جوال وسطح مكتب", false], ["يعمل بدون إنترنت", true], ["بدون حساب", false]],
        en: [["Mobile &amp; Desktop", false], ["Offline-First", true], ["No Account Needed", false]],
      },
      lead: {
        ar: "تطبيق عملي للجوال وسطح المكتب لحساب مجموع مشترياتك لحظة بلحظة داخل المتجر، ومقارنة أسعار الأحجام والأوزان المختلفة لمعرفة الخيار الأوفر تلقائياً، مع مؤقت للتسوق وحدود للميزانية وتصدير الفواتير والمقارنات بصيغة PDF ونسخ احتياطي محلي آمن بصيغة JSON دون الحاجة لاتصال إنترنت أو حسابات سحابية.",
        en: "A practical offline-first mobile and desktop app to calculate shopping totals in real time, normalize unit prices across sizes and weights, track budget and shopping time, compare options, export PDF reports, and keep a protected local JSON backup without internet or cloud accounts.",
      },
      features: {
        ar: [
          ["cart", "التسوق الفوري", "حاسبة التسوق اليومية", "إضافة الأصناف بالكمية والسعر والوزن أو الحجم (حبة، كجم، جرام) مع حساب المجموع الكلي الفوري وتعديل أو حذف أي صنف بسهولة."],
          ["scale", "مقارنة ذكية", "مقارنة الأصناف ومعرفة الأوفر", "توحيد الأسعار تلقائياً (سعر 1 كجم الموحد أو سعر الحبة) مع تمييز لوني فوري يوضح الأوفر سعراً أو متساوي السعر، بالإضافة إلى تنبيه ذكي عند مقارنة وحدات الوزن (كجم/جرام) مع وحدة العدد (حبة).", true],
          ["clock", "الميزانية والوقت", "مؤقت التسوق وحدود الإنفاق", "تسجيل وقت بداية ونهاية التسوق وحساب المدة المستغرقة، مع تعيين حد أدنى وحد أعلى للميزانية بدقة عشرية كاملة، وتنبيه فوري عند التجاوز أو تعارض الحدود."],
          ["doc", "PDF والسجل", "سجل الفواتير وتصدير PDF", "حفظ فواتيرك في سجل التسوق السابق والرجوع إليها أو تعديلها في أي وقت، مع تصدير الفواتير وجداول المقارنة بصيغة PDF مدقّقة لغوياً بتنسيق احترافي يمنع قص النصوص الطويلة."],
          ["download", "حفظ تلقائي + JSON", "حماية المسودات والنسخ الاحتياطي", "حفظ تلقائي فوري لقائمة التسوق والمقارنة الجارية لمنع ضياع البيانات عند الخروج بالخطأ، مع نسخ احتياطي واستعادة بملف JSON محمي بفحص سلامة البيانات، وعرض تاريخ ووقت آخر نسخة احتياطية ناجحة."],
          ["lock", "بدون اتصال", "عمل كامل بدون إنترنت وخصوصية 100%", "يعمل التطبيق بسرعة وموثوقية داخل المتاجر دون الحاجة للشبكة، وتبقى جميع بياناتك وفواتيرك داخل جهازك فقط دون حسابات."],
          ["globe", "اللغات والمظهر", "دعم العربية والإنجليزية وتعدد المظاهر", "واجهة متكاملة ومدقّقة لغوياً باللغتين العربية (RTL) والإنجليزية (LTR) مع معالجة دقيقة للأرقام العربية الهندية والإنجليزية والفواصل العشرية، ودعم كامل للمظهر الفاتح والداكن والتلقائي، وزر «مشاركة التطبيق» لإرسال رابط الصفحة التعريفية بسهولة، وتذييل إعدادات منظم في سطر واحد يضم اسم المطور ورقم الإصدار ورابط صفحة المطور."],
        ],
        en: [
          ["cart", "Live Cart", "Daily Shopping Calculator", "Add items with quantity, unit price, and weight or size (piece, kg, gram) with instant grand totals and easy editing or deletion."],
          ["scale", "Smart Compare", "Unit Price & Size Comparison", "Automatically normalizes prices per 1 kg or per piece and instantly highlights the best value or equal-price items, with a smart warning when comparing weight units (kg/gram) against piece counts.", true],
          ["clock", "Timer & Budget", "Shopping Timer & Spending Limits", "Record start and end times and calculate elapsed duration, set minimum and maximum budgets with full decimal precision, and get instant alerts for exceeded or conflicting limits."],
          ["doc", "PDF & History", "Receipt History & PDF Export", "Save receipts in your shopping history and review or edit them anytime, with linguistically refined PDF exports for receipts and comparison tables that prevent long text from being cut off."],
          ["download", "Auto-Save + JSON", "Draft Protection & JSON Backup", "Instantly autosave active shopping and comparison drafts to prevent accidental loss, with integrity-checked JSON backup and restore and a built-in display of the last successful backup date and time."],
          ["lock", "Offline", "100% Offline & Local Privacy", "Works reliably inside stores without network access, keeping all receipts and preferences strictly on your device with no accounts."],
          ["globe", "Languages & Themes", "Arabic/English & Multiple Themes", "A linguistically refined Arabic (RTL) and English (LTR) interface with seamless Arabic-Indic and English digit and decimal handling, full light, dark, and system theme support, a Share App button for sending the app page link easily, and a streamlined single-line settings footer featuring the developer name, version number, and developer page link."],
        ],
      },
    },

    time: {
      pageTitle: { ar: "سجل الذكريات | Time Counter", en: "Time Counter | ZAID BIN SAEED" },
      badges: {
        ar: [["جوال وسطح مكتب", false], ["يعمل بدون إنترنت", true], ["عربي / English", false], ["بدون حساب", false]],
        en: [["Mobile &amp; Desktop", false], ["Offline-First", true], ["Arabic &amp; English", false], ["No Account Needed", false]],
      },
      lead: {
        ar: "تطبيق متكامل للجوال وسطح المكتب باللغتين العربية والإنجليزية لحفظ تواريخ ذكرياتك ومناسباتك المهمة وتنظيمها ضمن فئات، وحساب الزمن المنقضي أو المتبقي لها لحظة بلحظة (بالسنوات والأشهر والأيام والأسابيع والساعات والثواني) مع ودجت للشاشة الرئيسية، ومقارنة البعد الزمني بين أي حدثين، وتصدير السجل الكامل أو البطاقات بصيغة PDF والطباعة المباشرة، وتنبيهات مسبقة للذكرى السنوية، ونسخ احتياطي محلي بصيغة JSON دون الحاجة لاتصال إنترنت أو حسابات سحابية.",
        en: "A complete bilingual (Arabic & English) offline-first mobile and desktop app to organize memories and milestones in categories, track live elapsed or countdown durations (years, months, days, weeks, hours, and seconds), add a home-screen widget, compare the exact time span between any two events, export or print formatted PDF reports, receive advance anniversary reminders, and manage local JSON backups without internet or cloud accounts.",
      },
      features: {
        ar: [
          ["clock", "عداد حي", "حساب دقيق للزمن المنقضي والمتبقي", "متابعة عمر كل ذكرى أو العد التنازلي للمناسبات القادمة لحظة بلحظة بالسنوات والأشهر والأيام والأسابيع وإجمالي الأيام والساعات والدقائق والثواني."],
          ["compare", "مقارنة ذكية", "مقارنة البعد الزمني بين أي حدثين", "اختيار أي حدثين من السجل لمعرفة الفارق الزمني الدقيق بينهما (الأقدم والأحدث) بالسنوات والأشهر والأيام وإجمالي الأيام والأسابيع بضغطة واحدة.", true],
          ["doc", "PDF والطباعة", "تصدير PDF والطباعة المباشرة", "تصدير السجل الكامل أو تفاصيل ذكرى محددة أو نتيجة المقارنة إلى ملف PDF منسق للمشاركة عبر التطبيقات أو الطباعة المباشرة على الطابعة."],
          ["bell", "تنبيهات مسبقة", "إشعارات الذكرى السنوية التلقائية", "تنبيهات دورية تلقائية في الخلفية لتذكيرك عند حلول الذكرى السنوية لأحداثك المهمة مع إمكانية التحكم الكامل في تفعيلها أو إيقافها."],
          ["download", "JSON + جولة إرشادية", "النسخ الاحتياطي والجولة التفاعلية", "تصدير نسخة احتياطية كاملة بصيغة JSON واستعادتها دون تكرار، مع جولة إرشادية تفاعلية خطوة بخطوة وبحث فوري داخل السجل."],
          ["lock", "بدون اتصال", "عمل كامل بدون إنترنت وخصوصية 100%", "يعمل التطبيق بالكامل دون الحاجة لشبكة الإنترنت، وتبقى جميع تواريخك وملاحظاتك محفوظة محلياً داخل جهازك فقط دون حسابات أو خوادم."],
          ["globe", "اللغات والمظهر", "دعم العربية والإنجليزية والمظهر الليلي", "واجهة متكاملة باللغتين العربية (RTL) والإنجليزية (LTR) مع تبديل فوري بينهما ودعم المظهر الفاتح والداكن وتلقائي النظام."],
          ["widget", "ودجت الشاشة", "ودجت الشاشة الرئيسية", "عرض الذكرى المثبتة (أو الأحدث) مع الوقت المنقضي والعد التنازلي مباشرة على شاشة هاتفك، وفتح تفاصيلها فوراً بضغطة واحدة."],
          ["categories", "تنظيم وتصفية", "تصنيف وفئات الأحداث", "تنظيم السجلات ضمن 6 فئات (شخصي، عائلي، عمل، مناسبة، سفر، عام) مع شريط تصفية سريع وتثبيت للأحداث الأهم."],
        ],
        en: [
          ["clock", "Live Counter", "Exact Elapsed & Countdown Timer", "Track the exact age of every memory or countdown to upcoming milestones in real time across years, months, days, weeks, total days, hours, minutes, and seconds."],
          ["compare", "Smart Compare", "Compare Time Span Between Two Events", "Select any two saved events to calculate the exact chronological difference (oldest vs. newest) in years, months, days, total days, and weeks in one tap.", true],
          ["doc", "PDF & Print", "PDF Export & Direct Printing", "Export your entire event log, single event details, or comparison results as formatted PDF reports for sharing or direct printing from your device."],
          ["bell", "Advance Alerts", "Automatic Anniversary Reminders", "Smart background notifications alert you when the annual anniversary of an important event arrives, with full toggle control in settings."],
          ["download", "JSON + App Tour", "JSON Backup & Interactive App Tour", "Export and restore full JSON backups without duplicate entries, guided by an interactive step-by-step onboarding tour and instant search."],
          ["lock", "Offline", "100% Offline & Local Privacy", "Works completely offline without network access, keeping all dates, titles, and notes strictly on your device with no accounts or servers."],
          ["globe", "Bilingual & Theme", "Arabic/English & Dark/Light Modes", "Complete Arabic (RTL) and English (LTR) interface with instant language switching and adaptive Light, Dark, and System themes."],
          ["widget", "Home Widget", "Home-Screen Widget", "Display the pinned (or latest) memory with elapsed and countdown time on your home screen, then open its details with one tap."],
          ["categories", "Organize & Filter", "Event Categories", "Organize records in 6 categories (Personal, Family, Work, Occasion, Travel, General) with a quick filter bar and pinned important events."],
        ],
      },
    },

    prayer: {
      pageTitle: { ar: "مواقيت و تقويم | Prayer & Calendar", en: "Prayer & Calendar | ZAID BIN SAEED" },
      badges: {
        ar: [["جوال وسطح مكتب", false], ["تقويم أم القرى", true], ["عربي / English", false], ["بدون حساب", false]],
        en: [["Mobile &amp; Desktop", false], ["Umm al-Qura Calendar", true], ["Arabic &amp; English", false], ["No Account Needed", false]],
      },
      lead: {
        ar: "تطبيق متكامل للجوال وسطح المكتب باللغتين العربية والإنجليزية لحساب مواقيت الصلاة بدقة حسب مدينتك مع عدّاد تنازلي لحظي للصلاة القادمة، و19 إشعاراً قابلاً للاختيار والتفعيل حسب رغبتك للأذان والإقامة، وبوصلة اتجاه القبلة، والتقويم الهجري والميلادي مع منازل القمر ومرحلة القمر الحالية وعدّادات رمضان وعيد الفطر وعيد الأضحى، وبطاقة مدينة إضافية لمراقبة مواقيتها ووقتها المحلي والطقس فيها، وودجت الشاشة الرئيسية، وحالة الطقس مع التحويل بين المئوية والفهرنهايت، وأذكار ما بعد الصلاة والسنن الرواتب وأحكام الصلاة.",
        en: "A complete bilingual (Arabic & English) mobile and desktop app for accurate city-based prayer times with live next-prayer countdowns, 19 selectable and customizable alerts for Adhan and Iqamah, Qibla compass, Umm al-Qura Hijri and Gregorian calendars with moon phases, current lunar phase, and Ramadan, Eid al-Fitr, and Eid al-Adha countdowns, an additional city card showing prayer timings, local time, and weather, home-screen widget, weather with Celsius/Fahrenheit conversion, post-prayer Adhkar, Rawatib Sunnahs, and prayer rulings.",
      },
      features: {
        ar: [
          ["clock", "دقة لحظية", "مواقيت الصلاة والعدّ التنازلي", "عرض أوقات الصلوات الخمس والشروق والغروب بدقة حسب موقعك أو مدينتك مع التحديث التلقائي أو اليدوي، وعدّاد تنازلي لحظي للوقت المتبقي للصلاة القادمة والمنقضي من الصلاة السابقة.", true],
          ["bell", "19 إشعاراً مخصصاً", "نظام الإشعارات (19 إشعاراً باختيارك)", "منظومة متكاملة تضم 19 إشعاراً متنوعاً للأذان والإقامة والتنبيهات الزمنية تمنح المستخدم حرية اختيار وتفعيل ما يهمه فقط وضبطه بكل دقة.", true],
          ["globe", "مدينة إضافية", "متابعة مدينة إضافية ومواقيتها وتوقيتها", "إضافة وتعديل وحذف مدينة إضافية وعرض اسم المدينة والدولة، وحالة الطقس ودرجة الحرارة، والوقت المحلي والجهة الحسابية، والشروق والغروب وفارق التوقيت، ومواقيت الصلوات الخمس كاملة.", true],
          ["grid", "الشاشة الرئيسية", "ودجت الشاشة الرئيسية (Home Screen Widget)", "ودجت مدمجة للشاشة الرئيسية تعرض مواقيت الصلاة والعدّاد التنازلي للصلاة القادمة والتاريخ دون الحاجة لفتح التطبيق، مع تحديث منتظم وتوافق كامل مع المظهر الداكن والفاتح."],
          ["compass", "بوصلة الكعبة", "تحديد اتجاه القبلة بدقة", "بوصلة تفاعلية تحدد اتجاه الكعبة المشرفة والزاوية والمسافة بدقة بالاعتماد على موقعك الجغرافي وحساسات البوصلة في الهاتف."],
          ["calendar", "أم القرى", "التقويم الهجري والميلادي وتعديل الأيام", "عرض التاريخ الهجري وفق تقويم أم القرى والتاريخ الميلادي جنباً إلى جنب، مع إمكانية تعديل فرق الأيام الهجرية بسهولة لتوافق الرؤية أو التقويم المحلي."],
          ["moon", "منازل القمر", "منازل القمر والمرحلة الحالية", "عرض تفاعلي لمراحل القمر الثمانية (من المحاق إلى الهلال المتناقص) مع إبراز المرحلة الحالية وشرح مختصر لوضعها ضمن الشهر الهجري.", true],
          ["moon", "مناسبات إسلامية", "عدّادات رمضان وعيد الفطر وعيد الأضحى", "عدّادات تنازلية واضحة ومحدثة للمناسبات الإسلامية الكبرى: حلول شهر رمضان المبارك، وعيد الفطر، وعيد الأضحى مع مراعاة فرق الأيام الهجرية.", true],
          ["cloud", "°C / °F", "حالة الطقس والتحويل بين المئوية والفهرنهايت", "عرض درجة الحرارة وحالة الطقس الحالية لمدينتك وموقعك في أعلى الشاشة الرئيسية، مع إمكانية التحويل الفوري بين الدرجة المئوية (°C) والفهرنهايت (°F)."],
          ["book", "أذكار وسنن", "أذكار بعد الصلاة والسنن الرواتب وأحكام الصلاة", "أذكار ما بعد السلام مع تمييز تلقائي بعد كل صلاة، ودليل منظم للسنن الرواتب وشروط الصلاة وأركانها وواجباتها لمرجع سريع وموثوق."],
          ["pinMosque", "المساجد والمدن", "أقرب المساجد والبحث اليدوي عن المدن", "إمكانية البحث واختيار المدينة يدوياً أو الاعتماد على الموقع الحالي، مع عرض أقرب المساجد إليك لتسهيل الوصول إليها في وقت الصلاة."],
          ["globe", "اللغات والمظهر", "اللغة والأرقام وتناسق المظهر والعمل دون اتصال", "دعم العربية (RTL) والإنجليزية (LTR) مع اختيار الأرقام العربية أو الهندية، وتناسق المظهر الفاتح والداكن ونمط الودجت والخطوط، مع إمكانية تصفح المواقيت المخزنة دون اتصال بالإنترنت."],
        ],
        en: [
          ["clock", "Live Precision", "Prayer Times & Live Countdowns", "Accurate daily prayer, sunrise, and sunset timings for your city with automatic or manual refresh, plus live countdowns to the next prayer and elapsed time since the previous one.", true],
          ["bell", "19 Custom Alerts", "Notification System (19 Selectable Alerts)", "A comprehensive suite of 19 customizable Adhan, Iqamah, and time alerts, giving you full control to pick, enable, and fine-tune only the notifications that matter to you.", true],
          ["globe", "Additional City", "Additional City Timings, Local Time & Weather", "Add, edit, or remove an extra city to view city and country name, live temperature and weather condition, local time and calculation method, sunrise, sunset, time offset, and all five daily prayer times.", true],
          ["grid", "Home Screen", "Home Screen Widget", "A built-in home-screen widget displaying prayer timings, next-prayer countdown, and date at a glance without opening the app, with periodic updates and full dark/light theme support."],
          ["compass", "Kaaba Compass", "Accurate Qibla Direction", "An interactive Qibla compass displaying the exact Kaaba bearing, angle, and distance using your current location and device orientation sensors."],
          ["calendar", "Umm al-Qura", "Hijri & Gregorian Calendars & Day Offset", "Official Umm al-Qura Hijri and Gregorian dates side by side, with manual Hijri day-offset adjustment to match local moon sighting or calendar preferences."],
          ["moon", "Moon Phases", "Moon Phases & Current Lunar Stage", "An interactive view of the eight lunar phases (from New Moon to Waning Crescent) highlighting the current phase with a concise note on its position in the Hijri month.", true],
          ["moon", "Islamic Events", "Ramadan, Eid al-Fitr & Eid al-Adha Countdowns", "Clear, live countdowns to major Islamic occasions: the start of Ramadan, Eid al-Fitr, and Eid al-Adha, taking your Hijri day offset into account.", true],
          ["cloud", "°C / °F", "Local Weather & Celsius / Fahrenheit Toggle", "Shows the current temperature and weather conditions for your city in the main header, with instant switching between Celsius (°C) and Fahrenheit (°F)."],
          ["book", "Adhkar & Guide", "Post-Prayer Adhkar, Rawatib Sunnahs & Rulings", "Post-prayer supplications with automatic highlighting after each prayer, plus a structured guide to the Rawatib Sunnahs and the conditions, pillars, and obligations of prayer."],
          ["pinMosque", "Mosques & Cities", "Nearby Mosques & Manual City Search", "Search and pick cities manually or use your current location, along with nearby mosques to help you find a masjid at prayer time."],
          ["globe", "Language & Theme", "Language, Numerals, Theme Consistency & Offline Access", "Arabic (RTL) and English (LTR) support with Arabic or Indic numeral options, consistent light and dark theming across the widget and fonts, plus offline access to cached prayer times."],
        ],
      },
    },
  };

  function renderAppPage(appKey, lang) {
    const cfg = INDEX[appKey];
    const app = APPS[appKey];
    const grid = byId("features-grid");
    if (!grid && !byId("app-title")) return;

    document.title = pick(cfg.pageTitle, lang);

    const appName = pick(app.name, lang);
    const appBanner = byId("app-banner");
    if (appBanner) appBanner.setAttribute("alt", bannerAlt(appName, lang));
    setHtml("app-title", esc(appName));
    setHtml("app-subtitle", pick(app.subtitle, lang));
    setHtml("app-badges", renderBadges(pick(cfg.badges, lang)));
    setText("app-lead", pick(cfg.lead, lang));
    setText("play-btn-text", "Google Play");
    setText("huawei-btn-text", "AppGallery");
    setText("microsoft-btn-text", "Microsoft Store");
    setText("btn-privacy", pick(SHARED.privacyBtn, lang));
    const layoutT = pick(window.SITE_TRANSLATIONS.layout, lang);
    const shareLabel = layoutT.shareBtn;
    setText("share-btn-text", shareLabel);
    const shareBtn = byId("btn-share-page");
    if (shareBtn) {
      shareBtn.setAttribute("aria-label", shareLabel);
      shareBtn.setAttribute("title", shareLabel);
    }
    const screenshotsHeading = byId("screenshots-heading");
    if (screenshotsHeading && layoutT.screenshotsHeading) {
      screenshotsHeading.textContent = layoutT.screenshotsHeading;
    }
    const screenshotsGrid = byId("screenshots-grid");
    if (screenshotsGrid) {
      const shotImgs = screenshotsGrid.querySelectorAll("img[data-lightbox-group]");
      if (shotImgs.length) {
        setText("screenshots-count", screenshotsCountLabel(shotImgs.length, lang));
        shotImgs.forEach((img) => {
          const altText = img.getAttribute(lang === "en" ? "data-alt-en" : "data-alt-ar");
          if (altText) img.setAttribute("alt", altText);
        });
      }
    }
    setText("features-heading", pick(SHARED.featuresHeading, lang));

    const features = pick(cfg.features, lang);
    setText("features-count", featuresCountLabel(features.length, lang));
    if (grid) grid.innerHTML = renderFeatureCards(features);
  }

  /* -------------------------------------------------------------------
     Privacy pages — data
     ------------------------------------------------------------------- */
  const PRIVACY = {
    traveler: {
      date: { ar: "7 ديسمبر 2026", en: "December 7, 2026" },
      intro: {
        ar: "يحترم تطبيق <strong>مذكرة المسافر (Traveler Diary)</strong> خصوصية مستخدميه بشكل كامل. تم تصميم التطبيق للعمل محلياً على جهاز المستخدم دون جمع أو إرسال أو بيع أو مشاركة أي بيانات شخصية مع خوادم خارجية.",
        en: "<strong>Traveler Diary</strong> respects user privacy completely. The app is designed to operate locally on the user's device without collecting, transmitting, selling, or sharing personal data with external servers.",
      },
      sections: {
        ar: [
          { title: "البيانات التي يعالجها التطبيق", items: [
            "الرحلات والملاحظات والمصاريف والذكريات والمواقع والصور التي يضيفها المستخدم يتم حفظها محلياً داخل مساحة التخزين الخاصة بالتطبيق على جهاز المستخدم فقط.",
            "لا يتطلب التطبيق إنشاء حساب أو تسجيل دخول ولا يجمع معلومات تعريف شخصية.",
          ] },
          { title: "الأذونات المطلوبة وطريقة استخدامها", items: [
            "<strong>الكاميرا والصور (Camera &amp; Media):</strong> تُستخدم اختيارياً فقط عند رغبة المستخدم في التقاط صورة أو إرفاق صورة فاتورة أو ذكرى داخل رحلته، وتُحفظ محلياً على الجهاز دون رفعها لأي خادم.",
            "<strong>الموقع الجغرافي (Location):</strong> يُستخدم اختيارياً عند طلب المستخدم تسجيل إحداثيات موقع محطة أو ذكرى ضمن رحلته محلياً، ولا يقوم التطبيق بتتبع موقعك في الخلفية أو مشاركته مع أي طرف ثالث.",
            "<strong>تصدير التقارير والنسخ الاحتياطي (PDF &amp; ZIP):</strong> عند قيام المستخدم بتصدير فاتورة PDF أو ملف نسخ احتياطي شامل بصيغة ZIP (يضم بيانات الرحلات والصور المرفقة)، تتم العملية محلياً وبأمر مباشر من المستخدم عبر نظام إدارة ومشاركة الملفات في جهازك دون رفع أي ملفات لخوادم خارجية.",
          ] },
          { title: "التتبع والإعلانات والتحليلات", items: [
            "لا يحتوي التطبيق على إعلانات طرف ثالث أو أدوات تتبع سلوكي أو تحليلات خارجية تجمع بيانات المستخدم.",
            "قد تستخدم صفحة الويب التعريفية على GitHub Pages أدوات قياس زيارات عامة للموقع فقط دون ربطها ببيانات مستخدمي التطبيق أو تتبعهم داخل التطبيق.",
          ] },
          { title: "النسخ الاحتياطي والتحكم بالبيانات وحذفها", items: [
            "يمكن للمستخدم تصدير واستيراد نسخة احتياطية محلية شاملة للبيانات والصور بصيغة ZIP — مع دعم استعادة ملفات JSON السابقة — وتعديل أو حذف أي رحلة أو بيان أو مسح بيانات التطبيق بالكامل في أي وقت مباشرة من جهازه.",
          ] },
        ],
        en: [
          { title: "Data Handled by the App", items: [
            "Trips, notes, expenses, memories, places, and photos entered by the user are stored locally within the app's private storage on the user's device only.",
            "The app does not require account creation or sign-in and does not collect personally identifiable information.",
          ] },
          { title: "App Permissions and Usage", items: [
            "<strong>Camera &amp; Photos:</strong> Used optionally only when the user chooses to capture or attach a photo or receipt to a trip, and saved strictly locally on the device without uploading to any server.",
            "<strong>Location:</strong> Used optionally only when the user chooses to record location coordinates for a trip stop or memory locally; the app never tracks background location or shares location data with third parties.",
            "<strong>PDF Reports &amp; ZIP Backups:</strong> Exporting PDF invoices or complete local ZIP backup archives (containing trip records and attached photos) happens strictly locally upon direct user action via your device's native file picker and share sheet, with zero uploads to external servers.",
          ] },
          { title: "Tracking, Ads, and Analytics", items: [
            "The app does not include third-party ads, behavioral trackers, or external analytics collecting user data.",
            "The informational web page on GitHub Pages may use basic page-visit analytics for the website only, without linking to app user data or tracking users inside the app.",
          ] },
          { title: "Backup, Data Control, and Deletion", items: [
            "Users can export and restore complete local backups (trips and photos) as a single ZIP archive — with backward compatibility for legacy JSON backups — and edit or permanently delete any trip, record, or all app data at any time directly on their device.",
          ] },
        ],
      },
    },

    shopping: {
      date: { ar: "7 ديسمبر 2026", en: "December 7, 2026" },
      intro: {
        ar: "يحترم تطبيق <strong>التسوق والمقارنة (Shopping &amp; Compare)</strong> خصوصية مستخدميه بشكل كامل. تم تصميم التطبيق للعمل محلياً على جهاز المستخدم دون جمع أو إرسال أو بيع أو مشاركة أي بيانات شخصية أو مالية مع خوادم خارجية.",
        en: "<strong>Shopping &amp; Compare</strong> respects user privacy completely. The app is designed to operate locally on the user's device without collecting, transmitting, selling, or sharing personal or financial data with external servers.",
      },
      sections: {
        ar: [
          { title: "البيانات التي يعالجها التطبيق", items: [
            "قوائم المشتريات، وأسماء المتاجر، وأسعار الأصناف وأوزانها وكمياتها، وبيانات مقارنة الأسعار، وأوقات بداية ونهاية التسوق، وحدود الميزانية، وإعدادات اللغة والمظهر يتم حفظها محلياً داخل مساحة التخزين الخاصة بالتطبيق على جهاز المستخدم فقط.",
            "لا يتطلب التطبيق إنشاء حساب أو تسجيل دخول ولا يجمع معلومات تعريف شخصية.",
          ] },
          { title: "الأذونات والعمليات على الملفات", items: [
            "<strong>عدم طلب أذونات حساسة:</strong> لا يطلب التطبيق الوصول إلى الكاميرا أو الموقع الجغرافي أو جهات الاتصال أو الميكروفون.",
            "<strong>تصدير التقارير والنسخ الاحتياطي (PDF &amp; JSON):</strong> عند قيام المستخدم بتصدير فاتورة أو جدول مقارنة بصيغة PDF، أو تصدير واستيراد ملف النسخ الاحتياطي بصيغة JSON، تتم العملية محلياً وبأمر مباشر من المستخدم عبر نظام إدارة ومشاركة الملفات في جهازك دون رفع أي ملفات لخوادم خارجية.",
          ] },
          { title: "التتبع والإعلانات والتحليلات", items: [
            "لا يحتوي التطبيق على إعلانات طرف ثالث أو أدوات تتبع سلوكي أو تحليلات خارجية تجمع بيانات المستخدم.",
          ] },
          { title: "النسخ الاحتياطي والتحكم بالبيانات وحذفها", items: [
            "يمكن للمستخدم تصدير واستيراد نسخة احتياطية محلية بصيغة JSON، ومسح المسودات الجارية، وتعديل أو حذف أي فاتورة محفوظة أو مسح بيانات التطبيق بالكامل في أي وقت مباشرة من جهازه.",
          ] },
        ],
        en: [
          { title: "Data Handled by the App", items: [
            "Shopping lists, store names, item prices, weights, quantities, price comparison entries, shopping start/end timestamps, budget limits, and language/theme preferences are stored strictly locally within the app's private storage on the user's device only.",
            "The app does not require account creation or sign-in and does not collect personally identifiable information.",
          ] },
          { title: "Permissions and File Operations", items: [
            "<strong>No Sensitive Permissions:</strong> The app does not request access to the camera, location, contacts, or microphone.",
            "<strong>PDF Reports &amp; JSON Backups:</strong> Exporting PDF receipts or comparison sheets, or exporting and importing local JSON backup files, occurs strictly locally upon direct user action via your device's native file picker and share sheet, with zero uploads to external servers.",
          ] },
          { title: "Tracking, Ads, and Analytics", items: [
            "The app does not include third-party ads, behavioral trackers, or external analytics collecting user data.",
          ] },
          { title: "Backup, Data Control, and Deletion", items: [
            "Users can export and restore local JSON backups, clear active drafts, edit or permanently delete any saved receipt, or clear all app data at any time directly on their device.",
          ] },
        ],
      },
    },

    time: {
      date: { ar: "8 ديسمبر 2026", en: "December 8, 2026" },
      hookAttrs: true,
      intro: {
        ar: "يحترم تطبيق <strong>سجل الذكريات (Time Counter)</strong> خصوصية مستخدميه بشكل كامل. يعمل التطبيق دون اتصال بالإنترنت (Offline-First)، ولا يتطلب إنشاء حساب أو تسجيل دخول، ولا يقوم بجمع أو بيع أو نقل أي بيانات شخصية أو سجلات أحداث إلى خوادم خارجية تابعة للمطور.",
        en: "<strong>Time Counter</strong> respects user privacy completely. The app operates strictly offline-first, requires no account registration or sign-in, and does not collect, sell, or transmit personal data or event logs to developer-owned external servers.",
      },
      sections: {
        ar: [
          { title: "البيانات التي يخزنها التطبيق محلياً", items: [
            "<strong>سجلات الأحداث والذكريات:</strong> تُحفظ عناوين الأحداث وتواريخها وأوقاتها وملاحظاتها الاختيارية محلياً داخل قاعدة بيانات خاصة بالتطبيق (Room Database) على جهازك فقط.",
            "<strong>إعدادات التطبيق:</strong> تُحفظ تفضيلات اللغة والمظهر وحالة تفعيل الإشعارات وحالة الجولة الإرشادية محلياً داخل مساحة التخزين الخاصة بالتطبيق (DataStore)، وقد تُنسخ احتياطياً بشكل مشفّر إلى حساب Google Drive الشخصي للمستخدم عبر ميزة النسخ الاحتياطي التلقائي في نظام أندرويد (Android Auto Backup) إذا كانت مفعّلة في إعدادات جهازك.",
            "<strong>النسخ الاحتياطي اليدوي (JSON):</strong> عند اختيار تصدير أو استعادة نسخة احتياطية بصيغة JSON، يتيح لك نظام أندرويد (Storage Access Framework) اختيار موقع الحفظ أو الملف يدوياً دون طلب صلاحية الوصول الشامل لملفات الجهاز.",
          ] },
          { title: "تصدير ملفات PDF والطباعة والمشاركة", items: [
            "<strong>المعالجة المحلية الفورية:</strong> عند اختيار تصدير السجل الكامل أو تفاصيل ذكرى أو نتيجة مقارنة بصيغة PDF، يُنشأ الملف محلياً داخل مجلد ذاكرة التخزين المؤقتة المعزولة للتطبيق على جهازك، وتُحذف الملفات المؤقتة السابقة تلقائياً.",
            "<strong>المشاركة والطباعة بإرادة المستخدم:</strong> تتم مشاركة ملفات PDF أو النصوص عبر نظام المشاركة في أندرويد (FileProvider بصلاحية قراءة مؤقتة) أو عبر خدمة الطباعة في النظام (Android PrintManager) فقط عند ضغط المستخدم على زر المشاركة أو الطباعة.",
          ] },
          { title: "الأذونات والعمليات في الخلفية", items: [
            "<strong>إذن الإشعارات (POST_NOTIFICATIONS):</strong> يُطلب على إصدارات أندرويد 13 فأحدث لغرض إرسال تنبيهات الذكرى السنوية للأحداث المحفوظة فقط، ويمكن إيقافه في أي وقت من إعدادات التطبيق أو إعدادات النظام.",
            "<strong>الجدولة المحلية عبر WorkManager:</strong> يفحص التطبيق محلياً في الخلفية مواعيد الذكرى السنوية للأحداث المحفوظة على جهازك لإظهار التنبيه المناسب في موعده دون أي اتصال بالشبكة.",
            "<strong>عدم الوصول للإنترنت أو الموقع أو جهات الاتصال:</strong> لا يطلب التطبيق إذن الإنترنت أو الموقع الجغرافي أو الكاميرا أو جهات الاتصال.",
          ] },
          { title: "المراسلة الطوعية للدعم الفني", items: [
            "لا يجمع التطبيق اسمك أو بريدك الإلكتروني تلقائياً. وعند استخدام خيار «تواصل معنا»، تُمرَّر الرسالة التي تكتبها طوعاً مع نوع الجهاز وإصدار النظام إلى تطبيق البريد الإلكتروني المثبت على جهازك لإرسالها بموافقتك لغرض الرد على استفسارك فقط.",
          ] },
          { title: "التتبع والإعلانات والتحليلات", items: [
            "لا يحتوي التطبيق على أي إعلانات، أو أدوات تتبع سلوكي، أو مكتبات تحليلات خارجية (Analytics SDKs).",
          ] },
          { title: "التحكم بالبيانات وحذفها", items: [
            "يمكنك تعديل أو حذف أي حدث داخل التطبيق في أي وقت، أو مسح جميع بيانات التطبيق بالكامل عبر إعدادات النظام في جهازك، كما يمكنك الاحتفاظ بنسخة احتياطية بصيغة JSON قبل الحذف.",
          ] },
        ],
        en: [
          { title: "Data Stored Locally on Your Device", items: [
            "<strong>Events &amp; Memories Log:</strong> Event titles, dates, times, and optional notes are stored locally inside the app's private Room database on your device only.",
            "<strong>App Preferences:</strong> Language, theme mode, notification toggle, and onboarding tour state are saved locally using Android DataStore, and may be encrypted and backed up to your personal Google Drive via Android Auto Backup if enabled in your device settings.",
            "<strong>Manual JSON Backup &amp; Restore:</strong> When exporting or restoring a JSON backup, Android's system file picker (Storage Access Framework) lets you select the destination or file directly without broad device storage permissions.",
          ] },
          { title: "PDF Export, Printing, and Sharing", items: [
            "<strong>Local On-Device Generation:</strong> When you export the full log, single event details, or a comparison result as a PDF, the file is generated locally inside the app's isolated cache directory, with previous temporary files cleaned automatically.",
            "<strong>User-Initiated Sharing &amp; Printing:</strong> Generated PDFs or formatted text are shared via Android's share sheet (using FileProvider with temporary read-only access) or printed via Android PrintManager strictly when triggered by your action.",
          ] },
          { title: "Device Permissions &amp; Background Scheduling", items: [
            "<strong>Notifications Permission (POST_NOTIFICATIONS):</strong> Requested on Android 13+ solely to deliver annual anniversary reminders for your saved events, and can be disabled anytime in app or system settings.",
            "<strong>Local Background Checks (WorkManager):</strong> Periodically checks your locally stored event dates in the background to trigger timely anniversary alerts without any internet connection.",
            "<strong>No Internet, Location, or Contacts Access:</strong> The app does not request internet, location, camera, or contacts permissions.",
          ] },
          { title: "Voluntary Support Messages", items: [
            "The app does not automatically collect your name or email address. If you choose to contact the developer via the “Contact Us” screen, the message you enter along with basic device model and OS version details are passed to your chosen email app solely to send your inquiry with your explicit action.",
          ] },
          { title: "Tracking, Ads, and Analytics", items: [
            "The app contains no third-party advertisements, behavioral trackers, or external analytics SDKs.",
          ] },
          { title: "Data Control &amp; Deletion", items: [
            "You may edit or delete any saved event inside the app at any time, or clear all app data directly through device system settings, and you may export a JSON backup beforehand.",
          ] },
        ],
      },
    },

    prayer: {
      date: { ar: "6 ديسمبر 2026", en: "December 6, 2026" },
      intro: {
        ar: "يحترم تطبيق <strong>مواقيت و تقويم (Prayer &amp; Calendar)</strong> خصوصية مستخدميه بشكل كامل. لا يتطلب التطبيق إنشاء حساب أو تسجيل دخول، ولا يقوم بجمع أو بيع أو تخزين بياناتك الشخصية أو إحداثيات موقعك على خوادم خارجية تابعة للمطور.",
        en: "<strong>Prayer &amp; Calendar</strong> respects user privacy completely. The app does not require account registration or sign-in, and does not collect, sell, or store personal data or location history on developer-owned external servers.",
      },
      sections: {
        ar: [
          { title: "البيانات التي يعالجها التطبيق", items: [
            "<strong>التخزين المحلي والنسخ الاحتياطي للنظام:</strong> تُحفظ إعدادات التطبيق (مثل المدينة المختارة، ومواقيت الصلاة المخزنة مؤقتاً للعمل دون اتصال، وتفضيلات التنبيهات، وفرق التاريخ الهجري، واللغة والمظهر) محلياً داخل مساحة التخزين الخاصة بالتطبيق على جهازك، وقد تُنسخ احتياطياً بشكل مشفّر إلى حساب Google Drive الخاص بالمستخدم عبر ميزة النسخ الاحتياطي التلقائي في نظام أندرويد (Android Auto Backup) إذا كانت مفعّلة في جهازك.",
            "<strong>المراسلة الطوعية للدعم الفني:</strong> لا يجمع التطبيق الاسم أو البريد الإلكتروني أو رقم الهاتف تلقائياً. وعند اختيار المستخدم التواصل مع المطور عبر شاشة «تواصل معنا»، تُمرَّر البيانات التي يكتبها طوعاً مع نوع الجهاز وإصدار النظام إلى تطبيق البريد الإلكتروني المثبت على جهازه لإرسالها بموافقته لغرض الرد على استفساره فقط.",
          ] },
          { title: "الموقع الجغرافي والخدمات السحابية المشفّرة (HTTPS)", items: [
            "<strong>الاستخدام أثناء فتح التطبيق فقط (Foreground Only):</strong> يطلب التطبيق إذن الموقع الجغرافي التقريبي أو الدقيق فقط أثناء استخدام التطبيق، وذلك لغرض حساب أوقات الصلاة بدقة حسب مدينتك، وتحديد اتجاه القبلة، وعرض حالة الطقس المحلية.",
            "<strong>عدم الوصول في الخلفية:</strong> لا يصل التطبيق إلى موقعك الجغرافي في الخلفية إطلاقاً.",
            "<strong>الاستعلامات الفورية عبر HTTPS:</strong> عند تحديث المواقيت أو الطقس أو اسم المدينة والحي، يرسل التطبيق إحداثيات الموقع أو اسم المدينة عبر اتصال مشفّر (HTTPS) إلى مزودي الخدمة المختصين (مثل واجهة AlAdhan لمواقيت الصلاة، وخدمة الطقس، وخدمة الترميز الجغرافي OpenStreetMap Nominatim وخدمة ترميز النظام) لإرجاع النتيجة الفورية فقط دون تخزين سجل موقعك على أي خوادم خارجية.",
          ] },
          { title: "الأذونات وحساسات الجهاز", items: [
            "<strong>الإشعارات والمنبهات الدقيقة (Notifications &amp; Exact Alarms):</strong> تُستخدم حصراً لإرسال تنبيهات الأذان والصلوات والأذكار والمناسبات الدينية والفلكية في أوقاتها المحددة بناءً على إعدادات المستخدم.",
            "<strong>حساسات التوجيه والبوصلة والضغط الجوي:</strong> تُستخدم محلياً داخل الجهاز لتوجيه بوصلة القبلة وحساب الارتفاع عن سطح البحر دون تسجيل أو إرسال أي بيانات.",
          ] },
          { title: "التتبع والإعلانات والتحليلات", items: [
            "لا يحتوي التطبيق على إعلانات طرف ثالث أو أدوات تتبع سلوكي أو تحليلات خارجية تجمع بيانات المستخدم.",
          ] },
          { title: "التحكم بالبيانات وحذفها", items: [
            "يمكن للمستخدم رفض إذن الموقع الجغرافي واستخدام التطبيق باختيار المدينة يدوياً، كما يمكنه تعديل أو إلغاء جميع الأذونات أو مسح بيانات التطبيق بالكامل في أي وقت من إعدادات النظام في جهازك.",
          ] },
        ],
        en: [
          { title: "Data Handled by the App", items: [
            "<strong>Local Storage &amp; System Backup:</strong> App preferences (selected city, cached offline prayer timings, notification settings, Hijri day offset, language, and theme preferences) are stored locally within the app's private storage on your device, and may be encrypted and backed up to your personal Google Drive via Android Auto Backup if enabled on your device.",
            "<strong>Voluntary Support Messages:</strong> The app does not automatically collect names, email addresses, or phone numbers. If you choose to contact the developer via the “Contact Us” screen, the message you enter along with basic device model and OS version details are passed to your chosen email client solely to send your inquiry with your explicit action.",
          ] },
          { title: "Location Access &amp; Encrypted HTTPS Queries", items: [
            "<strong>Foreground Use Only:</strong> The app requests approximate or precise location permission strictly while in use to calculate accurate prayer times for your city, determine the Qibla direction, and display local weather conditions.",
            "<strong>No Background Location:</strong> The app never accesses your location in the background.",
            "<strong>Real-Time HTTPS Requests:</strong> When fetching prayer times, local weather, or reverse-geocoded city/district names, coordinates or city names are transmitted over encrypted HTTPS to dedicated service endpoints (such as the AlAdhan API, a weather API, Android Geocoder, and OpenStreetMap Nominatim) solely for immediate lookup, without storing user location logs on external servers.",
          ] },
          { title: "Device Permissions &amp; Sensors", items: [
            "<strong>Notifications &amp; Exact Alarms:</strong> Used exclusively to deliver scheduled Adhan, prayer, Adhkar, Islamic occasion, and astronomical alerts configured by the user.",
            "<strong>Orientation, Compass &amp; Barometer Sensors:</strong> Processed locally on the device to power the Qibla compass and altitude reading without recording or transmitting sensor data.",
          ] },
          { title: "Tracking, Ads, and Analytics", items: [
            "The app contains no third-party advertisements, behavioral trackers, or external analytics SDKs.",
          ] },
          { title: "Data Control &amp; Deletion", items: [
            "Users may decline location permission and use the app with manual city selection, revoke any permission at any time, or clear all app data directly through device system settings.",
          ] },
        ],
      },
    },
  };

  const PRIVACY_TEXT = {
    ar: {
      title: (name) => `سياسة الخصوصية — ${name}`,
      meta: (date, pkg) => `آخر تحديث: ${date} | المطور: ZAID BIN SAEED | المعرّف: ${pkg}`,
      contact: "التواصل",
      contactBody: "لأي استفسار يتعلق بسياسة الخصوصية أو التطبيق، يمكنك التواصل مع المطور <strong>ZAID BIN SAEED</strong> عبر البريد الإلكتروني أو زيارة الموقع الرسمي وصفحة التطبيق أدناه.",
      website: "الموقع الرسمي",
      back: "العودة إلى صفحة التطبيق",
    },
    en: {
      title: (name) => `Privacy Policy — ${name}`,
      meta: (date, pkg) => `Last Updated: ${date} | Developer: ZAID BIN SAEED | Package: ${pkg}`,
      contact: "Contact",
      contactBody: "For privacy or app-related inquiries, contact developer <strong>ZAID BIN SAEED</strong> via email or visit the official website and app page below.",
      website: "Official Website",
      back: "Back to App Page",
    },
  };

  function renderPrivacyPage(appKey, lang) {
    const el = byId("privacy-content");
    if (!el) return;
    const app = APPS[appKey];
    const p = PRIVACY[appKey];
    const t = pick(PRIVACY_TEXT, lang);
    const name = pick(app.name, lang);
    const heading = t.title(esc(name));
    document.title = t.title(name);

    const sections = pick(p.sections, lang);
    const sectionsHtml = sections
      .map((s, i) => `<h2>${i + 1}. ${s.title}</h2><ul>${s.items.map((item) => `<li>${item}</li>`).join("")}</ul>`)
      .join("");
    const hook = p.hookAttrs
      ? { name: ` data-app-name="${app.slug}"`, tag: ` data-app-tagline="${app.slug}"` }
      : { name: "", tag: "" };

    el.innerHTML = `
      <div class="hero-banner">
        <img src="${app.banner}" onerror="this.onerror=null;this.src='../banner.jpg';" alt="${esc(bannerAlt(name, lang))}" class="hero-banner-img">
        <div class="hero-banner-content">
          <div class="hero-brand-title"${hook.name}>${esc(name)}</div>
          <p class="hero-subtitle"${hook.tag}>${pick(app.subtitle, lang)}</p>
        </div>
      </div>
      <h1>${heading}</h1>
      <p class="meta">${t.meta(pick(p.date, lang), app.pkg)}</p>
      <p>${pick(p.intro, lang)}</p>
      ${sectionsHtml}
      <h2>${sections.length + 1}. ${t.contact}</h2>
      <p>${t.contactBody}</p>
      <div class="policy-contact">
        <a class="policy-contact-email" href="mailto:${CONTACT_EMAIL}">${policySvg("mail")}<span dir="ltr">${CONTACT_EMAIL}</span></a>
        <div class="policy-contact-actions">
          <a href="${SITE_URL}/${app.slug}/index.html">${policySvg("smartphone")}<span>${t.back}</span></a>
          <a href="${SITE_URL}/">${policySvg("globe")}<span>${t.website}</span></a>
        </div>
      </div>
    `;
  }

  /* -------------------------------------------------------------------
     App handlers (landing page + privacy page share the same handler)
     ------------------------------------------------------------------- */
  Object.keys(INDEX).forEach((appKey) => {
    const handlerKey = { prayer: "prayerTimes", traveler: "travelerDiary", shopping: "shoppingCalculator", time: "timeCounter" }[appKey];
    window.registerSiteTranslationHandler(handlerKey, function (lang) {
      renderAppPage(appKey, lang);
      renderPrivacyPage(appKey, lang);
    });
  });

  /* -------------------------------------------------------------------
     Terms of Service (/terms.html)
     ------------------------------------------------------------------- */
  const TERMS = {
    ar: {
      pageTitle: "بنود الخدمة | ZAID BIN SAEED",
      banner: { title: 'تطوير <span class="accent-word">التطبيقات</span> الاحترافية', subtitle: "إبداع • أداء • خصوصية" },
      title: "بنود الخدمة",
      updated: "آخر تحديث: 18 ديسمبر 2026 | المطور والجهة المالكة: ZAID BIN SAEED",
      titles: [
        "1. نطاق الترخيص",
        "2. المشتريات والاسترداد",
        "3. البيانات المحلية والنسخ الاحتياطي",
        "4. إخلاء المسؤولية التقنية",
        "5. تحديد المسؤولية والتحديثات",
        "6. القانون الواجب التطبيق",
        "7. التواصل",
      ],
      scope: "يمنحك المطور ترخيصاً شخصياً محدوداً وغير حصري وغير قابل للتحويل لتنزيل التطبيقات واستخدامها على جهاز مؤهل تملكه أو تديره وفق هذه الشروط وأنظمة المتجر المعني. يحتفظ المطور بكامل حقوق الملكية الفكرية والعلامات والتصاميم والمحتوى البرمجي.",
      purchases: "هذا الموقع تعريفي فقط ولا يتم الشراء أو الدفع من خلاله؛ تُشترى التطبيقات وتُحمَّل حصراً عبر متاجر التطبيقات الرسمية المعتمدة. إن كان التطبيق مدفوعاً أو متاحاً عبر اشتراك أو شراء داخلي، تتم جميع عمليات الشراء والدفع والاشتراك والاسترداد حصراً عبر متجر التطبيقات الرسمي الذي تم التنزيل منه، مثل Google Play أو Huawei AppGallery، وتخضع لسياسات وشروط ذلك المتجر.",
      data: "تحفظ التطبيقات بياناتها محلياً على جهاز المستخدم عند توفرها، ويتحمل المستخدم مسؤولية إنشاء النسخ الاحتياطية وحفظها (بصيغة JSON أو ZIP حسب التطبيق). لا يتحمل المطور مسؤولية فقدان أو تلف البيانات بسبب تلف الجهاز أو حذف التطبيق أو مسح بياناته أو تعطل النسخ الاحتياطي.",
      techItems: [
        "<strong>مواقيت الصلاة والقبلة والطقس:</strong> تعتمد أوقات الصلاة واتجاه القبلة على الحسابات الفلكية المعتمدة وإعدادات الموقع ومعايرة بوصلة الجهاز، ويُنصح المستخدم بالتحقق منها عند الحاجة. كما قد تتوقف خدمات المواقيت والطقس والترميز الجغرافي الخارجية أو تتفاوت في الدقة بسبب انقطاع مزودي الخدمة، ولا يتحمل المطور مسؤولية ذلك. تُرسل الإحداثيات أو اسم المدينة عبر HTTPS لأغراض النتيجة الفورية فقط ولا تُخزَّن على خوادم المطور.",
        "<strong>المواقع الجغرافية وGPS:</strong> تعتمد دقة الإحداثيات والمواقع الجغرافية في التطبيقات التي تدعمها على نظام التشغيل وحساس GPS في جهاز المستخدم، وقد تتأثر بالظروف البيئية أو إعدادات الجهاز أو توفر الخدمة.",
        "<strong>الأدوات الحسابية والتنظيمية:</strong> النتائج والمعلومات الحسابية والتنظيمية والمالية مقدمة لأغراض المساعدة الشخصية فقط، ولا تُعد استشارة مالية أو قانونية أو شرعية أو مهنية ملزمة.",
      ],
      liability: "تُقدَّم التطبيقات «كما هي» ودون ضمانات صريحة أو ضمنية. لا يضمن المطور أن تعمل التطبيقات دون انقطاع أو أن تكون جميع النتائج خالية من الأخطاء. لا يحد هذا البند الحقوق الإلزامية للمستهلك بموجب الأنظمة المعمول بها.",
      law: "تخضع هذه الشروط للأنظمة المعمول بها في المملكة العربية السعودية، مع مراعاة حقوق المستهلك الإلزامية في بلد المستخدم. يجوز للمطور تحديث التطبيقات أو تعديل هذه الشروط، وسيظهر تاريخ آخر تحديث في هذه الصفحة.",
      contactBody: "لأي استفسار يتعلق ببنود الخدمة أو التطبيقات، يمكنك التواصل مع المطور <strong>ZAID BIN SAEED</strong> عبر أيقونة البريد أو حسابات التواصل الاجتماعي أسفل الصفحة، أو العودة إلى الموقع الرسمي.",
      backHome: "العودة إلى الموقع",
    },
    en: {
      pageTitle: "Terms of Service | ZAID BIN SAEED",
      banner: { title: 'Professional <span class="accent-word">App</span> Development', subtitle: "Creativity • Performance • Privacy" },
      title: "Terms of Service",
      updated: "Last updated: December 18, 2026 | Developer and owner: ZAID BIN SAEED",
      titles: [
        "1. License Scope",
        "2. Purchases and Refunds",
        "3. Local Data and Backups",
        "4. Technical Disclaimer",
        "5. Limitation of Liability and Updates",
        "6. Applicable Law",
        "7. Contact",
      ],
      scope: "The developer grants you a limited, personal, non-exclusive, non-transferable license to download and use the apps on an eligible device you own or control, subject to these terms and the rules of the relevant app store. The developer retains all intellectual property rights.",
      purchases: "This website is for informational purposes only and does not process any purchases or payments. All apps are purchased and downloaded exclusively through official app stores. If the app offers paid features, subscriptions, or purchases, all buying, payment, subscription, and refund transactions are processed exclusively through the official app store from which the app was downloaded, such as Google Play or Huawei AppGallery, and are subject to that store's policies.",
      data: "The apps store applicable data locally on the user's device. The user is responsible for creating and keeping backups (JSON or ZIP depending on the app). The developer is not responsible for lost or damaged data caused by device failure, app deletion, data clearing, or backup failure.",
      techItems: [
        "<strong>Prayer Times, Qibla &amp; Weather:</strong> Prayer times and Qibla direction depend on approved astronomical calculations, location settings, and device compass calibration. Users should verify them when necessary. External prayer-time, weather, and geocoding services may experience outages or accuracy differences; the developer is not responsible for such interruptions or differences. Location coordinates or city names are sent via HTTPS for immediate results only and are not stored on developer servers.",
        "<strong>Locations &amp; GPS:</strong> Location accuracy in supported apps depends on the operating system and GPS sensor of the user's device and may vary due to environmental conditions, device settings, or service availability.",
        "<strong>Calculation &amp; Organization Tools:</strong> Calculation, organizational, and financial results are provided for personal assistance only and do not constitute binding financial, legal, religious, or professional advice.",
      ],
      liability: "The apps are provided “as is”, without express or implied warranties. The developer does not guarantee uninterrupted operation or error-free results. This does not limit mandatory consumer rights under applicable law.",
      law: "These terms are governed by the laws of Saudi Arabia, while mandatory consumer rights in the user's country remain respected. The developer may update the apps or these terms; the last-updated date will appear on this page.",
      contactBody: "For any inquiries regarding these terms or the apps, you can contact the developer <strong>ZAID BIN SAEED</strong> using the email or social media icons at the bottom of the page, or return to the official website.",
      backHome: "Back to Website",
    },
  };

  window.registerSiteTranslationHandler("terms", function (lang) {
    const t = pick(TERMS, lang);
    document.title = t.pageTitle;
    const siteBanner = byId("site-banner");
    if (siteBanner) {
      siteBanner.setAttribute("alt", lang === "en" ? "Developer Banner — ZAID BIN SAEED" : "بنر المطور زيد بن سعيد");
    }
    setHtml("hero-banner-title", t.banner.title);
    setText("hero-banner-subtitle", t.banner.subtitle);
    setText("terms-title", t.title);
    setText("terms-updated", t.updated);
    t.titles.forEach((title, i) => setText(`tsec${i + 1}-title`, title));
    setText("tsec1-body", t.scope);
    setText("tsec2-body", t.purchases);
    setText("tsec3-body", t.data);
    setHtml("tsec4-list", t.techItems.map((item) => `<li>${item}</li>`).join(""));
    setText("tsec5-body", t.liability);
    setText("tsec6-body", t.law);
    setHtml("tsec7-body", t.contactBody);
    setText("terms-back-home-text", t.backHome);
  });

  /* -------------------------------------------------------------------
     Home page
     ------------------------------------------------------------------- */
  const chips = (list, cls) => list.map((x) => `<span class="${cls}">${x}</span>`).join("");

  const HOME = {
    ar: {
      pageTitle: "ZAID BIN SAEED | تطوير التطبيقات الاحترافية",
      heroTitle: 'تطوير <span class="accent-word">التطبيقات</span> الاحترافية',
      heroSubtitle: "إبداع • أداء • خصوصية",
      heroDesc: "أهلاً بك في الصفحة الرسمية للمطور <strong>زيد بن سعيد</strong><br>نعمل هنا على بناء تطبيقات عملية وسريعة للجوال وسطح المكتب، تعمل بكفاءة وخصوصية تامة دون الحاجة إلى اتصال بالإنترنت أو جمع بيانات المستخدمين.",
      appsHeading: "التطبيقات",
      appsCount: "4 تطبيقات",
      trust: ["دفع مرة واحدة (بدون اشتراكات)", "بدون إنترنت 100%", "بدون إعلانات أو تتبع", "واجهة عربي / English", "جوال، سطح مكتب وتلفاز"],
      platform: "جوال وسطح مكتب",
      mostVisited: "الأكثر زيارة",
      btnApp: "صفحة التطبيق",
      apps: [
        { category: "توقيت وتقويم", desc: "مواقيت دقيقة وتقويم هجري وودجت وتنبيهات بدون تعقيد.", tags: ["مواقيت الصلاة", "التقويم الهجري"] },
        { category: "تسوق وفواتير", desc: "حاسبة لمقارنة الأسعار والوحدات وإدارة الفواتير مع تقارير PDF.", tags: ["مقارنة الأسعار", "نسخ احتياطي JSON"] },
        { category: "سفر وتوثيق", desc: "توثيق الرحلات والذكريات والصور محلياً بخصوصية وبدون إنترنت.", tags: ["تقارير PDF", "نسخ ZIP", "خرائط GPS"] },
        { category: "مناسبات ومواعيد", desc: "عدّادات للمناسبات والمواعيد مع ودجت للشاشة وتنبيهات مسبقة.", tags: ["حساب التواريخ", "تقارير PDF", "ودجت وتصنيفات"] },
      ],
    },
    en: {
      pageTitle: "ZAID BIN SAEED | Professional App Development",
      heroTitle: 'Professional <span class="accent-word">App</span> Development',
      heroSubtitle: "Creativity • Performance • Privacy",
      heroDesc: "Welcome to the official developer portfolio of <strong>ZAID BIN SAEED</strong><br>Focused on building practical, fast mobile and desktop apps that run efficiently with complete privacy—offline-first and with zero user data collection.",
      appsHeading: "Applications",
      appsCount: "4 Apps",
      trust: ["One-Time Purchase (No Subscriptions)", "100% Offline", "No Ads or Tracking", "Arabic & English UI", "Mobile, Desktop & TV"],
      platform: "Mobile & Desktop",
      mostVisited: "Most Visited",
      btnApp: "App Page",
      apps: [
        { category: "Prayer & Calendar", desc: "Accurate prayer times, Hijri calendar, widgets, and alerts.", tags: ["Prayer Times", "Hijri Calendar"] },
        { category: "Shopping & Bills", desc: "Compare prices and units, manage bills, and export PDF reports.", tags: ["Price Comparison", "JSON Backup"] },
        { category: "Travel & Journal", desc: "Document trips, memories, and photos offline with full privacy.", tags: ["PDF Reports", "ZIP Backup", "GPS Maps"] },
        { category: "Events & Countdowns", desc: "Countdowns and count-ups for events with widgets and reminders.", tags: ["Date Counter", "PDF Reports", "Widget &amp; Categories"] },
      ],
    },
  };
  const HOME_APP_ORDER = ["prayer", "shopping", "traveler", "time"];

  window.registerSiteTranslationHandler("home", function (lang) {
    const t = pick(HOME, lang);
    document.title = t.pageTitle;
    const siteBanner = byId("site-banner");
    if (siteBanner) {
      siteBanner.setAttribute("alt", lang === "en" ? "Developer Banner — ZAID BIN SAEED" : "بنر المطور زيد بن سعيد");
    }
    setHtml("hero-title", t.heroTitle);
    setText("hero-subtitle", t.heroSubtitle);
    setHtml("hero-desc", t.heroDesc);
    setText("apps-heading", t.appsHeading);
    setText("apps-count-pill", t.appsCount);
    if (Array.isArray(t.trust)) {
      t.trust.forEach((label, idx) => {
        const html = esc(label).replace(/\s*(\([^)]+\))/, ' <span class="trust-extra">$1</span>');
        const nodes = document.querySelectorAll('[data-trust-index="' + (idx + 1) + '"]');
        if (nodes.length) {
          nodes.forEach((el) => {
            el.innerHTML = html;
          });
        } else {
          setHtml("trust-item-" + (idx + 1), html);
        }
      });
    }

    HOME_APP_ORDER.forEach((appKey, i) => {
      const n = i + 1;
      const suffix = n === 1 ? "" : "-" + n; // the first card has no suffix in its IDs
      const app = t.apps[i];
      const appName = pick(APPS[appKey].name, lang);
      const titleEl = byId("app-title-" + n);
      const cardEl = titleEl && titleEl.closest(".app-item");
      const iconEl = cardEl && cardEl.querySelector(".app-icon");
      if (iconEl) {
        iconEl.setAttribute("alt", lang === "en" ? `${appName} Icon` : `أيقونة تطبيق ${appName}`);
      }
      setText("app-title-" + n, appName);
      setText("badge-platform-" + n, t.platform);
      setText("badge-mode-" + n, app.category);
      setText("app-desc-" + n, app.desc);
      setHtml("app-tags-" + n, chips(app.tags, "mini-tag"));
      setText("btn-app-page" + suffix, t.btnApp);
      setText("btn-privacy-page" + suffix, pick(SHARED.privacyBtn, lang));
      setText("play-btn-text-home" + suffix, "Google Play");
    });

    const isEn = lang === "en";
    setText("app-title-zaidtv", "ZAID TV");
    const zaidtvDescEl = byId("app-desc-zaidtv");
    if (zaidtvDescEl) {
      zaidtvDescEl.innerHTML = isEn
        ? '<span class="wide-desc-lead">Home Launcher • Prayer Times • Seasons &amp; Stars</span><span class="wide-desc-sub">A complete experience crafted for <bdi>Android TV</bdi> &amp; <bdi>Google TV</bdi></span>'
        : '<span class="wide-desc-lead">واجهة رئيسية • مواقيت الصلاة والأذان • الطوالع والفصول</span><span class="wide-desc-sub">تجربة متكاملة ومصممة لشاشات <bdi>Android TV</bdi> و <bdi>Google TV</bdi></span>';
    }
    setText("badge-version-zaidtv", isEn ? "Version 1.0.6" : "الإصدار 1.0.6");
    setText("badge-lang-zaidtv", isEn ? "Arabic / English" : "عربي / English");
    setText("badge-free-zaidtv", isEn ? "Free · No Ads" : "مجاني · بدون إعلانات");
    setText("downloads-label-zaidtv", isEn ? "Downloads:" : "عدد التحميلات:");
    if (typeof window.updateHomeZaidTvDownloads === "function") {
      window.updateHomeZaidTvDownloads();
    }
    setText("btn-app-page-zaidtv", t.btnApp);
    setText("btn-apk-text-zaidtv", isEn ? "Download APK" : "تحميل APK المباشر");
    setText("zaidtv-downloader-label", isEn ? "Downloader:" : "كود Downloader:");
    const zaidtvBtn = byId("btn-apk-home-zaidtv");
    if (zaidtvBtn) {
      zaidtvBtn.setAttribute("title", isEn ? "Download Direct APK" : "تحميل ملف APK المباشر");
    }

    const mostVisitedCard = document.querySelector('#apps-grid .app-item[data-most-visited="true"]');
    if (mostVisitedCard) {
      let mvBadge = mostVisitedCard.querySelector("[data-most-visited-badge]");
      if (!mvBadge) {
        const existingBadge = document.querySelector("#apps-grid [data-most-visited-badge]");
        if (existingBadge) {
          mvBadge = existingBadge;
        } else {
          mvBadge = document.createElement("span");
          mvBadge.className = "badge-most-visited";
          mvBadge.setAttribute("data-most-visited-badge", "");
          mvBadge.innerHTML = '<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg><span data-most-visited-text></span>';
        }
        mostVisitedCard.insertBefore(mvBadge, mostVisitedCard.firstChild);
      } else if (mvBadge.parentElement !== mostVisitedCard) {
        mostVisitedCard.insertBefore(mvBadge, mostVisitedCard.firstChild);
      }
      if (mvBadge) {
        const mvText = mvBadge.querySelector("[data-most-visited-text]");
        if (mvText) mvText.textContent = t.mostVisited;
      }
    }
  });

  /* -------------------------------------------------------------------
     FAQ page (/faq.html)
     ------------------------------------------------------------------- */
  const FAQ = {
    ar: {
      pageTitle: "الأسئلة الشائعة | ZAID BIN SAEED",
      banner: { title: 'تطوير <span class="accent-word">التطبيقات</span> الاحترافية', subtitle: "إبداع • أداء • خصوصية" },
      title: "الأسئلة الشائعة",
      subtitle: "إجابات سريعة على أكثر الاستفسارات شيوعاً حول تطبيقات زيد بن سعيد",
      heading: "الأسئلة الشائعة",
      count: "8 أسئلة",
      backHome: "العودة إلى الموقع",
      items: [
        ["هل التطبيقات باشتراك شهري أم دفع مرة واحدة؟", "دفع مرة واحدة فقط عند الشراء؛ لا توجد اشتراكات شهرية أو رسوم متجددة، وتحصل على التحديثات المستقبلية لنفس التطبيق مجاناً."],
        ["هل تعمل التطبيقات بدون إنترنت وهل تجمع بياناتي؟", "نعم، تعمل التطبيقات محلياً بدون إنترنت وتحفظ بياناتك على جهازك فقط، بدون إعلانات أو تتبع أو خوادم خارجية."],
        ["كيف أنقل بياناتي إذا غيّرت جهازي؟", "تتضمن التطبيقات خيار النسخ الاحتياطي والاستعادة المحلية (JSON أو ZIP حسب التطبيق) لحفظ بياناتك واستعادتها في أي وقت على جهازك الجديد."],
        ["أين يمكنني تحميل التطبيقات؟", "هذا الموقع تعريفي فقط ولا يتم الشراء أو الدفع من خلاله؛ تتوفر التطبيقات للشراء والتحميل حصراً عبر متاجر التطبيقات الرسمية المعتمدة، وتظهر روابط المتاجر المتاحة مباشرة داخل بطاقة وصفحة كل تطبيق، مع إمكانية إضافة متاجر أخرى مستقبلاً."],
        ["هل تدعم التطبيقات اللغتين العربية والإنجليزية؟", "نعم، جميع التطبيقات تدعم اللغتين العربية والإنجليزية بشكل كامل مع انعكاس تلقائي لاتجاه الواجهة (RTL / LTR)."],
        ["هل أحتاج إلى إنشاء حساب أو تسجيل دخول؟", "لا، لا تتطلب التطبيقات إنشاء حساب أو تسجيل دخول؛ يمكنك البدء باستخدامها مباشرة بعد التثبيت."],
        ["هل تتوفر تحديثات وإصلاحات للتطبيقات بعد الشراء؟", "نعم، تصدر تحديثات وتحسينات دورية لمعالجة الملاحظات وإضافة تحسينات عملية دون أي تكلفة إضافية."],
        ["كيف يمكنني التواصل للدعم الفني أو إرسال اقتراح؟", "يمكنك التواصل مباشرة عبر البريد الإلكتروني أو الحسابات الرسمية الموضحة في تذييل الموقع، وسيتم الرد عليك في أقرب وقت ممكن."],
      ],
    },
    en: {
      pageTitle: "Frequently Asked Questions | ZAID BIN SAEED",
      banner: { title: 'Professional <span class="accent-word">App</span> Development', subtitle: "Creativity • Performance • Privacy" },
      title: "Frequently Asked Questions",
      subtitle: "Quick answers to the most common questions about ZAID BIN SAEED apps",
      heading: "Frequently Asked Questions",
      count: "8 Questions",
      backHome: "Back to Website",
      items: [
        ["Are the apps a subscription or a one-time payment?", "It is a one-time payment only; no monthly subscriptions or recurring fees, and future updates for the same app are included."],
        ["Do the apps work offline and collect my data?", "Yes, the apps work offline and store your data locally on your device only, with no ads, tracking, or external servers."],
        ["How do I transfer my data to a new device?", "The apps include local backup and restore (JSON or ZIP depending on the app) so you can back up and restore your data on your new device anytime."],
        ["Where can I download the apps?", "This website is for informational purposes only and does not process purchases or payments; apps are purchased and downloaded exclusively through official app stores. Available store links are displayed directly on each app's card and page, with additional stores added as they launch."],
        ["Do the apps support both Arabic and English?", "Yes, all apps fully support both Arabic and English with automatic layout direction switching (RTL / LTR)."],
        ["Do I need to create an account or sign in?", "No, the apps do not require creating an account or signing in; you can start using them right after installation."],
        ["Are updates and fixes provided after purchase?", "Yes, periodic updates and improvements are released to address feedback and enhance performance at no extra cost."],
        ["How can I contact support or send a suggestion?", "You can reach out directly via the email address or official social accounts listed in the website footer, and we will respond as soon as possible."],
      ],
    },
  };

  window.registerSiteTranslationHandler("faq", function (lang) {
    const d = pick(FAQ, lang);
    document.title = d.pageTitle;
    const siteBanner = byId("site-banner");
    if (siteBanner) {
      siteBanner.setAttribute("alt", lang === "en" ? "Developer Banner — ZAID BIN SAEED" : "بنر المطور زيد بن سعيد");
    }
    setHtml("hero-banner-title", d.banner.title);
    setText("hero-banner-subtitle", d.banner.subtitle);
    setText("faq-title", d.title);
    setText("faq-subtitle", d.subtitle);
    setText("faq-heading", d.heading);
    setText("faq-count-pill", d.count);
    setText("faq-back-home-text", d.backHome);
    const faqList = byId("faq-list");
    if (faqList && Array.isArray(d.items)) {
      const faqItems = faqList.querySelectorAll(".faq-item");
      d.items.forEach((pair, idx) => {
        const item = faqItems[idx];
        if (!item) return;
        const qEl = item.querySelector(".faq-q-text");
        const aEl = item.querySelector(".faq-answer p");
        if (qEl) qEl.textContent = pair[0];
        if (aEl) aEl.textContent = pair[1];
      });
    }
  });

  /* -------------------------------------------------------------------
     Legal page (/privacy.html)
     ------------------------------------------------------------------- */
  const LEGAL = {
    ar: {
      pageTitle: "سياسة الخصوصية وإخلاء المسؤولية | ZAID BIN SAEED",
      banner: { title: 'تطوير <span class="accent-word">التطبيقات</span> الاحترافية', subtitle: "إبداع • أداء • خصوصية" },
      title: "سياسة الخصوصية وإخلاء المسؤولية",
      updated: "آخر تحديث: 9 ديسمبر 2026 — ZAID BIN SAEED",
      sections: [
        ["1. جمع البيانات والخصوصية", "نحترم خصوصيتك بالكامل. يتم تخزين بياناتك في تطبيقاتنا محلياً على جهازك ما لم تختر أنت إنشاء نسخة احتياطية أو مشاركتها بنفسك. لا نقوم ببيع أو تأجير بيانات المستخدمين لأي طرف ثالث."],
        ["2. لغة الموقع ولغة التطبيقات", "اختيار اللغة في هذا الموقع يتحكم في عرض صفحات الموقع والتعريف بالتطبيقات فقط، ولا يغيّر إعدادات اللغة داخل التطبيق المثبت على جهازك، حيث تُدار لغة التطبيق من داخل التطبيق أو من إعدادات النظام."],
        ["3. إخلاء المسؤولية والأدوات الحسابية", "تُقدَّم التطبيقات والأدوات والمعلومات المعروضة في هذا الموقع «كما هي» لأغراض مساعدة وتنظيمية وتثقيفية، ولا تُعد استشارة قانونية أو مالية أو طبية أو شرعية ملزمة. يتحمل المستخدم مسؤولية التحقق من النتائج والبيانات قبل الاعتماد عليها في أي قرار."],
        ["4. الإحصاءات والروابط الخارجية", "قد يستخدم الموقع إحصاءات زيارة عامة ومجهولة الهوية لتحسين الأداء، كما قد يحتوي على روابط خارجية مثل Google Play أو Huawei AppGallery، وتخضع تلك المنصات لسياسات الخصوصية الخاصة بها."],
        ["5. التواصل", "لأي استفسار يتعلق بسياسة الخصوصية أو التطبيقات، يمكنك التواصل مع المطور <strong>ZAID BIN SAEED</strong> عبر أيقونة البريد أو حسابات التواصل الاجتماعي أسفل الصفحة، أو العودة إلى الصفحة الرئيسية."],
      ],
      backHome: "العودة إلى الموقع",
    },
    en: {
      pageTitle: "Privacy Policy & Disclaimer | ZAID BIN SAEED",
      banner: { title: 'Professional <span class="accent-word">App</span> Development', subtitle: "Creativity • Performance • Privacy" },
      title: "Privacy Policy & Disclaimer",
      updated: "Last updated: December 9, 2026 — ZAID BIN SAEED",
      sections: [
        ["1. Data & Privacy", "We respect your privacy. Data created in our apps stays locally on your device unless you explicitly export a backup or share it yourself. User data is never sold or rented to third parties."],
        ["2. Website Language vs. In-App Language", "Selecting a language on this website only changes how the website and app descriptions are displayed. It does not change the language settings inside any installed app on your device, which are managed from within the app or the system settings."],
        ["3. Disclaimer & Calculation Tools", "Apps, tools, and information on this site are provided “as is” for helpful, organizational, and informational purposes and do not constitute binding legal, financial, medical, or religious advice. Users are responsible for verifying results and data before relying on them for any decision."],
        ["4. Analytics & External Links", "This site may use aggregate, anonymous visitor metrics to improve reliability and may link to external platforms such as Google Play or Huawei AppGallery, which are governed by their own privacy policies."],
        ["5. Contact", "For any inquiries regarding this privacy policy or the apps, you can contact the developer <strong>ZAID BIN SAEED</strong> using the email or social media icons at the bottom of the page, or return to the homepage."],
      ],
      backHome: "Back to Website",
    },
  };

  window.registerSiteTranslationHandler("legal", function (lang) {
    const d = pick(LEGAL, lang);
    document.title = d.pageTitle;
    const siteBanner = byId("site-banner");
    if (siteBanner) {
      siteBanner.setAttribute("alt", lang === "en" ? "Developer Banner — ZAID BIN SAEED" : "بنر المطور زيد بن سعيد");
    }
    setHtml("hero-banner-title", d.banner.title);
    setText("hero-banner-subtitle", d.banner.subtitle);
    setText("legal-title", d.title);
    setText("legal-updated", d.updated);
    d.sections.forEach((s, i) => {
      setText(`sec${i + 1}-title`, s[0]);
      setHtml(`sec${i + 1}-body`, s[1]);
    });
    setText("legal-back-home-text", d.backHome);
  });

  /* -------------------------------------------------------------------
     Updates archive page (/updates.html)
     ------------------------------------------------------------------- */
  const UPDATES = {
    ar: {
      pageTitle: "سجل التنبيهات والتحديثات | ZAID BIN SAEED",
      banner: { title: 'تطوير <span class="accent-word">التطبيقات</span> الاحترافية', subtitle: "إبداع • أداء • خصوصية" },
      title: "سجل التنبيهات والتحديثات",
      subtitle: "آخر الأخبار وإطلاقات التطبيقات الجديدة وتحديثات المتاجر",
      heading: "جميع التنبيهات",
      backHome: "العودة إلى الموقع",
    },
    en: {
      pageTitle: "Updates & Notifications Archive | ZAID BIN SAEED",
      banner: { title: 'Professional <span class="accent-word">App</span> Development', subtitle: "Creativity • Performance • Privacy" },
      title: "Updates & Notifications",
      subtitle: "Latest news, new app launches, and official store releases",
      heading: "All Updates",
      backHome: "Back to Website",
    },
  };

  window.registerSiteTranslationHandler("updates", function (lang) {
    const d = pick(UPDATES, lang);
    document.title = d.pageTitle;
    const siteBanner = byId("site-banner");
    if (siteBanner) {
      siteBanner.setAttribute("alt", lang === "en" ? "Developer Banner — ZAID BIN SAEED" : "بنر المطور زيد بن سعيد");
    }
    setHtml("hero-banner-title", d.banner.title);
    setText("hero-banner-subtitle", d.banner.subtitle);
    setText("updates-title", d.title);
    setText("updates-subtitle", d.subtitle);
    setText("updates-heading", d.heading);
    setText("updates-back-home-text", d.backHome);
    if (typeof window.renderUpdatesArchive === "function") {
      window.renderUpdatesArchive(lang);
    }
  });

  /* -------------------------------------------------------------------
     Zaid TV page (/zaidtv/)
     ------------------------------------------------------------------- */
  window.registerSiteTranslationHandler("zaidTv", function (lang) {
    if (typeof window.onSiteLangChange === "function") {
      window.onSiteLangChange(lang === "ar");
    }
  });

  /* -------------------------------------------------------------------
     404 page
     ------------------------------------------------------------------- */
  const NOT_FOUND = {
    ar: {
      pageTitle: "404 — الصفحة غير موجودة",
      errTitle: "الصفحة غير موجودة",
      errDesc: "الرابط الذي حاولت الوصول إليه غير متوفر أو تم نقله. يمكنك العودة إلى الصفحة الرئيسية.",
      btnHome: "الصفحة الرئيسية",
    },
    en: {
      pageTitle: "404 — Page Not Found",
      errTitle: "Page Not Found",
      errDesc: "The link you requested could not be found or has been moved. You can return to the home page.",
      btnHome: "Home Page",
    },
  };

  window.registerSiteTranslationHandler("notFound", function (lang) {
    const t = pick(NOT_FOUND, lang);
    document.title = t.pageTitle;
    setText("err-title", t.errTitle);
    setText("err-desc", t.errDesc);
    setText("btn-home", t.btnHome);
  });
})();
