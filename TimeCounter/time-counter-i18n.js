(function () {
  const TIME_COUNTER_I18N = {
    ar: {
      pageTitle: "سجل الذكريات | Time Counter",
      badges: '<span class="badge">أندرويد</span><span class="badge badge-gold">يعمل بدون إنترنت</span><span class="badge">عربي / English</span><span class="badge">بدون حساب</span>',
      lead: "تطبيق أندرويد متكامل باللغتين العربية والإنجليزية لحفظ تواريخ ذكرياتك ومناسباتك المهمة وحساب الزمن المنقضي أو المتبقي لها لحظة بلحظة (بالسنوات والأشهر والأيام والأسابيع والساعات والثواني)، مع مقارنة البعد الزمني بين أي ذكرَيين، وتصدير السجل الكامل أو البطاقات بصيغة PDF والطباعة المباشرة، وتنبيهات الذكرى السنوية، ونسخ احتياطي محلي بصيغة JSON دون الحاجة لاتصال إنترنت أو حسابات سحابية.",
      btnPrivacy: "سياسة الخصوصية",
      featuresHeading: "أبرز المزايا",
      featuresCount: "7 مزايا رئيسية",
      featuresGrid: `<div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>
             <span class="feature-tag">عداد حي</span>
           </div>
           <h3>حساب دقيق للزمن المنقضي والمتبقي</h3>
           <p>متابعة عمر كل ذكرى أو العد التنازلي للمناسبات القادمة لحظة بلحظة بالسنوات والأشهر والأيام والأسابيع وإجمالي الأيام والساعات والدقائق والثواني.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg></span>
             <span class="feature-tag">مقارنة ذكية</span>
           </div>
           <h3>مقارنة البعد الزمني بين ذكرَيين</h3>
           <p>اختيار أي حدثين من السجل لمعرفة الفارق الزمني الدقيق بينهما (الأقدم والأحدث) بالسنوات والأشهر والأيام وإجمالي الأيام والأسابيع بضغطة واحدة.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg></span>
             <span class="feature-tag">PDF والطباعة</span>
           </div>
           <h3>تصدير PDF والطباعة المباشرة</h3>
           <p>تصدير السجل الكامل أو تفاصيل ذكرى محددة أو نتيجة المقارنة إلى ملف PDF منسق للمشاركة عبر التطبيقات أو الطباعة المباشرة على الطابعة.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></span>
             <span class="feature-tag">تذكير سنوي</span>
           </div>
           <h3>إشعارات الذكرى السنوية التلقائية</h3>
           <p>تنبيهات دورية تلقائية في الخلفية لتذكيرك عند حلول الذكرى السنوية لأحداثك المهمة مع إمكانية التحكم الكامل في تفعيلها أو إيقافها.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span>
             <span class="feature-tag">JSON + جولة إرشادية</span>
           </div>
           <h3>النسخ الاحتياطي والجولة التفاعلية</h3>
           <p>تصدير نسخة احتياطية كاملة بصيغة JSON واستعادتها دون تكرار، مع جولة إرشادية تفاعلية خطوة بخطوة وبحث فوري داخل السجل.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
             <span class="feature-tag">بدون اتصال</span>
           </div>
           <h3>عمل كامل بدون إنترنت وخصوصية 100%</h3>
           <p>يعمل التطبيق بالكامل دون الحاجة لشبكة الإنترنت، وتبقى جميع تواريخك وملاحظاتك محفوظة محلياً داخل جهازك فقط دون حسابات أو خوادم.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">اللغات والمظهر</span>
           </div>
           <h3>دعم العربية والإنجليزية والمظهر الليلي</h3>
           <p>واجهة متكاملة باللغتين العربية (RTL) والإنجليزية (LTR) مع تبديل فوري بينهما ودعم المظهر الفاتح والداكن وتلقائي النظام.</p>
         </div>`,
    },
    en: {
      pageTitle: "Time Counter | سجل الذكريات",
      badges: '<span class="badge">Android</span><span class="badge badge-gold">Offline-First</span><span class="badge">Arabic & English</span><span class="badge">No Account Needed</span>',
      lead: "A complete bilingual (Arabic & English) offline-first Android app to record important memories and milestones, track live elapsed or countdown durations (years, months, days, weeks, hours, and seconds), compare the exact time span between any two events, export or print formatted PDF reports, receive annual anniversary reminders, and manage local JSON backups without internet or cloud accounts.",
      btnPrivacy: "Privacy Policy",
      featuresHeading: "Key Features",
      featuresCount: "7 Core Features",
      featuresGrid: `<div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>
             <span class="feature-tag">Live Counter</span>
           </div>
           <h3>Exact Elapsed & Countdown Timer</h3>
           <p>Track the exact age of every memory or countdown to upcoming milestones in real time across years, months, days, weeks, total days, hours, minutes, and seconds.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg></span>
             <span class="feature-tag">Smart Compare</span>
           </div>
           <h3>Compare Time Span Between Two Events</h3>
           <p>Select any two saved events to calculate the exact chronological difference (oldest vs. newest) in years, months, days, total days, and weeks in one tap.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg></span>
             <span class="feature-tag">PDF & Print</span>
           </div>
           <h3>PDF Export & Direct Printing</h3>
           <p>Export your entire event log, single event details, or comparison results as formatted PDF reports for sharing or direct printing via Android Print.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></span>
             <span class="feature-tag">Annual Alerts</span>
           </div>
           <h3>Automatic Anniversary Reminders</h3>
           <p>Smart background notifications alert you when the annual anniversary of an important event arrives, with full toggle control in settings.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span>
             <span class="feature-tag">JSON + App Tour</span>
           </div>
           <h3>JSON Backup & Interactive App Tour</h3>
           <p>Export and restore full JSON backups without duplicate entries, guided by an interactive step-by-step onboarding tour and instant search.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
             <span class="feature-tag">Offline</span>
           </div>
           <h3>100% Offline & Local Privacy</h3>
           <p>Works completely offline without network access, keeping all dates, titles, and notes strictly on your device with no accounts or servers.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">Bilingual & Theme</span>
           </div>
           <h3>Arabic/English & Dark/Light Modes</h3>
           <p>Complete Arabic (RTL) and English (LTR) interface with instant language switching and adaptive Light, Dark, and System themes.</p>
         </div>`,
    },
    es: {
      pageTitle: "سجل الذكريات | Time Counter",
      badges: '<span class="badge">Android</span><span class="badge badge-gold">Sin conexión</span><span class="badge">App: Árabe e Inglés</span><span class="badge">Sin cuenta</span>',
      lead: "Una aplicación Android completa sin conexión (con interfaz en árabe e inglés) para guardar las fechas de tus recuerdos y eventos importantes, calcular el tiempo transcurrido o restante al instante (años, meses, días, semanas, horas y segundos), comparar la diferencia exacta entre dos eventos, exportar o imprimir informes PDF, recibir recordatorios de aniversario y gestionar copias de seguridad locales en JSON sin internet ni cuentas en la nube.",
      btnPrivacy: "Política de privacidad",
      featuresHeading: "Características principales",
      featuresCount: "7 funciones clave",
      featuresGrid: `<div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>
             <span class="feature-tag">Contador en vivo</span>
           </div>
           <h3>Cálculo exacto del tiempo transcurrido y restante</h3>
           <p>Sigue la edad exacta de cada recuerdo o la cuenta regresiva hacia próximos eventos al instante en años, meses, días, semanas, total de días, horas, minutos y segundos.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg></span>
             <span class="feature-tag">Comparación inteligente</span>
           </div>
           <h3>Comparar el intervalo entre dos eventos</h3>
           <p>Selecciona dos eventos guardados para calcular la diferencia cronológica exacta (más antiguo vs. más reciente) en años, meses, días, días totales y semanas con un toque.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg></span>
             <span class="feature-tag">PDF e impresión</span>
           </div>
           <h3>Exportación a PDF e impresión directa</h3>
           <p>Exporta todo el registro, los detalles de un evento o los resultados de comparación como informes PDF formateados para compartir o imprimir directamente.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></span>
             <span class="feature-tag">Alertas anuales</span>
           </div>
           <h3>Recordatorios automáticos de aniversario</h3>
           <p>Notificaciones automáticas en segundo plano que te avisan cuando llega el aniversario anual de un evento importante, con control total en los ajustes.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span>
             <span class="feature-tag">JSON + Guía</span>
           </div>
           <h3>Copia de seguridad JSON y guía interactiva</h3>
           <p>Exporta y restaura copias de seguridad completas en JSON sin duplicados, con una guía interactiva paso a paso y búsqueda instantánea.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
             <span class="feature-tag">Sin conexión</span>
           </div>
           <h3>100% sin conexión y privacidad local</h3>
           <p>Funciona completamente sin acceso a internet, manteniendo todas tus fechas, títulos y notas únicamente en tu dispositivo sin cuentas ni servidores.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">Bilingüe y temas</span>
           </div>
           <h3>Interfaz Árabe/Inglés y modo claro/oscuro</h3>
           <p>Interfaz completa en árabe (RTL) e inglés (LTR) dentro de la app con cambio instantáneo y temas claro, oscuro o automático del sistema.</p>
         </div>`,
    },
    pt: {
      pageTitle: "سجل الذكريات | Time Counter",
      badges: '<span class="badge">Android</span><span class="badge badge-gold">Funciona offline</span><span class="badge">App: Árabe e Inglês</span><span class="badge">Sem conta</span>',
      lead: "Um aplicativo Android completo e offline (com interface em árabe e inglês) para registrar datas de memórias e eventos importantes, acompanhar o tempo decorrido ou restante ao vivo (anos, meses, dias, semanas, horas e segundos), comparar o intervalo exato entre dois eventos, exportar ou imprimir relatórios em PDF, receber lembretes anuais e gerenciar backups locais em JSON sem internet ou contas na nuvem.",
      btnPrivacy: "Política de privacidade",
      featuresHeading: "Principais recursos",
      featuresCount: "7 recursos principais",
      featuresGrid: `<div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>
             <span class="feature-tag">Contador ao vivo</span>
           </div>
           <h3>Cálculo exato do tempo decorrido e restante</h3>
           <p>Acompanhe a idade exata de cada memória ou a contagem regressiva para próximos eventos em tempo real em anos, meses, dias, semanas, total de dias, horas, minutos e segundos.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg></span>
             <span class="feature-tag">Comparação inteligente</span>
           </div>
           <h3>Comparar o intervalo entre dois eventos</h3>
           <p>Selecione dois eventos salvos para calcular a diferença cronológica exata (mais antigo vs. mais recente) em anos, meses, dias, total de dias e semanas com um toque.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg></span>
             <span class="feature-tag">PDF e impressão</span>
           </div>
           <h3>Exportação em PDF e impressão direta</h3>
           <p>Exporte todo o registro, os detalhes de um evento ou resultados de comparação como relatórios em PDF formatados para compartilhar ou imprimir diretamente.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></span>
             <span class="feature-tag">Alertas anuais</span>
           </div>
           <h3>Lembretes automáticos de aniversário</h3>
           <p>Notificações automáticas em segundo plano avisam quando chega o aniversário anual de um evento importante, com controle total nas configurações.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span>
             <span class="feature-tag">JSON + Guia</span>
           </div>
           <h3>Backup em JSON e guia interativo</h3>
           <p>Exporte e restaure backups completos em JSON sem duplicatas, com um tour interativo passo a passo e pesquisa instantânea no histórico.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
             <span class="feature-tag">Offline</span>
           </div>
           <h3>100% offline e privacidade local</h3>
           <p>Funciona totalmente sem acesso à internet, mantendo todas as suas datas, títulos e notas exclusivamente no seu dispositivo sem contas ou servidores.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">Bilíngue e temas</span>
           </div>
           <h3>Interface Árabe/Inglês e modos claro/escuro</h3>
           <p>Interface completa em árabe (RTL) e inglês (LTR) dentro do app com troca instantânea e temas claro, escuro ou automático do sistema.</p>
         </div>`,
    },
    id: {
      pageTitle: "سجل الذكريات | Time Counter",
      badges: '<span class="badge">Android</span><span class="badge badge-gold">Sepenuhnya Offline</span><span class="badge">App: Arab & Inggris</span><span class="badge">Tanpa Akun</span>',
      lead: "Aplikasi Android lengkap yang bekerja sepenuhnya offline (antarmuka Arab & Inggris) untuk mencatat tanggal kenangan dan momen penting, menghitung waktu berlalu atau hitung mundur secara real-time (tahun, bulan, hari, minggu, jam, dan detik), membandingkan rentang waktu antar dua peristiwa, mengekspor atau mencetak laporan PDF, pengingat ulang tahun otomatis, serta cadangan lokal JSON tanpa internet atau akun cloud.",
      btnPrivacy: "Kebijakan Privasi",
      featuresHeading: "Fitur Utama",
      featuresCount: "7 Fitur Utama",
      featuresGrid: `<div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>
             <span class="feature-tag">Penghitung Langsung</span>
           </div>
           <h3>Perhitungan Akurat Waktu Berlalu & Hitung Mundur</h3>
           <p>Pantau usia pasti setiap kenangan atau hitung mundur menuju momen mendatang secara real-time dalam tahun, bulan, hari, minggu, total hari, jam, menit, dan detik.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg></span>
             <span class="feature-tag">Perbandingan Cerdas</span>
           </div>
           <h3>Bandingkan Rentang Waktu Antar Dua Peristiwa</h3>
           <p>Pilih dua peristiwa tersimpan untuk menghitung selisih kronologis tepatnya (terlama vs. terbaru) dalam tahun, bulan, hari, total hari, dan minggu dengan satu ketukan.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg></span>
             <span class="feature-tag">PDF & Cetak</span>
           </div>
           <h3>Ekspor PDF & Pencetakan Langsung</h3>
           <p>Ekspor seluruh catatan, detail satu peristiwa, atau hasil perbandingan sebagai laporan PDF rapi untuk dibagikan atau dicetak langsung melalui Android Print.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></span>
             <span class="feature-tag">Pengingat Tahunan</span>
           </div>
           <h3>Notifikasi Peringatan Tahunan Otomatis</h3>
           <p>Notifikasi latar belakang cerdas mengingatkan Anda saat hari jadi tahunan peristiwa penting tiba, dengan kontrol penuh di pengaturan.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span>
             <span class="feature-tag">JSON + Panduan</span>
           </div>
           <h3>Cadangan JSON & Panduan Interaktif</h3>
           <p>Ekspor dan pulihkan cadangan penuh berformat JSON tanpa duplikasi data, dilengkapi panduan langkah demi langkah serta pencarian instan.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
             <span class="feature-tag">Offline</span>
           </div>
           <h3>100% Offline & Privasi Lokal</h3>
           <p>Bekerja sepenuhnya tanpa koneksi internet, menjaga semua tanggal, judul, dan catatan tetap aman di perangkat Anda tanpa akun atau server.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">Bahasa & Tema</span>
           </div>
           <h3>Antarmuka Arab/Inggris & Mode Gelap/Terang</h3>
           <p>Antarmuka aplikasi lengkap dalam bahasa Arab (RTL) dan Inggris (LTR) dengan pergantian instan serta tema Terang, Gelap, dan Sistem.</p>
         </div>`,
    },
    hi: {
      pageTitle: "Time Counter | टाइम काउंटर",
      badges: '<span class="badge">Android</span><span class="badge badge-gold">100% ऑफ़लाइन</span><span class="badge">ऐप: अरबी और अंग्रेज़ी</span><span class="badge">बिना खाता</span>',
      lead: "आपकी महत्वपूर्ण यादों और अवसरों की तारीखें सहेजने, उनके बीत चुके या बचे हुए समय की पल-पल सटीक गणना करने (वर्ष, महीने, दिन, सप्ताह, घंटे और सेकंड में), किन्हीं भी दो घटनाओं के बीच सटीक समय अंतर की तुलना करने, PDF रिपोर्ट निर्यात या सीधे प्रिंट करने, वार्षिक वर्षगांठ रिमाइंडर पाने और बिना इंटरनेट या क्लाउड खाते के स्थानीय JSON बैकअप प्रबंधित करने वाला संपूर्ण ऑफ़लाइन Android ऐप।",
      btnPrivacy: "गोपनीयता नीति",
      featuresHeading: "मुख्य विशेषताएं",
      featuresCount: "7 प्रमुख विशेषताएं",
      featuresGrid: `<div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>
             <span class="feature-tag">लाइव काउंटर</span>
           </div>
           <h3>बीते और बचे समय की सटीक गणना</h3>
           <p>हर याद की सटीक आयु या आगामी अवसरों की उलटी गिनती को वर्ष, महीने, दिन, सप्ताह, कुल दिन, घंटे, मिनट और सेकंड में रीयल-टाइम में ट्रैक करें।</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg></span>
             <span class="feature-tag">स्मार्ट तुलना</span>
           </div>
           <h3>दो घटनाओं के बीच समय अंतर की तुलना</h3>
           <p>किसी भी दो सहेजी गई घटनाओं को चुनें और एक ही टैप में उनके बीच का सटीक कालानुक्रमिक अंतर (सबसे पुरानी बनाम सबसे नई) वर्ष, महीने, दिन, कुल दिन और सप्ताह में जानें।</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg></span>
             <span class="feature-tag">PDF और प्रिंट</span>
           </div>
           <h3>PDF निर्यात और सीधा प्रिंट</h3>
           <p>अपने संपूर्ण इवेंट लॉग, किसी एक घटना के विवरण या तुलना परिणामों को साझा करने या Android Print के माध्यम से सीधे प्रिंट करने के लिए सुव्यवस्थित PDF रिपोर्ट के रूप में निर्यात करें।</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></span>
             <span class="feature-tag">वार्षिक अलर्ट</span>
           </div>
           <h3>स्वचालित वर्षगांठ रिमाइंडर</h3>
           <p>किसी महत्वपूर्ण घटना की वार्षिक वर्षगांठ आने पर स्मार्ट बैकग्राउंड नोटिफ़िकेशन आपको समय पर याद दिलाते हैं, जिन्हें सेटिंग्स से पूरी तरह नियंत्रित किया जा सकता है।</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span>
             <span class="feature-tag">JSON + ऐप टूर</span>
           </div>
           <h3>JSON बैकअप और इंटरैक्टिव ऐप टूर</h3>
           <p>बिना डुप्लिकेट प्रविष्टियों के पूर्ण JSON बैकअप निर्यात और पुनर्स्थापित करें, साथ में चरण-दर-चरण इंटरैक्टिव गाइड और त्वरित खोज की सुविधा।</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
             <span class="feature-tag">ऑफ़लाइन</span>
           </div>
           <h3>100% ऑफ़लाइन और स्थानीय गोपनीयता</h3>
           <p>बिना इंटरनेट कनेक्शन के पूरी तरह से काम करता है, और आपकी सभी तारीखें, शीर्षक और नोट्स बिना किसी खाते या सर्वर के केवल आपके डिवाइस पर सुरक्षित रहते हैं।</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">भाषा और थीम</span>
           </div>
           <h3>अरबी/अंग्रेज़ी इंटरफ़ेस और डार्क/लाइट मोड</h3>
           <p>तत्काल भाषा स्विचिंग और अनुकूलित लाइट, डार्क व सिस्टम थीम के साथ ऐप के भीतर अरबी (RTL) और अंग्रेज़ी (LTR) इंटरफ़ेस।</p>
         </div>`,
    },
    de: {
      pageTitle: "Time Counter | Zeitzähler",
      badges: '<span class="badge">Android</span><span class="badge badge-gold">100 % Offline</span><span class="badge">App: Arabisch & Englisch</span><span class="badge">Kein Konto</span>',
      lead: "Eine umfassende zweisprachige (Arabisch & Englisch) Offline-Android-App zum Speichern wichtiger Erinnerungen und Meilensteine, zur Echtzeit-Berechnung der verstrichenen oder verbleibenden Zeit (in Jahren, Monaten, Tagen, Wochen, Stunden und Sekunden), zum Vergleichen der genauen Zeitspanne zwischen zwei Ereignissen, zum Exportieren oder Drucken formatierter PDF-Berichte, für automatische Jahrestagserinnerungen und lokale JSON-Backups ohne Internet oder Cloud-Konten.",
      btnPrivacy: "Datenschutzerklärung",
      featuresHeading: "Hauptfunktionen",
      featuresCount: "7 Kernfunktionen",
      featuresGrid: `<div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>
             <span class="feature-tag">Live-Zähler</span>
           </div>
           <h3>Exakter Zeit- & Countdown-Zähler</h3>
           <p>Verfolgen Sie das genaue Alter jeder Erinnerung oder den Countdown bis zu kommenden Meilensteinen in Echtzeit in Jahren, Monaten, Tagen, Wochen, Gesamttagen, Stunden, Minuten und Sekunden.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg></span>
             <span class="feature-tag">Intelligenter Vergleich</span>
           </div>
           <h3>Zeitspanne zwischen zwei Ereignissen vergleichen</h3>
           <p>Wählen Sie zwei gespeicherte Ereignisse aus, um den genauen chronologischen Unterschied (ältestes vs. neuestes) mit einem Fingertipp in Jahren, Monaten, Tagen, Gesamttagen und Wochen zu berechnen.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg></span>
             <span class="feature-tag">PDF & Drucken</span>
           </div>
           <h3>PDF-Export & Direktdruck</h3>
           <p>Exportieren Sie Ihr gesamtes Ereignisprotokoll, einzelne Ereignisdetails oder Vergleichsergebnisse als formatierte PDF-Berichte zum Teilen oder direkten Drucken über Android Print.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></span>
             <span class="feature-tag">Jährliche Erinnerungen</span>
           </div>
           <h3>Automatische Jahrestagsbenachrichtigungen</h3>
           <p>Intelligente Hintergrundbenachrichtigungen erinnern Sie pünktlich an den jährlichen Jahrestag wichtiger Ereignisse – jederzeit in den Einstellungen steuerbar.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span>
             <span class="feature-tag">JSON + App-Tour</span>
           </div>
           <h3>JSON-Backup & Interaktive Einführungstour</h3>
           <p>Exportieren und wiederherstellen Sie vollständige JSON-Backups ohne Duplikate, begleitet von einer interaktiven Schritt-für-Schritt-Tour und Sofortsuche.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
             <span class="feature-tag">Offline</span>
           </div>
           <h3>100 % Offline & Lokaler Datenschutz</h3>
           <p>Funktioniert komplett ohne Internetverbindung und bewahrt alle Daten, Titel und Notizen ausschließlich auf Ihrem Gerät auf – ohne Konten oder Server.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">Zweisprachig & Design</span>
           </div>
           <h3>Arabisch/Englisch & Hell-/Dunkelmodus</h3>
           <p>Vollständige Oberfläche auf Arabisch (RTL) und Englisch (LTR) in der App mit sofortigem Sprachwechsel sowie hellem, dunklem und System-Design.</p>
         </div>`,
    },
    fr: {
      pageTitle: "Time Counter | Compteur de Temps",
      badges: '<span class="badge">Android</span><span class="badge badge-gold">100 % Hors ligne</span><span class="badge">App : Arabe & Anglais</span><span class="badge">Sans compte</span>',
      lead: "Une application Android complète et hors ligne (interface en arabe et en anglais) pour enregistrer les dates de vos souvenirs et événements importants, suivre en direct le temps écoulé ou restant (années, mois, jours, semaines, heures et secondes), comparer l'écart exact entre deux événements, exporter ou imprimer des rapports PDF, recevoir des rappels d'anniversaire et gérer des sauvegardes locales JSON sans connexion ni compte cloud.",
      btnPrivacy: "Politique de confidentialité",
      featuresHeading: "Fonctionnalités principales",
      featuresCount: "7 fonctionnalités clés",
      featuresGrid: `<div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>
             <span class="feature-tag">Compteur en direct</span>
           </div>
           <h3>Calcul précis du temps écoulé et restant</h3>
           <p>Suivez l'âge exact de chaque souvenir ou le compte à rebours vers vos prochains événements en temps réel en années, mois, jours, semaines, jours totaux, heures, minutes et secondes.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg></span>
             <span class="feature-tag">Comparaison intelligente</span>
           </div>
           <h3>Comparer l'intervalle entre deux événements</h3>
           <p>Sélectionnez deux événements enregistrés pour calculer l'écart chronologique exact (le plus ancien vs le plus récent) en années, mois, jours, jours totaux et semaines en un seul geste.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg></span>
             <span class="feature-tag">PDF & Impression</span>
           </div>
           <h3>Exportation PDF et impression directe</h3>
           <p>Exportez l'ensemble de votre journal, les détails d'un événement ou les résultats de comparaison sous forme de rapports PDF mis en page pour les partager ou les imprimer directement via Android Print.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></span>
             <span class="feature-tag">Alertes annuelles</span>
           </div>
           <h3>Rappels d'anniversaire automatiques</h3>
           <p>Des notifications intelligentes en arrière-plan vous avertissent à l'arrivée de l'anniversaire annuel d'un événement important, avec activation ou désactivation libre dans les paramètres.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span>
             <span class="feature-tag">JSON + Guide</span>
           </div>
           <h3>Sauvegarde JSON et guide interactif</h3>
           <p>Exportez et restaurez des sauvegardes JSON complètes sans doublons, accompagnées d'un guide interactif étape par étape et d'une recherche instantanée.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
             <span class="feature-tag">Hors ligne</span>
           </div>
           <h3>100 % hors ligne et confidentialité locale</h3>
           <p>Fonctionne entièrement sans accès Internet, conservant toutes vos dates, titres et notes strictement sur votre appareil sans compte ni serveur.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">Bilingue & Thème</span>
           </div>
           <h3>Interface Arabe/Anglais et modes Clair/Sombre</h3>
           <p>Interface complète en arabe (RTL) et en anglais (LTR) dans l'application avec changement instantané et thèmes Clair, Sombre et Système.</p>
         </div>`,
    },
    tr: {
      pageTitle: "Time Counter | Zaman Sayacı",
      badges: '<span class="badge">Android</span><span class="badge badge-gold">%100 Çevrimdışı</span><span class="badge">Uygulama: Arapça & İngilizce</span><span class="badge">Hesap Gerektirmez</span>',
      lead: "Önemli anılarınızın ve özel günlerinizin tarihlerini kaydetmek, geçen veya kalan süreyi anlık olarak hesaplamak (yıl, ay, gün, hafta, saat ve saniye cinsinden), iki olay arasındaki kesin zaman farkını karşılaştırmak, biçimlendirilmiş PDF raporlarını dışa aktarmak veya doğrudan yazdırmak, yıllık yıl dönümü hatırlatıcıları almak ve internet veya bulut hesabı olmadan yerel JSON yedeklerini yönetmek için eksiksiz çevrimdışı Android uygulaması.",
      btnPrivacy: "Gizlilik Politikası",
      featuresHeading: "Öne Çıkan Özellikler",
      featuresCount: "7 Temel Özellik",
      featuresGrid: `<div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>
             <span class="feature-tag">Canlı Sayaç</span>
           </div>
           <h3>Geçen ve Kalan Sürenin Hassas Hesabı</h3>
           <p>Her anının tam yaşını veya yaklaşan etkinliklere geri sayımı yıl, ay, gün, hafta, toplam gün, saat, dakika ve saniye cinsinden gerçek zamanlı takip edin.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg></span>
             <span class="feature-tag">Akıllı Karşılaştırma</span>
           </div>
           <h3>İki Olay Arasındaki Zaman Farkını Karşılaştırma</h3>
           <p>Kayıtlı herhangi iki olayı seçerek aralarındaki kesin kronolojik farkı (en eski ve en yeni) tek dokunuşla yıl, ay, gün, toplam gün ve hafta olarak hesaplayın.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg></span>
             <span class="feature-tag">PDF & Yazdırma</span>
           </div>
           <h3>PDF Dışa Aktarma ve Doğrudan Yazdırma</h3>
           <p>Tüm kayıt günlüğünüzü, tek bir olayın ayrıntılarını veya karşılaştırma sonuçlarını paylaşmak ya da Android Print ile doğrudan yazdırmak için düzenli PDF raporları olarak dışa aktarın.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></span>
             <span class="feature-tag">Yıllık Hatırlatıcılar</span>
           </div>
           <h3>Otomatik Yıl Dönümü Bildirimleri</h3>
           <p>Akıllı arka plan bildirimleri, önemli bir olayın yıllık yıl dönümü geldiğinde size zamanında hatırlatma yapar ve ayarlardan tam kontrol imkânı sunar.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span>
             <span class="feature-tag">JSON + Uygulama Turu</span>
           </div>
           <h3>JSON Yedekleme ve Etkileşimli Rehber Turu</h3>
           <p>Mükerrer kayıt oluşturmadan tam JSON yedeklerini dışa aktarın ve geri yükleyin; adım adım etkileşimli başlangıç turu ve anlık arama özelliğinden yararlanın.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
             <span class="feature-tag">Çevrimdışı</span>
           </div>
           <h3>%100 Çevrimdışı ve Yerel Gizlilik</h3>
           <p>İnternet erişimi olmadan tamamen çevrimdışı çalışır; tüm tarihlerinizi, başlıklarınızı ve notlarınızı hesap veya sunucu olmadan yalnızca cihazınızda saklar.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">Çift Dil & Tema</span>
           </div>
           <h3>Arapça/İngilizce Arayüz ve Koyu/Açık Mod</h3>
           <p>Anında dil geçişi ile uygulama içinde tam Arapça (RTL) ve İngilizce (LTR) arayüz, ayrıca Açık, Koyu ve Sistem teması desteği.</p>
         </div>`,
    },
    th: {
      pageTitle: "Time Counter | ตัวนับเวลาและบันทึกความทรงจำ",
      badges: '<span class="badge">Android</span><span class="badge badge-gold">ทำงานแบบออฟไลน์ 100%</span><span class="badge">แอป: อาหรับ & อังกฤษ</span><span class="badge">ไม่ต้องใช้บัญชี</span>',
      lead: "แอปพลิเคชัน Android ครบวงจรแบบออฟไลน์ (รองรับอินเทอร์เฟซภาษาอาหรับและอังกฤษ) สำหรับบันทึกวันที่ของความทรงจำและโอกาสสำคัญ คำนวณเวลาที่ผ่านไปหรือเวลานับถอยหลังแบบเรียลไทม์ (ปี เดือน วัน สัปดาห์ ชั่วโมง และวินาที) เปรียบเทียบช่วงเวลาที่แม่นยำระหว่างสองเหตุการณ์ ส่งออกหรือพิมพ์รายงาน PDF รับการแจ้งเตือนวันครบรอบประจำปี และจัดการไฟล์สำรองข้อมูล JSON ในเครื่องโดยไม่ต้องใช้อินเทอร์เน็ตหรือบัญชีคลาวด์",
      btnPrivacy: "นโยบายความเป็นส่วนตัว",
      featuresHeading: "ฟีเจอร์เด่น",
      featuresCount: "7 ฟีเจอร์หลัก",
      featuresGrid: `<div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>
             <span class="feature-tag">ตัวนับสด</span>
           </div>
           <h3>คำนวณเวลาที่ผ่านไปและเวลานับถอยหลังอย่างแม่นยำ</h3>
           <p>ติดตามอายุของทุกความทรงจำหรือนับถอยหลังสู่วันสำคัญที่กำลังจะมาถึงแบบเรียลไทม์ทั้งปี เดือน วัน สัปดาห์ จำนวนวันรวม ชั่วโมง นาที และวินาที</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg></span>
             <span class="feature-tag">เปรียบเทียบอัจฉริยะ</span>
           </div>
           <h3>เปรียบเทียบช่วงเวลาระหว่างสองเหตุการณ์</h3>
           <p>เลือกเหตุการณ์ที่บันทึกไว้ 2 รายการเพื่อคำนวณความแตกต่างของเวลาที่แม่นยำ (เก่าที่สุดเทียบกับใหม่ที่สุด) เป็นปี เดือน วัน จำนวนวันรวม และสัปดาห์ได้ในแตะเดียว</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg></span>
             <span class="feature-tag">PDF & การพิมพ์</span>
           </div>
           <h3>ส่งออก PDF และพิมพ์โดยตรง</h3>
           <p>ส่งออกบันทึกทั้งหมด รายละเอียดของเหตุการณ์เดี่ยว หรือผลการเปรียบเทียบเป็นรายงาน PDF ที่จัดรูปแบบสวยงามเพื่อแชร์หรือพิมพ์โดยตรงผ่าน Android Print</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></span>
             <span class="feature-tag">แจ้งเตือนรายปี</span>
           </div>
           <h3>การแจ้งเตือนวันครบรอบอัตโนมัติ</h3>
           <p>การแจ้งเตือนอัจฉริยะในพื้นหลังจะเตือนคุณเมื่อถึงวันครบรอบประจำปีของเหตุการณ์สำคัญ พร้อมการควบคุมเปิด-ปิดอย่างเต็มรูปแบบในการตั้งค่า</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span>
             <span class="feature-tag">JSON + แนะนำการใช้งาน</span>
           </div>
           <h3>สำรองข้อมูล JSON และทัวร์แนะนำแบบโต้ตอบ</h3>
           <p>ส่งออกและกู้คืนไฟล์สำรองข้อมูล JSON แบบเต็มโดยไม่เกิดรายการซ้ำ พร้อมคำแนะนำการใช้งานทีละขั้นตอนและระบบค้นหาทันที</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
             <span class="feature-tag">ออฟไลน์</span>
           </div>
           <h3>ใช้งานออฟไลน์ 100% และความเป็นส่วนตัวในเครื่อง</h3>
           <p>ทำงานได้อย่างสมบูรณ์โดยไม่ต้องเชื่อมต่ออินเทอร์เน็ต เก็บวันที่ ชื่อเรื่อง และบันทึกทั้งหมดไว้ในอุปกรณ์ของคุณเท่านั้นโดยไม่มีบัญชีหรือเซิร์ฟเวอร์</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">สองภาษา & ธีม</span>
           </div>
           <h3>รองรับภาษาอาหรับ/อังกฤษ และโหมดมืด/สว่าง</h3>
           <p>อินเทอร์เฟซภายในแอปครบถ้วนทั้งภาษาอาหรับ (RTL) และอังกฤษ (LTR) พร้อมสลับภาษาได้ทันทีและรองรับธีมสว่าง ธีมมืด และตามระบบ</p>
         </div>`,
    },
    ru: {
      pageTitle: "Time Counter | Счётчик времени",
      badges: '<span class="badge">Android</span><span class="badge badge-gold">100% офлайн</span><span class="badge">Приложение: арабский и английский</span><span class="badge">Без аккаунта</span>',
      lead: "Полнофункциональное двуязычное (арабский и английский) офлайн-приложение для Android для записи дат важных воспоминаний и событий, отслеживания прошедшего или оставшегося времени в реальном времени (годы, месяцы, дни, недели, часы и секунды), сравнения точного интервала между двумя событиями, экспорта или прямой печати отчётов в PDF, получения ежегодных напоминаний о годовщинах и локального резервного копирования в JSON без интернета и облачных аккаунтов.",
      btnPrivacy: "Политика конфиденциальности",
      featuresHeading: "Ключевые возможности",
      featuresCount: "7 основных функций",
      featuresGrid: `<div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>
             <span class="feature-tag">Живой счётчик</span>
           </div>
           <h3>Точный расчёт прошедшего и оставшегося времени</h3>
           <p>Отслеживайте точный возраст каждого воспоминания или обратный отсчёт до предстоящих событий в реальном времени в годах, месяцах, днях, неделях, общем количестве дней, часах, минутах и секундах.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg></span>
             <span class="feature-tag">Умное сравнение</span>
           </div>
           <h3>Сравнение интервала между двумя событиями</h3>
           <p>Выберите любые два сохранённых события, чтобы в одно касание вычислить точную хронологическую разницу (самое раннее и самое позднее) в годах, месяцах, днях, общем числе дней и неделях.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg></span>
             <span class="feature-tag">PDF и печать</span>
           </div>
           <h3>Экспорт в PDF и прямая печать</h3>
           <p>Экспортируйте весь журнал событий, сведения об одном событии или результаты сравнения в виде оформленных PDF-отчётов для отправки или прямой печати через Android Print.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></span>
             <span class="feature-tag">Ежегодные уведомления</span>
           </div>
           <h3>Автоматические напоминания о годовщинах</h3>
           <p>Умные фоновые уведомления вовремя напомнят о наступлении ежегодной годовщины важного события с возможностью полного управления в настройках.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span>
             <span class="feature-tag">JSON + Обзор</span>
           </div>
           <h3>Резервное копирование JSON и интерактивный тур</h3>
           <p>Экспортируйте и восстанавливайте полные резервные копии в формате JSON без дубликатов, используя пошаговое интерактивное руководство и мгновенный поиск.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
             <span class="feature-tag">Офлайн</span>
           </div>
           <h3>100% офлайн и локальная конфиденциальность</h3>
           <p>Полностью работает без подключения к сети, сохраняя все ваши даты, заголовки и заметки строго на вашем устройстве без аккаунтов и серверов.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">Два языка и темы</span>
           </div>
           <h3>Интерфейс арабский/английский и тёмная/светлая тема</h3>
           <p>Полноценный интерфейс внутри приложения на арабском (RTL) и английском (LTR) с мгновенным переключением и поддержкой светлой, тёмной и системной тем.</p>
         </div>`,
    },
    ko: {
      pageTitle: "Time Counter | 시간 카운터",
      badges: '<span class="badge">Android</span><span class="badge badge-gold">100% 오프라인</span><span class="badge">앱: 아랍어 및 영어</span><span class="badge">계정 불필요</span>',
      lead: "소중한 추억과 기념일 날짜를 기록하고 경과 시간 또는 남은 디데이를 실시간(년, 월, 일, 주, 시간, 초)으로 계산하며, 두 이벤트 간의 정확한 기간을 비교하고, 서식이 지정된 PDF 보고서를 내보내거나 직접 인쇄하며, 매년 기념일 알림을 받고 인터넷이나 클라우드 계정 없이 로컬 JSON 백업을 관리할 수 있는 완벽한 오프라인 Android 앱입니다.",
      btnPrivacy: "개인정보 처리방침",
      featuresHeading: "주요 기능",
      featuresCount: "7가지 핵심 기능",
      featuresGrid: `<div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>
             <span class="feature-tag">실시간 카운터</span>
           </div>
           <h3>정확한 경과 시간 및 카운트다운 계산</h3>
           <p>모든 추억의 정확한 경과 시간이나 다가오는 기념일의 카운트다운을 년, 월, 일, 주, 총 일수, 시간, 분, 초 단위로 실시간 추적합니다.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg></span>
             <span class="feature-tag">스마트 비교</span>
           </div>
           <h3>두 이벤트 간의 시간 간격 비교</h3>
           <p>저장된 두 이벤트를 선택하면 한 번의 탭으로 정확한 시간 차이(이전 날짜와 최신 날짜)를 년, 월, 일, 총 일수 및 주 단위로 계산합니다.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg></span>
             <span class="feature-tag">PDF 및 인쇄</span>
           </div>
           <h3>PDF 내보내기 및 직접 인쇄</h3>
           <p>전체 이벤트 기록, 개별 이벤트 상세 정보 또는 비교 결과를 깔끔하게 정리된 PDF 보고서로 내보내 공유하거나 Android Print로 바로 인쇄할 수 있습니다.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></span>
             <span class="feature-tag">연간 알림</span>
           </div>
           <h3>자동 기념일 리마인더</h3>
           <p>중요한 이벤트의 매년 기념일이 돌아오면 스마트 백그라운드 알림이 제때 알려주며, 설정에서 자유롭게 켜고 끌 수 있습니다.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span>
             <span class="feature-tag">JSON + 앱 가이드</span>
           </div>
           <h3>JSON 백업 및 대화형 앱 투어</h3>
           <p>중복 항목 없이 전체 JSON 백업을 내보내고 복원할 수 있으며, 단계별 대화형 온보딩 가이드와 즉시 검색 기능을 제공합니다.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
             <span class="feature-tag">오프라인</span>
           </div>
           <h3>100% 오프라인 및 로컬 개인정보 보호</h3>
           <p>인터넷 연결 없이 완전히 오프라인으로 작동하며, 모든 날짜, 제목 및 메모를 계정이나 서버 없이 기기 내부에만 안전하게 보관합니다.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">이중 언어 & 테마</span>
           </div>
           <h3>아랍어/영어 인터페이스 및 다크/라이트 모드</h3>
           <p>앱 내에서 즉시 전환 가능한 아랍어(RTL) 및 영어(LTR) 인터페이스와 라이트, 다크 및 시스템 테마를 완벽히 지원합니다.</p>
         </div>`,
    },
    ja: {
      pageTitle: "Time Counter | タイムカウンター",
      badges: '<span class="badge">Android</span><span class="badge badge-gold">100%オフライン</span><span class="badge">アプリ：アラビア語＆英語</span><span class="badge">アカウント不要</span>',
      lead: "大切な思い出や記念日の日付を記録し、経過時間やカウントダウンをリアルタイム（年・月・日・週・時間・秒）で正確に計算、2つの出来事の正確な期間比較、整ったPDFレポートのエクスポートや直接印刷、毎年の記念日リマインダー通知、インターネットやクラウドアカウント不要のローカルJSONバックアップまで備えた本格的なオフラインAndroidアプリです。",
      btnPrivacy: "プライバシーポリシー",
      featuresHeading: "主な機能",
      featuresCount: "7つの主要機能",
      featuresGrid: `<div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>
             <span class="feature-tag">ライブカウンター</span>
           </div>
           <h3>経過時間＆カウントダウンの精密計算</h3>
           <p>すべての思い出の経過期間や今後のイベントまでのカウントダウンを、年・月・日・週・総日数・時間・分・秒でリアルタイムに追跡します。</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg></span>
             <span class="feature-tag">スマート比較</span>
           </div>
           <h3>2つの出来事の期間差を比較</h3>
           <p>保存済みの任意の2つのイベントを選択するだけで、正確な時間差（古い方と新しい方）を年・月・日・総日数・週でワンタップ計算できます。</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg></span>
             <span class="feature-tag">PDF＆印刷</span>
           </div>
           <h3>PDFエクスポート＆ダイレクト印刷</h3>
           <p>すべての記録ログ、個別イベントの詳細、または比較結果を整形されたPDFレポートとして書き出し、共有やAndroid Printによる直接印刷が可能です。</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></span>
             <span class="feature-tag">毎年の通知</span>
           </div>
           <h3>自動記念日リマインダー</h3>
           <p>スマートなバックグラウンド通知により、大切な出来事の毎年の記念日をタイムリーにお知らせし、設定画面で自由にオン／オフを切り替えられます。</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span>
             <span class="feature-tag">JSON + アプリガイド</span>
           </div>
           <h3>JSONバックアップ＆インタラクティブツアー</h3>
           <p>重複登録を防ぎながら完全なJSONバックアップを書き出し・復元でき、ステップごとの操作ガイドと即時検索機能も備えています。</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
             <span class="feature-tag">オフライン</span>
           </div>
           <h3>100%オフライン＆ローカルプライバシー</h3>
           <p>インターネット接続なしで完全に動作し、すべての数値・日付・タイトル・メモをアカウントやサーバーを使わず端末内のみに安全に保存します。</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">2言語＆テーマ</span>
           </div>
           <h3>アラビア語/英語UI＆ダーク/ライトモード</h3>
           <p>アプリ内でアラビア語（RTL）と英語（LTR）を即座に切り替えられ、ライトテーマ・ダークテーマ・システム連動テーマに対応しています。</p>
         </div>`,
    },
    ur: {
      pageTitle: "یادوں کا ریکارڈ | Time Counter",
      badges: '<span class="badge">اینڈرائیڈ</span><span class="badge badge-gold">بغیر انٹرنیٹ کام کرتا ہے</span><span class="badge">عربی / English</span><span class="badge">بغیر اکاؤنٹ</span>',
      lead: "اپنی اہم یادوں اور مواقع کی تاریخیں محفوظ کرنے، ان کے گزرے ہوئے یا باقی وقت کا لمحہ بہ لمحہ درست حساب لگانے (سالوں، مہینوں، دنوں، ہفتوں، گھنٹوں اور سیکنڈوں میں)، کسی بھی دو یادوں کے درمیان درست زمانی فاصلے کا موازنہ کرنے، مکمل ریکارڈ یا کارڈز کو PDF فارمیٹ میں برآمد کرنے اور براہِ راست پرنٹ کرنے، سالانہ یاد دہانی کی اطلاعات اور انٹرنیٹ یا کلاؤڈ اکاؤنٹ کے بغیر مقامی JSON بیک اپ فراہم کرنے والی ایک مکمل اینڈرائیڈ ایپ۔",
      btnPrivacy: "رازداری کی پالیسی",
      featuresHeading: "نمایاں خصوصیات",
      featuresCount: "7 بنیادی خصوصیات",
      featuresGrid: `<div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>
             <span class="feature-tag">لائیو کاؤنٹر</span>
           </div>
           <h3>گزرے ہوئے اور باقی وقت کا درست حساب</h3>
           <p>ہر یاد کی درست عمر یا آنے والے مواقع کی الٹی گنتی لمحہ بہ لمحہ سالوں، مہینوں، دنوں، ہفتوں، کل دنوں، گھنٹوں، منٹوں اور سیکنڈوں میں دیکھیں۔</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg></span>
             <span class="feature-tag">ذہین موازنہ</span>
           </div>
           <h3>دو یادوں کے درمیان زمانی فاصلے کا موازنہ</h3>
           <p>ریکارڈ میں سے کوئی بھی دو واقعات منتخب کریں اور ایک کلک میں ان کے درمیان درست زمانی فرق (قدیم ترین اور جدید ترین) سالوں، مہینوں، دنوں، کل دنوں اور ہفتوں میں جانیں۔</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg></span>
             <span class="feature-tag">PDF اور پرنٹنگ</span>
           </div>
           <h3>PDF ایکسپورٹ اور براہِ راست پرنٹنگ</h3>
           <p>مکمل ریکارڈ، کسی مخصوص یاد کی تفصیلات یا موازنے کے نتائج کو دیگر ایپس کے ذریعے شیئر کرنے یا پرنٹر پر براہِ راست پرنٹ کرنے کے لیے منظم PDF فائل میں برآمد کریں۔</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></span>
             <span class="feature-tag">سالانہ یاد دہانی</span>
           </div>
           <h3>خودکار سالگرہ کی اطلاعات</h3>
           <p>آپ کے اہم واقعات کی سالانہ برسی یا سالگرہ آنے پر بیک گراؤنڈ میں خودکار یاد دہانی کی اطلاعات، جنہیں سیٹنگز سے مکمل طور پر فعال یا بند کیا جا سکتا ہے۔</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span>
             <span class="feature-tag">JSON + رہنمائی ٹور</span>
           </div>
           <h3>بیک اپ اور انٹرایکٹو رہنمائی ٹور</h3>
           <p>بغیر تکرار کے JSON فارمیٹ میں مکمل بیک اپ برآمد اور بحال کریں، ساتھ ہی مرحلہ وار انٹرایکٹو رہنمائی ٹور اور ریکارڈ میں فوری تلاش کی سہولت۔</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
             <span class="feature-tag">بغیر انٹرنیٹ</span>
           </div>
           <h3>مکمل آف لائن کام اور 100% رازداری</h3>
           <p>ایپ انٹرنیٹ کنکشن کے بغیر مکمل طور پر کام کرتی ہے، اور آپ کی تمام تاریخیں اور نوٹس بغیر کسی اکاؤنٹ یا سرور کے صرف آپ کے آلے میں محفوظ رہتے ہیں۔</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">زبانیں اور تھیم</span>
           </div>
           <h3>عربی و انگریزی سپورٹ اور ڈارک موڈ</h3>
           <p>فوری تبدیلی کے ساتھ عربی (RTL) اور انگریزی (LTR) دونوں زبانوں کا مکمل انٹرفیس اور لائٹ، ڈارک و سسٹم تھیم کی مکمل ہم آہنگی۔</p>
         </div>`,
    },
    it: {
      pageTitle: "Time Counter | Contatore del Tempo",
      badges: '<span class="badge">Android</span><span class="badge badge-gold">100% Offline</span><span class="badge">App: Arabo e Inglese</span><span class="badge">Nessun account</span>',
      lead: "Un'applicazione Android completa e offline (con interfaccia in arabo e inglese) per salvare le date dei tuoi ricordi ed eventi importanti, calcolare in tempo reale il tempo trascorso o rimanente (anni, mesi, giorni, settimane, ore e secondi), confrontare l'intervallo esatto tra due eventi, esportare o stampare direttamente report in PDF, ricevere promemoria annuali degli anniversari e gestire backup locali in JSON senza internet né account cloud.",
      btnPrivacy: "Informativa sulla privacy",
      featuresHeading: "Funzionalità principali",
      featuresCount: "7 funzioni chiave",
      featuresGrid: `<div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>
             <span class="feature-tag">Contatore live</span>
           </div>
           <h3>Calcolo esatto del tempo trascorso e rimanente</h3>
           <p>Monitora l'età esatta di ogni ricordo o il conto alla rovescia verso i prossimi eventi in tempo reale in anni, mesi, giorni, settimane, giorni totali, ore, minuti e secondi.</p>
         </div>
         <div class="feature-box feature-highlight">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg></span>
             <span class="feature-tag">Confronto smart</span>
           </div>
           <h3>Confronta l'intervallo tra due eventi</h3>
           <p>Seleziona due eventi salvati per calcolare l'esatta differenza cronologica (più vecchio vs più recente) in anni, mesi, giorni, giorni totali e settimane con un solo tocco.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg></span>
             <span class="feature-tag">PDF e stampa</span>
           </div>
           <h3>Esportazione PDF e stampa diretta</h3>
           <p>Esporta l'intero registro, i dettagli di un singolo evento o i risultati del confronto come report PDF formattati per la condivisione o la stampa diretta tramite Android Print.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></span>
             <span class="feature-tag">Avvisi annuali</span>
           </div>
           <h3>Promemoria automatici degli anniversari</h3>
           <p>Notifiche intelligenti in background ti avvisano quando arriva l'anniversario annuale di un evento importante, con controllo completo nelle impostazioni.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span>
             <span class="feature-tag">JSON + Guida</span>
           </div>
           <h3>Backup JSON e tour guidato interattivo</h3>
           <p>Esporta e ripristina backup JSON completi senza duplicati, accompagnati da una guida interattiva passo dopo passo e dalla ricerca istantanea.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
             <span class="feature-tag">Offline</span>
           </div>
           <h3>100% offline e privacy locale</h3>
           <p>Funziona completamente senza accesso a Internet, conservando tutte le date, i titoli e le note esclusivamente sul tuo dispositivo senza account né server.</p>
         </div>
         <div class="feature-box">
           <div class="feature-head">
             <span class="feature-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
             <span class="feature-tag">Bilingue e temi</span>
           </div>
           <h3>Interfaccia Arabo/Inglese e modalità Chiara/Scura</h3>
           <p>Interfaccia completa in arabo (RTL) e inglese (LTR) nell'app con cambio istantaneo e temi Chiaro, Scuro e di Sistema.</p>
         </div>`,
    },
  };

  const TIME_COUNTER_PRIVACY_I18N = {
    ar: {
      pageTitle: "سياسة الخصوصية — سجل الذكريات",
      html: `
        <div class="hero-banner">
          <img src="banner_TimeCounter.jpg" onerror="this.onerror=null;this.src='../banner.jpg';" alt="Time Counter Banner" class="hero-banner-img">
          <div class="hero-banner-content">
            <div class="hero-brand-title" data-app-name="TimeCounter">سجل الذكريات</div>
            <p class="hero-subtitle" data-app-tagline="TimeCounter">احسب عمر لحظاتك وقارن تواريخك بدقة<span>الزمن المنقضي والمتبقي والتقارير المطبوعة في مكان واحد</span></p>
          </div>
        </div>
        <h1>سياسة الخصوصية — سجل الذكريات</h1>
        <p class="meta">آخر تحديث: 8 ديسمبر 2026 | المطور: ZAID BIN SAEED | المعرّف: com.zaid.timecounter</p>
        <p>
          يحترم تطبيق <strong>سجل الذكريات (Time Counter)</strong> خصوصية مستخدميه بشكل كامل. يعمل التطبيق دون اتصال بالإنترنت (Offline-First)، ولا يتطلب إنشاء حساب أو تسجيل دخول، ولا يقوم بجمع أو بيع أو نقل أي بيانات شخصية أو سجلات أحداث إلى خوادم خارجية تابعة للمطور.
        </p>
        <h2>1. البيانات التي يخزنها التطبيق محلياً</h2>
        <ul>
          <li><strong>سجلات الأحداث والذكريات:</strong> تُحفظ عناوين الأحداث وتواريخها وأوقاتها وملاحظاتها الاختيارية محلياً داخل قاعدة بيانات خاصة بالتطبيق (Room Database) على جهازك فقط.</li>
          <li><strong>إعدادات التطبيق:</strong> تُحفظ تفضيلات اللغة والمظهر وحالة تفعيل الإشعارات وحالة الجولة الإرشادية محلياً داخل مساحة التخزين الخاصة بالتطبيق (DataStore)، وقد تُنسخ احتياطياً بشكل مشفّر إلى حساب Google Drive الشخصي للمستخدم عبر ميزة النسخ الاحتياطي التلقائي في نظام أندرويد (Android Auto Backup) إذا كانت مفعّلة في إعدادات جهازك.</li>
          <li><strong>النسخ الاحتياطي اليدوي (JSON):</strong> عند اختيار تصدير أو استعادة نسخة احتياطية بصيغة JSON، يتيح لك نظام أندرويد (Storage Access Framework) اختيار موقع الحفظ أو الملف يدوياً دون طلب صلاحية الوصول الشامل لملفات الجهاز.</li>
        </ul>
        <h2>2. تصدير ملفات PDF والطباعة والمشاركة</h2>
        <ul>
          <li><strong>المعالجة المحلية الفورية:</strong> عند اختيار تصدير السجل الكامل أو تفاصيل ذكرى أو نتيجة مقارنة بصيغة PDF، يُنشأ الملف محلياً داخل مجلد ذاكرة التخزين المؤقتة المعزولة للتطبيق على جهازك، وتُحذف الملفات المؤقتة السابقة تلقائياً.</li>
          <li><strong>المشاركة والطباعة بإرادة المستخدم:</strong> تتم مشاركة ملفات PDF أو النصوص عبر نظام المشاركة في أندرويد (FileProvider بصلاحية قراءة مؤقتة) أو عبر خدمة الطباعة في النظام (Android PrintManager) فقط عند ضغط المستخدم على زر المشاركة أو الطباعة.</li>
        </ul>
        <h2>3. الأذونات والعمليات في الخلفية</h2>
        <ul>
          <li><strong>إذن الإشعارات (POST_NOTIFICATIONS):</strong> يُطلب على إصدارات أندرويد 13 فأحدث لغرض إرسال تنبيهات الذكرى السنوية للأحداث المحفوظة فقط، ويمكن إيقافه في أي وقت من إعدادات التطبيق أو إعدادات النظام.</li>
          <li><strong>الجدولة المحلية عبر WorkManager:</strong> يفحص التطبيق محلياً في الخلفية مواعيد الذكرى السنوية للأحداث المحفوظة على جهازك لإظهار التنبيه المناسب في موعده دون أي اتصال بالشبكة.</li>
          <li><strong>عدم الوصول للإنترنت أو الموقع أو جهات الاتصال:</strong> لا يطلب التطبيق إذن الإنترنت أو الموقع الجغرافي أو الكاميرا أو جهات الاتصال.</li>
        </ul>
        <h2>4. المراسلة الطوعية للدعم الفني</h2>
        <ul>
          <li>لا يجمع التطبيق اسمك أو بريدك الإلكتروني تلقائياً. وعند استخدام خيار «تواصل معنا»، تُمرَّر الرسالة التي تكتبها طوعاً مع نوع الجهاز وإصدار النظام إلى تطبيق البريد الإلكتروني المثبت على جهازك لإرسالها بموافقتك لغرض الرد على استفسارك فقط.</li>
        </ul>
        <h2>5. التتبع والإعلانات والتحليلات</h2>
        <ul>
          <li>لا يحتوي التطبيق على أي إعلانات، أو أدوات تتبع سلوكي، أو مكتبات تحليلات خارجية (Analytics SDKs).</li>
        </ul>
        <h2>6. التحكم بالبيانات وحذفها</h2>
        <ul>
          <li>يمكنك تعديل أو حذف أي حدث داخل التطبيق في أي وقت، أو مسح جميع بيانات التطبيق بالكامل عبر إعدادات جهاز الأندرويد، كما يمكنك الاحتفاظ بنسخة احتياطية بصيغة JSON قبل الحذف.</li>
        </ul>
        <h2>7. التواصل</h2>
        <p>
          لأي استفسار يتعلق بسياسة الخصوصية أو التطبيق، يمكنك التواصل مع المطور <strong>ZAID BIN SAEED</strong> عبر البريد الإلكتروني:
          <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a>
          أو زيارة الموقع الرسمي عبر GitHub Pages:
          <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>
        </p>
        <a href="https://zaidsa9.github.io/TimeCounter/index.html" class="back-link">العودة إلى صفحة التطبيق</a>
      `,
    },
    en: {
      pageTitle: "Privacy Policy — Time Counter",
      html: `
        <div class="hero-banner">
          <img src="banner_TimeCounter.jpg" onerror="this.onerror=null;this.src='../banner.jpg';" alt="Time Counter Banner" class="hero-banner-img">
          <div class="hero-banner-content">
            <div class="hero-brand-title" data-app-name="TimeCounter">Time Counter</div>
            <p class="hero-subtitle" data-app-tagline="TimeCounter">Track Memories &amp; Compare Dates Precisely<span>Elapsed Time, Countdowns &amp; Printed PDF Reports in One Place</span></p>
          </div>
        </div>
        <h1>Privacy Policy — Time Counter</h1>
        <p class="meta">Last Updated: December 8, 2026 | Developer: ZAID BIN SAEED | Package: com.zaid.timecounter</p>
        <p>
          <strong>Time Counter</strong> respects user privacy completely. The app operates strictly offline-first, requires no account registration or sign-in, and does not collect, sell, or transmit personal data or event logs to developer-owned external servers.
        </p>
        <h2>1. Data Stored Locally on Your Device</h2>
        <ul>
          <li><strong>Events &amp; Memories Log:</strong> Event titles, dates, times, and optional notes are stored locally inside the app's private Room database on your device only.</li>
          <li><strong>App Preferences:</strong> Language, theme mode, notification toggle, and onboarding tour state are saved locally using Android DataStore, and may be encrypted and backed up to your personal Google Drive via Android Auto Backup if enabled in your device settings.</li>
          <li><strong>Manual JSON Backup &amp; Restore:</strong> When exporting or restoring a JSON backup, Android's system file picker (Storage Access Framework) lets you select the destination or file directly without broad device storage permissions.</li>
        </ul>
        <h2>2. PDF Export, Printing, and Sharing</h2>
        <ul>
          <li><strong>Local On-Device Generation:</strong> When you export the full log, single event details, or a comparison result as a PDF, the file is generated locally inside the app's isolated cache directory, with previous temporary files cleaned automatically.</li>
          <li><strong>User-Initiated Sharing &amp; Printing:</strong> Generated PDFs or formatted text are shared via Android's share sheet (using FileProvider with temporary read-only access) or printed via Android PrintManager strictly when triggered by your action.</li>
        </ul>
        <h2>3. Device Permissions &amp; Background Scheduling</h2>
        <ul>
          <li><strong>Notifications Permission (POST_NOTIFICATIONS):</strong> Requested on Android 13+ solely to deliver annual anniversary reminders for your saved events, and can be disabled anytime in app or system settings.</li>
          <li><strong>Local Background Checks (WorkManager):</strong> Periodically checks your locally stored event dates in the background to trigger timely anniversary alerts without any internet connection.</li>
          <li><strong>No Internet, Location, or Contacts Access:</strong> The app does not request internet, location, camera, or contacts permissions.</li>
        </ul>
        <h2>4. Voluntary Support Messages</h2>
        <ul>
          <li>The app does not automatically collect your name or email address. If you choose to contact the developer via the "Contact Us" screen, the message you enter along with basic device model and OS version details are passed to your chosen email app solely to send your inquiry with your explicit action.</li>
        </ul>
        <h2>5. Tracking, Ads, and Analytics</h2>
        <ul>
          <li>The app contains no third-party advertisements, behavioral trackers, or external analytics SDKs.</li>
        </ul>
        <h2>6. Data Control &amp; Deletion</h2>
        <ul>
          <li>You may edit or delete any saved event inside the app at any time, or clear all app data directly through Android system settings, and you may export a JSON backup beforehand.</li>
        </ul>
        <h2>7. Contact</h2>
        <p>
          For privacy or app-related inquiries, contact developer <strong>ZAID BIN SAEED</strong> via email at:
          <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a>
          or visit the official GitHub Pages site:
          <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>
        </p>
        <a href="https://zaidsa9.github.io/TimeCounter/index.html" class="back-link">Back to App Page</a>
      `,
    },
    es: {
      pageTitle: "Política de privacidad — سجل الذكريات",
      html: `
        <div class="hero-banner">
          <img src="banner_TimeCounter.jpg" onerror="this.onerror=null;this.src='../banner.jpg';" alt="Time Counter Banner" class="hero-banner-img">
          <div class="hero-banner-content">
            <div class="hero-brand-title" data-app-name="TimeCounter">سجل الذكريات</div>
            <p class="hero-subtitle" data-app-tagline="TimeCounter">Calcula el tiempo de tus recuerdos y compara fechas con precisión<span>Tiempo transcurrido, cuenta regresiva e informes PDF en un solo lugar</span></p>
          </div>
        </div>
        <h1>Política de privacidad — سجل الذكريات</h1>
        <p class="meta">Última actualización: 8 de diciembre de 2026 | Desarrollador: ZAID BIN SAEED | Paquete: com.zaid.timecounter</p>
        <p>
          <strong>سجل الذكريات (Time Counter)</strong> respeta completamente la privacidad del usuario. La aplicación funciona sin conexión (Offline-First), no requiere crear una cuenta ni iniciar sesión, y no recopila, vende ni transmite datos personales o registros de eventos a servidores externos del desarrollador.
        </p>
        <h2>1. Datos almacenados localmente en tu dispositivo</h2>
        <ul>
          <li><strong>Registro de eventos y recuerdos:</strong> Los títulos, fechas, horas y notas opcionales se almacenan localmente dentro de la base de datos privada Room de la aplicación únicamente en tu dispositivo.</li>
          <li><strong>Preferencias de la aplicación:</strong> El idioma, el tema, el estado de las notificaciones y el estado de la guía inicial se guardan localmente mediante Android DataStore, y pueden respaldarse de forma cifrada en tu Google Drive personal mediante Android Auto Backup si está activado en tu dispositivo.</li>
          <li><strong>Copia de seguridad manual (JSON):</strong> Al exportar o restaurar una copia de seguridad en JSON, el selector de archivos del sistema (Storage Access Framework) te permite elegir el destino o archivo directamente sin permisos amplios de almacenamiento.</li>
        </ul>
        <h2>2. Exportación a PDF, impresión y uso compartido</h2>
        <ul>
          <li><strong>Generación local en el dispositivo:</strong> Al exportar el registro completo, los detalles de un evento o una comparación en formato PDF, el archivo se genera localmente en el directorio de caché aislado de la aplicación y los archivos temporales anteriores se eliminan automáticamente.</li>
          <li><strong>Compartir e imprimir por acción del usuario:</strong> Los archivos PDF o textos se comparten mediante el menú compartir de Android (usando FileProvider con acceso temporal de solo lectura) o se imprimen mediante Android PrintManager únicamente cuando tú lo solicitas.</li>
        </ul>
        <h2>3. Permisos del dispositivo y tareas en segundo plano</h2>
        <ul>
          <li><strong>Permiso de notificaciones (POST_NOTIFICATIONS):</strong> Se solicita en Android 13 o superior únicamente para enviar recordatorios de aniversario de tus eventos guardados y puede desactivarse en cualquier momento.</li>
          <li><strong>Comprobaciones locales en segundo plano (WorkManager):</strong> Verifica periódicamente tus fechas guardadas localmente para mostrar alertas oportunas de aniversario sin conexión a internet.</li>
          <li><strong>Sin acceso a internet, ubicación ni contactos:</strong> La aplicación no solicita permisos de internet, ubicación, cámara ni contactos.</li>
        </ul>
        <h2>4. Mensajes voluntarios de soporte</h2>
        <ul>
          <li>La aplicación no recopila automáticamente tu nombre ni tu correo electrónico. Si decides contactar al desarrollador mediante «Contáctanos», el mensaje ingresado junto con el modelo del dispositivo y la versión del sistema se envían a tu aplicación de correo únicamente bajo tu acción explícita.</li>
        </ul>
        <h2>5. Rastreo, anuncios y analíticas</h2>
        <ul>
          <li>La aplicación no contiene anuncios de terceros, rastreadores de comportamiento ni bibliotecas externas de analíticas (Analytics SDKs).</li>
        </ul>
        <h2>6. Control y eliminación de datos</h2>
        <ul>
          <li>Puedes editar o eliminar cualquier evento guardado dentro de la aplicación en cualquier momento, o borrar todos los datos desde los ajustes del sistema Android, pudiendo exportar antes una copia en JSON.</li>
        </ul>
        <h2>7. Contacto</h2>
        <p>
          Para consultas sobre privacidad o la aplicación, contacta al desarrollador <strong>ZAID BIN SAEED</strong> por correo electrónico en:
          <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a>
          o visita el sitio oficial en GitHub Pages:
          <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>
        </p>
        <a href="https://zaidsa9.github.io/TimeCounter/index.html" class="back-link">Volver a la página de la aplicación</a>
      `,
    },
    pt: {
      pageTitle: "Política de privacidade — سجل الذكريات",
      html: `
        <div class="hero-banner">
          <img src="banner_TimeCounter.jpg" onerror="this.onerror=null;this.src='../banner.jpg';" alt="Time Counter Banner" class="hero-banner-img">
          <div class="hero-banner-content">
            <div class="hero-brand-title" data-app-name="TimeCounter">سجل الذكريات</div>
            <p class="hero-subtitle" data-app-tagline="TimeCounter">Calcule o tempo das suas memórias e compare datas com precisão<span>Tempo decorrido, contagem regressiva e relatórios em PDF em um só lugar</span></p>
          </div>
        </div>
        <h1>Política de privacidade — سجل الذكريات</h1>
        <p class="meta">Última atualização: 8 de dezembro de 2026 | Desenvolvedor: ZAID BIN SAEED | Pacote: com.zaid.timecounter</p>
        <p>
          O <strong>سجل الذكريات (Time Counter)</strong> respeita totalmente a privacidade do usuário. O aplicativo funciona estritamente offline (Offline-First), não exige criação de conta ou login e não coleta, vende ou transmite dados pessoais ou registros de eventos para servidores externos do desenvolvedor.
        </p>
        <h2>1. Dados armazenados localmente no seu dispositivo</h2>
        <ul>
          <li><strong>Registro de eventos e memórias:</strong> Títulos, datas, horários e notas opcionais são armazenados localmente no banco de dados privado Room do aplicativo apenas no seu dispositivo.</li>
          <li><strong>Preferências do aplicativo:</strong> Idioma, tema, ativação de notificações e estado do guia inicial são salvos localmente via Android DataStore e podem ser copiados de forma criptografada para o seu Google Drive pessoal pelo Android Auto Backup, se ativado nas configurações do dispositivo.</li>
          <li><strong>Backup manual (JSON):</strong> Ao exportar ou restaurar um backup em JSON, o seletor de arquivos do sistema (Storage Access Framework) permite escolher o destino ou arquivo diretamente sem permissões amplas de armazenamento.</li>
        </ul>
        <h2>2. Exportação em PDF, impressão e compartilhamento</h2>
        <ul>
          <li><strong>Geração local no dispositivo:</strong> Ao exportar o histórico completo, detalhes de um evento ou resultados de comparação em PDF, o arquivo é gerado localmente no diretório de cache isolado do aplicativo, limpando arquivos temporários anteriores automaticamente.</li>
          <li><strong>Compartilhamento e impressão iniciados pelo usuário:</strong> Arquivos PDF ou textos são compartilhados pelo menu de compartilhamento do Android (usando FileProvider com acesso temporário somente leitura) ou impressos via Android PrintManager apenas quando acionados por você.</li>
        </ul>
        <h2>3. Permissões do dispositivo e tarefas em segundo plano</h2>
        <ul>
          <li><strong>Permissão de notificações (POST_NOTIFICATIONS):</strong> Solicitada no Android 13+ exclusivamente para enviar lembretes anuais dos seus eventos salvos e pode ser desativada a qualquer momento.</li>
          <li><strong>Verificações locais em segundo plano (WorkManager):</strong> Verifica periodicamente as datas salvas localmente para exibir alertas pontuais de aniversário sem conexão com a internet.</li>
          <li><strong>Sem acesso à internet, localização ou contatos:</strong> O aplicativo não solicita permissões de internet, localização, câmera ou contatos.</li>
        </ul>
        <h2>4. Mensagens voluntárias de suporte</h2>
        <ul>
          <li>O aplicativo não coleta automaticamente seu nome ou e-mail. Se você optar por entrar em contato via «Fale conosco», a mensagem digitada junto com o modelo do dispositivo e a versão do sistema é enviada ao seu aplicativo de e-mail apenas mediante sua ação explícita.</li>
        </ul>
        <h2>5. Rastreamento, anúncios e análises</h2>
        <ul>
          <li>O aplicativo não contém anúncios de terceiros, rastreadores comportamentais ou bibliotecas externas de análise (Analytics SDKs).</li>
        </ul>
        <h2>6. Controle e exclusão de dados</h2>
        <ul>
          <li>Você pode editar ou excluir qualquer evento salvo no aplicativo a qualquer momento, ou limpar todos os dados pelas configurações do sistema Android, podendo exportar um backup em JSON antes.</li>
        </ul>
        <h2>7. Contato</h2>
        <p>
          Para dúvidas sobre privacidade ou sobre o aplicativo, entre em contato com o desenvolvedor <strong>ZAID BIN SAEED</strong> pelo e-mail:
          <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a>
          ou visite o site oficial no GitHub Pages:
          <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>
        </p>
        <a href="https://zaidsa9.github.io/TimeCounter/index.html" class="back-link">Voltar para a página do aplicativo</a>
      `,
    },
    id: {
      pageTitle: "Kebijakan Privasi — سجل الذكريات",
      html: `
        <div class="hero-banner">
          <img src="banner_TimeCounter.jpg" onerror="this.onerror=null;this.src='../banner.jpg';" alt="Time Counter Banner" class="hero-banner-img">
          <div class="hero-banner-content">
            <div class="hero-brand-title" data-app-name="TimeCounter">سجل الذكريات</div>
            <p class="hero-subtitle" data-app-tagline="TimeCounter">Hitung Usia Momen &amp; Bandingkan Tanggal Secara Akurat<span>Waktu Berlalu, Hitung Mundur &amp; Laporan PDF Cetak di Satu Tempat</span></p>
          </div>
        </div>
        <h1>Kebijakan Privasi — سجل الذكريات</h1>
        <p class="meta">Pembaruan Terakhir: 8 Desember 2026 | Pengembang: ZAID BIN SAEED | Paket: com.zaid.timecounter</p>
        <p>
          <strong>سجل الذكريات (Time Counter)</strong> sepenuhnya menghormati privasi pengguna. Aplikasi ini bekerja secara offline-first, tidak memerlukan pendaftaran akun atau login, serta tidak mengumpulkan, menjual, atau mengirimkan data pribadi maupun catatan peristiwa ke server eksternal milik pengembang.
        </p>
        <h2>1. Data yang Disimpan Secara Lokal di Perangkat Anda</h2>
        <ul>
          <li><strong>Catatan Peristiwa &amp; Kenangan:</strong> Judul peristiwa, tanggal, waktu, dan catatan opsional disimpan secara lokal di dalam database Room pribadi aplikasi hanya di perangkat Anda.</li>
          <li><strong>Preferensi Aplikasi:</strong> Bahasa, mode tema, pengaturan notifikasi, dan status panduan awal disimpan secara lokal menggunakan Android DataStore, dan dapat dicadangkan secara terenkripsi ke Google Drive pribadi Anda melalui Android Auto Backup jika diaktifkan di pengaturan perangkat.</li>
          <li><strong>Cadangan &amp; Pemulihan Manual (JSON):</strong> Saat mengekspor atau memulihkan cadangan JSON, pemilih file sistem Android (Storage Access Framework) memungkinkan Anda memilih lokasi atau file secara langsung tanpa izin akses penyimpanan menyeluruh.</li>
        </ul>
        <h2>2. Ekspor PDF, Pencetakan, dan Berbagi</h2>
        <ul>
          <li><strong>Pemrosesan Lokal di Perangkat:</strong> Saat Anda mengekspor seluruh catatan, detail satu peristiwa, atau hasil perbandingan dalam format PDF, file dibuat secara lokal di direktori cache terisolasi aplikasi, dan file sementara sebelumnya dihapus secara otomatis.</li>
          <li><strong>Berbagi &amp; Mencetak Atas Tindakan Pengguna:</strong> File PDF atau teks dibagikan melalui fitur berbagi Android (menggunakan FileProvider dengan akses baca sementara) atau dicetak melalui Android PrintManager hanya saat dipicu oleh tindakan Anda.</li>
        </ul>
        <h2>3. Izin Perangkat &amp; Penjadwalan Latar Belakang</h2>
        <ul>
          <li><strong>Izin Notifikasi (POST_NOTIFICATIONS):</strong> Diminta pada Android 13 ke atas semata-mata untuk mengirimkan pengingat hari jadi tahunan bagi peristiwa tersimpan Anda, dan dapat dinonaktifkan kapan saja di pengaturan aplikasi atau sistem.</li>
          <li><strong>Pemeriksaan Lokal di Latar Belakang (WorkManager):</strong> Memeriksa tanggal peristiwa yang tersimpan secara lokal di latar belakang secara berkala untuk menampilkan pengingat tepat waktu tanpa koneksi internet.</li>
          <li><strong>Tanpa Akses Internet, Lokasi, atau Kontak:</strong> Aplikasi tidak meminta izin internet, lokasi, kamera, maupun kontak.</li>
        </ul>
        <h2>4. Pesan Dukungan Sukarela</h2>
        <ul>
          <li>Aplikasi tidak mengumpulkan nama atau alamat email Anda secara otomatis. Jika Anda memilih menghubungi pengembang melalui menu «Hubungi Kami», pesan yang Anda tulis beserta model perangkat dan versi OS diteruskan ke aplikasi email pilihan Anda semata-mata untuk mengirim pertanyaan atas persetujuan Anda.</li>
        </ul>
        <h2>5. Pelacakan, Iklan, dan Analitik</h2>
        <ul>
          <li>Aplikasi ini tidak memuat iklan pihak ketiga, pelacak perilaku, maupun pustaka analitik eksternal (Analytics SDKs).</li>
        </ul>
        <h2>6. Kontrol &amp; Penghapusan Data</h2>
        <ul>
          <li>Anda dapat mengedit atau menghapus peristiwa tersimpan di dalam aplikasi kapan saja, atau menghapus seluruh data aplikasi melalui pengaturan sistem Android, serta dapat mengekspor cadangan JSON terlebih dahulu.</li>
        </ul>
        <h2>7. Kontak</h2>
        <p>
          Untuk pertanyaan terkait kebijakan privasi atau aplikasi, hubungi pengembang <strong>ZAID BIN SAEED</strong> melalui email di:
          <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a>
          atau kunjungi situs resmi di GitHub Pages:
          <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>
        </p>
        <a href="https://zaidsa9.github.io/TimeCounter/index.html" class="back-link">Kembali ke Halaman Aplikasi</a>
      `,
    },
    hi: {
      pageTitle: "गोपनीयता नीति — Time Counter",
      html: `
        <div class="hero-banner">
          <img src="banner_TimeCounter.jpg" onerror="this.onerror=null;this.src='../banner.jpg';" alt="Time Counter Banner" class="hero-banner-img">
          <div class="hero-banner-content">
            <div class="hero-brand-title" data-app-name="TimeCounter">टाइम काउंटर</div>
            <p class="hero-subtitle" data-app-tagline="TimeCounter">अपनी यादों का समय गिनें और तारीखों की सटीक तुलना करें<span>बीता हुआ समय, उलटी गिनती और प्रिंटेड PDF रिपोर्ट एक ही जगह</span></p>
          </div>
        </div>
        <h1>गोपनीयता नीति — Time Counter</h1>
        <p class="meta">अंतिम अपडेट: 8 दिसंबर 2026 | डेवलपर: ZAID BIN SAEED | पैकेज: com.zaid.timecounter</p>
        <p>
          <strong>Time Counter</strong> उपयोगकर्ताओं की गोपनीयता का पूर्ण सम्मान करता है। यह ऐप पूरी तरह से ऑफ़लाइन-फ़र्स्ट (Offline-First) कार्य करता है, इसके लिए किसी खाते या साइन-इन की आवश्यकता नहीं है, और यह डेवलपर के बाहरी सर्वर पर कोई भी व्यक्तिगत डेटा या इवेंट लॉग एकत्र, विक्रय या प्रेषित नहीं करता है।
        </p>
        <h2>1. आपके डिवाइस पर स्थानीय रूप से सहेजा गया डेटा</h2>
        <ul>
          <li><strong>घटनाओं और यादों का रिकॉर्ड:</strong> घटनाओं के शीर्षक, तारीखें, समय और वैकल्पिक नोट्स केवल आपके डिवाइस पर ऐप के निजी Room डेटाबेस के भीतर स्थानीय रूप से सहेजे जाते हैं।</li>
          <li><strong>ऐप प्राथमिकताएं:</strong> भाषा, थीम मोड, नोटिफ़िकेशन टॉगल और ऑनबोर्डिंग टूर की स्थिति Android DataStore का उपयोग करके स्थानीय रूप से सहेजी जाती है, और यदि आपके डिवाइस की सेटिंग्स में सक्षम है, तो Android Auto Backup के माध्यम से एन्क्रिप्ट होकर आपके व्यक्तिगत Google Drive पर बैकअप हो सकती है।</li>
          <li><strong>मैनुअल JSON बैकअप और रीस्टोर:</strong> JSON बैकअप निर्यात या पुनर्स्थापित करते समय, Android का सिस्टम फ़ाइल पिकर (Storage Access Framework) आपको व्यापक डिवाइस स्टोरेज अनुमतियों के बिना सीधे स्थान या फ़ाइल चुनने की सुविधा देता है।</li>
        </ul>
        <h2>2. PDF निर्यात, प्रिंटिंग और साझाकरण</h2>
        <ul>
          <li><strong>डिवाइस पर स्थानीय निर्माण:</strong> जब आप संपूर्ण लॉग, किसी एक घटना का विवरण या तुलना परिणाम PDF के रूप में निर्यात करते हैं, तो फ़ाइल आपके डिवाइस पर ऐप की अलग कैश डायरेक्टरी के भीतर स्थानीय रूप से बनती है और पिछली अस्थायी फ़ाइलें स्वचालित रूप से साफ़ हो जाती हैं।</li>
          <li><strong>उपयोगकर्ता द्वारा साझाकरण और प्रिंटिंग:</strong> जेनरेट की गई PDF फ़ाइलें या टेक्स्ट केवल आपकी कार्रवाई पर Android की शेयर शीट (अस्थायी रीड-ओनली एक्सेस के साथ FileProvider का उपयोग करके) या Android PrintManager के माध्यम से साझा या प्रिंट किए जाते हैं।</li>
        </ul>
        <h2>3. डिवाइस अनुमतियां और बैकग्राउंड शेड्यूलिंग</h2>
        <ul>
          <li><strong>नोटिफ़िकेशन अनुमति (POST_NOTIFICATIONS):</strong> Android 13 और उसके बाद के संस्करणों पर केवल आपकी सहेजी गई घटनाओं की वार्षिक वर्षगांठ रिमाइंडर भेजने के लिए अनुरोध की जाती है, और इसे ऐप या सिस्टम सेटिंग्स में कभी भी बंद किया जा सकता है।</li>
          <li><strong>स्थानीय बैकग्राउंड जांच (WorkManager):</strong> बिना किसी इंटरनेट कनेक्शन के समय पर वर्षगांठ अलर्ट दिखाने के लिए बैकग्राउंड में आपकी स्थानीय रूप से सहेजी गई घटनाओं की तारीखों की समय-समय पर जांच करता है।</li>
          <li><strong>इंटरनेट, स्थान या संपर्क तक कोई पहुँच नहीं:</strong> ऐप इंटरनेट, स्थान (लोकेशन), कैमरा या संपर्कों की अनुमति का अनुरोध नहीं करता है।</li>
        </ul>
        <h2>4. स्वैच्छिक सहायता संदेश</h2>
        <ul>
          <li>ऐप स्वचालित रूप से आपका नाम या ईमेल पता एकत्र नहीं करता है। यदि आप «संपर्क करें» स्क्रीन के माध्यम से डेवलपर से संपर्क करना चुनते हैं, तो आपके द्वारा दर्ज किया गया संदेश, डिवाइस मॉडल और OS संस्करण विवरण केवल आपकी स्पष्ट कार्रवाई पर आपकी पूछताछ भेजने के लिए आपके चुने हुए ईमेल ऐप को भेजे जाते हैं।</li>
        </ul>
        <h2>5. ट्रैकिंग, विज्ञापन और एनालिटिक्स</h2>
        <ul>
          <li>ऐप में कोई तृतीय-पक्ष विज्ञापन, व्यवहार ट्रैकर या बाहरी एनालिटिक्स SDK शामिल नहीं हैं।</li>
        </ul>
        <h2>6. डेटा नियंत्रण और विलोपन</h2>
        <ul>
          <li>आप किसी भी समय ऐप के भीतर किसी भी सहेजी गई घटना को संपादित या हटा सकते हैं, या Android सिस्टम सेटिंग्स के माध्यम से ऐप का सारा डेटा साफ़ कर सकते हैं, और इससे पहले JSON बैकअप निर्यात कर सकते हैं।</li>
        </ul>
        <h2>7. संपर्क</h2>
        <p>
          गोपनीयता या ऐप से संबंधित किसी भी प्रश्न के लिए डेवलपर <strong>ZAID BIN SAEED</strong> से ईमेल पर संपर्क करें:
          <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a>
          या आधिकारिक GitHub Pages साइट देखें:
          <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>
        </p>
        <a href="https://zaidsa9.github.io/TimeCounter/index.html" class="back-link">ऐप पेज पर वापस जाएं</a>
      `,
    },
    de: {
      pageTitle: "Datenschutzerklärung — Time Counter",
      html: `
        <div class="hero-banner">
          <img src="banner_TimeCounter.jpg" onerror="this.onerror=null;this.src='../banner.jpg';" alt="Time Counter Banner" class="hero-banner-img">
          <div class="hero-banner-content">
            <div class="hero-brand-title" data-app-name="TimeCounter">Time Counter</div>
            <p class="hero-subtitle" data-app-tagline="TimeCounter">Erinnerungen verfolgen &amp; Daten präzise vergleichen<span>Verstrichene Zeit, Countdowns &amp; gedruckte PDF-Berichte an einem Ort</span></p>
          </div>
        </div>
        <h1>Datenschutzerklärung — Time Counter</h1>
        <p class="meta">Zuletzt aktualisiert: 8. Dezember 2026 | Entwickler: ZAID BIN SAEED | Paket: com.zaid.timecounter</p>
        <p>
          <strong>Time Counter</strong> respektiert die Privatsphäre seiner Nutzer vollständig. Die App arbeitet strikt nach dem Offline-First-Prinzip, erfordert weder eine Kontoerstellung noch eine Anmeldung und erhebt, verkauft oder überträgt keinerlei personenbezogene Daten oder Ereignisprotokolle an externe Server des Entwicklers.
        </p>
        <h2>1. Lokal auf Ihrem Gerät gespeicherte Daten</h2>
        <ul>
          <li><strong>Ereignis- &amp; Erinnerungsprotokoll:</strong> Ereignistitel, Daten, Uhrzeiten und optionale Notizen werden ausschließlich lokal in der privaten Room-Datenbank der App auf Ihrem Gerät gespeichert.</li>
          <li><strong>App-Einstellungen:</strong> Sprache, Designmodus, Benachrichtigungseinstellung und der Status der Einführungstour werden lokal über Android DataStore gespeichert und können über Android Auto Backup verschlüsselt in Ihrem persönlichen Google Drive gesichert werden, sofern dies in Ihren Geräteeinstellungen aktiviert ist.</li>
          <li><strong>Manuelle JSON-Sicherung &amp; Wiederherstellung:</strong> Beim Exportieren oder Wiederherstellen eines JSON-Backups ermöglicht Ihnen die systemeigene Dateiauswahl von Android (Storage Access Framework) die direkte Auswahl des Speicherorts oder der Datei ohne umfassende Speicherberechtigungen.</li>
        </ul>
        <h2>2. PDF-Export, Drucken und Teilen</h2>
        <ul>
          <li><strong>Lokale Erstellung auf dem Gerät:</strong> Wenn Sie das gesamte Protokoll, einzelne Ereignisdetails oder ein Vergleichsergebnis als PDF exportieren, wird die Datei lokal im isolierten Cache-Verzeichnis der App erstellt und frühere temporäre Dateien werden automatisch bereinigt.</li>
          <li><strong>Vom Nutzer ausgelöstes Teilen &amp; Drucken:</strong> Erstellte PDFs oder formatierte Texte werden ausschließlich auf Ihre direkte Aktion hin über das Android-Teilen-Menü (mittels FileProvider mit temporärem Lesezugriff) geteilt oder über den Android PrintManager gedruckt.</li>
        </ul>
        <h2>3. Geräteberechtigungen &amp; Hintergrundplanung</h2>
        <ul>
          <li><strong>Benachrichtigungsberechtigung (POST_NOTIFICATIONS):</strong> Wird ab Android 13 ausschließlich angefordert, um jährliche Jahrestagserinnerungen für Ihre gespeicherten Ereignisse zuzustellen, und kann jederzeit in den App- oder Systemeinstellungen deaktiviert werden.</li>
          <li><strong>Lokale Hintergrundprüfungen (WorkManager):</strong> Prüft regelmäßig im Hintergrund Ihre lokal gespeicherten Ereignisdaten, um rechtzeitig Jahrestagserinnerungen ganz ohne Internetverbindung anzuzeigen.</li>
          <li><strong>Kein Zugriff auf Internet, Standort oder Kontakte:</strong> Die App fordert keine Berechtigungen für Internet, Standort, Kamera oder Kontakte an.</li>
        </ul>
        <h2>4. Freiwillige Support-Nachrichten</h2>
        <ul>
          <li>Die App erfasst weder Ihren Namen noch Ihre E-Mail-Adresse automatisch. Wenn Sie den Entwickler über den Bereich „Kontakt“ anschreiben, werden Ihre eingegebene Nachricht sowie grundlegende Angaben zu Gerätemodell und Betriebssystemversion ausschließlich auf Ihre ausdrückliche Aktion hin an Ihre gewählte E-Mail-App übergeben.</li>
        </ul>
        <h2>5. Tracking, Werbung und Analysen</h2>
        <ul>
          <li>Die App enthält keine Werbung von Drittanbietern, keine Verhaltens-Tracker und keine externen Analyse-SDKs.</li>
        </ul>
        <h2>6. Datenkontrolle &amp; Löschung</h2>
        <ul>
          <li>Sie können jedes gespeicherte Ereignis jederzeit innerhalb der App bearbeiten oder löschen oder alle App-Daten direkt über die Android-Systemeinstellungen löschen und zuvor ein JSON-Backup exportieren.</li>
        </ul>
        <h2>7. Kontakt</h2>
        <p>
          Bei Fragen zum Datenschutz oder zur App kontaktieren Sie den Entwickler <strong>ZAID BIN SAEED</strong> per E-Mail unter:
          <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a>
          oder besuchen Sie die offizielle Website auf GitHub Pages:
          <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>
        </p>
        <a href="https://zaidsa9.github.io/TimeCounter/index.html" class="back-link">Zurück zur App-Seite</a>
      `,
    },
    fr: {
      pageTitle: "Politique de confidentialité — Time Counter",
      html: `
        <div class="hero-banner">
          <img src="banner_TimeCounter.jpg" onerror="this.onerror=null;this.src='../banner.jpg';" alt="Time Counter Banner" class="hero-banner-img">
          <div class="hero-banner-content">
            <div class="hero-brand-title" data-app-name="TimeCounter">Time Counter</div>
            <p class="hero-subtitle" data-app-tagline="TimeCounter">Suivez vos souvenirs et comparez vos dates avec précision<span>Temps écoulé, comptes à rebours et rapports PDF imprimés au même endroit</span></p>
          </div>
        </div>
        <h1>Politique de confidentialité — Time Counter</h1>
        <p class="meta">Dernière mise à jour : 8 décembre 2026 | Développeur : ZAID BIN SAEED | Package : com.zaid.timecounter</p>
        <p>
          <strong>Time Counter</strong> respecte pleinement la vie privée de ses utilisateurs. L'application fonctionne strictement hors ligne (Offline-First), ne nécessite aucune création de compte ni connexion et ne collecte, ne vend ni ne transmet aucune donnée personnelle ou journal d'événements vers des serveurs externes appartenant au développeur.
        </p>
        <h2>1. Données stockées localement sur votre appareil</h2>
        <ul>
          <li><strong>Journal des événements et souvenirs :</strong> Les titres, dates, heures et notes facultatives sont enregistrés localement dans la base de données privée Room de l'application sur votre appareil uniquement.</li>
          <li><strong>Préférences de l'application :</strong> La langue, le thème, l'état des notifications et celui du guide de prise en main sont enregistrés localement via Android DataStore et peuvent être sauvegardés de manière chiffrée sur votre Google Drive personnel via Android Auto Backup si cette option est activée dans les paramètres de votre appareil.</li>
          <li><strong>Sauvegarde et restauration manuelles (JSON) :</strong> Lors de l'exportation ou de la restauration d'une sauvegarde JSON, le sélecteur de fichiers système d'Android (Storage Access Framework) vous permet de choisir directement l'emplacement ou le fichier sans autorisation d'accès étendu au stockage.</li>
        </ul>
        <h2>2. Exportation PDF, impression et partage</h2>
        <ul>
          <li><strong>Génération locale sur l'appareil :</strong> Lorsque vous exportez l'intégralité du journal, les détails d'un événement ou un résultat de comparaison au format PDF, le fichier est généré localement dans le répertoire de cache isolé de l'application et les fichiers temporaires précédents sont automatiquement supprimés.</li>
          <li><strong>Partage et impression à l'initiative de l'utilisateur :</strong> Les fichiers PDF ou textes mis en forme sont partagés via le menu de partage d'Android (à l'aide de FileProvider avec accès temporaire en lecture seule) ou imprimés via Android PrintManager uniquement lorsque vous déclenchez cette action.</li>
        </ul>
        <h2>3. Autorisations de l'appareil et planification en arrière-plan</h2>
        <ul>
          <li><strong>Autorisation de notifications (POST_NOTIFICATIONS) :</strong> Demandée sur Android 13 et versions ultérieures uniquement pour envoyer des rappels d'anniversaire annuels pour vos événements enregistrés, et désactivable à tout moment dans les paramètres de l'application ou du système.</li>
          <li><strong>Vérifications locales en arrière-plan (WorkManager) :</strong> Vérifie périodiquement en arrière-plan les dates de vos événements enregistrés localement afin d'afficher les rappels d'anniversaire au bon moment sans aucune connexion Internet.</li>
          <li><strong>Aucun accès à Internet, à la localisation ou aux contacts :</strong> L'application ne demande aucune autorisation d'accès à Internet, à la localisation, à l'appareil photo ni aux contacts.</li>
        </ul>
        <h2>4. Messages d'assistance volontaires</h2>
        <ul>
          <li>L'application ne collecte pas automatiquement votre nom ni votre adresse e-mail. Si vous choisissez de contacter le développeur via l'écran « Nous contacter », le message que vous saisissez ainsi que le modèle de l'appareil et la version du système sont transmis à votre application de messagerie uniquement sur votre action explicite.</li>
        </ul>
        <h2>5. Suivi, publicités et analyses</h2>
        <ul>
          <li>L'application ne contient aucune publicité tierce, aucun traqueur comportemental ni aucun SDK d'analyse externe.</li>
        </ul>
        <h2>6. Contrôle et suppression des données</h2>
        <ul>
          <li>Vous pouvez à tout moment modifier ou supprimer tout événement enregistré dans l'application, ou effacer toutes les données de l'application directement depuis les paramètres système d'Android, avec la possibilité d'exporter au préalable une sauvegarde JSON.</li>
        </ul>
        <h2>7. Contact</h2>
        <p>
          Pour toute question relative à la confidentialité ou à l'application, contactez le développeur <strong>ZAID BIN SAEED</strong> par e-mail à :
          <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a>
          ou visitez le site officiel sur GitHub Pages :
          <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>
        </p>
        <a href="https://zaidsa9.github.io/TimeCounter/index.html" class="back-link">Retour à la page de l'application</a>
      `,
    },
    tr: {
      pageTitle: "Gizlilik Politikası — Time Counter",
      html: `
        <div class="hero-banner">
          <img src="banner_TimeCounter.jpg" onerror="this.onerror=null;this.src='../banner.jpg';" alt="Time Counter Banner" class="hero-banner-img">
          <div class="hero-banner-content">
            <div class="hero-brand-title" data-app-name="TimeCounter">Time Counter</div>
            <p class="hero-subtitle" data-app-tagline="TimeCounter">Anılarınızın Süresini Takip Edin ve Tarihleri Hassasça Karşılaştırın<span>Geçen Süre, Geri Sayımlar ve Yazdırılabilir PDF Raporları Tek Yerde</span></p>
          </div>
        </div>
        <h1>Gizlilik Politikası — Time Counter</h1>
        <p class="meta">Son Güncelleme: 8 Aralık 2026 | Geliştirici: ZAID BIN SAEED | Paket: com.zaid.timecounter</p>
        <p>
          <strong>Time Counter</strong>, kullanıcı gizliliğine eksiksiz saygı duyar. Uygulama tamamen çevrimdışı öncelikli (Offline-First) çalışır, hesap oluşturma veya oturum açma gerektirmez ve geliştiriciye ait harici sunuculara hiçbir kişisel veri veya olay günlüğü toplamaz, satmaz veya iletmez.
        </p>
        <h2>1. Cihazınızda Yerel Olarak Saklanan Veriler</h2>
        <ul>
          <li><strong>Olaylar ve Anılar Günlüğü:</strong> Olay başlıkları, tarihler, saatler ve isteğe bağlı notlar yalnızca cihazınızdaki uygulamanın özel Room veritabanında yerel olarak saklanır.</li>
          <li><strong>Uygulama Tercihleri:</strong> Dil, tema modu, bildirim ayarı ve başlangıç turu durumu Android DataStore kullanılarak yerel olarak kaydedilir ve cihaz ayarlarınızda etkinleştirilmişse Android Auto Backup aracılığıyla şifrelenmiş olarak kişisel Google Drive hesabınıza yedeklenebilir.</li>
          <li><strong>Manuel JSON Yedekleme ve Geri Yükleme:</strong> JSON yedeği dışa aktarılırken veya geri yüklenirken Android'in sistem dosya seçicisi (Storage Access Framework), geniş kapsamlı depolama izinleri istemeden hedef konumu veya dosyayı doğrudan seçmenizi sağlar.</li>
        </ul>
        <h2>2. PDF Dışa Aktarma, Yazdırma ve Paylaşma</h2>
        <ul>
          <li><strong>Cihaz Üzerinde Yerel Oluşturma:</strong> Tüm günlüğü, tek bir olayın ayrıntılarını veya karşılaştırma sonucunu PDF olarak dışa aktardığınızda dosya cihazınızdaki uygulamanın yalıtılmış önbellek dizininde yerel olarak oluşturulur ve önceki geçici dosyalar otomatik olarak temizlenir.</li>
          <li><strong>Kullanıcı İsteğiyle Paylaşma ve Yazdırma:</strong> Oluşturulan PDF dosyaları veya biçimlendirilmiş metinler yalnızca sizin işleminizle Android paylaşım menüsü (geçici salt okunur erişimli FileProvider kullanılarak) üzerinden paylaşılır veya Android PrintManager ile yazdırılır.</li>
        </ul>
        <h2>3. Cihaz İzinleri ve Arka Plan Zamanlaması</h2>
        <ul>
          <li><strong>Bildirim İzni (POST_NOTIFICATIONS):</strong> Android 13 ve üzeri sürümlerde yalnızca kayıtlı olaylarınız için yıllık yıl dönümü hatırlatıcıları göndermek amacıyla istenir ve uygulama veya sistem ayarlarından istenildiği zaman kapatılabilir.</li>
          <li><strong>Yerel Arka Plan Kontrolleri (WorkManager):</strong> İnternet bağlantısı olmadan zamanında yıl dönümü uyarıları göstermek için yerel olarak kayıtlı olay tarihlerinizi arka planda düzenli olarak kontrol eder.</li>
          <li><strong>İnternet, Konum veya Kişiler Erişimi Yoktur:</strong> Uygulama internet, konum, kamera veya kişiler izinlerini talep etmez.</li>
        </ul>
        <h2>4. Gönüllü Destek Mesajları</h2>
        <ul>
          <li>Uygulama adınızı veya e-posta adresinizi otomatik olarak toplamaz. «Bize Ulaşın» ekranı aracılığıyla geliştiriciyle iletişime geçmeyi seçerseniz, yazdığınız mesaj ile temel cihaz modeli ve işletim sistemi sürümü bilgileri yalnızca açık onayınızla seçtiğiniz e-posta uygulamasına aktarılır.</li>
        </ul>
        <h2>5. İzleme, Reklamlar ve Analitik</h2>
        <ul>
          <li>Uygulama üçüncü taraf reklamlar, davranışsal izleyiciler veya harici analitik SDK'ları içermez.</li>
        </ul>
        <h2>6. Veri Kontrolü ve Silme</h2>
        <ul>
          <li>Uygulama içindeki kayıtlı herhangi bir olayı dilediğiniz zaman düzenleyebilir veya silebilir, ya da öncesinde JSON yedeği dışa aktararak Android sistem ayarları üzerinden tüm uygulama verilerini doğrudan temizleyebilirsiniz.</li>
        </ul>
        <h2>7. İletişim</h2>
        <p>
          Gizlilik politikası veya uygulama ile ilgili sorularınız için geliştirici <strong>ZAID BIN SAEED</strong> ile e-posta üzerinden iletişime geçebilirsiniz:
          <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a>
          veya resmi GitHub Pages sitesini ziyaret edebilirsiniz:
          <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>
        </p>
        <a href="https://zaidsa9.github.io/TimeCounter/index.html" class="back-link">Uygulama Sayfasına Dön</a>
      `,
    },
    th: {
      pageTitle: "นโยบายความเป็นส่วนตัว — Time Counter",
      html: `
        <div class="hero-banner">
          <img src="banner_TimeCounter.jpg" onerror="this.onerror=null;this.src='../banner.jpg';" alt="Time Counter Banner" class="hero-banner-img">
          <div class="hero-banner-content">
            <div class="hero-brand-title" data-app-name="TimeCounter">Time Counter</div>
            <p class="hero-subtitle" data-app-tagline="TimeCounter">คำนวณอายุความทรงจำและเปรียบเทียบวันที่อย่างแม่นยำ<span>เวลาที่ผ่านไป การนับถอยหลัง และรายงาน PDF สำหรับพิมพ์ในที่เดียว</span></p>
          </div>
        </div>
        <h1>นโยบายความเป็นส่วนตัว — Time Counter</h1>
        <p class="meta">อัปเดตล่าสุด: 8 ธันวาคม 2026 | ผู้พัฒนา: ZAID BIN SAEED | แพ็กเกจ: com.zaid.timecounter</p>
        <p>
          แอปพลิเคชัน <strong>Time Counter</strong> เคารพความเป็นส่วนตัวของผู้ใช้อย่างเต็มที่ แอปทำงานแบบออฟไลน์เป็นหลัก (Offline-First) ไม่จำเป็นต้องสร้างบัญชีหรือเข้าสู่ระบบ และไม่มีการรวบรวม ขาย หรือส่งต่อข้อมูลส่วนบุคคลหรือบันทึกเหตุการณ์ไปยังเซิร์ฟเวอร์ภายนอกของผู้พัฒนา
        </p>
        <h2>1. ข้อมูลที่จัดเก็บไว้ในเครื่องบนอุปกรณ์ของคุณ</h2>
        <ul>
          <li><strong>บันทึกเหตุการณ์และความทรงจำ:</strong> ชื่อเหตุการณ์ วันที่ เวลา และบันทึกเพิ่มเติมจะถูกจัดเก็บไว้ในเครื่องภายในฐานข้อมูลส่วนตัว Room ของแอปบนอุปกรณ์ของคุณเท่านั้น</li>
          <li><strong>การตั้งค่าแอป:</strong> ภาษา โหมดธีม การเปิด/ปิดการแจ้งเตือน และสถานะของทัวร์แนะนำการใช้งานจะถูกบันทึกไว้ในเครื่องผ่าน Android DataStore และอาจได้รับการสำรองข้อมูลแบบเข้ารหัสไปยัง Google Drive ส่วนตัวของคุณผ่านฟีเจอร์สำรองข้อมูลอัตโนมัติของ Android (Android Auto Backup) หากเปิดใช้งานในการตั้งค่าอุปกรณ์</li>
          <li><strong>การสำรองและกู้คืนข้อมูลด้วยตนเอง (JSON):</strong> เมื่อเลือกส่งออกหรือกู้คืนไฟล์สำรองข้อมูล JSON ตัวเลือกไฟล์ของระบบ Android (Storage Access Framework) จะช่วยให้คุณเลือกตำแหน่งบันทึกหรือไฟล์ได้โดยตรงโดยไม่ต้องขอสิทธิ์เข้าถึงไฟล์ทั้งหมดในอุปกรณ์</li>
        </ul>
        <h2>2. การส่งออกไฟล์ PDF การพิมพ์ และการแชร์</h2>
        <ul>
          <li><strong>การประมวลผลภายในเครื่องทันที:</strong> เมื่อคุณเลือกส่งออกบันทึกทั้งหมด รายละเอียดของเหตุการณ์ หรือผลการเปรียบเทียบเป็นไฟล์ PDF ไฟล์จะถูกสร้างขึ้นในเครื่องภายในโฟลเดอร์แคชที่แยกส่วนของแอปบนอุปกรณ์ของคุณ และไฟล์ชั่วคราวก่อนหน้าจะถูกลบออกโดยอัตโนมัติ</li>
          <li><strong>การแชร์และการพิมพ์ตามความประสงค์ของผู้ใช้:</strong> ไฟล์ PDF หรือข้อความที่สร้างขึ้นจะถูกแชร์ผ่านระบบแชร์ของ Android (โดยใช้ FileProvider พร้อมสิทธิ์อ่านชั่วคราว) หรือพิมพ์ผ่าน Android PrintManager เฉพาะเมื่อผู้ใช้กดปุ่มแชร์หรือพิมพ์เท่านั้น</li>
        </ul>
        <h2>3. การขออนุญาตและการทำงานในพื้นหลัง</h2>
        <ul>
          <li><strong>สิทธิ์การแจ้งเตือน (POST_NOTIFICATIONS):</strong> ร้องขอบน Android 13 ขึ้นไปเพื่อส่งการแจ้งเตือนวันครบรอบประจำปีสำหรับเหตุการณ์ที่บันทึกไว้เท่านั้น และสามารถปิดได้ทุกเมื่อในการตั้งค่าแอปหรือการตั้งค่าระบบ</li>
          <li><strong>การตรวจสอบในเครื่องในพื้นหลัง (WorkManager):</strong> ตรวจสอบวันที่ของเหตุการณ์ที่บันทึกไว้ในเครื่องเป็นระยะในพื้นหลังเพื่อแสดงการแจ้งเตือนวันครบรอบให้ตรงเวลาโดยไม่ต้องเชื่อมต่อเครือข่าย</li>
          <li><strong>ไม่เข้าถึงอินเทอร์เน็ต ตำแหน่งที่ตั้ง หรือรายชื่อผู้ติดต่อ:</strong> แอปไม่ขอสิทธิ์เข้าถึงอินเทอร์เน็ต ตำแหน่งที่ตั้ง กล้อง หรือรายชื่อผู้ติดต่อ</li>
        </ul>
        <h2>4. ข้อความติดต่อฝ่ายสนับสนุนโดยสมัครใจ</h2>
        <ul>
          <li>แอปไม่รวบรวมชื่อหรือที่อยู่อีเมลของคุณโดยอัตโนมัติ หากคุณเลือกติดต่อผู้พัฒนาผ่านหน้าจอ «ติดต่อเรา» ข้อความที่คุณกรอกพร้อมรุ่นอุปกรณ์และเวอร์ชันของระบบปฏิบัติการจะถูกส่งไปยังแอปอีเมลที่คุณเลือกเพื่อส่งคำถามตามความยินยอมของคุณเท่านั้น</li>
        </ul>
        <h2>5. การติดตาม โฆษณา และการวิเคราะห์</h2>
        <ul>
          <li>แอปไม่มีโฆษณาจากบุคคลที่สาม ตัวติดตามพฤติกรรม หรือไลบรารีวิเคราะห์ภายนอก (Analytics SDKs)</li>
        </ul>
        <h2>6. การควบคุมและการลบข้อมูล</h2>
        <ul>
          <li>คุณสามารถแก้ไขหรือลบเหตุการณ์ใดๆ ภายในแอปได้ทุกเมื่อ หรือล้างข้อมูลทั้งหมดของแอปผ่านการตั้งค่าระบบ Android และสามารถส่งออกไฟล์สำรองข้อมูล JSON ไว้ก่อนได้</li>
        </ul>
        <h2>7. การติดต่อ</h2>
        <p>
          หากมีข้อสงสัยเกี่ยวกับนโยบายความเป็นส่วนตัวหรือแอปพลิเคชัน สามารถติดต่อผู้พัฒนา <strong>ZAID BIN SAEED</strong> ทางอีเมล:
          <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a>
          หรือเยี่ยมชมเว็บไซต์ทางการผ่าน GitHub Pages:
          <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>
        </p>
        <a href="https://zaidsa9.github.io/TimeCounter/index.html" class="back-link">กลับไปยังหน้าแอปพลิเคชัน</a>
      `,
    },
    ru: {
      pageTitle: "Политика конфиденциальности — Time Counter",
      html: `
        <div class="hero-banner">
          <img src="banner_TimeCounter.jpg" onerror="this.onerror=null;this.src='../banner.jpg';" alt="Time Counter Banner" class="hero-banner-img">
          <div class="hero-banner-content">
            <div class="hero-brand-title" data-app-name="TimeCounter">Time Counter</div>
            <p class="hero-subtitle" data-app-tagline="TimeCounter">Считайте время важных моментов и точно сравнивайте даты<span>Прошедшее время, обратный отсчёт и печатные PDF-отчёты в одном месте</span></p>
          </div>
        </div>
        <h1>Политика конфиденциальности — Time Counter</h1>
        <p class="meta">Последнее обновление: 8 декабря 2026 г. | Разработчик: ZAID BIN SAEED | Пакет: com.zaid.timecounter</p>
        <p>
          Приложение <strong>Time Counter</strong> полностью уважает конфиденциальность пользователей. Приложение работает исключительно по принципу Offline-First (без подключения к интернету), не требует регистрации или входа в аккаунт и не собирает, не продаёт и не передаёт персональные данные или журналы событий на внешние серверы разработчика.
        </p>
        <h2>1. Данные, хранящиеся локально на вашем устройстве</h2>
        <ul>
          <li><strong>Журнал событий и воспоминаний:</strong> Названия событий, даты, время и необязательные заметки сохраняются локально в закрытой базе данных Room приложения только на вашем устройстве.</li>
          <li><strong>Настройки приложения:</strong> Язык, тема оформления, состояние уведомлений и прохождения ознакомительного тура сохраняются локально с помощью Android DataStore и могут в зашифрованном виде копироваться на ваш личный Google Диск через функцию автоматического резервного копирования Android (Android Auto Backup), если она включена в настройках устройства.</li>
          <li><strong>Ручное резервное копирование и восстановление (JSON):</strong> При экспорте или восстановлении резервной копии JSON системный проводник Android (Storage Access Framework) позволяет напрямую выбрать место сохранения или файл без запроса широкого доступа к хранилищу устройства.</li>
        </ul>
        <h2>2. Экспорт в PDF, печать и отправка</h2>
        <ul>
          <li><strong>Локальное создание на устройстве:</strong> При экспорте всего журнала, сведений об отдельном событии или результата сравнения в формат PDF файл создаётся локально в изолированной папке кэша приложения на вашем устройстве, а предыдущие временные файлы автоматически удаляются.</li>
          <li><strong>Отправка и печать по инициативе пользователя:</strong> Созданные PDF-файлы или форматированный текст передаются через системное меню «Поделиться» Android (с использованием FileProvider и временного доступа только для чтения) или выводятся на печать через Android PrintManager исключительно по вашему действию.</li>
        </ul>
        <h2>3. Разрешения устройства и фоновые задачи</h2>
        <ul>
          <li><strong>Разрешение на уведомления (POST_NOTIFICATIONS):</strong> Запрашивается в Android 13 и новее исключительно для отправки ежегодных напоминаний о годовщинах сохранённых событий и может быть отключено в любой момент в настройках приложения или системы.</li>
          <li><strong>Локальные фоновые проверки (WorkManager):</strong> Периодически проверяет в фоновом режиме локально сохранённые даты событий для своевременного показа уведомлений о годовщинах без подключения к интернету.</li>
          <li><strong>Отсутствие доступа к интернету, геолокации и контактам:</strong> Приложение не запрашивает разрешений на доступ к интернету, местоположению, камере или контактам.</li>
        </ul>
        <h2>4. Добровольные обращения в поддержку</h2>
        <ul>
          <li>Приложение не собирает автоматически ваше имя или адрес электронной почты. Если вы решите связаться с разработчиком через раздел «Связаться с нами», введённое вами сообщение вместе с моделью устройства и версией ОС будет передано в выбранное вами почтовое приложение исключительно для отправки запроса с вашего согласия.</li>
        </ul>
        <h2>5. Отслеживание, реклама и аналитика</h2>
        <ul>
          <li>Приложение не содержит сторонней рекламы, поведенческих трекеров и внешних аналитических SDK.</li>
        </ul>
        <h2>6. Управление и удаление данных</h2>
        <ul>
          <li>Вы можете в любое время изменить или удалить любое сохранённое событие в приложении либо полностью очистить все данные приложения через системные настройки Android, предварительно экспортировав резервную копию в формате JSON.</li>
        </ul>
        <h2>7. Контакты</h2>
        <p>
          По любым вопросам, связанным с политикой конфиденциальности или работой приложения, вы можете связаться с разработчиком <strong>ZAID BIN SAEED</strong> по электронной почте:
          <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a>
          или посетить официальный сайт на GitHub Pages:
          <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>
        </p>
        <a href="https://zaidsa9.github.io/TimeCounter/index.html" class="back-link">Вернуться на страницу приложения</a>
      `,
    },
    ko: {
      pageTitle: "개인정보 처리방침 — Time Counter",
      html: `
        <div class="hero-banner">
          <img src="banner_TimeCounter.jpg" onerror="this.onerror=null;this.src='../banner.jpg';" alt="Time Counter Banner" class="hero-banner-img">
          <div class="hero-banner-content">
            <div class="hero-brand-title" data-app-name="TimeCounter">Time Counter</div>
            <p class="hero-subtitle" data-app-tagline="TimeCounter">소중한 순간의 시간을 계산하고 날짜를 정확하게 비교하세요<span>경과 시간, 카운트다운 및 인쇄용 PDF 보고서를 한곳에서</span></p>
          </div>
        </div>
        <h1>개인정보 처리방침 — Time Counter</h1>
        <p class="meta">최종 업데이트: 2026년 12월 8일 | 개발자: ZAID BIN SAEED | 패키지: com.zaid.timecounter</p>
        <p>
          <strong>Time Counter</strong>는 사용자의 개인정보를 철저히 존중합니다. 본 앱은 오프라인 우선(Offline-First) 방식으로 작동하며, 계정 생성이나 로그인을 요구하지 않고, 개발자 소유의 외부 서버로 개인정보나 이벤트 기록을 수집, 판매 또는 전송하지 않습니다.
        </p>
        <h2>1. 기기에 로컬로 저장되는 데이터</h2>
        <ul>
          <li><strong>이벤트 및 추억 기록:</strong> 이벤트 제목, 날짜, 시간 및 선택적 메모는 오직 사용자 기기 내 앱 전용 Room 데이터베이스에만 로컬로 저장됩니다.</li>
          <li><strong>앱 설정:</strong> 언어, 테마 모드, 알림 설정 및 온보딩 투어 진행 상태는 Android DataStore를 통해 로컬에 저장되며, 기기 설정에서 활성화된 경우 Android 자동 백업(Android Auto Backup)을 통해 암호화되어 사용자의 개인 Google Drive에 백업될 수 있습니다.</li>
          <li><strong>수동 JSON 백업 및 복원:</strong> JSON 백업을 내보내거나 복원할 때 Android 시스템 파일 선택기(Storage Access Framework)를 통해 광범위한 기기 저장소 권한 없이 저장 위치나 파일을 직접 선택할 수 있습니다.</li>
        </ul>
        <h2>2. PDF 내보내기, 인쇄 및 공유</h2>
        <ul>
          <li><strong>기기 내 즉시 로컬 처리:</strong> 전체 기록, 개별 이벤트 상세 정보 또는 비교 결과를 PDF로 내보낼 때 파일은 기기 내 앱의 격리된 캐시 디렉터리에 로컬로 생성되며, 이전 임시 파일은 자동으로 삭제됩니다.</li>
          <li><strong>사용자 요청에 의한 공유 및 인쇄:</strong> 생성된 PDF 파일 또는 서식화된 텍스트는 사용자가 공유 또는 인쇄 버튼을 누를 때에만 Android 공유 시트(임시 읽기 전용 권한이 부여된 FileProvider 사용) 또는 Android PrintManager를 통해 처리됩니다.</li>
        </ul>
        <h2>3. 기기 권한 및 백그라운드 예약</h2>
        <ul>
          <li><strong>알림 권한 (POST_NOTIFICATIONS):</strong> Android 13 이상에서 저장된 이벤트의 매년 기념일 알림을 보내기 위한 목적으로만 요청되며, 앱 또는 시스템 설정에서 언제든지 끌 수 있습니다.</li>
          <li><strong>로컬 백그라운드 확인 (WorkManager):</strong> 인터넷 연결 없이도 제때 기념일 알림을 표시하기 위해 기기에 로컬로 저장된 이벤트 날짜를 백그라운드에서 주기적으로 확인합니다.</li>
          <li><strong>인터넷, 위치 또는 연락처 접근 없음:</strong> 본 앱은 인터넷, 위치 정보, 카메라 또는 연락처 접근 권한을 요청하지 않습니다.</li>
        </ul>
        <h2>4. 자발적 고객 지원 문의</h2>
        <ul>
          <li>본 앱은 사용자의 이름이나 이메일 주소를 자동으로 수집하지 않습니다. «문의하기» 화면을 통해 개발자에게 연락하기로 선택한 경우, 사용자가 직접 작성한 메시지와 기본 기기 모델 및 OS 버전 정보만 사용자의 명시적 실행에 따라 선택한 이메일 앱으로 전달됩니다.</li>
        </ul>
        <h2>5. 추적, 광고 및 분석</h2>
        <ul>
          <li>본 앱에는 제3자 광고, 행동 추적기 또는 외부 분석 SDK(Analytics SDK)가 포함되어 있지 않습니다.</li>
        </ul>
        <h2>6. 데이터 제어 및 삭제</h2>
        <ul>
          <li>언제든지 앱 내에서 저장된 이벤트를 수정하거나 삭제할 수 있으며, Android 시스템 설정을 통해 앱의 모든 데이터를 완전히 지울 수 있고 그전에 JSON 백업을 내보낼 수 있습니다.</li>
        </ul>
        <h2>7. 문의처</h2>
        <p>
          개인정보 처리방침이나 앱과 관련된 문의 사항은 개발자 <strong>ZAID BIN SAEED</strong>에게 이메일(<a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a>)로 연락하시거나 공식 GitHub Pages 웹사이트(<a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>)를 방문해 주시기 바랍니다.
        </p>
        <a href="https://zaidsa9.github.io/TimeCounter/index.html" class="back-link">앱 페이지로 돌아가기</a>
      `,
    },
    ja: {
      pageTitle: "プライバシーポリシー — Time Counter",
      html: `
        <div class="hero-banner">
          <img src="banner_TimeCounter.jpg" onerror="this.onerror=null;this.src='../banner.jpg';" alt="Time Counter Banner" class="hero-banner-img">
          <div class="hero-banner-content">
            <div class="hero-brand-title" data-app-name="TimeCounter">Time Counter</div>
            <p class="hero-subtitle" data-app-tagline="TimeCounter">大切な瞬間の経過時間を計算し、日付を正確に比較<span>経過時間・カウントダウン・印刷用PDFレポートをひとつに</span></p>
          </div>
        </div>
        <h1>プライバシーポリシー — Time Counter</h1>
        <p class="meta">最終更新日: 2026年12月8日 | 開発者: ZAID BIN SAEED | パッケージ: com.zaid.timecounter</p>
        <p>
          <strong>Time Counter</strong> はユーザーのプライバシーを完全に尊重します。本アプリはオフラインファースト（Offline-First）で動作し、アカウント登録やログインを必要とせず、開発者が管理する外部サーバーへ個人情報やイベント履歴を収集・販売・送信することは一切ありません。
        </p>
        <h2>1. 端末内にローカル保存されるデータ</h2>
        <ul>
          <li><strong>イベント・思い出の記録:</strong> イベントのタイトル、日付、時刻、任意のメモは、お使いの端末内にあるアプリ専用の Room データベースにのみローカル保存されます。</li>
          <li><strong>アプリの設定:</strong> 言語、テーマモード、通知の有効状態、ガイドツアーの進行状況は Android DataStore を使用してローカルに保存され、端末設定で有効になっている場合は Android 自動バックアップ（Android Auto Backup）を通じて暗号化された状態で個人の Google ドライブにバックアップされることがあります。</li>
          <li><strong>手動 JSON バックアップ＆復元:</strong> JSON バックアップの書き出しや復元を行う際は、Android のシステムファイルピッカー（Storage Access Framework）により、端末ストレージ全体への広範なアクセス権限を求めることなく保存先やファイルを直接選択できます。</li>
        </ul>
        <h2>2. PDF エクスポート・印刷・共有</h2>
        <ul>
          <li><strong>端末内での即時ローカル処理:</strong> 全記録、個別イベントの詳細、または比較結果を PDF として書き出す場合、ファイルはお使いの端末内のアプリ専用キャッシュディレクトリにローカル生成され、以前の一時ファイルは自動的に削除されます。</li>
          <li><strong>ユーザーの操作による共有と印刷:</strong> 生成された PDF ファイルや整形済みテキストは、ユーザーが共有または印刷ボタンを押したときにのみ、Android の共有シート（一時的な読み取り専用権限を持つ FileProvider を使用）または Android PrintManager を通じて処理されます。</li>
        </ul>
        <h2>3. 端末の権限とバックグラウンド処理</h2>
        <ul>
          <li><strong>通知権限（POST_NOTIFICATIONS）:</strong> Android 13 以降において、保存されたイベントの毎年の記念日リマインダーを送信する目的でのみ要求され、アプリ内またはシステム設定からいつでもオフにできます。</li>
          <li><strong>ローカルでのバックグラウンド確認（WorkManager）:</strong> インターネット接続なしで適切なタイミングに記念日通知を表示するため、端末内にローカル保存されたイベント日付をバックグラウンドで定期的に確認します。</li>
          <li><strong>インターネット・位置情報・連絡先へのアクセスなし:</strong> 本アプリはインターネット、位置情報、カメラ、連絡先の権限を要求しません。</li>
        </ul>
        <h2>4. 任意のサポートお問い合わせ</h2>
        <ul>
          <li>本アプリはお名前やメールアドレスを自動的に収集しません。「お問い合わせ」画面から開発者へ連絡することを選択した場合、入力されたメッセージと基本的な端末モデルおよび OS バージョン情報のみが、ユーザーの明示的な操作により選択したメールアプリへ渡されます。</li>
        </ul>
        <h2>5. トラッキング・広告・解析ツール</h2>
        <ul>
          <li>本アプリには第三者広告、行動トラッカー、外部解析 SDK（Analytics SDK）は一切含まれていません。</li>
        </ul>
        <h2>6. データの管理と削除</h2>
        <ul>
          <li>アプリ内に保存されたイベントはいつでも編集・削除でき、Android のシステム設定からアプリのすべてのデータを消去することも可能です（削除前に JSON バックアップを書き出すこともできます）。</li>
        </ul>
        <h2>7. お問い合わせ</h2>
        <p>
          プライバシーポリシーまたはアプリに関するお問い合わせは、開発者 <strong>ZAID BIN SAEED</strong> までメール（<a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a>）にてご連絡いただくか、公式 GitHub Pages サイト（<a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>）をご覧ください。
        </p>
        <a href="https://zaidsa9.github.io/TimeCounter/index.html" class="back-link">アプリページに戻る</a>
      `,
    },
    ur: {
      pageTitle: "رازداری کی پالیسی — یادوں کا ریکارڈ",
      html: `
        <div class="hero-banner">
          <img src="banner_TimeCounter.jpg" onerror="this.onerror=null;this.src='../banner.jpg';" alt="Time Counter Banner" class="hero-banner-img">
          <div class="hero-banner-content">
            <div class="hero-brand-title" data-app-name="TimeCounter">یادوں کا ریکارڈ</div>
            <p class="hero-subtitle" data-app-tagline="TimeCounter">اپنے لمحات کی عمر کا حساب لگائیں اور تاریخوں کا درست موازنہ کریں<span>گزرا ہوا وقت، باقی وقت اور پرنٹ شدہ رپورٹس ایک ہی جگہ</span></p>
          </div>
        </div>
        <h1>رازداری کی پالیسی — یادوں کا ریکارڈ</h1>
        <p class="meta">آخری تازہ کاری: 8 دسمبر 2026 | ڈویلپر: ZAID BIN SAEED | پیکج: com.zaid.timecounter</p>
        <p>
          <strong>یادوں کا ریکارڈ (Time Counter)</strong> اپنے صارفین کی رازداری کا مکمل احترام کرتا ہے۔ یہ ایپ انٹرنیٹ کنکشن کے بغیر (Offline-First) کام کرتی ہے، اس کے لیے اکاؤنٹ بنانے یا لاگ ان کرنے کی ضرورت نہیں ہے، اور یہ ڈویلپر کے بیرونی سرورز پر کوئی ذاتی ڈیٹا یا واقعات کا ریکارڈ جمع، فروخت یا منتقل نہیں کرتی۔
        </p>
        <h2>1. وہ ڈیٹا جو ایپ مقامی طور پر محفوظ کرتی ہے</h2>
        <ul>
          <li><strong>واقعات اور یادوں کا ریکارڈ:</strong> واقعات کے عنوانات، تاریخیں، اوقات اور اختیاری نوٹس صرف آپ کے آلے پر ایپ کے نجی ڈیٹا بیس (Room Database) میں مقامی طور پر محفوظ کیے جاتے ہیں۔</li>
          <li><strong>ایپ کی ترتیبات:</strong> زبان، تھیم، اطلاعات کی فعالی اور رہنمائی ٹور کی حالت ایپ کے نجی اسٹوریج (DataStore) میں مقامی طور پر محفوظ ہوتی ہے، اور اگر آپ کے آلے کی سیٹنگز میں اینڈرائیڈ کا خودکار بیک اپ (Android Auto Backup) فعال ہو تو یہ خفیہ (Encrypted) انداز میں آپ کے ذاتی Google Drive اکاؤنٹ پر بیک اپ ہو سکتی ہے۔</li>
          <li><strong>دستی بیک اپ (JSON):</strong> جب آپ JSON فارمیٹ میں بیک اپ برآمد یا بحال کرنے کا انتخاب کرتے ہیں، تو اینڈرائیڈ سسٹم (Storage Access Framework) آپ کو آلے کی تمام فائلوں تک مکمل رسائی مانگے بغیر دستی طور پر محفوظ کرنے کی جگہ یا فائل منتخب کرنے کی اجازت دیتا ہے۔</li>
        </ul>
        <h2>2. PDF فائلیں برآمد کرنا، پرنٹنگ اور شیئرنگ</h2>
        <ul>
          <li><strong>فوری مقامی عمل کاری:</strong> جب آپ مکمل ریکارڈ، کسی یاد کی تفصیلات یا موازنے کے نتائج کو PDF فارمیٹ میں برآمد کرتے ہیں، تو فائل آپ کے آلے پر ایپ کے الگ تھلگ عارضی میموری فولڈر (Cache) میں مقامی طور پر تیار ہوتی ہے اور پچھلی عارضی فائلیں خودکار طور پر حذف ہو جاتی ہیں۔</li>
          <li><strong>صارف کی مرضی سے شیئرنگ اور پرنٹنگ:</strong> PDF فائلیں یا تحریریں اینڈرائیڈ کے شیئرنگ سسٹم (عارضی مطالعے کی اجازت کے ساتھ FileProvider) یا سسٹم پرنٹنگ سروس (Android PrintManager) کے ذریعے صرف صارف کے شیئر یا پرنٹ بٹن دبانے پر ہی شیئر یا پرنٹ کی جاتی ہیں۔</li>
        </ul>
        <h2>3. اجازتیں اور پسِ پردہ (بیک گراؤنڈ) امور</h2>
        <ul>
          <li><strong>اطلاعات کی اجازت (POST_NOTIFICATIONS):</strong> اینڈرائیڈ 13 اور اس کے بعد کے ورژنز پر صرف محفوظ شدہ واقعات کی سالانہ یاد دہانی بھیجنے کے لیے مانگی جاتی ہے، اور اسے کسی بھی وقت ایپ یا سسٹم کی ترتیبات سے بند کیا جا سکتا ہے۔</li>
          <li><strong>WorkManager کے ذریعے مقامی شیڈولنگ:</strong> ایپ نیٹ ورک کنکشن کے بغیر مقررہ وقت پر مناسب یاد دہانی دکھانے کے لیے پسِ پردہ مقامی طور پر آپ کے آلے میں محفوظ واقعات کی سالانہ تاریخوں کی جانچ کرتی ہے۔</li>
          <li><strong>انٹرنیٹ، مقام یا رابطوں تک عدم رسائی:</strong> ایپ انٹرنیٹ، جغرافیائی مقام (لوکیشن)، کیمرہ یا رابطوں (کانٹیکٹس) کی اجازت نہیں مانگتی۔</li>
        </ul>
        <h2>4. تکنیکی معاونت کے لیے رضاکارانہ مراسلت</h2>
        <ul>
          <li>ایپ خودکار طور پر آپ کا نام یا ای میل پتہ جمع نہیں کرتی۔ جب آپ «ہم سے رابطہ کریں» کا اختیار استعمال کرتے ہیں، تو آپ کی طرف سے رضاکارانہ طور پر لکھی گئی تحریر، آلے کی قسم اور سسٹم ورژن کے ساتھ آپ کے آلے پر نصب ای میل ایپ کو منتقل کی جاتی ہے تاکہ آپ کی اجازت سے صرف آپ کے استفسار کا جواب دیا جا سکے۔</li>
        </ul>
        <h2>5. ٹریکنگ، اشتہارات اور تجزیات</h2>
        <ul>
          <li>ایپ میں کوئی اشتہارات، رویے کی نگرانی کرنے والے ٹریکرز یا بیرونی تجزیاتی لائبریریاں (Analytics SDKs) شامل نہیں ہیں۔</li>
        </ul>
        <h2>6. ڈیٹا پر کنٹرول اور حذف کرنا</h2>
        <ul>
          <li>آپ کسی بھی وقت ایپ کے اندر کسی بھی واقعے میں ترمیم یا حذف کر سکتے ہیں، یا اینڈرائیڈ ڈیوائس کی ترتیبات کے ذریعے ایپ کا تمام ڈیٹا مکمل طور پر مٹا سکتے ہیں، نیز حذف کرنے سے پہلے JSON فارمیٹ میں بیک اپ بھی محفوظ کر سکتے ہیں۔</li>
        </ul>
        <h2>7. رابطہ</h2>
        <p>
          رازداری کی پالیسی یا ایپ سے متعلق کسی بھی استفسار کے لیے آپ ڈویلپر <strong>ZAID BIN SAEED</strong> سے ای میل کے ذریعے رابطہ کر سکتے ہیں:
          <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a>
          یا GitHub Pages پر آفیشل ویب سائٹ ملاحظہ کریں:
          <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>
        </p>
        <a href="https://zaidsa9.github.io/TimeCounter/index.html" class="back-link">ایپ کے صفحے پر واپس جائیں</a>
      `,
    },
    it: {
      pageTitle: "Informativa sulla privacy — Time Counter",
      html: `
        <div class="hero-banner">
          <img src="banner_TimeCounter.jpg" onerror="this.onerror=null;this.src='../banner.jpg';" alt="Time Counter Banner" class="hero-banner-img">
          <div class="hero-banner-content">
            <div class="hero-brand-title" data-app-name="TimeCounter">Time Counter</div>
            <p class="hero-subtitle" data-app-tagline="TimeCounter">Monitora i tuoi ricordi e confronta le date con precisione<span>Tempo trascorso, conti alla rovescia e report PDF stampati in un unico posto</span></p>
          </div>
        </div>
        <h1>Informativa sulla privacy — Time Counter</h1>
        <p class="meta">Ultimo aggiornamento: 8 dicembre 2026 | Sviluppatore: ZAID BIN SAEED | Pacchetto: com.zaid.timecounter</p>
        <p>
          <strong>Time Counter</strong> rispetta pienamente la privacy degli utenti. L'app funziona esclusivamente in modalità offline-first, non richiede la creazione di un account né l'accesso e non raccoglie, vende o trasmette dati personali o registri di eventi a server esterni dello sviluppatore.
        </p>
        <h2>1. Dati archiviati localmente sul dispositivo</h2>
        <ul>
          <li><strong>Registro eventi e ricordi:</strong> Titoli degli eventi, date, orari e note facoltative sono salvati localmente nel database privato Room dell'app esclusivamente sul tuo dispositivo.</li>
          <li><strong>Preferenze dell'app:</strong> Lingua, modalità tema, attivazione delle notifiche e stato del tour introduttivo vengono salvati localmente tramite Android DataStore e possono essere sottoposti a backup crittografato sul tuo Google Drive personale tramite Android Auto Backup, se abilitato nelle impostazioni del dispositivo.</li>
          <li><strong>Backup e ripristino manuale (JSON):</strong> Quando esporti o ripristini un backup JSON, il selettore file di sistema di Android (Storage Access Framework) ti consente di scegliere direttamente la destinazione o il file senza autorizzazioni estese di archiviazione.</li>
        </ul>
        <h2>2. Esportazione PDF, stampa e condivisione</h2>
        <ul>
          <li><strong>Generazione locale sul dispositivo:</strong> Quando esporti l'intero registro, i dettagli di un singolo evento o il risultato di un confronto in formato PDF, il file viene generato localmente nella directory cache isolata dell'app e i file temporanei precedenti vengono rimossi automaticamente.</li>
          <li><strong>Condivisione e stampa avviate dall'utente:</strong> I file PDF o i testi formattati vengono condivisi tramite il menu di condivisione di Android (utilizzando FileProvider con accesso temporaneo in sola lettura) o stampati tramite Android PrintManager esclusivamente quando richiesto da te.</li>
        </ul>
        <h2>3. Autorizzazioni del dispositivo e pianificazione in background</h2>
        <ul>
          <li><strong>Autorizzazione notifiche (POST_NOTIFICATIONS):</strong> Richiesta su Android 13 e versioni successive esclusivamente per inviare promemoria annuali degli anniversari per gli eventi salvati e disattivabile in qualsiasi momento nelle impostazioni dell'app o di sistema.</li>
          <li><strong>Controlli locali in background (WorkManager):</strong> Verifica periodicamente in background le date degli eventi salvati localmente per mostrare avvisi tempestivi di anniversario senza alcuna connessione Internet.</li>
          <li><strong>Nessun accesso a Internet, posizione o contatti:</strong> L'app non richiede autorizzazioni per Internet, posizione, fotocamera o contatti.</li>
        </ul>
        <h2>4. Messaggi volontari di supporto</h2>
        <ul>
          <li>L'app non raccoglie automaticamente il tuo nome o indirizzo e-mail. Se scegli di contattare lo sviluppatore tramite la schermata «Contattaci», il messaggio inserito insieme al modello del dispositivo e alla versione del sistema operativo viene passato alla tua app e-mail esclusivamente su tua azione esplicita.</li>
        </ul>
        <h2>5. Tracciamento, pubblicità e analisi</h2>
        <ul>
          <li>L'app non contiene pubblicità di terze parti, tracker comportamentali né SDK di analisi esterni.</li>
        </ul>
        <h2>6. Controllo ed eliminazione dei dati</h2>
        <ul>
          <li>Puoi modificare o eliminare qualsiasi evento salvato all'interno dell'app in qualsiasi momento, oppure cancellare tutti i dati dell'app direttamente dalle impostazioni di sistema Android, con la possibilità di esportare prima un backup in JSON.</li>
        </ul>
        <h2>7. Contatti</h2>
        <p>
          Per domande relative all'informativa sulla privacy o all'app, contatta lo sviluppatore <strong>ZAID BIN SAEED</strong> via e-mail all'indirizzo:
          <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a>
          oppure visita il sito ufficiale su GitHub Pages:
          <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>
        </p>
        <a href="https://zaidsa9.github.io/TimeCounter/index.html" class="back-link">Torna alla pagina dell'app</a>
      `,
    },
  };

  window.onSiteLangChangeMulti = function (lang) {
    if (document.getElementById("features-grid")) {
      const t = TIME_COUNTER_I18N[lang] || TIME_COUNTER_I18N.ar;
      document.title = t.pageTitle;
      const badgesEl = document.getElementById("app-badges");
      if (badgesEl) badgesEl.innerHTML = t.badges;
      const leadEl = document.getElementById("app-lead");
      if (leadEl) leadEl.textContent = t.lead;
      const playBtnEl = document.getElementById("play-btn-text");
      if (playBtnEl) playBtnEl.textContent = "Google Play";
      const btnPrivacyEl = document.getElementById("btn-privacy");
      if (btnPrivacyEl) btnPrivacyEl.textContent = t.btnPrivacy;
      const featuresHeadingEl = document.getElementById("features-heading");
      if (featuresHeadingEl) featuresHeadingEl.textContent = t.featuresHeading;
      const featuresCountEl = document.getElementById("features-count");
      if (featuresCountEl) featuresCountEl.textContent = t.featuresCount;
      const featuresGridEl = document.getElementById("features-grid");
      if (featuresGridEl) featuresGridEl.innerHTML = t.featuresGrid;
    }

    const privacyEl = document.getElementById("privacy-content");
    if (privacyEl) {
      const p = TIME_COUNTER_PRIVACY_I18N[lang] || TIME_COUNTER_PRIVACY_I18N.ar;
      document.title = p.pageTitle;
      privacyEl.innerHTML = p.html;
    }
  };
})();
