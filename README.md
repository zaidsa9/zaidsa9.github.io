# ZAID BIN SAEED — GitHub Pages

المستودع الرسمي لموقع **ZAID BIN SAEED** (المطور زيد بن سعيد) وصفحات تطبيقات أندرويد وسياسات الخصوصية وبنود الخدمة عبر **GitHub Pages** (`https://zaidsa9.github.io/`).

## الأقسام والمجلدات

| المجلد / الملف | الوصف | الرابط |
| :--- | :--- | :--- |
| `index.html` | الصفحة الرئيسية للموقع ومعرض التطبيقات | `/` |
| `privacy.html` | سياسة الخصوصية وإخلاء المسؤولية العامة للموقع | `/privacy.html` |
| `404.html` | صفحة الخطأ المخصصة للروابط غير الموجودة | تلقائي عند عدم العثور على الصفحة |
| `PrayerTimes/` | تطبيق **مواقيت و تقويم — Prayer & Calendar** (`com.zaid.prayertimes`) | `/PrayerTimes/index.html` · `privacy.html` · `terms.html` |
| `ShoppingCalculator/` | تطبيق **التسوق والمقارنة — Shopping & Compare** (`com.zaid.shoppingcalculator`) | `/ShoppingCalculator/index.html` · `privacy.html` · `terms.html` |
| `TravelerDiary/` | تطبيق **مذكرة المسافر — Traveler Diary** (`com.zaid.travelerdiary`) | `/TravelerDiary/index.html` · `privacy.html` · `terms.html` |
| `TimeCounter/` | تطبيق **سجل الذكريات — Time Counter** (`com.zaid.timecounter`) | `/TimeCounter/index.html` · `privacy.html` · `terms.html` |

## ملفات التخطيط والتصميم والهوية

* `header.html` / `footer.html` / `site-layout.js` — العناصر المشتركة وإدارة التخطيط وتبديل اللغات والروابط الآمنة.
* `site-translations.js` — مصدر اللغات (16 لغة مع دعم RTL/LTR) وترجمات الموقع وصفحات التطبيقات وسياسات الخصوصية وبنود الخدمة.
* `assets/app-page.css` / `assets/app-privacy.css` — ملفات التنسيق المشتركة لصفحات التطبيقات وصفحات الخصوصية وبنود الخدمة وقسم التواصل الموحّد.
* `font/` — خطوط محلية (`Noto Sans Devanagari`، `Noto Sans Thai`، `Noto Nastaliq Urdu`) تُحمَّل تلقائياً عند الحاجة عبر `site-layout.js`؛ بينما تستخدم العربية خط `Cairo` ولغات LTR خط `Plus Jakarta Sans`.
* `banner.jpg` — البنر الرئيسي للموقع.
* `sitemap.xml` / `robots.txt` / `.well-known/assetlinks.json` — إعدادات الفهرسة وروابط تطبيقات أندرويد.

لإضافة لغة جديدة، أضف رمزها وبياناتها في `site-translations.js` ثم أضف ترجماتها في أقسام الصفحات الموجودة في الملف نفسه.
