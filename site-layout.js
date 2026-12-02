(function () {
  const depthPrefix = window.location.pathname.includes("/TravelerDiary/") ? "../" : "./";
  const langStorageKey = "zaidsa9_site_lang";
  const manualLangStorageKey = "zaidsa9_site_lang_manual";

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
    const day = now.toLocaleDateString(locale, { day: "numeric" });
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

    if (homeLinkEl) homeLinkEl.textContent = isAr ? "الرئيسية" : "Home";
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
    let p = (rawPath || "/").trim();
    if (!p.startsWith("/")) p = "/" + p;
    if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
    if (p === "/index.html") return "/";
    if (p.endsWith("/index.html")) return p.slice(0, -"/index.html".length) || "/";
    return p;
  }

  function initGoatCounterForCurrentPage() {
    const gcSite = "zaidsa9";
    const pagePath = normalizeGoatCounterPath(window.location.pathname || "/");
    const safeKeyPart = pagePath.replace(/[^a-zA-Z0-9]/g, "_").replace(/^_+|_+$/g, "") || "home";
    const storageKey = `zaidsa9_views_${safeKeyPart}`;
    const countEl = document.getElementById("views-count");

    if (!document.querySelector('script[src*="gc.zgo.at/count.js"]')) {
      const gcScript = document.createElement("script");
      gcScript.src = "https://gc.zgo.at/count.js";
      gcScript.async = true;
      gcScript.setAttribute("data-goatcounter", `https://${gcSite}.goatcounter.com/count`);
      document.body.appendChild(gcScript);
    }

    let localCount = 1;
    try {
      localCount = parseInt(localStorage.getItem(storageKey) || "0", 10) + 1;
      localStorage.setItem(storageKey, String(localCount));
    } catch (e) {
      localCount = 1;
    }

    const candidatePaths = Array.from(new Set([
      pagePath,
      pagePath === "/" ? "/index.html" : `${pagePath}.html`,
      pagePath.endsWith(".html") ? pagePath.slice(0, -5) : pagePath
    ]));

    const formatCounterValue = (rawCount) => {
      if (typeof rawCount === "number" && Number.isFinite(rawCount)) {
        return rawCount.toLocaleString("en-US");
      }
      if (typeof rawCount === "string") {
        const cleaned = rawCount.replace(/,/g, "").trim();
        if (!cleaned) return null;
        const num = Number(cleaned);
        return Number.isFinite(num) ? num.toLocaleString("en-US") : rawCount.trim();
      }
      return null;
    };

    const tryFetchCounter = (idx) => {
      if (idx >= candidatePaths.length) {
        if (countEl) {
          countEl.textContent = "—";
        }
        return;
      }

      const targetPath = candidatePaths[idx];
      fetch(`https://${gcSite}.goatcounter.com/counter/${encodeURIComponent(targetPath)}.json?t=${Date.now()}`, {
        cache: "no-store"
      })
        .then((res) => {
          if (!res.ok) throw new Error("Network response was not ok");
          return res.json();
        })
        .then((data) => {
          const formatted = data ? formatCounterValue(data.count) : null;
          if (countEl && formatted !== null) {
            countEl.textContent = formatted;
          } else {
            tryFetchCounter(idx + 1);
          }
        })
        .catch(() => {
          tryFetchCounter(idx + 1);
        });
    };

    setTimeout(() => tryFetchCounter(0), 900);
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
    container.querySelectorAll("[data-home-link]").forEach((el) => {
      el.setAttribute("href", `${depthPrefix}index.html`);
    });
  }

  function renderFallbackHeader(headerSlot) {
    headerSlot.innerHTML = `
      <nav class="topbar" data-site-header>
        <div class="topbar-actions">
          <a href="${depthPrefix}index.html" class="nav-pill" data-home-link id="nav-home-link">الرئيسية</a>
          <span class="date-badge" id="site-date-badge" aria-live="polite"></span>
          <button type="button" class="lang-btn" id="lang-toggle" onclick="toggleSiteLang()">English</button>
        </div>
      </nav>
    `;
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
