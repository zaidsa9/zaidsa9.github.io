(function () {
  const PRAYER_TIMES_I18N = {
    ar: {
      pageTitle: "مواقيت و تقويم | Prayer & Calendar",
      badges: '<span class="badge">أندرويد</span><span class="badge badge-gold">تقويم أم القرى</span><span class="badge">عربي / English</span><span class="badge">بدون حساب</span>',
      lead: "تطبيق أندرويد متكامل باللغتين العربية والإنجليزية لحساب مواقيت الصلاة بدقة حسب مدينتك مع عدّاد تنازلي لحظي للصلاة القادمة، و19 إشعاراً قابلاً للاختيار والتفعيل حسب رغبتك للأذان والإقامة، وبوصلة اتجاه القبلة، والتقويم الهجري والميلادي مع منازل القمر ومرحلة القمر الحالية وعدّادات رمضان وعيد الفطر وعيد الأضحى، وبطاقة مدينة إضافية لمراقبة مواقيتها ووقتها المحلي والطقس فيها، وودجت الشاشة الرئيسية، وحالة الطقس مع التحويل بين المئوية والفهرنهايت، وأذكار ما بعد الصلاة والسنن الرواتب وأحكام الصلاة.",
      btnPrivacy: "سياسة الخصوصية",
      featuresHeading: "أبرز المزايا",
      featuresCount: "12 ميزة رئيسية",
      featuresGrid: `<div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>
             <span class="feature-tag">دقة لحظية</span>
           </div>
           <h3>مواقيت الصلاة والعدّ التنازلي</h3>
           <p>عرض أوقات الصلوات الخمس والشروق والغروب بدقة حسب موقعك أو مدينتك مع التحديث التلقائي أو اليدوي، وعدّاد تنازلي لحظي للوقت المتبقي للصلاة القادمة والمنقضي من الصلاة السابقة.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></span>
             <span class="feature-tag">19 إشعاراً مخصصاً</span>
           </div>
           <h3>نظام الإشعارات (19 إشعاراً باختيارك)</h3>
           <p>منظومة متكاملة تضم 19 إشعاراً متنوعاً للأذان والإقامة والتنبيهات الزمنية تمنح المستخدم حرية اختيار وتفعيل ما يهمه فقط وضبطه بكل دقة.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">مدينة إضافية</span>
           </div>
           <h3>متابعة مدينة إضافية ومواقيتها وتوقيتها</h3>
           <p>إضافة وتعديل وحذف مدينة إضافية وعرض اسم المدينة والدولة، وحالة الطقس ودرجة الحرارة، والوقت المحلي والجهة الحسابية، والشروق والغروب وفارق التوقيت، ومواقيت الصلوات الخمس كاملة.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg></span>
             <span class="feature-tag">الشاشة الرئيسية</span>
           </div>
           <h3>ودجت الشاشة الرئيسية (Home Screen Widget)</h3>
           <p>ودجت مدمجة للشاشة الرئيسية تعرض مواقيت الصلاة والعدّاد التنازلي للصلاة القادمة والتاريخ دون الحاجة لفتح التطبيق، مع تحديث منتظم وتوافق كامل مع المظهر الداكن والفاتح.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg></span>
             <span class="feature-tag">بوصلة الكعبة</span>
           </div>
           <h3>تحديد اتجاه القبلة بدقة</h3>
           <p>بوصلة تفاعلية تحدد اتجاه الكعبة المشرفة والزاوية والمسافة بدقة بالاعتماد على موقعك الجغرافي وحساسات البوصلة في الهاتف.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></span>
             <span class="feature-tag">أم القرى</span>
           </div>
           <h3>التقويم الهجري والميلادي وتعديل الأيام</h3>
           <p>عرض التاريخ الهجري وفق تقويم أم القرى والتاريخ الميلادي جنباً إلى جنب، مع إمكانية تعديل فرق الأيام الهجرية بسهولة لتوافق الرؤية أو التقويم المحلي.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg></span>
             <span class="feature-tag">منازل القمر</span>
           </div>
           <h3>منازل القمر والمرحلة الحالية</h3>
           <p>عرض تفاعلي لمراحل القمر الثمانية (من المحاق إلى الهلال المتناقص) مع إبراز المرحلة الحالية وشرح مختصر لوضعها ضمن الشهر الهجري.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg></span>
             <span class="feature-tag">مناسبات إسلامية</span>
           </div>
           <h3>عدّادات رمضان وعيد الفطر وعيد الأضحى</h3>
           <p>عدّادات تنازلية واضحة ومحدثة للمناسبات الإسلامية الكبرى: حلول شهر رمضان المبارك، وعيد الفطر، وعيد الأضحى مع مراعاة فرق الأيام الهجرية.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/><path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg></span>
             <span class="feature-tag">°C / °F</span>
           </div>
           <h3>حالة الطقس والتحويل بين المئوية والفهرنهايت</h3>
           <p>عرض درجة الحرارة وحالة الطقس الحالية لمدينتك وموقعك في أعلى الشاشة الرئيسية، مع إمكانية التحويل الفوري بين الدرجة المئوية (°C) والفهرنهايت (°F).</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></span>
             <span class="feature-tag">أذكار وسنن</span>
           </div>
           <h3>أذكار بعد الصلاة والسنن الرواتب وأحكام الصلاة</h3>
           <p>أذكار ما بعد السلام مع تمييز تلقائي بعد كل صلاة، ودليل منظم للسنن الرواتب وشروط الصلاة وأركانها وواجباتها لمرجع سريع وموثوق.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>
             <span class="feature-tag">المساجد والمدن</span>
           </div>
           <h3>أقرب المساجد والبحث اليدوي عن المدن</h3>
           <p>إمكانية البحث واختيار المدينة يدوياً أو الاعتماد على الموقع الحالي، مع عرض أقرب المساجد القريبة لتسهيل الوصول إلى المسجد في وقت الصلاة.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">اللغات والمظهر</span>
           </div>
           <h3>اللغة والأرقام وتناسق المظهر والعمل دون اتصال</h3>
           <p>دعم العربية (RTL) والإنجليزية (LTR) مع اختيار الأرقام العربية أو الهندية، وتناسق المظهر الفاتح والداكن ونمط الودجت والخطوط، مع إمكانية تصفح المواقيت المخزنة دون اتصال بالإنترنت.</p>
         </div>`,
    },
    en: {
      pageTitle: "Prayer & Calendar | مواقيت و تقويم",
      badges: '<span class="badge">Android</span><span class="badge badge-gold">Umm al-Qura Calendar</span><span class="badge">Arabic & English</span><span class="badge">No Account Needed</span>',
      lead: "A complete bilingual (Arabic & English) Android app for accurate city-based prayer times with live next-prayer countdowns, 19 selectable and customizable alerts for Adhan and Iqamah, Qibla compass, Umm al-Qura Hijri and Gregorian calendars with moon phases, current lunar phase, and Ramadan, Eid al-Fitr, and Eid al-Adha countdowns, an additional city card showing prayer timings, local time, and weather, home screen widget, weather with Celsius/Fahrenheit conversion, post-prayer Adhkar, Rawatib Sunnahs, and prayer rulings.",
      btnPrivacy: "Privacy Policy",
      featuresHeading: "Key Features",
      featuresCount: "12 Core Features",
      featuresGrid: `<div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>
             <span class="feature-tag">Live Precision</span>
           </div>
           <h3>Prayer Times & Live Countdowns</h3>
           <p>Accurate daily prayer, sunrise, and sunset timings for your city with automatic or manual refresh, plus live countdowns to the next prayer and elapsed time since the previous one.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></span>
             <span class="feature-tag">19 Custom Alerts</span>
           </div>
           <h3>Notification System (19 Selectable Alerts)</h3>
           <p>Comprehensive suite of 19 customizable Adhan, Iqamah, and time alerts giving users full control to pick, enable, and fine-tune only the notifications that matter to them.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">Additional City</span>
           </div>
           <h3>Additional City Timings, Local Time & Weather</h3>
           <p>Add, edit, or remove an extra city to view city and country name, live temperature and weather condition, local time and calculation method, sunrise, sunset, time offset, and all five daily prayer times.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg></span>
             <span class="feature-tag">Home Screen</span>
           </div>
           <h3>Home Screen Widget</h3>
           <p>Built-in home screen widget displaying prayer timings, next-prayer countdown, and date at a glance without opening the app, with periodic updates and full dark/light theme support.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg></span>
             <span class="feature-tag">Kaaba Compass</span>
           </div>
           <h3>Accurate Qibla Direction</h3>
           <p>Interactive Qibla compass displaying exact Kaaba bearing, angle, and distance using your current location and device orientation sensors.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></span>
             <span class="feature-tag">Umm al-Qura</span>
           </div>
           <h3>Hijri & Gregorian Calendars & Day Offset</h3>
           <p>Official Umm al-Qura Hijri and Gregorian dates side by side, with manual Hijri day-offset adjustment to match local sighting or calendar preferences.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg></span>
             <span class="feature-tag">Moon Phases</span>
           </div>
           <h3>Moon Phases & Current Lunar Stage</h3>
           <p>Interactive view of the eight lunar phases (from New Moon to Waning Crescent) highlighting the current phase with a concise note on its position in the Hijri month.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg></span>
             <span class="feature-tag">Islamic Events</span>
           </div>
           <h3>Ramadan, Eid al-Fitr & Eid al-Adha Countdowns</h3>
           <p>Clear, live countdowns to major Islamic occasions: the start of Ramadan, Eid al-Fitr, and Eid al-Adha, accounting for your Hijri day offset.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/><path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg></span>
             <span class="feature-tag">°C / °F</span>
           </div>
           <h3>Local Weather & Celsius / Fahrenheit Toggle</h3>
           <p>Shows current temperature and weather conditions for your city and location in the main header, with instant switching between Celsius (°C) and Fahrenheit (°F).</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></span>
             <span class="feature-tag">Adhkar & Guide</span>
           </div>
           <h3>Post-Prayer Adhkar, Rawatib Sunnahs & Rulings</h3>
           <p>Post-prayer supplications with automatic highlighting after each prayer, plus a structured guide to Rawatib Sunnahs and prayer conditions, pillars, and obligations.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>
             <span class="feature-tag">Mosques & Cities</span>
           </div>
           <h3>Nearby Mosques & Manual City Search</h3>
           <p>Search and pick cities manually or use your current location, along with nearby mosques to help locate a masjid at prayer time.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">Language & Theme</span>
           </div>
           <h3>Language, Numerals, Theme Consistency & Offline Access</h3>
           <p>Arabic (RTL) and English (LTR) support with Arabic or Indic numeral options, consistent light and dark theming with widget styles and fonts, plus offline access to cached prayer times.</p>
         </div>`,
    },
    es: {
      pageTitle: "Horarios y Calendario | Prayer & Calendar",
      badges: '<span class="badge">Android</span><span class="badge badge-gold">Calendario Umm al-Qura</span><span class="badge">App: Árabe e Inglés</span><span class="badge">Sin cuenta</span>',
      lead: "Una aplicación Android completa (con interfaz en árabe e inglés) para calcular con precisión los horarios de oración según tu ciudad con cuenta regresiva en vivo hacia la próxima oración, 19 alertas seleccionables y personalizables para el Adhan y el Iqamah, brújula de la Qibla, calendarios Hijri (Umm al-Qura) y Gregoriano con fases lunares, fase lunar actual y cuentas regresivas para Ramadán, Eid al-Fitr y Eid al-Adha, tarjeta de ciudad adicional con horarios, hora local y clima, widget de pantalla de inicio, clima con conversión entre Celsius y Fahrenheit, Adhkar después de la oración, Sunnahs Rawatib y normas de la oración.",
      btnPrivacy: "Política de privacidad",
      featuresHeading: "Características principales",
      featuresCount: "12 funciones clave",
      featuresGrid: `<div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>
             <span class="feature-tag">Precisión en vivo</span>
           </div>
           <h3>Horarios de oración y cuentas regresivas</h3>
           <p>Horarios diarios precisos de oración, amanecer y atardecer para tu ciudad con actualización automática o manual, además de cuentas regresivas en vivo hacia la próxima oración y tiempo transcurrido desde la anterior.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></span>
             <span class="feature-tag">19 alertas personalizadas</span>
           </div>
           <h3>Sistema de notificaciones (19 alertas seleccionables)</h3>
           <p>Conjunto completo de 19 alertas personalizables para Adhan, Iqamah y avisos horarios que te permiten elegir, activar y ajustar únicamente las notificaciones que te interesan.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">Ciudad adicional</span>
           </div>
           <h3>Horarios, hora local y clima de ciudad adicional</h3>
           <p>Añade, edita o elimina una ciudad adicional para ver su nombre y país, temperatura y clima en vivo, hora local y método de cálculo, amanecer, atardecer, diferencia horaria y las cinco oraciones diarias.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg></span>
             <span class="feature-tag">Pantalla de inicio</span>
           </div>
           <h3>Widget de pantalla de inicio</h3>
           <p>Widget integrado para la pantalla de inicio que muestra los horarios de oración, la cuenta regresiva hacia la próxima oración y la fecha sin abrir la app, con actualizaciones periódicas y soporte de tema claro/oscuro.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg></span>
             <span class="feature-tag">Brújula de la Kaaba</span>
           </div>
           <h3>Dirección exacta de la Qibla</h3>
           <p>Brújula interactiva de la Qibla que muestra el rumbo exacto hacia la Kaaba, el ángulo y la distancia mediante tu ubicación actual y los sensores del dispositivo.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></span>
             <span class="feature-tag">Umm al-Qura</span>
           </div>
           <h3>Calendarios Hijri y Gregoriano y ajuste de días</h3>
           <p>Fechas Hijri oficiales de Umm al-Qura y Gregorianas lado a lado, con ajuste manual de días Hijri para adaptarse al avistamiento lunar o calendario local.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg></span>
             <span class="feature-tag">Fases lunares</span>
           </div>
           <h3>Fases de la luna y etapa lunar actual</h3>
           <p>Vista interactiva de las ocho fases lunares (desde Luna Nueva hasta Cuarto Menguante) destacando la fase actual con una nota breve sobre su posición en el mes Hijri.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg></span>
             <span class="feature-tag">Eventos islámicos</span>
           </div>
           <h3>Cuentas regresivas para Ramadán, Eid al-Fitr y Eid al-Adha</h3>
           <p>Cuentas regresivas claras y en vivo hacia las principales ocasiones islámicas: inicio de Ramadán, Eid al-Fitr y Eid al-Adha, teniendo en cuenta tu ajuste de días Hijri.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/><path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg></span>
             <span class="feature-tag">°C / °F</span>
           </div>
           <h3>Clima local y cambio entre Celsius y Fahrenheit</h3>
           <p>Muestra la temperatura actual y las condiciones climáticas de tu ciudad en la cabecera principal, con cambio instantáneo entre grados Celsius (°C) y Fahrenheit (°F).</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></span>
             <span class="feature-tag">Adhkar y guía</span>
           </div>
           <h3>Adhkar tras la oración, Sunnahs Rawatib y normas</h3>
           <p>Súplicas posteriores a la oración con resaltado automático tras cada rezo, además de una guía estructurada sobre las Sunnahs Rawatib y las condiciones, pilares y obligaciones de la oración.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>
             <span class="feature-tag">Mezquitas y ciudades</span>
           </div>
           <h3>Mezquitas cercanas y búsqueda manual de ciudades</h3>
           <p>Busca y elige ciudades manualmente o usa tu ubicación actual, junto con las mezquitas cercanas para encontrar una mezquita a la hora de orar.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">Idioma y temas</span>
           </div>
           <h3>Idioma, numerales, temas y acceso sin conexión</h3>
           <p>Soporte en árabe (RTL) e inglés (LTR) dentro de la app con opción de numerales árabes o índicos, coherencia de tema claro/oscuro y acceso sin conexión a horarios guardados.</p>
         </div>`,
    },
    pt: {
      pageTitle: "Horários e Calendário | Prayer & Calendar",
      badges: '<span class="badge">Android</span><span class="badge badge-gold">Calendário Umm al-Qura</span><span class="badge">App: Árabe e Inglês</span><span class="badge">Sem conta</span>',
      lead: "Um aplicativo Android completo (com interface em árabe e inglês) para calcular com precisão os horários de oração da sua cidade com contagem regressiva ao vivo para a próxima oração, 19 alertas selecionáveis e personalizáveis para Adhan e Iqamah, bússola da Qibla, calendários Hijri (Umm al-Qura) e Gregoriano com fases da lua, fase lunar atual e contagens regressivas para o Ramadã, Eid al-Fitr e Eid al-Adha, cartão de cidade adicional com horários, hora local e clima, widget da tela inicial, clima com conversão entre Celsius e Fahrenheit, Adhkar pós-oração, Sunnahs Rawatib e regras da oração.",
      btnPrivacy: "Política de privacidade",
      featuresHeading: "Principais recursos",
      featuresCount: "12 recursos principais",
      featuresGrid: `<div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>
             <span class="feature-tag">Precisão ao vivo</span>
           </div>
           <h3>Horários de oração e contagens regressivas</h3>
           <p>Horários diários precisos de oração, nascer e pôr do sol para sua cidade com atualização automática ou manual, além de contagens regressivas ao vivo para a próxima oração e tempo decorrido desde a anterior.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></span>
             <span class="feature-tag">19 alertas personalizados</span>
           </div>
           <h3>Sistema de notificações (19 alertas selecionáveis)</h3>
           <p>Conjunto completo de 19 alertas personalizáveis para Adhan, Iqamah e avisos de horário que oferecem controle total para escolher, ativar e ajustar apenas as notificações importantes para você.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">Cidade adicional</span>
           </div>
           <h3>Horários, hora local e clima de cidade adicional</h3>
           <p>Adicione, edite ou remova uma cidade extra para visualizar nome da cidade e país, temperatura e clima ao vivo, hora local e método de cálculo, nascer e pôr do sol, fuso horário e todas as cinco orações diárias.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg></span>
             <span class="feature-tag">Tela inicial</span>
           </div>
           <h3>Widget da tela inicial</h3>
           <p>Widget integrado à tela inicial exibindo horários de oração, contagem regressiva para a próxima oração e data rapidamente sem abrir o aplicativo, com atualizações periódicas e suporte a temas claro/escuro.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg></span>
             <span class="feature-tag">Bússola da Kaaba</span>
           </div>
           <h3>Direção exata da Qibla</h3>
           <p>Bússola interativa da Qibla mostrando direção exata da Kaaba, ângulo e distância usando sua localização atual e os sensores do dispositivo.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></span>
             <span class="feature-tag">Umm al-Qura</span>
           </div>
           <h3>Calendários Hijri e Gregoriano e ajuste de dias</h3>
           <p>Datas oficiais Hijri de Umm al-Qura e Gregorianas lado a lado, com ajuste manual de diferença de dias Hijri para corresponder à observação ou preferência local.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg></span>
             <span class="feature-tag">Fases da lua</span>
           </div>
           <h3>Fases da lua e estágio lunar atual</h3>
           <p>Visualização interativa das oito fases lunares (da Lua Nova ao Quarto Minguante) destacando a fase atual com uma nota resumida sobre sua posição no mês Hijri.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg></span>
             <span class="feature-tag">Eventos islâmicos</span>
           </div>
           <h3>Contagens regressivas para Ramadã, Eid al-Fitr e Eid al-Adha</h3>
           <p>Contagens regressivas claras e ao vivo para as principais ocasiões islâmicas: início do Ramadã, Eid al-Fitr e Eid al-Adha, considerando o ajuste de dias Hijri.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/><path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg></span>
             <span class="feature-tag">°C / °F</span>
           </div>
           <h3>Clima local e alternância Celsius / Fahrenheit</h3>
           <p>Exibe temperatura atual e condições climáticas da sua cidade no cabeçalho principal, com alternância instantânea entre Celsius (°C) e Fahrenheit (°F).</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></span>
             <span class="feature-tag">Adhkar e guia</span>
           </div>
           <h3>Adhkar pós-oração, Sunnahs Rawatib e regras</h3>
           <p>Súplicas pós-oração com destaque automático após cada oração, além de um guia estruturado sobre Sunnahs Rawatib e condições, pilares e obrigações da oração.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>
             <span class="feature-tag">Mesquitas e cidades</span>
           </div>
           <h3>Mesquitas próximas e busca manual de cidades</h3>
           <p>Pesquise e selecione cidades manualmente ou use sua localização atual, juntamente com mesquitas próximas para localizar uma mesquita na hora da oração.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">Idioma e tema</span>
           </div>
           <h3>Idioma, numerais, temas e acesso offline</h3>
           <p>Suporte em árabe (RTL) e inglês (LTR) dentro do app com opção de numerais árabes ou índicos, consistência de tema claro/escuro e acesso offline aos horários salvos.</p>
         </div>`,
    },
    id: {
      pageTitle: "Waktu Salat & Kalender | Prayer & Calendar",
      badges: '<span class="badge">Android</span><span class="badge badge-gold">Kalender Umm al-Qura</span><span class="badge">App: Arab & Inggris</span><span class="badge">Tanpa Akun</span>',
      lead: "Aplikasi Android lengkap (antarmuka Arab & Inggris) untuk menghitung waktu salat secara akurat berdasarkan kota Anda dengan hitung mundur langsung menuju salat berikutnya, 19 notifikasi Adzan dan Iqamah yang dapat dipilih dan disesuaikan, kompas Kiblat, kalender Hijriah Umm al-Qura dan Masehi beserta fase bulan, fase bulan saat ini, serta hitung mundur Ramadan, Idul Fitri, dan Idul Adha, kartu kota tambahan dengan jadwal salat, waktu lokal, dan cuaca, widget layar utama, cuaca dengan konversi Celsius/Fahrenheit, dzikir setelah salat, Sunnah Rawatib, dan hukum-hukum salat.",
      btnPrivacy: "Kebijakan Privasi",
      featuresHeading: "Fitur Utama",
      featuresCount: "12 Fitur Utama",
      featuresGrid: `<div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>
             <span class="feature-tag">Presisi Langsung</span>
           </div>
           <h3>Waktu Salat & Hitung Mundur Langsung</h3>
           <p>Jadwal salat harian, terbit, dan terbenam matahari yang akurat untuk kota Anda dengan pembaruan otomatis atau manual, serta hitung mundur langsung menuju salat berikutnya dan waktu berlalu sejak salat sebelumnya.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></span>
             <span class="feature-tag">19 Pengingat Kustom</span>
           </div>
           <h3>Sistem Notifikasi (19 Pengingat Pilihan)</h3>
           <p>Rangkaian lengkap 19 notifikasi Adzan, Iqamah, dan pengingat waktu yang dapat disesuaikan agar Anda bebas memilih, mengaktifkan, dan mengatur pengingat yang diperlukan saja.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">Kota Tambahan</span>
           </div>
           <h3>Jadwal, Waktu Lokal & Cuaca Kota Tambahan</h3>
           <p>Tambah, ubah, atau hapus kota tambahan untuk melihat nama kota dan negara, suhu dan cuaca langsung, waktu lokal dan metode perhitungan, terbit, terbenam, selisih waktu, serta kelima jadwal salat harian.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg></span>
             <span class="feature-tag">Layar Utama</span>
           </div>
           <h3>Widget Layar Utama (Home Screen Widget)</h3>
           <p>Widget layar utama bawaan yang menampilkan jadwal salat, hitung mundur salat berikutnya, dan tanggal secara sekilas tanpa membuka aplikasi, dengan pembaruan berkala serta dukungan tema gelap/terang.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg></span>
             <span class="feature-tag">Kompas Ka'bah</span>
           </div>
           <h3>Arah Kiblat yang Akurat</h3>
           <p>Kompas Kiblat interaktif yang menampilkan arah, sudut, dan jarak tepat menuju Ka'bah menggunakan lokasi Anda saat ini dan sensor orientasi perangkat.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></span>
             <span class="feature-tag">Umm al-Qura</span>
           </div>
           <h3>Kalender Hijriah & Masehi serta Koreksi Hari</h3>
           <p>Tanggal resmi Hijriah Umm al-Qura dan Masehi berdampingan, dilengkapi penyesuaian selisih hari Hijriah secara manual agar sesuai dengan rukyat atau kalender setempat.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg></span>
             <span class="feature-tag">Fase Bulan</span>
           </div>
           <h3>Fase Bulan & Tahap Lunar Saat Ini</h3>
           <p>Tampilan interaktif delapan fase bulan (dari Bulan Baru hingga Sabit Akhir) yang menyoroti fase saat ini beserta catatan singkat posisinya dalam bulan Hijriah.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg></span>
             <span class="feature-tag">Hari Besar Islam</span>
           </div>
           <h3>Hitung Mundur Ramadan, Idul Fitri & Idul Adha</h3>
           <p>Hitung mundur langsung yang jelas menuju momen besar Islam: awal Ramadan, Idul Fitri, dan Idul Adha, dengan memperhitungkan koreksi hari Hijriah Anda.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/><path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg></span>
             <span class="feature-tag">°C / °F</span>
           </div>
           <h3>Cuaca Lokal & Pilihan Celsius / Fahrenheit</h3>
           <p>Menampilkan suhu saat ini dan kondisi cuaca kota Anda di bagian atas layar utama, dengan pergantian instan antara Celsius (°C) dan Fahrenheit (°F).</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></span>
             <span class="feature-tag">Dzikir & Panduan</span>
           </div>
           <h3>Dzikir Setelah Salat, Sunnah Rawatib & Hukum Salat</h3>
           <p>Bacaan dzikir setelah salat dengan penandaan otomatis usai setiap salat, serta panduan terstruktur Sunnah Rawatib, syarat, rukun, dan wajib salat.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>
             <span class="feature-tag">Masjid & Kota</span>
           </div>
           <h3>Masjid Terdekat & Pencarian Kota Manual</h3>
           <p>Cari dan pilih kota secara manual atau gunakan lokasi saat ini, dilengkapi daftar masjid terdekat untuk memudahkan menemukan masjid saat waktu salat tiba.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">Bahasa & Tema</span>
           </div>
           <h3>Bahasa, Angka, Konsistensi Tema & Akses Offline</h3>
           <p>Dukungan bahasa Arab (RTL) dan Inggris (LTR) di dalam aplikasi dengan pilihan angka Arab atau India, tema terang dan gelap yang serasi, serta akses offline ke jadwal salat tersimpan.</p>
         </div>`,
    },
    hi: {
      pageTitle: "समय और कैलेंडर | Prayer & Calendar",
      badges: '<span class="badge">Android</span><span class="badge badge-gold">उम्म अल-क़ुरा कैलेंडर</span><span class="badge">ऐप: अरबी और अंग्रेज़ी</span><span class="badge">बिना खाता</span>',
      lead: "आपके शहर के अनुसार सटीक नमाज़ के समय, अगली नमाज़ के लिए लाइव काउंटडाउन, अज़ान और इक़ामत के लिए 19 चुनने योग्य व अनुकूलन योग्य अलर्ट, क़िबला कंपास, चंद्र कलाओं और वर्तमान चंद्र चरण के साथ उम्म अल-क़ुरा हिजरी व ग्रेगोरियन कैलेंडर, रमज़ान, ईद अल-फ़ित्र और ईद अल-अज़हा काउंटडाउन, अतिरिक्त शहर कार्ड (समय, स्थानीय समय और मौसम सहित), होम स्क्रीन विजेट, सेल्सियस/फ़ारेनहाइट रूपांतरण के साथ मौसम, नमाज़ के बाद के अज़कार, रवातिब सुन्नतें और नमाज़ के नियम प्रदान करने वाला संपूर्ण Android ऐप।",
      btnPrivacy: "गोपनीयता नीति",
      featuresHeading: "मुख्य विशेषताएं",
      featuresCount: "12 प्रमुख विशेषताएं",
      featuresGrid: `<div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>
             <span class="feature-tag">लाइव सटीकता</span>
           </div>
           <h3>नमाज़ का समय और लाइव काउंटडाउन</h3>
           <p>स्वचालित या मैनुअल रिफ़्रेश के साथ आपके शहर के दैनिक नमाज़, सूर्योदय और सूर्यास्त के सटीक समय, साथ ही अगली नमाज़ के लिए लाइव काउंटडाउन और पिछली नमाज़ के बाद बीता समय।</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></span>
             <span class="feature-tag">19 कस्टम अलर्ट</span>
           </div>
           <h3>नोटिफ़िकेशन सिस्टम (19 चुनने योग्य अलर्ट)</h3>
           <p>अज़ान, इक़ामत और समय रिमाइंडर के 19 अनुकूलन योग्य अलर्ट की पूर्ण प्रणाली, जो आपको केवल ज़रूरी सूचनाएं चुनने, सक्रिय करने और सटीक रूप से समायोजित करने की स्वतंत्रता देती है।</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">अतिरिक्त शहर</span>
           </div>
           <h3>अतिरिक्त शहर का समय, स्थानीय समय और मौसम</h3>
           <p>शहर और देश का नाम, लाइव तापमान व मौसम, स्थानीय समय और गणना विधि, सूर्योदय, सूर्यास्त, समय अंतर और सभी पाँच दैनिक नमाज़ के समय देखने के लिए अतिरिक्त शहर जोड़ें, संपादित करें या हटाएं।</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg></span>
             <span class="feature-tag">होम स्क्रीन</span>
           </div>
           <h3>होम स्क्रीन विजेट (Home Screen Widget)</h3>
           <p>ऐप खोले बिना नमाज़ के समय, अगली नमाज़ का काउंटडाउन और तारीख तुरंत दिखाने वाला होम स्क्रीन विजेट, नियमित अपडेट और डार्क/लाइट थीम के पूर्ण समर्थन के साथ।</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg></span>
             <span class="feature-tag">काबा कंपास</span>
           </div>
           <h3>सटीक क़िबला दिशा</h3>
           <p>आपके वर्तमान स्थान और फ़ोन के ओरिएंटेशन सेंसर की मदद से काबा की सटीक दिशा, कोण और दूरी दिखाने वाला इंटरैक्टिव क़िबला कंपास।</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></span>
             <span class="feature-tag">उम्म अल-क़ुरा</span>
           </div>
           <h3>हिजरी और ग्रेगोरियन कैलेंडर व दिन समायोजन</h3>
           <p>आधिकारिक उम्म अल-क़ुरा हिजरी और ग्रेगोरियन तारीखें साथ-साथ देखें, स्थानीय चाँद दिखने या कैलेंडर के अनुसार हिजरी दिन अंतर को आसानी से समायोजित करें।</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg></span>
             <span class="feature-tag">चंद्र कलाएं</span>
           </div>
           <h3>चंद्र कलाएं और वर्तमान चंद्र चरण</h3>
           <p>आठ चंद्र चरणों (अमावस्या से क्षीण अर्धचंद्र तक) का इंटरैक्टिव दृश्य, वर्तमान चरण को हाइलाइट करते हुए हिजरी महीने में उसकी स्थिति पर संक्षिप्त नोट के साथ।</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg></span>
             <span class="feature-tag">इस्लामी अवसर</span>
           </div>
           <h3>रमज़ान, ईद अल-फ़ित्र और ईद अल-अज़हा काउंटडाउन</h3>
           <p>आपके हिजरी दिन समायोजन को ध्यान में रखते हुए प्रमुख इस्लामी अवसरों—रमज़ान की शुरुआत, ईद अल-फ़ित्र और ईद अल-अज़हा—के स्पष्ट व लाइव काउंटडाउन।</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/><path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg></span>
             <span class="feature-tag">°C / °F</span>
           </div>
           <h3>स्थानीय मौसम और सेल्सियस / फ़ारेनहाइट विकल्प</h3>
           <p>मुख्य शीर्ष भाग में आपके शहर का वर्तमान तापमान और मौसम दिखाता है, साथ ही सेल्सियस (°C) और फ़ारेनहाइट (°F) के बीच तुरंत बदलने की सुविधा।</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></span>
             <span class="feature-tag">अज़कार व मार्गदर्शिका</span>
           </div>
           <h3>नमाज़ के बाद अज़कार, रवातिब सुन्नतें और नियम</h3>
           <p>हर नमाज़ के बाद स्वचालित हाइलाइट के साथ नमाज़ के बाद की दुआएं, तथा रवातिब सुन्नतों और नमाज़ की शर्तों, फ़र्ज़ व वाजिबात की व्यवस्थित मार्गदर्शिका।</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>
             <span class="feature-tag">मस्जिदें और शहर</span>
           </div>
           <h3>नज़दीकी मस्जिदें और मैनुअल शहर खोज</h3>
           <p>मैनुअल रूप से शहर खोजें व चुनें या वर्तमान स्थान का उपयोग करें, साथ ही नमाज़ के समय मस्जिद तक आसानी से पहुँचने के लिए नज़दीकी मस्जिदों की सूची।</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">भाषा और थीम</span>
           </div>
           <h3>भाषा, अंक, थीम संगति और ऑफ़लाइन पहुँच</h3>
           <p>ऐप के भीतर अरबी (RTL) और अंग्रेज़ी (LTR) समर्थन के साथ अरबी या इंडिक अंक चुनने का विकल्प, सुसंगत लाइट व डार्क थीम, और सहेजे गए नमाज़ समय की ऑफ़लाइन पहुँच।</p>
         </div>`,
    },
    de: {
      pageTitle: "Gebetszeiten & Kalender | Prayer & Calendar",
      badges: '<span class="badge">Android</span><span class="badge badge-gold">Umm al-Qura-Kalender</span><span class="badge">App: Arabisch & Englisch</span><span class="badge">Kein Konto nötig</span>',
      lead: "Eine umfassende zweisprachige Android-App (Arabisch & Englisch) zur präzisen Berechnung der Gebetszeiten für Ihre Stadt mit Live-Countdown zum nächsten Gebet, 19 auswählbaren und anpassbaren Benachrichtigungen für Adhan und Iqamah, Qibla-Kompass, Hijri- (Umm al-Qura) und Gregorianischem Kalender mit Mondphasen, aktueller Mondphase sowie Countdowns für Ramadan, Eid al-Fitr und Eid al-Adha, einer Karte für eine zusätzliche Stadt mit Gebetszeiten, Ortszeit und Wetter, Startbildschirm-Widget, Wetteranzeige mit Celsius/Fahrenheit-Umrechnung, Adhkar nach dem Gebet, Rawatib-Sunnah-Gebeten und Gebetsregeln.",
      btnPrivacy: "Datenschutz",
      featuresHeading: "Hauptfunktionen",
      featuresCount: "12 Kernfunktionen",
      featuresGrid: `<div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>
             <span class="feature-tag">Live-Präzision</span>
           </div>
           <h3>Gebetszeiten & Live-Countdowns</h3>
           <p>Präzise tägliche Gebets-, Sonnenaufgangs- und Sonnenuntergangszeiten für Ihre Stadt mit automatischer oder manueller Aktualisierung sowie Live-Countdowns bis zum nächsten Gebet und der vergangenen Zeit seit dem vorherigen.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></span>
             <span class="feature-tag">19 eigene Alarme</span>
           </div>
           <h3>Benachrichtigungssystem (19 wählbare Alarme)</h3>
           <p>Umfangreiches System aus 19 anpassbaren Adhan-, Iqamah- und Zeitbenachrichtigungen, mit dem Sie genau die Hinweise auswählen, aktivieren und feinabstimmen können, die Ihnen wichtig sind.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">Zusätzliche Stadt</span>
           </div>
           <h3>Gebetszeiten, Ortszeit & Wetter einer weiteren Stadt</h3>
           <p>Fügen Sie eine zusätzliche Stadt hinzu, bearbeiten oder entfernen Sie sie, um Stadt- und Landesnamen, Live-Temperatur und Wetterlage, Ortszeit und Berechnungsmethode, Sonnenauf- und -untergang, Zeitverschiebung sowie alle fünf täglichen Gebetszeiten anzuzeigen.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg></span>
             <span class="feature-tag">Startbildschirm</span>
           </div>
           <h3>Startbildschirm-Widget (Home Screen Widget)</h3>
           <p>Integriertes Startbildschirm-Widget, das Gebetszeiten, den Countdown zum nächsten Gebet und das Datum auf einen Blick anzeigt, ohne die App zu öffnen – mit regelmäßiger Aktualisierung und voller Unterstützung für helles und dunkles Design.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg></span>
             <span class="feature-tag">Kaaba-Kompass</span>
           </div>
           <h3>Präzise Qibla-Richtung</h3>
           <p>Interaktiver Qibla-Kompass, der mithilfe Ihres aktuellen Standorts und der Gerätesensoren die exakte Richtung zur Kaaba sowie Winkel und Entfernung anzeigt.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></span>
             <span class="feature-tag">Umm al-Qura</span>
           </div>
           <h3>Hijri- & Gregorianischer Kalender mit Tageskorrektur</h3>
           <p>Offizielles Umm-al-Qura-Hijri-Datum und Gregorianisches Datum nebeneinander, inklusive manueller Anpassung der Hijri-Tagesdifferenz passend zur lokalen Mondsichtung oder Kalendervorgabe.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg></span>
             <span class="feature-tag">Mondphasen</span>
           </div>
           <h3>Mondphasen & aktuelle Mondstufe</h3>
           <p>Interaktive Ansicht der acht Mondphasen (vom Neumond bis zur abnehmenden Sichel) mit Hervorhebung der aktuellen Phase und einem kurzen Hinweis auf ihre Stellung im Hijri-Monat.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg></span>
             <span class="feature-tag">Islamische Anlässe</span>
           </div>
           <h3>Countdowns für Ramadan, Eid al-Fitr & Eid al-Adha</h3>
           <p>Übersichtliche Live-Countdowns bis zu den wichtigsten islamischen Anlässen – Beginn des Ramadan, Eid al-Fitr und Eid al-Adha – unter Berücksichtigung Ihrer Hijri-Tageskorrektur.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/><path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg></span>
             <span class="feature-tag">°C / °F</span>
           </div>
           <h3>Lokales Wetter & Celsius / Fahrenheit-Umschaltung</h3>
           <p>Zeigt die aktuelle Temperatur und Wetterlage Ihrer Stadt im oberen Hauptbereich an, mit sofortiger Umschaltung zwischen Grad Celsius (°C) und Fahrenheit (°F).</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></span>
             <span class="feature-tag">Adhkar & Leitfaden</span>
           </div>
           <h3>Adhkar nach dem Gebet, Rawatib-Sunnahs & Gebetsregeln</h3>
           <p>Bittgebete nach dem Gebet mit automatischer Hervorhebung nach jedem Gebet sowie ein strukturierter Leitfaden zu den Rawatib-Sunnah-Gebeten und den Bedingungen, Säulen und Pflichten des Gebets.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>
             <span class="feature-tag">Moscheen & Städte</span>
           </div>
           <h3>Nahegelegene Moscheen & manuelle Stadtsuche</h3>
           <p>Suchen und wählen Sie Städte manuell aus oder nutzen Sie Ihren aktuellen Standort – ergänzt durch nahegelegene Moscheen, um zur Gebetszeit schnell eine Moschee zu finden.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">Sprache & Design</span>
           </div>
           <h3>Sprache, Ziffern, Design-Konsistenz & Offline-Zugriff</h3>
           <p>Unterstützung für Arabisch (RTL) und Englisch (LTR) in der App mit Wahl zwischen arabischen und indischen Ziffern, einheitlichem hellem und dunklem Design samt Widget-Stilen und Schriftarten sowie Offline-Zugriff auf gespeicherte Gebetszeiten.</p>
         </div>`,
    },
    fr: {
      pageTitle: "Horaires et Calendrier | Prayer & Calendar",
      badges: '<span class="badge">Android</span><span class="badge badge-gold">Calendrier Umm al-Qura</span><span class="badge">App : Arabe et Anglais</span><span class="badge">Sans compte</span>',
      lead: "Une application Android complète (interface en arabe et en anglais) pour calculer avec précision les horaires de prière selon votre ville avec compte à rebours en direct vers la prochaine prière, 19 alertes sélectionnables et personnalisables pour l'Adhan et l'Iqamah, boussole de la Qibla, calendriers Hégirien (Umm al-Qura) et Grégorien avec phases lunaires, phase lunaire actuelle et comptes à rebours pour le Ramadan, l'Aïd al-Fitr et l'Aïd al-Adha, carte de ville supplémentaire affichant les horaires, l'heure locale et la météo, widget d'écran d'accueil, météo avec conversion Celsius/Fahrenheit, Adhkar après la prière, Sunnahs Rawatib et règles de la prière.",
      btnPrivacy: "Confidentialité",
      featuresHeading: "Fonctionnalités principales",
      featuresCount: "12 fonctionnalités clés",
      featuresGrid: `<div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>
             <span class="feature-tag">Précision en direct</span>
           </div>
           <h3>Horaires de prière et comptes à rebours</h3>
           <p>Horaires quotidiens précis des prières, du lever et du coucher du soleil pour votre ville avec actualisation automatique ou manuelle, ainsi que des comptes à rebours en direct jusqu'à la prochaine prière et le temps écoulé depuis la précédente.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></span>
             <span class="feature-tag">19 alertes personnalisées</span>
           </div>
           <h3>Système de notifications (19 alertes au choix)</h3>
           <p>Ensemble complet de 19 alertes personnalisables pour l'Adhan, l'Iqamah et les rappels horaires vous permettant de choisir, activer et régler uniquement les notifications qui vous intéressent.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">Ville supplémentaire</span>
           </div>
           <h3>Horaires, heure locale et météo d'une ville supplémentaire</h3>
           <p>Ajoutez, modifiez ou supprimez une ville supplémentaire pour consulter le nom de la ville et du pays, la température et la météo en direct, l'heure locale et la méthode de calcul, le lever et le coucher du soleil, le décalage horaire ainsi que les cinq prières quotidiennes.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg></span>
             <span class="feature-tag">Écran d'accueil</span>
           </div>
           <h3>Widget d'écran d'accueil (Home Screen Widget)</h3>
           <p>Widget intégré à l'écran d'accueil affichant d'un coup d'œil les horaires de prière, le compte à rebours vers la prochaine prière et la date sans ouvrir l'application, avec mises à jour régulières et prise en charge complète des thèmes clair et sombre.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg></span>
             <span class="feature-tag">Boussole de la Kaaba</span>
           </div>
           <h3>Direction précise de la Qibla</h3>
           <p>Boussole interactive de la Qibla indiquant avec précision l'orientation vers la Kaaba, l'angle et la distance à partir de votre position actuelle et des capteurs de votre téléphone.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></span>
             <span class="feature-tag">Umm al-Qura</span>
           </div>
           <h3>Calendriers Hégirien et Grégorien et ajustement des jours</h3>
           <p>Dates officielles Hégirienne Umm al-Qura et Grégorienne côte à côte, avec ajustement manuel de l'écart de jours hégiriens pour correspondre à l'observation lunaire ou au calendrier local.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg></span>
             <span class="feature-tag">Phases lunaires</span>
           </div>
           <h3>Phases de la lune et étape lunaire actuelle</h3>
           <p>Affichage interactif des huit phases lunaires (de la Nouvelle Lune au Dernier Croissant) mettant en évidence la phase actuelle avec une note concise sur sa position dans le mois hégirien.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg></span>
             <span class="feature-tag">Événements islamiques</span>
           </div>
           <h3>Comptes à rebours pour Ramadan, Aïd al-Fitr et Aïd al-Adha</h3>
           <p>Comptes à rebours clairs et en direct vers les grandes occasions islamiques : début du Ramadan, Aïd al-Fitr et Aïd al-Adha, en tenant compte de votre ajustement de jours hégiriens.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/><path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg></span>
             <span class="feature-tag">°C / °F</span>
           </div>
           <h3>Météo locale et bascule Celsius / Fahrenheit</h3>
           <p>Affiche la température actuelle et les conditions météorologiques de votre ville dans l'en-tête principal, avec basculement instantané entre degrés Celsius (°C) et Fahrenheit (°F).</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></span>
             <span class="feature-tag">Adhkar et guide</span>
           </div>
           <h3>Adhkar après la prière, Sunnahs Rawatib et règles</h3>
           <p>Invocations après la prière avec mise en surbrillance automatique après chaque prière, ainsi qu'un guide structuré des Sunnahs Rawatib et des conditions, piliers et obligations de la prière.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>
             <span class="feature-tag">Mosquées et villes</span>
           </div>
           <h3>Mosquées à proximité et recherche manuelle de villes</h3>
           <p>Recherchez et sélectionnez des villes manuellement ou utilisez votre position actuelle, avec affichage des mosquées à proximité pour trouver facilement une mosquée à l'heure de la prière.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">Langue et thème</span>
           </div>
           <h3>Langue, chiffres, cohérence visuelle et accès hors ligne</h3>
           <p>Prise en charge de l'arabe (RTL) et de l'anglais (LTR) dans l'application avec choix de chiffres arabes ou indiens, harmonie des thèmes clair et sombre avec les widgets et polices, et accès hors ligne aux horaires enregistrés.</p>
         </div>`,
    },
    tr: {
      pageTitle: "Vakitler ve Takvim | Prayer & Calendar",
      badges: '<span class="badge">Android</span><span class="badge badge-gold">Ümmü\'l-Kura Takvimi</span><span class="badge">Uygulama: Arapça ve İngilizce</span><span class="badge">Hesap Gerektirmez</span>',
      lead: "Şehrinize göre namaz vakitlerini hassas şekilde hesaplayan, sonraki namaza canlı geri sayım sunan, Ezan ve Kamet için isteğinize göre seçilip özelleştirilebilen 19 bildirim, Kıble pusulası, ay evreleri ve mevcut ay safhası ile Ramazan, Ramazan Bayramı ve Kurban Bayramı geri sayımlarını içeren Ümmü'l-Kura Hicri ve Miladi takvimler, vakitleri, yerel saati ve hava durumunu gösteren ek şehir kartı, ana ekran widget'ı, Santigrat/Fahrenhayt dönüşümlü hava durumu, namaz sonrası tesbihat ve zikirler, Revatip sünnetler ve namaz hükümlerini bir araya getiren kapsamlı Android uygulaması.",
      btnPrivacy: "Gizlilik Politikası",
      featuresHeading: "Öne Çıkan Özellikler",
      featuresCount: "12 Temel Özellik",
      featuresGrid: `<div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>
             <span class="feature-tag">Anlık Hassasiyet</span>
           </div>
           <h3>Namaz Vakitleri ve Canlı Geri Sayım</h3>
           <p>Otomatik veya manuel yenileme ile şehriniz için günlük namaz, güneş doğuşu ve batışı vakitlerini hassas biçimde gösterir; sonraki namaza kalan süreyi ve önceki namazdan geçen süreyi canlı olarak sayar.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></span>
             <span class="feature-tag">19 Özel Uyarı</span>
           </div>
           <h3>Bildirim Sistemi (Seçilebilir 19 Uyarı)</h3>
           <p>Ezan, Kamet ve zaman hatırlatıcıları için özelleştirilebilir 19 bildirimden oluşan kapsamlı sistem, yalnızca sizin için önemli olan uyarıları seçip etkinleştirmenize ve hassasça ayarlamanıza olanak tanır.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">Ek Şehir</span>
           </div>
           <h3>Ek Şehir Vakitleri, Yerel Saat ve Hava Durumu</h3>
           <p>Şehir ve ülke adını, anlık sıcaklık ve hava durumunu, yerel saati ve hesaplama yöntemini, güneş doğuşu/batışını, saat farkını ve beş vakit namazı görmek için ek bir şehir ekleyin, düzenleyin veya silin.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg></span>
             <span class="feature-tag">Ana Ekran</span>
           </div>
           <h3>Ana Ekran Widget'ı (Home Screen Widget)</h3>
           <p>Uygulamayı açmadan namaz vakitlerini, sonraki namaza geri sayımı ve tarihi tek bakışta gösteren yerleşik ana ekran widget'ı; düzenli güncelleme ve açık/koyu tema tam desteğiyle çalışır.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg></span>
             <span class="feature-tag">Kâbe Pusulası</span>
           </div>
           <h3>Hassas Kıble Yönü Tespiti</h3>
           <p>Mevcut konumunuzu ve cihaz sensörlerini kullanarak Kâbe'nin tam yönünü, açısını ve mesafesini hassas şekilde gösteren etkileşimli Kıble pusulası.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></span>
             <span class="feature-tag">Ümmü'l-Kura</span>
           </div>
           <h3>Hicri ve Miladi Takvim ile Gün Farkı Ayarı</h3>
           <p>Resmi Ümmü'l-Kura Hicri ve Miladi tarihlerini yan yana gösterir; yerel hilal gözlemine veya takvim tercihine uyum sağlamak için Hicri gün farkını kolayca ayarlamanıza imkân verir.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg></span>
             <span class="feature-tag">Ay Evreleri</span>
           </div>
           <h3>Ay Evreleri ve Mevcut Ay Safhası</h3>
           <p>Sekiz ay evresini (Yeni Ay'dan Küçülen Hilal'e kadar) etkileşimli olarak gösterir, mevcut evreyi vurgular ve Hicri aydaki konumuna dair kısa bilgi sunar.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg></span>
             <span class="feature-tag">İslami Günler</span>
           </div>
           <h3>Ramazan, Ramazan Bayramı ve Kurban Bayramı Geri Sayımları</h3>
           <p>Hicri gün farkı ayarınızı da dikkate alarak Ramazan ayının başlangıcı, Ramazan Bayramı ve Kurban Bayramı için net ve canlı geri sayımlar sunar.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/><path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg></span>
             <span class="feature-tag">°C / °F</span>
           </div>
           <h3>Yerel Hava Durumu ve Santigrat / Fahrenhayt Geçişi</h3>
           <p>Ana ekranın üst kısmında şehrinizin mevcut sıcaklığını ve hava durumunu gösterir; Santigrat (°C) ve Fahrenhayt (°F) birimleri arasında anında geçiş imkânı sunar.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></span>
             <span class="feature-tag">Zikir ve Rehber</span>
           </div>
           <h3>Namaz Sonrası Zikirler, Revatip Sünnetler ve Namaz Hükümleri</h3>
           <p>Her namazın ardından otomatik vurgulanan namaz sonrası zikirler ile Revatip sünnetler ve namazın şartları, rükünleri ve vaciplerini içeren düzenli başvuru rehberi.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>
             <span class="feature-tag">Camiler ve Şehirler</span>
           </div>
           <h3>Yakındaki Camiler ve Manuel Şehir Arama</h3>
           <p>Şehirleri manuel olarak arayıp seçin veya mevcut konumunuzu kullanın; namaz vaktinde camiye kolayca ulaşmak için yakındaki camileri görüntüleyin.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">Dil ve Tema</span>
           </div>
           <h3>Dil, Rakamlar, Tema Uyumu ve Çevrimdışı Erişim</h3>
           <p>Uygulama içinde Arapça (RTL) ve İngilizce (LTR) dil desteği, Arap veya Hint rakamları seçimi, widget stilleri ve yazı tipleriyle uyumlu açık/koyu tema ile kayıtlı vakitlere çevrimdışı erişim.</p>
         </div>`,
    },
  };

  window.onSiteLangChangeMulti = function (lang) {
    const t = PRAYER_TIMES_I18N[lang] || PRAYER_TIMES_I18N.ar;
    document.title = t.pageTitle;
    const badgesEl = document.getElementById("app-badges");
    if (badgesEl) badgesEl.innerHTML = t.badges;
    const leadEl = document.getElementById("app-lead");
    if (leadEl) leadEl.textContent = t.lead;
    const playBtnEl = document.getElementById("play-btn-text");
    if (playBtnEl) playBtnEl.textContent = "Google Play";
    const privacyBtnEl = document.getElementById("btn-privacy");
    if (privacyBtnEl) privacyBtnEl.textContent = t.btnPrivacy;
    const featuresHeadingEl = document.getElementById("features-heading");
    if (featuresHeadingEl) featuresHeadingEl.textContent = t.featuresHeading;
    const featuresCountEl = document.getElementById("features-count");
    if (featuresCountEl) featuresCountEl.textContent = t.featuresCount;
    const featuresGridEl = document.getElementById("features-grid");
    if (featuresGridEl) featuresGridEl.innerHTML = t.featuresGrid;
  };
})();
