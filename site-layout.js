<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ZAID BIN SAEED | تطوير تطبيقات أندرويد</title>
  <meta name="description" content="الموقع الرسمي للمطور زيد بن سعيد لتطوير تطبيقات أندرويد عملية وسريعة تعمل بدون إنترنت وبخصوصية تامة.">
  <meta property="og:title" content="ZAID BIN SAEED | تطوير تطبيقات أندرويد">
  <meta property="og:description" content="تطبيقات أندرويد عملية وسريعة تعمل بكفاءة وخصوصية تامة بدون اتصال إنترنت أو تتبع.">
  <meta property="og:image" content="https://zaidsa9.github.io/banner.jpg">
  <meta property="og:type" content="website">
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='24' fill='%230f172a'/><rect x='4' y='4' width='92' height='92' rx='20' fill='none' stroke='%2338bdf8' stroke-width='6'/><text x='50' y='68' font-family='Arial, sans-serif' font-size='56' font-weight='bold' fill='%2338bdf8' text-anchor='middle'>Z</text></svg>">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=Noto+Sans+Devanagari:wght@400;600;700;800&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg-dark: #0f172a;
      --card-bg: rgba(255, 255, 255, 0.06);
      --card-border: rgba(255, 255, 255, 0.12);
      --text-main: #f8fafc;
      --text-muted: #cbd5e1;
      --text-dim: #94a3b8;
      --accent: #38bdf8;
      --accent-soft: #7dd3fc;
      --gold: #d4af37;
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Cairo', 'Noto Sans Devanagari', -apple-system, BlinkMacSystemFont, "Segoe UI", Tahoma, Arial, sans-serif;
      background: radial-gradient(circle at top right, #1e293b, var(--bg-dark) 68%);
      color: var(--text-main);
      line-height: 1.8;
      padding: 28px 18px 44px;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .container { max-width: 960px; width: 100%; margin: 0 auto; }
    .topbar {
      background: var(--card-bg);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid var(--card-border);
      border-radius: 18px;
      padding: 12px 20px;
      margin-bottom: 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: nowrap;
    }
    .topbar-actions {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      gap: 10px;
      flex-wrap: nowrap;
    }
    .brand-tag { display: none; }
    .nav-pill {
      color: var(--text-muted);
      text-decoration: none;
      font-size: 0.88rem;
      font-weight: 600;
      padding: 6px 12px;
      border-radius: 10px;
      border: 1px solid var(--card-border);
      white-space: nowrap;
      flex-shrink: 0;
    }
    .nav-pill:hover { color: var(--accent); border-color: rgba(56, 189, 248, 0.4); }
    .date-badge {
      background: rgba(15, 23, 42, 0.65);
      color: var(--accent-soft, #7dd3fc);
      border: 1px solid rgba(56, 189, 248, 0.28);
      padding: 6px 12px;
      border-radius: 10px;
      font-size: 0.84rem;
      font-weight: 700;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      min-width: 0;
    }
    .lang-btn {
      background: rgba(56, 189, 248, 0.14);
      color: var(--accent);
      border: 1px solid rgba(56, 189, 248, 0.38);
      padding: 6px 14px;
      border-radius: 10px;
      font-family: inherit;
      font-size: 0.88rem;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .lang-btn:hover { background: rgba(56, 189, 248, 0.24); }
    .card {
      background: var(--card-bg);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid var(--card-border);
      border-radius: 22px;
      padding: 28px 26px;
      margin-bottom: 20px;
      box-shadow: 0 14px 34px rgba(2, 6, 23, 0.28);
    }
    .hero { text-align: center; padding: 24px 22px; position: relative; overflow: hidden; }
    .hero::before {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(56, 189, 248, 0.08), transparent 55%);
      pointer-events: none;
    }

    /* البنر التفاعلي المتجاوب - يبقى النص داخل البنر على جميع الشاشات */
    .hero-banner-wrap {
      position: relative;
      width: 100%;
      border-radius: 16px;
      overflow: hidden;
      border: 1px solid rgba(56, 189, 248, 0.28);
      background: #0a1220;
      margin-bottom: 18px;
    }
    .hero-banner {
      display: block;
      width: 100%;
      height: auto;
    }
    .hero-banner-content {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 42%;
      right: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 8px 22px 8px 12px;
    }
    html[dir="rtl"] .hero-banner-content { text-align: right; }
    html[dir="ltr"] .hero-banner-content { text-align: left; }
    .hero-title {
      font-size: clamp(0.82rem, 2.75vw, 1.92rem);
      font-weight: 800;
      color: var(--text-main);
      line-height: 1.24;
      margin-bottom: 4px;
    }
    html[dir="ltr"] .hero-title {
      font-size: clamp(0.74rem, 2.4vw, 1.68rem);
      line-height: 1.2;
      letter-spacing: -0.01em;
    }
    .hero-title .accent-word {
      color: var(--accent);
    }
    .hero-subtitle {
      color: #e5c158;
      font-size: clamp(0.56rem, 1.55vw, 1.02rem);
      font-weight: 700;
      line-height: 1.35;
    }
    html[dir="ltr"] .hero-subtitle {
      font-size: clamp(0.5rem, 1.35vw, 0.94rem);
    }

    .welcome-text { color: #e2e8f0; font-size: 1rem; max-width: 680px; margin: 0 auto 18px auto; position: relative; }
    .highlights { display: flex; justify-content: center; flex-wrap: wrap; gap: 10px; position: relative; }
    .highlight-chip {
      background: rgba(15, 23, 42, 0.65);
      border: 1px solid rgba(56, 189, 248, 0.24);
      color: var(--accent-soft);
      font-size: 0.85rem;
      font-weight: 600;
      padding: 6px 14px;
      border-radius: 999px;
    }
    .lang-notice {
      max-width: 680px;
      margin: 14px auto 0 auto;
      padding: 8px 14px;
      border-radius: 12px;
      background: rgba(212, 175, 55, 0.1);
      border: 1px solid rgba(212, 175, 55, 0.3);
      color: #f3d26b;
      font-size: 0.83rem;
      font-weight: 600;
      line-height: 1.6;
      position: relative;
    }

    .section-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 20px;
      padding-bottom: 12px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    .section-header h2 {
      font-size: 1.28rem;
      font-weight: 800;
      color: var(--accent-soft);
      margin: 0;
      padding: 0;
      border: none;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .section-header h2::before {
      content: "";
      display: inline-block;
      width: 4px;
      height: 20px;
      border-radius: 4px;
      background: linear-gradient(180deg, var(--accent), #f3d26b);
    }
    .section-pill {
      font-size: 0.78rem;
      font-weight: 700;
      color: var(--text-muted);
      background: rgba(15, 23, 42, 0.65);
      border: 1px solid rgba(255, 255, 255, 0.12);
      padding: 4px 12px;
      border-radius: 999px;
    }

    /* شبكة التطبيقات: سطران (تطبيقان في كل سطر) */
    .apps-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 18px;
    }
    .app-item {
      position: relative;
      overflow: hidden;
      background: linear-gradient(165deg, rgba(30, 41, 59, 0.68) 0%, rgba(15, 23, 42, 0.78) 100%);
      border: 1px solid rgba(56, 189, 248, 0.22);
      border-radius: 20px;
      padding: 22px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 16px;
      min-width: 0;
      box-shadow: 0 8px 24px rgba(2, 6, 23, 0.25);
      transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
    }
    .app-item::before {
      content: "";
      position: absolute;
      top: 0;
      inset-inline: 24px;
      height: 2px;
      background: linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.7), rgba(243, 210, 107, 0.6), transparent);
      opacity: 0.75;
    }
    .app-item:hover {
      transform: translateY(-3px);
      border-color: rgba(56, 189, 248, 0.55);
      box-shadow: 0 14px 30px rgba(2, 6, 23, 0.42);
    }
    .app-body {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .app-header {
      display: flex;
      align-items: center;
      gap: 14px;
    }
    .app-icon {
      width: 56px;
      height: 56px;
      border-radius: 15px;
      object-fit: cover;
      border: 1px solid rgba(56, 189, 248, 0.35);
      box-shadow: 0 6px 16px rgba(2, 6, 23, 0.45);
      flex-shrink: 0;
      background: #0f172a;
    }
    .app-title-meta {
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-width: 0;
    }
    .app-item h3 {
      color: var(--text-main);
      font-size: 1.14rem;
      font-weight: 800;
      line-height: 1.3;
    }
    .badges-group {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }
    .badge {
      background: rgba(56, 189, 248, 0.14);
      color: var(--accent);
      font-size: 0.73rem;
      font-weight: 700;
      padding: 2px 9px;
      border-radius: 999px;
      border: 1px solid rgba(56, 189, 248, 0.3);
      white-space: nowrap;
    }
    .badge-gold {
      background: rgba(212, 175, 55, 0.14);
      color: #f3d26b;
      border-color: rgba(212, 175, 55, 0.35);
    }
    .app-item p {
      color: var(--text-muted);
      font-size: 0.93rem;
      line-height: 1.78;
      text-align: start;
    }

    .app-footer {
      display: flex;
      flex-direction: column;
      gap: 13px;
      padding-top: 14px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }
    .app-mini-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .mini-tag {
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--text-dim);
      background: rgba(15, 23, 42, 0.6);
      border: 1px solid rgba(255, 255, 255, 0.09);
      padding: 3px 9px;
      border-radius: 8px;
    }

    /* تنسيق الأزرار المتوازن داخل البطاقات الثنائية */
    .actions {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 9px;
      align-items: stretch;
    }
    .actions .btn-primary {
      grid-column: 1 / -1;
    }
    .btn-primary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      background: linear-gradient(135deg, #38bdf8, #0ea5e9);
      color: var(--bg-dark);
      text-decoration: none;
      font-size: 0.92rem;
      font-weight: 800;
      padding: 10px 16px;
      border-radius: 12px;
      box-shadow: 0 6px 18px rgba(56, 189, 248, 0.22);
      transition: transform 0.18s ease, box-shadow 0.18s ease, opacity 0.18s ease;
      white-space: nowrap;
    }
    .btn-primary:hover {
      opacity: 0.95;
      box-shadow: 0 8px 22px rgba(56, 189, 248, 0.34);
    }
    .btn-link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      background: rgba(15, 23, 42, 0.45);
      color: var(--accent);
      text-decoration: none;
      font-size: 0.83rem;
      font-weight: 700;
      padding: 9px 10px;
      border: 1px solid rgba(56, 189, 248, 0.36);
      border-radius: 12px;
      white-space: nowrap;
      transition: background 0.18s ease, border-color 0.18s ease;
    }
    .btn-link:hover {
      background: rgba(56, 189, 248, 0.12);
      border-color: rgba(56, 189, 248, 0.65);
    }
    .btn-play-pending {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      background: rgba(15, 23, 42, 0.65);
      color: var(--text-muted);
      text-decoration: none;
      font-size: 0.82rem;
      font-weight: 700;
      padding: 9px 10px;
      border: 1px dashed rgba(212, 175, 55, 0.45);
      border-radius: 12px;
      opacity: 0.9;
      cursor: not-allowed;
      white-space: nowrap;
    }
    .btn-play-live {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      background: rgba(56, 189, 248, 0.14);
      color: var(--text-main);
      text-decoration: none;
      font-size: 0.82rem;
      font-weight: 700;
      padding: 9px 10px;
      border: 1px solid rgba(56, 189, 248, 0.55);
      border-radius: 12px;
      cursor: pointer;
      white-space: nowrap;
      transition: background 0.2s, border-color 0.2s;
    }
    .btn-play-live:hover {
      background: rgba(56, 189, 248, 0.24);
      border-color: var(--accent);
    }
    .btn-play-pending svg,
    .btn-play-live svg {
      width: 15px;
      height: 15px;
      flex-shrink: 0;
    }
    .play-status-tag {
      font-size: 0.7rem;
      font-weight: 700;
      color: #f3d26b;
      background: rgba(212, 175, 55, 0.14);
      border: 1px solid rgba(212, 175, 55, 0.3);
      padding: 1px 6px;
      border-radius: 999px;
    }
    .btn-play-live .play-status-tag {
      color: #4ade80;
      background: rgba(74, 222, 128, 0.14);
      border-color: rgba(74, 222, 128, 0.35);
    }

    @media (max-width: 720px) {
      .apps-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 600px) {
      .topbar {
        padding: 10px !important;
        gap: 6px !important;
        flex-wrap: nowrap !important;
      }
      .topbar-actions {
        gap: 6px !important;
        flex-wrap: nowrap !important;
      }
      .nav-pill,
      .lang-btn {
        padding: 5px 9px !important;
        font-size: 0.78rem !important;
      }
      .date-badge {
        padding: 5px 7px !important;
        font-size: 0.72rem !important;
      }
      .card { padding: 22px 16px; }
      .hero { padding: 18px 16px; }
      .hero-banner-wrap { margin-bottom: 16px; }
      .hero-banner-content {
        left: 41%;
        padding: 4px 12px 4px 8px;
      }
      .hero-title { margin-bottom: 2px; }
      .app-item { padding: 20px 16px; }
      .app-icon { width: 50px; height: 50px; border-radius: 13px; }
    }

    .site-footer { text-align: center; color: var(--text-dim); font-size: 0.9rem; margin-top: 18px; }
    .views-counter { margin-top: 8px; color: var(--text-dim); font-size: 0.88rem; }
  </style>
</head>
<body>
  <div class="container">
    <div id="site-header-slot"></div>

    <header class="card hero">
      <div class="hero-banner-wrap">
        <img src="banner.jpg" alt="Developer Banner" class="hero-banner" id="site-banner">
        <div class="hero-banner-content">
          <h1 class="hero-title" id="hero-title">تطوير تطبيقات <span class="accent-word">أندرويد</span> احترافية</h1>
          <p class="hero-subtitle" id="hero-subtitle">إبداع • أداء • خصوصية</p>
        </div>
      </div>

      <p class="welcome-text" id="hero-desc">
        أهلاً بك في الصفحة الرسمية للمطور زيد بن سعيد. نعمل هنا على بناء تطبيقات أندرويد عملية وسريعة تعمل بكفاءة وخصوصية تامة دون الحاجة إلى اتصال بالإنترنت أو جمع بيانات المستخدمين.
      </p>
      <div class="highlights" id="hero-highlights">
        <span class="highlight-chip">يعمل بدون إنترنت</span>
        <span class="highlight-chip">خصوصية بدون تتبع</span>
        <span class="highlight-chip">مبنية لأندرويد</span>
        <span class="highlight-chip">واجهة التطبيقات: عربي / English</span>
      </div>
      <p class="lang-notice" id="lang-notice">
        ℹ️ تنبيه: يتوفر هذا الموقع التعريفي بعدة لغات، بينما تدعم واجهة التطبيقات حالياً اللغتين العربية والإنجليزية.
      </p>
    </header>

    <section class="card">
      <div class="section-header">
        <h2 id="apps-heading">التطبيقات</h2>
        <span class="section-pill" id="apps-count-pill">4 تطبيقات</span>
      </div>

      <div class="apps-grid" id="apps-grid">
        <!-- 1. مواقيت و تقويم -->
        <div class="app-item">
          <div class="app-body">
            <div class="app-header">
              <img src="PrayerTimes/APP_ICON_PrayerTimes.jpg" onerror="this.style.display='none'" alt="Prayer Times & Calendar Icon" class="app-icon">
              <div class="app-title-meta">
                <h3 id="app-title-1" data-app-name="PrayerTimes">مواقيت و تقويم</h3>
                <div class="badges-group">
                  <span class="badge" id="badge-platform-1">أندرويد</span>
                  <span class="badge badge-gold" id="badge-mode-1">يعمل بدون إنترنت</span>
                </div>
              </div>
            </div>
            <p id="app-desc-1" data-app-tagline="PrayerTimes">
              مواقيت دقيقة وتقويم وودجت للشاشة الرئيسية وتنبيهات بدون تعقيد.
            </p>
          </div>

          <div class="app-footer">
            <div class="app-mini-tags" id="app-tags-1">
              <span class="mini-tag">مواقيت الصلاة</span>
              <span class="mini-tag">التقويم الهجري</span>
              <span class="mini-tag">واجهة التطبيق: عربي / English</span>
            </div>
            <div class="actions">
              <a href="https://zaidsa9.github.io/PrayerTimes/index.html" class="btn-primary" id="btn-app-page">صفحة التطبيق</a>
              <a href="https://zaidsa9.github.io/PrayerTimes/privacy.html" class="btn-link" id="btn-privacy-page">سياسة الخصوصية</a>
              <a class="btn-play-pending" id="btn-google-play-home" data-app-store-btn="PrayerTimes" aria-disabled="true" tabindex="-1" title="بانتظار اعتماد التطبيق على Google Play">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#34A853" d="M3.61 1.814L13.793 12 3.61 22.186a1.98 1.98 0 0 1-.42-1.22V3.034c0-.465.16-.893.42-1.22z"/>
                  <path fill="#FBBC04" d="M17.204 8.59l-3.411 3.41 3.411 3.41 3.854-2.188c.675-.383.675-1.061 0-1.444l-3.854-2.188z"/>
                  <path fill="#EA4335" d="M17.204 15.41L13.793 12 3.61 22.186c.42.345 1.03.404 1.662.045l11.932-6.821z"/>
                  <path fill="#4285F4" d="M3.61 1.814l10.183 10.186 3.411-3.41L5.272 1.769c-.632-.359-1.242-.3-1.662.045z"/>
                </svg>
                <span id="play-btn-text-home">Google Play</span>
                <span class="play-status-tag" id="play-status-tag-home">قريباً</span>
              </a>
            </div>
          </div>
        </div>

        <!-- 2. التسوق والمقارنة -->
        <div class="app-item">
          <div class="app-body">
            <div class="app-header">
              <img src="ShoppingCalculator/APP_ICON_ShoppingCalculator.jpg" onerror="this.style.display='none'" alt="Shopping Calculator Icon" class="app-icon">
              <div class="app-title-meta">
                <h3 id="app-title-2" data-app-name="ShoppingCalculator">التسوق والمقارنة</h3>
                <div class="badges-group">
                  <span class="badge" id="badge-platform-2">أندرويد</span>
                  <span class="badge badge-gold" id="badge-mode-2">يعمل بدون إنترنت</span>
                </div>
              </div>
            </div>
            <p id="app-desc-2" data-app-tagline="ShoppingCalculator">
              حاسبة ذكية لمقارنة الأسعار والوحدات وإدارة الفواتير والنسخ الاحتياطي.
            </p>
          </div>

          <div class="app-footer">
            <div class="app-mini-tags" id="app-tags-2">
              <span class="mini-tag">مقارنة الأسعار</span>
              <span class="mini-tag">حساب الخصومات</span>
              <span class="mini-tag">واجهة التطبيق: عربي / English</span>
            </div>
            <div class="actions">
              <a href="https://zaidsa9.github.io/ShoppingCalculator/index.html" class="btn-primary" id="btn-app-page-2">صفحة التطبيق</a>
              <a href="https://zaidsa9.github.io/ShoppingCalculator/privacy.html" class="btn-link" id="btn-privacy-page-2">سياسة الخصوصية</a>
              <a class="btn-play-pending" id="btn-google-play-home-2" data-app-store-btn="ShoppingCalculator" aria-disabled="true" tabindex="-1" title="بانتظار اعتماد التطبيق على Google Play">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#34A853" d="M3.61 1.814L13.793 12 3.61 22.186a1.98 1.98 0 0 1-.42-1.22V3.034c0-.465.16-.893.42-1.22z"/>
                  <path fill="#FBBC04" d="M17.204 8.59l-3.411 3.41 3.411 3.41 3.854-2.188c.675-.383.675-1.061 0-1.444l-3.854-2.188z"/>
                  <path fill="#EA4335" d="M17.204 15.41L13.793 12 3.61 22.186c.42.345 1.03.404 1.662.045l11.932-6.821z"/>
                  <path fill="#4285F4" d="M3.61 1.814l10.183 10.186 3.411-3.41L5.272 1.769c-.632-.359-1.242-.3-1.662.045z"/>
                </svg>
                <span id="play-btn-text-home-2">Google Play</span>
                <span class="play-status-tag" id="play-status-tag-home-2">قريباً</span>
              </a>
            </div>
          </div>
        </div>

        <!-- 3. مذكرة المسافر -->
        <div class="app-item">
          <div class="app-body">
            <div class="app-header">
              <img src="TravelerDiary/APP_ICON_TravelerDiary.jpg" onerror="this.style.display='none'" alt="Traveler Diary Icon" class="app-icon">
              <div class="app-title-meta">
                <h3 id="app-title-3" data-app-name="TravelerDiary">مذكرة المسافر</h3>
                <div class="badges-group">
                  <span class="badge" id="badge-platform-3">أندرويد</span>
                  <span class="badge badge-gold" id="badge-mode-3">يعمل بدون إنترنت</span>
                </div>
              </div>
            </div>
            <p id="app-desc-3" data-app-tagline="TravelerDiary">
              توثيق الرحلات والذكريات والصور محلياً بخصوصية كاملة وبدون إنترنت.
            </p>
          </div>

          <div class="app-footer">
            <div class="app-mini-tags" id="app-tags-3">
              <span class="mini-tag">تقارير PDF</span>
              <span class="mini-tag">نسخ ZIP</span>
              <span class="mini-tag">خرائط GPS</span>
              <span class="mini-tag">واجهة التطبيق: عربي / English</span>
            </div>
            <div class="actions">
              <a href="https://zaidsa9.github.io/TravelerDiary/index.html" class="btn-primary" id="btn-app-page-3">صفحة التطبيق</a>
              <a href="https://zaidsa9.github.io/TravelerDiary/privacy.html" class="btn-link" id="btn-privacy-page-3">سياسة الخصوصية</a>
              <a class="btn-play-pending" id="btn-google-play-home-3" data-app-store-btn="TravelerDiary" aria-disabled="true" tabindex="-1" title="بانتظار اعتماد التطبيق على Google Play">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#34A853" d="M3.61 1.814L13.793 12 3.61 22.186a1.98 1.98 0 0 1-.42-1.22V3.034c0-.465.16-.893.42-1.22z"/>
                  <path fill="#FBBC04" d="M17.204 8.59l-3.411 3.41 3.411 3.41 3.854-2.188c.675-.383.675-1.061 0-1.444l-3.854-2.188z"/>
                  <path fill="#EA4335" d="M17.204 15.41L13.793 12 3.61 22.186c.42.345 1.03.404 1.662.045l11.932-6.821z"/>
                  <path fill="#4285F4" d="M3.61 1.814l10.183 10.186 3.411-3.41L5.272 1.769c-.632-.359-1.242-.3-1.662.045z"/>
                </svg>
                <span id="play-btn-text-home-3">Google Play</span>
                <span class="play-status-tag" id="play-status-tag-home-3">قريباً</span>
              </a>
            </div>
          </div>
        </div>

        <!-- 4. عداد الوقت والمناسبات -->
        <div class="app-item">
          <div class="app-body">
            <div class="app-header">
              <img src="TimeCounter/APP_ICON_TimeCounter.jpg" onerror="this.style.display='none'" alt="Time Counter Icon" class="app-icon">
              <div class="app-title-meta">
                <h3 id="app-title-4" data-app-name="TimeCounter">عداد الوقت والمناسبات</h3>
                <div class="badges-group">
                  <span class="badge" id="badge-platform-4">أندرويد</span>
                  <span class="badge badge-gold" id="badge-mode-4">يعمل بدون إنترنت</span>
                </div>
              </div>
            </div>
            <p id="app-desc-4" data-app-tagline="TimeCounter">
              عدّادات تنازلية وتصاعدية للمناسبات والمواعيد مع إشعارات محلية.
            </p>
          </div>

          <div class="app-footer">
            <div class="app-mini-tags" id="app-tags-4">
              <span class="mini-tag">حساب التواريخ</span>
              <span class="mini-tag">تقارير PDF</span>
              <span class="mini-tag">واجهة التطبيق: عربي / English</span>
            </div>
            <div class="actions">
              <a href="https://zaidsa9.github.io/TimeCounter/index.html" class="btn-primary" id="btn-app-page-4">صفحة التطبيق</a>
              <a href="https://zaidsa9.github.io/TimeCounter/privacy.html" class="btn-link" id="btn-privacy-page-4">سياسة الخصوصية</a>
              <a class="btn-play-pending" id="btn-google-play-home-4" data-app-store-btn="TimeCounter" aria-disabled="true" tabindex="-1" title="بانتظار اعتماد التطبيق على Google Play">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#34A853" d="M3.61 1.814L13.793 12 3.61 22.186a1.98 1.98 0 0 1-.42-1.22V3.034c0-.465.16-.893.42-1.22z"/>
                  <path fill="#FBBC04" d="M17.204 8.59l-3.411 3.41 3.411 3.41 3.854-2.188c.675-.383.675-1.061 0-1.444l-3.854-2.188z"/>
                  <path fill="#EA4335" d="M17.204 15.41L13.793 12 3.61 22.186c.42.345 1.03.404 1.662.045l11.932-6.821z"/>
                  <path fill="#4285F4" d="M3.61 1.814l10.183 10.186 3.411-3.41L5.272 1.769c-.632-.359-1.242-.3-1.662.045z"/>
                </svg>
                <span id="play-btn-text-home-4">Google Play</span>
                <span class="play-status-tag" id="play-status-tag-home-4">قريباً</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div id="site-footer-slot"></div>
  </div>

  <script>
    const HOME_I18N = {
      ar: {
        pageTitle: "ZAID BIN SAEED | تطوير تطبيقات أندرويد",
        heroTitle: 'تطوير تطبيقات <span class="accent-word">أندرويد</span> احترافية',
        heroSubtitle: "إبداع • أداء • خصوصية",
        heroDesc: "أهلاً بك في الصفحة الرسمية للمطور زيد بن سعيد. نعمل هنا على بناء تطبيقات أندرويد عملية وسريعة تعمل بكفاءة وخصوصية تامة دون الحاجة إلى اتصال بالإنترنت أو جمع بيانات المستخدمين.",
        highlights: '<span class="highlight-chip">يعمل بدون إنترنت</span><span class="highlight-chip">خصوصية بدون تتبع</span><span class="highlight-chip">مبنية لأندرويد</span><span class="highlight-chip">واجهة التطبيقات: عربي / English</span>',
        langNotice: "ℹ️ تنبيه: يتوفر هذا الموقع التعريفي بعدة لغات، بينما تدعم واجهة التطبيقات حالياً اللغتين العربية والإنجليزية.",
        appsHeading: "التطبيقات",
        appsCount: "4 تطبيقات",
        platform: "أندرويد",
        offline: "يعمل بدون إنترنت",
        btnApp: "صفحة التطبيق",
        btnPrivacy: "سياسة الخصوصية",
        app1Tags: '<span class="mini-tag">مواقيت الصلاة</span><span class="mini-tag">التقويم الهجري</span><span class="mini-tag">واجهة التطبيق: عربي / English</span>',
        app2Tags: '<span class="mini-tag">مقارنة الأسعار</span><span class="mini-tag">حساب الخصومات</span><span class="mini-tag">واجهة التطبيق: عربي / English</span>',
        app3Tags: '<span class="mini-tag">تقارير PDF</span><span class="mini-tag">نسخ ZIP</span><span class="mini-tag">خرائط GPS</span><span class="mini-tag">واجهة التطبيق: عربي / English</span>',
        app4Tags: '<span class="mini-tag">حساب التواريخ</span><span class="mini-tag">تقارير PDF</span><span class="mini-tag">واجهة التطبيق: عربي / English</span>',
      },
      en: {
        pageTitle: "ZAID BIN SAEED | Android App Development",
        heroTitle: 'Professional <span class="accent-word">Android</span> App Development',
        heroSubtitle: "Creativity • Performance • Privacy",
        heroDesc: "Welcome to the official developer portfolio of <strong>ZAID BIN SAEED</strong>. Crafting fast, practical, offline-first Android applications designed with full respect for user privacy and zero tracking.",
        highlights: '<span class="highlight-chip">Offline-First</span><span class="highlight-chip">Zero Tracking</span><span class="highlight-chip">Built for Android</span><span class="highlight-chip">App UI: Arabic & English</span>',
        langNotice: "ℹ️ Note: This informational website is available in multiple languages, while the apps' interface currently supports Arabic and English.",
        appsHeading: "Applications",
        appsCount: "4 Apps",
        platform: "Android",
        offline: "Offline-First",
        btnApp: "App Page",
        btnPrivacy: "Privacy Policy",
        app1Tags: '<span class="mini-tag">Prayer Times</span><span class="mini-tag">Hijri Calendar</span><span class="mini-tag">App UI: Arabic & English</span>',
        app2Tags: '<span class="mini-tag">Price Comparison</span><span class="mini-tag">Discounts</span><span class="mini-tag">App UI: Arabic & English</span>',
        app3Tags: '<span class="mini-tag">PDF Reports</span><span class="mini-tag">ZIP Backup</span><span class="mini-tag">GPS Maps</span><span class="mini-tag">App UI: Arabic & English</span>',
        app4Tags: '<span class="mini-tag">Date Counter</span><span class="mini-tag">PDF Reports</span><span class="mini-tag">App UI: Arabic & English</span>',
      },
      es: {
        pageTitle: "ZAID BIN SAEED | Desarrollo de Apps Android",
        heroTitle: 'Desarrollo Profesional de Apps <span class="accent-word">Android</span>',
        heroSubtitle: "Creatividad • Rendimiento • Privacidad",
        heroDesc: "Bienvenido al sitio oficial del desarrollador <strong>ZAID BIN SAEED</strong>. Creamos aplicaciones Android rápidas, prácticas y sin conexión, diseñadas con total respeto por la privacidad del usuario y sin rastreo.",
        highlights: '<span class="highlight-chip">Sin conexión</span><span class="highlight-chip">Sin rastreo</span><span class="highlight-chip">Para Android</span><span class="highlight-chip">Interfaz de apps: Árabe e Inglés</span>',
        langNotice: "ℹ️ Nota: Este sitio informativo está disponible en varios idiomas, mientras que la interfaz de las aplicaciones actualmente admite árabe e inglés.",
        appsHeading: "Aplicaciones",
        appsCount: "4 Apps",
        platform: "Android",
        offline: "Sin conexión",
        btnApp: "Ver aplicación",
        btnPrivacy: "Política de privacidad",
        app1Tags: '<span class="mini-tag">Horarios de oración</span><span class="mini-tag">Calendario Hijri</span><span class="mini-tag">App: Árabe e Inglés</span>',
        app2Tags: '<span class="mini-tag">Comparar precios</span><span class="mini-tag">Descuentos</span><span class="mini-tag">App: Árabe e Inglés</span>',
        app3Tags: '<span class="mini-tag">Informes PDF</span><span class="mini-tag">Copia ZIP</span><span class="mini-tag">Mapas GPS</span><span class="mini-tag">App: Árabe e Inglés</span>',
        app4Tags: '<span class="mini-tag">Contador de fechas</span><span class="mini-tag">Informes PDF</span><span class="mini-tag">App: Árabe e Inglés</span>',
      },
      it: {
        pageTitle: "ZAID BIN SAEED | Sviluppo App Android",
        heroTitle: 'Sviluppo Professionale di App <span class="accent-word">Android</span>',
        heroSubtitle: "Creatività • Prestazioni • Privacy",
        heroDesc: "Benvenuto nel portfolio ufficiale dello sviluppatore <strong>ZAID BIN SAEED</strong>. Realizziamo applicazioni Android veloci, pratiche e offline-first, progettate nel pieno rispetto della privacy dell'utente e senza alcun tracciamento.",
        highlights: '<span class="highlight-chip">Funziona offline</span><span class="highlight-chip">Nessun tracciamento</span><span class="highlight-chip">Creato per Android</span><span class="highlight-chip">Interfaccia app: Arabo e Inglese</span>',
        langNotice: "ℹ️ Nota: questo sito informativo è disponibile in più lingue, mentre l'interfaccia delle applicazioni supporta attualmente l'arabo e l'inglese.",
        appsHeading: "Applicazioni",
        appsCount: "4 App",
        platform: "Android",
        offline: "Offline",
        btnApp: "Pagina dell'app",
        btnPrivacy: "Privacy",
        app1Tags: '<span class="mini-tag">Orari di preghiera</span><span class="mini-tag">Calendario Hijri</span><span class="mini-tag">App: Arabo e Inglese</span>',
        app2Tags: '<span class="mini-tag">Confronto prezzi</span><span class="mini-tag">Calcolo sconti</span><span class="mini-tag">App: Arabo e Inglese</span>',
        app3Tags: '<span class="mini-tag">Report PDF</span><span class="mini-tag">Backup ZIP</span><span class="mini-tag">Mappe GPS</span><span class="mini-tag">App: Arabo e Inglese</span>',
        app4Tags: '<span class="mini-tag">Contatore date</span><span class="mini-tag">Report PDF</span><span class="mini-tag">App: Arabo e Inglese</span>',
      },
      de: {
        pageTitle: "ZAID BIN SAEED | Android-App-Entwicklung",
        heroTitle: 'Professionelle <span class="accent-word">Android</span>-App-Entwicklung',
        heroSubtitle: "Kreativität • Leistung • Datenschutz",
        heroDesc: "Willkommen im offiziellen Entwickler-Portfolio von <strong>ZAID BIN SAEED</strong>. Hier entstehen schnelle, praktische Offline-Android-Apps – entwickelt mit vollem Respekt für die Privatsphäre der Nutzer und ganz ohne Tracking.",
        highlights: '<span class="highlight-chip">Offline nutzbar</span><span class="highlight-chip">Kein Tracking</span><span class="highlight-chip">Für Android entwickelt</span><span class="highlight-chip">App-UI: Arabisch & Englisch</span>',
        langNotice: "ℹ️ Hinweis: Diese Informationsseite ist in mehreren Sprachen verfügbar, während die Benutzeroberfläche der Apps derzeit Arabisch und Englisch unterstützt.",
        appsHeading: "Anwendungen",
        appsCount: "4 Apps",
        platform: "Android",
        offline: "Offline nutzbar",
        btnApp: "App-Seite",
        btnPrivacy: "Datenschutz",
        app1Tags: '<span class="mini-tag">Gebetszeiten</span><span class="mini-tag">Hijri-Kalender</span><span class="mini-tag">App-UI: Arabisch & Englisch</span>',
        app2Tags: '<span class="mini-tag">Preisvergleich</span><span class="mini-tag">Rabattrechner</span><span class="mini-tag">App-UI: Arabisch & Englisch</span>',
        app3Tags: '<span class="mini-tag">PDF-Berichte</span><span class="mini-tag">ZIP-Backup</span><span class="mini-tag">GPS-Karten</span><span class="mini-tag">App-UI: Arabisch & Englisch</span>',
        app4Tags: '<span class="mini-tag">Datumsrechner</span><span class="mini-tag">PDF-Berichte</span><span class="mini-tag">App-UI: Arabisch & Englisch</span>',
      },
      fr: {
        pageTitle: "ZAID BIN SAEED | Développement d'Apps Android",
        heroTitle: 'Développement Professionnel d\'Apps <span class="accent-word">Android</span>',
        heroSubtitle: "Créativité • Performance • Confidentialité",
        heroDesc: "Bienvenue sur le portfolio officiel du développeur <strong>ZAID BIN SAEED</strong>. Conception d'applications Android rapides, pratiques et hors ligne, pensées dans le strict respect de la vie privée et sans aucun pistage.",
        highlights: '<span class="highlight-chip">Hors ligne</span><span class="highlight-chip">Sans pistage</span><span class="highlight-chip">Conçu pour Android</span><span class="highlight-chip">Interface des apps : Arabe et Anglais</span>',
        langNotice: "ℹ️ Remarque : Ce site d'information est disponible en plusieurs langues, tandis que l'interface des applications prend actuellement en charge l'arabe et l'anglais.",
        appsHeading: "Applications",
        appsCount: "4 Apps",
        platform: "Android",
        offline: "Hors ligne",
        btnApp: "Page de l'app",
        btnPrivacy: "Confidentialité",
        app1Tags: '<span class="mini-tag">Horaires de prière</span><span class="mini-tag">Calendrier Hégirien</span><span class="mini-tag">App : Arabe et Anglais</span>',
        app2Tags: '<span class="mini-tag">Comparaison de prix</span><span class="mini-tag">Remises</span><span class="mini-tag">App : Arabe et Anglais</span>',
        app3Tags: '<span class="mini-tag">Rapports PDF</span><span class="mini-tag">Sauvegarde ZIP</span><span class="mini-tag">Cartes GPS</span><span class="mini-tag">App : Arabe et Anglais</span>',
        app4Tags: '<span class="mini-tag">Compteur de dates</span><span class="mini-tag">Rapports PDF</span><span class="mini-tag">App : Arabe et Anglais</span>',
      },
      tr: {
        pageTitle: "ZAID BIN SAEED | Android Uygulama Geliştirme",
        heroTitle: 'Profesyonel <span class="accent-word">Android</span> Uygulama Geliştirme',
        heroSubtitle: "Yaratıcılık • Performans • Gizlilik",
        heroDesc: "Geliştirici <strong>ZAID BIN SAEED</strong>'in resmi portföyüne hoş geldiniz. Kullanıcı gizliliğine tam saygı duyan, izleme içermeyen, hızlı, pratik ve çevrimdışı çalışan Android uygulamaları geliştiriyoruz.",
        highlights: '<span class="highlight-chip">Çevrimdışı Çalışır</span><span class="highlight-chip">İzleme Yok</span><span class="highlight-chip">Android İçin Üretildi</span><span class="highlight-chip">Uygulama Dili: Arapça ve İngilizce</span>',
        langNotice: "ℹ️ Not: Bu tanıtım sitesi birden fazla dilde mevcuttur; uygulamaların arayüzü ise şu anda Arapça ve İngilizceyi desteklemektedir.",
        appsHeading: "Uygulamalar",
        appsCount: "4 Uygulama",
        platform: "Android",
        offline: "Çevrimdışı",
        btnApp: "Uygulama Sayfası",
        btnPrivacy: "Gizlilik Politikası",
        app1Tags: '<span class="mini-tag">Namaz Vakitleri</span><span class="mini-tag">Hicri Takvim</span><span class="mini-tag">Uygulama: Arapça ve İngilizce</span>',
        app2Tags: '<span class="mini-tag">Fiyat Karşılaştırma</span><span class="mini-tag">İndirim Hesabı</span><span class="mini-tag">Uygulama: Arapça ve İngilizce</span>',
        app3Tags: '<span class="mini-tag">PDF Raporları</span><span class="mini-tag">ZIP Yedekleme</span><span class="mini-tag">GPS Haritalar</span><span class="mini-tag">Uygulama: Arapça ve İngilizce</span>',
        app4Tags: '<span class="mini-tag">Tarih Sayacı</span><span class="mini-tag">PDF Raporları</span><span class="mini-tag">Uygulama: Arapça ve İngilizce</span>',
      },
      pt: {
        pageTitle: "ZAID BIN SAEED | Desenvolvimento de Apps Android",
        heroTitle: 'Desenvolvimento Profissional de Apps <span class="accent-word">Android</span>',
        heroSubtitle: "Criatividade • Desempenho • Privacidade",
        heroDesc: "Bem-vindo ao portfólio oficial do desenvolvedor <strong>ZAID BIN SAEED</strong>. Criamos aplicativos Android rápidos, práticos e offline, projetados com total respeito à privacidade do usuário e sem rastreamento.",
        highlights: '<span class="highlight-chip">Funciona offline</span><span class="highlight-chip">Sem rastreamento</span><span class="highlight-chip">Feito para Android</span><span class="highlight-chip">Interface dos apps: Árabe e Inglês</span>',
        langNotice: "ℹ️ Aviso: Este site informativo está disponível em vários idiomas, enquanto a interface dos aplicativos atualmente oferece suporte a árabe e inglês.",
        appsHeading: "Aplicativos",
        appsCount: "4 Apps",
        platform: "Android",
        offline: "Funciona offline",
        btnApp: "Página do app",
        btnPrivacy: "Política de privacidade",
        app1Tags: '<span class="mini-tag">Horários de oração</span><span class="mini-tag">Calendário Hijri</span><span class="mini-tag">App: Árabe e Inglês</span>',
        app2Tags: '<span class="mini-tag">Comparar preços</span><span class="mini-tag">Descontos</span><span class="mini-tag">App: Árabe e Inglês</span>',
        app3Tags: '<span class="mini-tag">Relatórios PDF</span><span class="mini-tag">Backup ZIP</span><span class="mini-tag">Mapas GPS</span><span class="mini-tag">App: Árabe e Inglês</span>',
        app4Tags: '<span class="mini-tag">Contador de datas</span><span class="mini-tag">Relatórios PDF</span><span class="mini-tag">App: Árabe e Inglês</span>',
      },
      id: {
        pageTitle: "ZAID BIN SAEED | Pengembangan Aplikasi Android",
        heroTitle: 'Pengembangan Aplikasi <span class="accent-word">Android</span> Profesional',
        heroSubtitle: "Kreativitas • Performa • Privasi",
        heroDesc: "Selamat datang di portofolio resmi pengembang <strong>ZAID BIN SAEED</strong>. Kami membangun aplikasi Android yang cepat, praktis, dan bekerja sepenuhnya offline dengan menghormati privasi pengguna tanpa pelacakan.",
        highlights: '<span class="highlight-chip">Sepenuhnya Offline</span><span class="highlight-chip">Tanpa Pelacakan</span><span class="highlight-chip">Dibuat untuk Android</span><span class="highlight-chip">Antarmuka App: Arab & Inggris</span>',
        langNotice: "ℹ️ Catatan: Situs informasi ini tersedia dalam beberapa bahasa, sedangkan antarmuka aplikasi saat ini mendukung bahasa Arab dan Inggris.",
        appsHeading: "Aplikasi",
        appsCount: "4 Aplikasi",
        platform: "Android",
        offline: "Offline",
        btnApp: "Halaman Aplikasi",
        btnPrivacy: "Kebijakan Privasi",
        app1Tags: '<span class="mini-tag">Jadwal Salat</span><span class="mini-tag">Kalender Hijriah</span><span class="mini-tag">App: Arab & Inggris</span>',
        app2Tags: '<span class="mini-tag">Bandingkan Harga</span><span class="mini-tag">Hitung Diskon</span><span class="mini-tag">App: Arab & Inggris</span>',
        app3Tags: '<span class="mini-tag">Laporan PDF</span><span class="mini-tag">Cadangan ZIP</span><span class="mini-tag">Peta GPS</span><span class="mini-tag">App: Arab & Inggris</span>',
        app4Tags: '<span class="mini-tag">Hitung Tanggal</span><span class="mini-tag">Laporan PDF</span><span class="mini-tag">App: Arab & Inggris</span>',
      },
      ru: {
        pageTitle: "ZAID BIN SAEED | Разработка Android-приложений",
        heroTitle: 'Профессиональная разработка <span class="accent-word">Android</span>-приложений',
        heroSubtitle: "Креативность • Производительность • Конфиденциальность",
        heroDesc: "Добро пожаловать в официальное портфолио разработчика <strong>ZAID BIN SAEED</strong>. Мы создаём быстрые, практичные офлайн-приложения для Android с полным уважением к конфиденциальности пользователей и без какого-либо отслеживания.",
        highlights: '<span class="highlight-chip">Работает офлайн</span><span class="highlight-chip">Без отслеживания</span><span class="highlight-chip">Создано для Android</span><span class="highlight-chip">Язык приложений: арабский и английский</span>',
        langNotice: "ℹ️ Примечание: этот информационный сайт доступен на нескольких языках, тогда как интерфейс самих приложений в настоящее время поддерживает арабский и английский языки.",
        appsHeading: "Приложения",
        appsCount: "4 приложения",
        platform: "Android",
        offline: "Офлайн",
        btnApp: "Страница приложения",
        btnPrivacy: "Конфиденциальность",
        app1Tags: '<span class="mini-tag">Время намаза</span><span class="mini-tag">Календарь Хиджры</span><span class="mini-tag">Приложение: арабский и английский</span>',
        app2Tags: '<span class="mini-tag">Сравнение цен</span><span class="mini-tag">Расчёт скидок</span><span class="mini-tag">Приложение: арабский и английский</span>',
        app3Tags: '<span class="mini-tag">PDF-отчёты</span><span class="mini-tag">ZIP-бэкап</span><span class="mini-tag">GPS-карты</span><span class="mini-tag">Приложение: арабский и английский</span>',
        app4Tags: '<span class="mini-tag">Счётчик дат</span><span class="mini-tag">PDF-отчёты</span><span class="mini-tag">Приложение: арабский и английский</span>',
      },
      ja: {
        pageTitle: "ZAID BIN SAEED | Androidアプリ開発",
        heroTitle: 'プロフェッショナルな <span class="accent-word">Android</span> アプリ開発',
        heroSubtitle: "創造性 • パフォーマンス • プライバシー",
        heroDesc: "開発者 <strong>ZAID BIN SAEED</strong> の公式ポートフォリオへようこそ。ユーザーのプライバシーを完全に尊重し、トラッキングなしで高速かつ実用的に動作するオフライン重視のAndroidアプリを開発しています。",
        highlights: '<span class="highlight-chip">オフライン動作</span><span class="highlight-chip">トラッキングなし</span><span class="highlight-chip">Android向け設計</span><span class="highlight-chip">アプリUI: アラビア語・英語</span>',
        langNotice: "ℹ️ ご案内：この紹介サイトは多言語に対応していますが、現在のアプリ内インターフェースはアラビア語と英語に対応しています。",
        appsHeading: "アプリケーション",
        appsCount: "4つのアプリ",
        platform: "Android",
        offline: "オフライン",
        btnApp: "アプリページ",
        btnPrivacy: "プライバシーポリシー",
        app1Tags: '<span class="mini-tag">礼拝時間</span><span class="mini-tag">ヒジュラ暦</span><span class="mini-tag">アプリ: アラビア語・英語</span>',
        app2Tags: '<span class="mini-tag">価格比較</span><span class="mini-tag">割引計算</span><span class="mini-tag">アプリ: アラビア語・英語</span>',
        app3Tags: '<span class="mini-tag">PDFレポート</span><span class="mini-tag">ZIPバックアップ</span><span class="mini-tag">GPSマップ</span><span class="mini-tag">アプリ: アラビア語・英語</span>',
        app4Tags: '<span class="mini-tag">日付カウンター</span><span class="mini-tag">PDFレポート</span><span class="mini-tag">アプリ: アラビア語・英語</span>',
      },
      ko: {
        pageTitle: "ZAID BIN SAEED | Android 앱 개발",
        heroTitle: '전문 <span class="accent-word">Android</span> 애플리케이션 개발',
        heroSubtitle: "창의성 • 성능 • 개인정보 보호",
        heroDesc: "개발자 <strong>ZAID BIN SAEED</strong>의 공식 포트폴리오에 오신 것을 환영합니다. 사용자 개인정보를 철저히 존중하며 추적 없이 빠르고 실용적으로 작동하는 오프라인 중심 Android 앱을 만듭니다.",
        highlights: '<span class="highlight-chip">오프라인 작동</span><span class="highlight-chip">추적 없음</span><span class="highlight-chip">Android 전용 설계</span><span class="highlight-chip">앱 언어: 아랍어 및 영어</span>',
        langNotice: "ℹ️ 안내: 이 소개 웹사이트는 여러 언어로 제공되지만, 현재 앱 내부 인터페이스는 아랍어와 영어를 지원합니다.",
        appsHeading: "애플리케이션",
        appsCount: "앱 4개",
        platform: "Android",
        offline: "오프라인",
        btnApp: "앱 페이지",
        btnPrivacy: "개인정보 처리방침",
        app1Tags: '<span class="mini-tag">예배 시간</span><span class="mini-tag">이슬람력</span><span class="mini-tag">앱: 아랍어 및 영어</span>',
        app2Tags: '<span class="mini-tag">가격 비교</span><span class="mini-tag">할인 계산</span><span class="mini-tag">앱: 아랍어 및 영어</span>',
        app3Tags: '<span class="mini-tag">PDF 보고서</span><span class="mini-tag">ZIP 백업</span><span class="mini-tag">GPS 지도</span><span class="mini-tag">앱: 아랍어 및 영어</span>',
        app4Tags: '<span class="mini-tag">날짜 계산기</span><span class="mini-tag">PDF 보고서</span><span class="mini-tag">앱: 아랍어 및 영어</span>',
      },
      th: {
        pageTitle: "ZAID BIN SAEED | พัฒนาแอปพลิเคชัน Android",
        heroTitle: 'พัฒนาแอปพลิเคชัน <span class="accent-word">Android</span> ระดับมืออาชีพ',
        heroSubtitle: "สร้างสรรค์ • ประสิทธิภาพ • ความเป็นส่วนตัว",
        heroDesc: "ยินดีต้อนรับสู่พอร์ตโฟลิโออย่างเป็นทางการของนักพัฒนา <strong>ZAID BIN SAEED</strong> เราพัฒนาแอปพลิเคชัน Android ที่รวดเร็ว ใช้งานได้จริง และทำงานแบบออฟไลน์เป็นหลัก โดยเคารพความเป็นส่วนตัวของผู้ใช้อย่างเต็มที่และไม่มีการติดตามข้อมูล",
        highlights: '<span class="highlight-chip">ทำงานแบบออฟไลน์</span><span class="highlight-chip">ไม่มีการติดตาม</span><span class="highlight-chip">สร้างเพื่อ Android</span><span class="highlight-chip">ภาษาในแอป: อาหรับและอังกฤษ</span>',
        langNotice: "ℹ️ หมายเหตุ: เว็บไซต์แนะนำข้อมูลนี้รองรับหลายภาษา ส่วนอินเทอร์เฟซภายในแอปพลิเคชันรองรับภาษาอาหรับและภาษาอังกฤษในขณะนี้",
        appsHeading: "แอปพลิเคชัน",
        appsCount: "4 แอป",
        platform: "Android",
        offline: "ทำงานออฟไลน์",
        btnApp: "หน้าแอป",
        btnPrivacy: "นโยบายความเป็นส่วนตัว",
        app1Tags: '<span class="mini-tag">เวลาละหมาด</span><span class="mini-tag">ปฏิทินฮิจเราะห์</span><span class="mini-tag">แอป: อาหรับและอังกฤษ</span>',
        app2Tags: '<span class="mini-tag">เปรียบเทียบราคา</span><span class="mini-tag">คำนวณส่วนลด</span><span class="mini-tag">แอป: อาหรับและอังกฤษ</span>',
        app3Tags: '<span class="mini-tag">รายงาน PDF</span><span class="mini-tag">สำรองข้อมูล ZIP</span><span class="mini-tag">แผนที่ GPS</span><span class="mini-tag">แอป: อาหรับและอังกฤษ</span>',
        app4Tags: '<span class="mini-tag">นับวันที่</span><span class="mini-tag">รายงาน PDF</span><span class="mini-tag">แอป: อาหรับและอังกฤษ</span>',
      },
      ur: {
        pageTitle: "ZAID BIN SAEED | اینڈرائیڈ ایپ ڈیولپمنٹ",
        heroTitle: 'پیشہ ورانہ <span class="accent-word">Android</span> ایپس کی تیاری',
        heroSubtitle: "تخلیق • کارکردگی • رازداری",
        heroDesc: "ڈیولپر <strong>ZAID BIN SAEED</strong> کے آفیشل پورٹ فولیو میں خوش آمدید۔ ہم یہاں ایسی تیز رفتار اور عملی اینڈرائیڈ ایپس تیار کرتے ہیں جو صارف کی رازداری کے مکمل احترام اور بغیر کسی ٹریکنگ یا انٹرنیٹ کے کام کرتی ہیں۔",
        highlights: '<span class="highlight-chip">آف لائن کام کرتا ہے</span><span class="highlight-chip">بغیر ٹریکنگ</span><span class="highlight-chip">اینڈرائیڈ کے لیے تیار کردہ</span><span class="highlight-chip">ایپ انٹرفیس: عربی اور انگریزی</span>',
        langNotice: "ℹ️ نوٹ: یہ تعارفی ویب سائٹ متعدد زبانوں میں دستیاب ہے، جبکہ ایپس کا انٹرفیس فی الحال عربی اور انگریزی زبانوں کی سہولت فراہم کرتا ہے۔",
        appsHeading: "ایپلیکیشنز",
        appsCount: "4 ایپس",
        platform: "اینڈرائیڈ",
        offline: "آف لائن",
        btnApp: "ایپ صفحہ",
        btnPrivacy: "رازداری کی پالیسی",
        app1Tags: '<span class="mini-tag">اوقاتِ نماز</span><span class="mini-tag">ہجری کیلنڈر</span><span class="mini-tag">ایپ: عربی اور انگریزی</span>',
        app2Tags: '<span class="mini-tag">قیمتوں کا موازنہ</span><span class="mini-tag">رعایت کا حساب</span><span class="mini-tag">ایپ: عربی اور انگریزی</span>',
        app3Tags: '<span class="mini-tag">PDF رپورٹس</span><span class="mini-tag">ZIP بیک اپ</span><span class="mini-tag">GPS نقشے</span><span class="mini-tag">ایپ: عربی اور انگریزی</span>',
        app4Tags: '<span class="mini-tag">تاریخوں کا حساب</span><span class="mini-tag">PDF رپورٹس</span><span class="mini-tag">ایپ: عربی اور انگریزی</span>',
      },
      hi: {
        pageTitle: "ZAID BIN SAEED | Android ऐप डेवलपमेंट",
        heroTitle: 'प्रोफेशनल <span class="accent-word">Android</span> ऐप डेवलपमेंट',
        heroSubtitle: "रचनात्मकता • प्रदर्शन • गोपनीयता",
        heroDesc: "डेवलपर <strong>ZAID BIN SAEED</strong> के आधिकारिक पोर्टफोलियो में आपका स्वागत है। हम तेज़, व्यावहारिक और ऑफ़लाइन काम करने वाले Android ऐप्स बनाते हैं जो उपयोगकर्ता की गोपनीयता का पूरा सम्मान करते हैं और बिना किसी ट्रैकिंग के काम करते हैं।",
        highlights: '<span class="highlight-chip">ऑफ़लाइन काम करता है</span><span class="highlight-chip">बिना ट्रैकिंग</span><span class="highlight-chip">Android के लिए निर्मित</span><span class="highlight-chip">ऐप UI: अरबी और अंग्रेज़ी</span>',
        langNotice: "ℹ️ सूचना: यह जानकारी वाली वेबसाइट कई भाषाओं में उपलब्ध है, जबकि ऐप्स का इंटरफ़ेस फ़िलहाल अरबी और अंग्रेज़ी का समर्थन करता है।",
        appsHeading: "ऐप्स",
        appsCount: "4 ऐप्स",
        platform: "Android",
        offline: "ऑफ़लाइन",
        btnApp: "ऐप पेज",
        btnPrivacy: "गोपनीयता नीति",
        app1Tags: '<span class="mini-tag">नमाज़ का समय</span><span class="mini-tag">हिजरी कैलेंडर</span><span class="mini-tag">ऐप UI: अरबी और अंग्रेज़ी</span>',
        app2Tags: '<span class="mini-tag">कीमत तुलना</span><span class="mini-tag">छूट गणना</span><span class="mini-tag">ऐप UI: अरबी और अंग्रेज़ी</span>',
        app3Tags: '<span class="mini-tag">PDF रिपोर्ट</span><span class="mini-tag">ZIP बैकअप</span><span class="mini-tag">GPS मैप्स</span><span class="mini-tag">ऐप UI: अरबी और अंग्रेज़ी</span>',
        app4Tags: '<span class="mini-tag">तिथि गणना</span><span class="mini-tag">PDF रिपोर्ट</span><span class="mini-tag">ऐप UI: अरबी और अंग्रेज़ी</span>',
      },
    };

    window.onSiteLangChangeMulti = function (lang) {
      const t = HOME_I18N[lang] || HOME_I18N.ar;

      document.title = t.pageTitle;
      document.getElementById("hero-title").innerHTML = t.heroTitle;
      document.getElementById("hero-subtitle").textContent = t.heroSubtitle;
      document.getElementById("hero-desc").innerHTML = t.heroDesc;
      document.getElementById("hero-highlights").innerHTML = t.highlights;
      document.getElementById("lang-notice").textContent = t.langNotice;
      document.getElementById("apps-heading").textContent = t.appsHeading;
      document.getElementById("apps-count-pill").textContent = t.appsCount;

      /* 1. مواقيت و تقويم */
      document.getElementById("badge-platform-1").textContent = t.platform;
      document.getElementById("badge-mode-1").textContent = t.offline;
      document.getElementById("app-tags-1").innerHTML = t.app1Tags;
      document.getElementById("btn-app-page").textContent = t.btnApp;
      document.getElementById("btn-privacy-page").textContent = t.btnPrivacy;
      document.getElementById("play-btn-text-home").textContent = "Google Play";

      /* 2. التسوق والمقارنة */
      document.getElementById("badge-platform-2").textContent = t.platform;
      document.getElementById("badge-mode-2").textContent = t.offline;
      document.getElementById("app-tags-2").innerHTML = t.app2Tags;
      document.getElementById("btn-app-page-2").textContent = t.btnApp;
      document.getElementById("btn-privacy-page-2").textContent = t.btnPrivacy;
      document.getElementById("play-btn-text-home-2").textContent = "Google Play";

      /* 3. مذكرة المسافر */
      document.getElementById("badge-platform-3").textContent = t.platform;
      document.getElementById("badge-mode-3").textContent = t.offline;
      document.getElementById("app-tags-3").innerHTML = t.app3Tags;
      document.getElementById("btn-app-page-3").textContent = t.btnApp;
      document.getElementById("btn-privacy-page-3").textContent = t.btnPrivacy;
      document.getElementById("play-btn-text-home-3").textContent = "Google Play";

      /* 4. عداد الوقت والمناسبات */
      document.getElementById("badge-platform-4").textContent = t.platform;
      document.getElementById("badge-mode-4").textContent = t.offline;
      document.getElementById("app-tags-4").innerHTML = t.app4Tags;
      document.getElementById("btn-app-page-4").textContent = t.btnApp;
      document.getElementById("btn-privacy-page-4").textContent = t.btnPrivacy;
      document.getElementById("play-btn-text-home-4").textContent = "Google Play";
    };
  </script>
  <script src="./site-layout.js?v=6"></script>
</body>
</html>
