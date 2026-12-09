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
