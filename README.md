# ZAID BIN SAEED — GitHub Pages

المستودع الرسمي لموقع **ZAID BIN SAEED** (المطور زيد بن سعيد) وصفحات تطبيقات أندرويد وسياسات الخصوصية وبنود الخدمة عبر **GitHub Pages** (`https://zaidsa9.github.io/`).

## الأقسام والمجلدات

| المجلد / الملف | الوصف | الرابط |
| :--- | :--- | :--- |
| `index.html` | الصفحة الرئيسية للموقع ومعرض التطبيقات | `/` |
| `privacy.html` | سياسة الخصوصية وإخلاء المسؤولية العامة للموقع | `/privacy.html` |
| `terms.html` | بنود الخدمة الموحّدة لجميع التطبيقات | `/terms.html` |
| `faq.html` | صفحة الأسئلة الشائعة | `/faq.html` |
| `404.html` | صفحة الخطأ المخصصة للروابط غير الموجودة | تلقائي عند عدم العثور على الصفحة |
| `PrayerTimes/` | تطبيق **مواقيت و تقويم — Prayer & Calendar** (`com.zaid.prayertimes`) | `/PrayerTimes/index.html` · `privacy.html` |
| `ShoppingCalculator/` | تطبيق **التسوق والمقارنة — Shopping & Compare** (`com.zaid.shoppingcalculator`) | `/ShoppingCalculator/index.html` · `privacy.html` |
| `TravelerDiary/` | تطبيق **مذكرة المسافر — Traveler Diary** (`com.zaid.travelerdiary`) | `/TravelerDiary/index.html` · `privacy.html` |
| `TimeCounter/` | تطبيق **سجل الذكريات — Time Counter** (`com.zaid.timecounter`) | `/TimeCounter/index.html` · `privacy.html` |
| `zaidtv/` | **Zaid TV — تطبيق للشاشات الذكية** (`sa.home.zaidtv` · Android TV / Google TV · Downloader: `2475606` / `aftv.news/2475606`) | `/zaidtv/index.html` |

## ملفات التخطيط والتصميم والهوية

- <span dir="ltr">`header.html` / `footer.html` / `site-layout.js`</span> — العناصر المشتركة وإدارة التخطيط وتبديل اللغات والروابط الآمنة.
- <span dir="ltr">`site-translations.js`</span> — مصدر اللغات (16 لغة مع دعم RTL/LTR) وترجمات الموقع وصفحات التطبيقات وسياسات الخصوصية وبنود الخدمة.
- <span dir="ltr">`assets/app-page.css` / `assets/app-privacy.css`</span> — ملفات التنسيق المشتركة لصفحات التطبيقات وصفحات الخصوصية وبنود الخدمة وقسم التواصل الموحّد.
- <span dir="ltr">`font/`</span> — خطوط محلية (<span dir="ltr">`Noto Sans Devanagari`، `Noto Sans Thai`، `Noto Nastaliq Urdu`</span>) تُحمَّل تلقائياً عند الحاجة عبر <span dir="ltr">`site-layout.js`</span>؛ بينما تستخدم العربية خط <span dir="ltr">`Cairo`</span> وتستخدم لغات LTR خط <span dir="ltr">`Plus Jakarta Sans`</span>.
- <span dir="ltr">`banner.jpg`</span> — البنر الرئيسي للموقع.
- <span dir="ltr">`sitemap.xml` / `robots.txt` / `.well-known/assetlinks.json`</span> — إعدادات الفهرسة وروابط تطبيقات أندرويد.

لإضافة لغة جديدة، أضف رمزها وبياناتها في `site-translations.js` ثم أضف ترجماتها في أقسام الصفحات الموجودة في الملف نفسه.
