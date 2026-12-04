(function () {
  const GA_MEASUREMENT_ID = "G-CRC9ZPSS4W";
  const homeUrl = "https://zaidsa9.github.io/index.html";
  const depthPrefix =
    window.location.pathname.includes("/TravelerDiary/") ||
    window.location.pathname.includes("/ShoppingCalculator/")
      ? "../"
      : "./";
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
    return "ar";
  }

  function getSavedSiteLang() {
    try {
      const isManual = localStorage.getItem(manualLangStorageKey) === "1";
      const saved = localStorage.getItem(langStorageKey);
      if (isManual && (saved === "en" || saved === "ar")) {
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

  function updateSiteDateBadge(isAr) {
    const badgeEl = document.getElementById("site-date-badge");
    if (!badgeEl) return;

    const now = new Date();
    const locale = isAr ? "ar-SA" : "en-US";

    const weekday = now.toLocaleDateString(locale, { weekday: "long" });
    const day = now.toLocaleDateString("en-US", { day: "numeric" });
    const month = now.toLocaleDateString(locale, { month: "short" });
    const year = now.toLocaleDateString("en-US", { year: "numeric" });

    badgeEl.textContent = isAr
      ? `📅 ${weekday}، ${day} ${month} ${year}`
      : `📅 ${weekday}, ${month} ${day}, ${year}`;
  }

  function applyLayoutLanguage() {
    const isAr = siteLang === "ar";
    document.documentElement.lang = isAr ? "ar" : "en";
    document.documentElement.dir = isAr ? "rtl" : "ltr";

    const homeLinkEl = document.getElementById("nav-home-link");
    const langBtnEl = document.getElementById("lang-toggle");
    const viewsLabelEl = document.getElementById("views-label");

    if (homeLinkEl) {
      homeLinkEl.textContent = isAr ? "الرئيسية" : "Home";
      homeLinkEl.setAttribute("href", homeUrl);
    }
    if (langBtnEl) langBtnEl.textContent = isAr ? "English" : "العربية";
    if (viewsLabelEl) viewsLabelEl.textContent = isAr ? "عدد المشاهدات:" : "Views:";

    updateSiteDateBadge(isAr);

    if (typeof window.onSiteLangChange === "function") {
      window.onSiteLangChange(isAr);
    }
  }

  window.toggleSiteLang = function () {
    siteLang = siteLang === "ar" ? "en" : "ar";
    saveSiteLang(siteLang, true);
    applyLayoutLanguage();
  };

  function normalizeGoatCounterPath(rawPath) {
    let p = (rawPath || "/").trim().toLowerCase();
    if (!p.startsWith("/")) p = "/" + p;
    if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
    if (p === "/index.html") return "/";
    if (p.endsWith("/index.html")) return p.slice(0, -"/index.html".length) || "/";
    if (p.endsWith(".html")) p = p.slice(0, -".html".length) || "/";
    return p;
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
          countEl.textContent = rawCount.toLocaleString("en-US");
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

  function injectTopbarResponsiveStyles() {
    if (document.getElementById("zaidsa9-topbar-responsive-style")) return;
    const styleEl = document.createElement("style");
    styleEl.id = "zaidsa9-topbar-responsive-style";
    styleEl.textContent = `
      .topbar,
      .topbar-actions {
        flex-wrap: nowrap !important;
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
        .topbar .lang-btn {
          padding: 5px 9px !important;
          font-size: 0.78rem !important;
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
    const langBtn = container.querySelector("#lang-toggle");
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

      if (homeLink && dateBadge && langBtn) {
        actions.appendChild(homeLink);
        actions.appendChild(dateBadge);
        actions.appendChild(langBtn);

        homeLink.style.order = "1";
        homeLink.style.flexShrink = "0";

        dateBadge.style.order = "2";
        dateBadge.style.flex = "1 1 auto";
        dateBadge.style.minWidth = "0";
        dateBadge.style.margin = "0 auto";
        dateBadge.style.textAlign = "center";

        langBtn.style.order = "3";
        langBtn.style.flexShrink = "0";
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
          <button type="button" class="lang-btn" id="lang-toggle" onclick="toggleSiteLang()">English</button>
        </div>
      </nav>
    `;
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
