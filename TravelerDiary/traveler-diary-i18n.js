(function () {
  const FEATURE_ICONS = [
    '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    '<svg viewBox="0 0 24 24"><line x1="1" y1="1" x2="23" y2="23"/><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"/><path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"/><path d="M10.71 5.05A16 16 0 0 1 22.58 9"/><path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>',
    '<svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'
  ];

  const PAGE_CONTENT = {
    ar: {
      pageTitle: "مذكرة المسافر | Traveler Diary",
      appTitle: "مذكرة المسافر",
      appSubtitle: "رحلاتك وذكرياتك في مكان واحد<span>رفيقك الرقمي لكل مغامرة</span>",
      badges: [
        { text: "أندرويد", gold: false },
        { text: "يعمل بدون إنترنت", gold: true },
        { text: "5 لغات عالمية", gold: false },
        { text: "بدون حساب", gold: false }
      ],
      lead: "تطبيق أندرويد متكامل لتنظيم الرحلات وتوثيق الذكريات اليومية وتسجيل المصاريف بإحصائيات تفاعلية وتصدير تقارير PDF وحفظ الصور محلياً على جهازك مع نسخ احتياطي شامل بصيغة ZIP دون الحاجة لاتصال إنترنت أو حسابات سحابية.",
      privacyBtn: "سياسة الخصوصية",
      featuresHeading: "أبرز المزايا",
      featuresCount: "7 مزايا رئيسية",
      features: [
        {
          tag: "التخطيط",
          title: "تنظيم الرحلات والمسارات",
          desc: "إدارة تفاصيل رحلاتك اليومية، وتواريخ السفر، وبيانات الطيران والفنادق والمرافقين بوضوح في مكان واحد."
        },
        {
          tag: "التوثيق",
          title: "الذكريات والمواقع الجغرافية",
          desc: "توثيق لحظاتك بصور متعددة عالية الجودة مع حفظ الإحداثيات والمواقع على خرائط جوجل وملاحظات كل محطة."
        },
        {
          tag: "المالية",
          title: "إدارة المصاريف وتقارير PDF",
          desc: "تتبع النفقات حسب التصنيف واليوم بإحصائيات تفاعلية مع إمكانية تصدير ومشاركة فاتورة رحلة مفصلة بصيغة PDF."
        },
        {
          tag: "ZIP + الصور",
          title: "نسخ احتياطي شامل (بيانات وصور)",
          desc: "تصدير واستعادة نسخة احتياطية كاملة بملف ZIP واحد يضم جميع الرحلات والمصاريف والصور لنقلها بسهولة لأي جهاز.",
          highlight: true
        },
        {
          tag: "بدون اتصال",
          title: "عمل كامل بدون إنترنت",
          desc: "استخدام فوري وسريع أثناء السفر والتنقل الدولي دون أي اعتماد على الشبكة أو استهلاك للبيانات."
        },
        {
          tag: "الخصوصية",
          title: "خصوصية محلية 100%",
          desc: "جميع بياناتك وصورك محفوظة داخل جهازك فقط دون إنشاء حسابات أو إرسال أي بيانات لخوادم خارجية."
        },
        {
          tag: "اللغات",
          title: "دعم اللغتين العربية والإنجليزية",
          desc: "واجهة متكاملة باللغتين العربية (RTL) والإنجليزية (LTR) مع إمكانية التبديل الفوري بينهما وتنسيق ذكي للتواريخ والنصوص."
        }
      ]
    },
    en: {
      pageTitle: "Traveler Diary | مذكرة المسافر",
      appTitle: "Traveler Diary",
      appSubtitle: "Your Trips & Memories in One Place<span>Your Digital Travel Companion</span>",
      badges: [
        { text: "Android", gold: false },
        { text: "Offline-First", gold: true },
        { text: "5 Languages", gold: false },
        { text: "No Account Needed", gold: false }
      ],
      lead: "An offline-first Android app to organize trips, log daily memories, track expenses with interactive charts, export PDF reports, and back up your trips and photos locally in a single ZIP archive without internet or cloud accounts.",
      privacyBtn: "Privacy Policy",
      featuresHeading: "Key Features",
      featuresCount: "7 Core Features",
      features: [
        {
          tag: "Planning",
          title: "Trip & Itinerary Organization",
          desc: "Manage daily trip details, travel dates, flights, hotels, and companions clearly in one place."
        },
        {
          tag: "Moments",
          title: "Memories & GPS Locations",
          desc: "Capture moments with multiple photos, Google Maps coordinates, and notes for every stop on your journey."
        },
        {
          tag: "Finance",
          title: "Expense Tracking & PDF Invoices",
          desc: "Track spending by category and day with interactive stats, and export detailed trip invoices as PDF."
        },
        {
          tag: "ZIP + Photos",
          title: "Complete Backup (Data & Photos)",
          desc: "Export and restore a single ZIP backup containing all trips, expenses, and photos to move devices effortlessly.",
          highlight: true
        },
        {
          tag: "Offline",
          title: "100% Offline Operation",
          desc: "Instant, reliable access while traveling internationally with zero dependence on mobile networks."
        },
        {
          tag: "Privacy",
          title: "Complete Local Privacy",
          desc: "All your records and photos stay strictly on your device with no accounts or external servers."
        },
        {
          tag: "Languages",
          title: "Bilingual Support (Arabic & English)",
          desc: "Full Arabic (RTL) and English (LTR) interface with instant language switching and smart date and text formatting."
        }
      ]
    },
    es: {
      pageTitle: "Traveler Diary | Diario de Viajes",
      appTitle: "Traveler Diary",
      appSubtitle: "Tus Viajes y Recuerdos en un Solo Lugar<span>Tu Compañero Digital en Cada Aventura</span>",
      badges: [
        { text: "Android", gold: false },
        { text: "Funciona Sin Internet", gold: true },
        { text: "5 Idiomas", gold: false },
        { text: "Sin Cuenta", gold: false }
      ],
      lead: "Una aplicación Android sin conexión para organizar viajes, registrar recuerdos diarios, controlar gastos con estadísticas interactivas, exportar informes en PDF y guardar tus viajes y fotos localmente en un archivo ZIP sin internet ni cuentas en la nube.",
      privacyBtn: "Política de Privacidad",
      featuresHeading: "Características Principales",
      featuresCount: "7 Funciones Clave",
      features: [
        {
          tag: "Planificación",
          title: "Organización de Viajes e Itinerarios",
          desc: "Gestiona detalles diarios de tus viajes, fechas, vuelos, hoteles y acompañantes con claridad en un solo lugar."
        },
        {
          tag: "Recuerdos",
          title: "Recuerdos y Ubicaciones GPS",
          desc: "Documenta tus momentos con varias fotos, coordenadas de Google Maps y notas en cada parada del recorrido."
        },
        {
          tag: "Finanzas",
          title: "Control de Gastos e Informes PDF",
          desc: "Sigue tus gastos por categoría y día con estadísticas interactivas y exporta resúmenes detallados del viaje en PDF."
        },
        {
          tag: "ZIP + Fotos",
          title: "Respaldo Completo (Datos y Fotos)",
          desc: "Exporta y restaura un respaldo completo en un único archivo ZIP con todos tus viajes, gastos y fotos entre dispositivos.",
          highlight: true
        },
        {
          tag: "Sin Conexión",
          title: "Funcionamiento 100% Offline",
          desc: "Acceso rápido y fiable durante viajes internacionales sin depender de redes móviles ni consumir datos."
        },
        {
          tag: "Privacidad",
          title: "Privacidad Local 100%",
          desc: "Todos tus registros y fotos permanecen únicamente en tu dispositivo sin cuentas ni servidores externos."
        },
        {
          tag: "Idiomas",
          title: "Soporte RTL/LTR y Formato Inteligente",
          desc: "Interfaz completa en árabe (RTL) e inglés (LTR) con cambio instantáneo y formato inteligente de fechas y textos."
        }
      ]
    },
    pt: {
      pageTitle: "Traveler Diary | Diário de Viagens",
      appTitle: "Traveler Diary",
      appSubtitle: "Suas Viagens e Memórias em um Só Lugar<span>Seu Companheiro Digital em Cada Aventura</span>",
      badges: [
        { text: "Android", gold: false },
        { text: "Funciona Offline", gold: true },
        { text: "5 Idiomas", gold: false },
        { text: "Sem Conta", gold: false }
      ],
      lead: "Um aplicativo Android offline para organizar viagens, registrar memórias diárias, acompanhar despesas com estatísticas interativas, exportar relatórios em PDF e salvar viagens e fotos localmente em um arquivo ZIP sem internet ou contas na nuvem.",
      privacyBtn: "Política de Privacidade",
      featuresHeading: "Principais Recursos",
      featuresCount: "7 Recursos Principais",
      features: [
        {
          tag: "Planejamento",
          title: "Organização de Viagens e Roteiros",
          desc: "Gerencie detalhes diários das viagens, datas, voos, hotéis e acompanhantes com clareza em um único lugar."
        },
        {
          tag: "Memórias",
          title: "Memórias e Localizações GPS",
          desc: "Registre momentos com várias fotos, coordenadas do Google Maps e anotações em cada parada da viagem."
        },
        {
          tag: "Finanças",
          title: "Controle de Gastos e Relatórios PDF",
          desc: "Acompanhe despesas por categoria e dia com estatísticas interativas e exporte relatórios detalhados da viagem em PDF."
        },
        {
          tag: "ZIP + Fotos",
          title: "Backup Completo (Dados e Fotos)",
          desc: "Exporte e restaure um backup completo em um único arquivo ZIP com viagens, despesas e fotos para trocar de aparelho facilmente.",
          highlight: true
        },
        {
          tag: "Sem Internet",
          title: "Operação 100% Offline",
          desc: "Acesso rápido e confiável durante viagens internacionais sem depender de internet ou dados móveis."
        },
        {
          tag: "Privacidade",
          title: "Privacidade Local 100%",
          desc: "Todos os seus registros e fotos permanecem apenas no seu dispositivo, sem contas ou servidores externos."
        },
        {
          tag: "Idiomas",
          title: "Suporte RTL/LTR e Formatação Inteligente",
          desc: "Interface completa em árabe (RTL) e inglês (LTR) com troca instantânea e formatação inteligente de datas e textos."
        }
      ]
    },
    id: {
      pageTitle: "Traveler Diary | Catatan Perjalanan",
      appTitle: "Traveler Diary",
      appSubtitle: "Perjalanan & Kenangan Anda di Satu Tempat<span>Teman Digital di Setiap Petualangan</span>",
      badges: [
        { text: "Android", gold: false },
        { text: "100% Offline", gold: true },
        { text: "5 Bahasa", gold: false },
        { text: "Tanpa Akun", gold: false }
      ],
      lead: "Aplikasi Android tanpa internet untuk mengatur perjalanan, mencatat kenangan harian, melacak pengeluaran dengan statistik interaktif, mengekspor laporan PDF, serta menyimpan perjalanan dan foto secara lokal dalam satu arsip ZIP tanpa internet atau akun cloud.",
      privacyBtn: "Kebijakan Privasi",
      featuresHeading: "Fitur Utama",
      featuresCount: "7 Fitur Inti",
      features: [
        {
          tag: "Perencanaan",
          title: "Pengaturan Perjalanan & Rute",
          desc: "Kelola detail perjalanan harian, tanggal, penerbangan, hotel, dan teman seperjalanan dengan jelas di satu tempat."
        },
        {
          tag: "Kenangan",
          title: "Kenangan & Lokasi GPS",
          desc: "Abadikan momen dengan banyak foto, koordinat Google Maps, dan catatan di setiap pemberhentian perjalanan Anda."
        },
        {
          tag: "Keuangan",
          title: "Catatan Pengeluaran & Laporan PDF",
          desc: "Pantau pengeluaran berdasarkan kategori dan hari dengan statistik interaktif serta ekspor rincian perjalanan ke PDF."
        },
        {
          tag: "ZIP + Foto",
          title: "Cadangan Lengkap (Data & Foto)",
          desc: "Ekspor dan pulihkan cadangan lengkap dalam satu file ZIP berisi perjalanan, pengeluaran, dan foto untuk pindah perangkat dengan mudah.",
          highlight: true
        },
        {
          tag: "Tanpa Internet",
          title: "Beroperasi 100% Offline",
          desc: "Akses cepat dan andal saat bepergian ke luar negeri tanpa bergantung pada jaringan internet atau kuota data."
        },
        {
          tag: "Privasi",
          title: "Privasi Lokal 100%",
          desc: "Seluruh data dan foto Anda tetap tersimpan di perangkat Anda tanpa akun maupun server eksternal."
        },
        {
          tag: "Bahasa",
          title: "Dukungan RTL/LTR & Format Cerdas",
          desc: "Antarmuka lengkap dalam bahasa Arab (RTL) dan Inggris (LTR) dengan pergantian instan serta format tanggal dan teks cerdas."
        }
      ]
    },
    hi: {
      pageTitle: "Traveler Diary | यात्री डायरी",
      appTitle: "Traveler Diary",
      appSubtitle: "आपकी यात्राएं और यादें एक ही जगह<span>हर रोमांच में आपका डिजिटल साथी</span>",
      badges: [
        { text: "Android", gold: false },
        { text: "100% ऑफ़लाइन", gold: true },
        { text: "5 भाषाएं", gold: false },
        { text: "बिना खाता", gold: false }
      ],
      lead: "यात्राओं को व्यवस्थित करने, दैनिक यादें सहेजने, इंटरैक्टिव चार्ट के साथ खर्चों को ट्रैक करने, PDF रिपोर्ट निर्यात करने और बिना इंटरनेट या क्लाउड खाते के अपनी यात्राओं व फ़ोटो को एक ही ZIP फ़ाइल में स्थानीय रूप से बैकअप करने वाला संपूर्ण ऑफ़लाइन Android ऐप।",
      privacyBtn: "गोपनीयता नीति",
      featuresHeading: "मुख्य विशेषताएं",
      featuresCount: "7 प्रमुख विशेषताएं",
      features: [
        {
          tag: "योजना",
          title: "यात्रा और कार्यक्रम प्रबंधन",
          desc: "अपनी दैनिक यात्रा का विवरण, यात्रा तिथियां, उड़ानें, होटल और साथियों की जानकारी एक ही स्थान पर स्पष्ट रूप से प्रबंधित करें।"
        },
        {
          tag: "यादें",
          title: "यादें और GPS स्थान",
          desc: "अपनी यात्रा के हर पड़ाव की कई उच्च-गुणवत्ता वाली फ़ोटो, Google Maps निर्देशांक और नोट्स के साथ अपने पलों को संजोएं।"
        },
        {
          tag: "वित्त",
          title: "खर्च ट्रैकिंग और PDF रिपोर्ट",
          desc: "इंटरैक्टिव आंकड़ों के साथ श्रेणी और दिन के अनुसार खर्चों पर नज़र रखें और विस्तृत यात्रा बिल को PDF के रूप में निर्यात करें।"
        },
        {
          tag: "ZIP + फ़ोटो",
          title: "संपूर्ण बैकअप (डेटा और फ़ोटो)",
          desc: "सभी यात्राओं, खर्चों और फ़ोटो वाली एक ही ZIP बैकअप फ़ाइल निर्यात और पुनर्स्थापित करें, जिससे किसी भी नए डिवाइस पर डेटा स्थानांतरित करना आसान हो जाता है।",
          highlight: true
        },
        {
          tag: "ऑफ़लाइन",
          title: "100% ऑफ़लाइन संचालन",
          desc: "अंतरराष्ट्रीय यात्रा के दौरान मोबाइल नेटवर्क या डेटा खपत पर निर्भर हुए बिना त्वरित और विश्वसनीय उपयोग।"
        },
        {
          tag: "गोपनीयता",
          title: "100% स्थानीय गोपनीयता",
          desc: "आपके सभी रिकॉर्ड और फ़ोटो बिना किसी खाते या बाहरी सर्वर के केवल आपके डिवाइस पर सुरक्षित रहते हैं।"
        },
        {
          tag: "भाषाएं",
          title: "RTL/LTR समर्थन और स्मार्ट फ़ॉर्मेटिंग",
          desc: "तत्काल भाषा स्विचिंग और स्मार्ट तिथि व टेक्स्ट फ़ॉर्मेटिंग के साथ अरबी (RTL) और अंग्रेज़ी (LTR) में पूर्ण इंटरफ़ेस।"
        }
      ]
    },
    de: {
      pageTitle: "Traveler Diary | Reisetagebuch",
      appTitle: "Traveler Diary",
      appSubtitle: "Ihre Reisen & Erinnerungen an einem Ort<span>Ihr digitaler Begleiter für jedes Abenteuer</span>",
      badges: [
        { text: "Android", gold: false },
        { text: "100 % Offline", gold: true },
        { text: "5 Sprachen", gold: false },
        { text: "Kein Konto nötig", gold: false }
      ],
      lead: "Eine umfassende Offline-Android-App zum Organisieren von Reisen, Festhalten täglicher Erinnerungen, Erfassen von Ausgaben mit interaktiven Statistiken, Exportieren von PDF-Berichten und lokalen Sichern von Reisen und Fotos in einem einzigen ZIP-Archiv – ganz ohne Internet oder Cloud-Konto.",
      privacyBtn: "Datenschutzerklärung",
      featuresHeading: "Hauptfunktionen",
      featuresCount: "7 Kernfunktionen",
      features: [
        {
          tag: "Planung",
          title: "Reise- & Routenorganisation",
          desc: "Verwalten Sie tägliche Reisedetails, Reisedaten, Flüge, Hotels und Mitreisende übersichtlich an einem Ort."
        },
        {
          tag: "Erinnerungen",
          title: "Erinnerungen & GPS-Standorte",
          desc: "Halten Sie Ihre Momente mit mehreren hochauflösenden Fotos, Google-Maps-Koordinaten und Notizen für jede Station fest."
        },
        {
          tag: "Finanzen",
          title: "Ausgabenverwaltung & PDF-Berichte",
          desc: "Verfolgen Sie Ausgaben nach Kategorie und Tag mit interaktiven Statistiken und exportieren Sie detaillierte Reiseabrechnungen als PDF."
        },
        {
          tag: "ZIP + Fotos",
          title: "Vollständiges Backup (Daten & Fotos)",
          desc: "Exportieren und wiederherstellen Sie ein komplettes Backup in einer einzigen ZIP-Datei mit allen Reisen, Ausgaben und Fotos für einen mühelosen Gerätewechsel.",
          highlight: true
        },
        {
          tag: "Offline",
          title: "100 % Offline-Betrieb",
          desc: "Sofortige und zuverlässige Nutzung auf internationalen Reisen ohne Abhängigkeit von Mobilfunknetzen oder Datenverbrauch."
        },
        {
          tag: "Datenschutz",
          title: "100 % lokaler Datenschutz",
          desc: "Alle Ihre Einträge und Fotos bleiben ausschließlich auf Ihrem Gerät – ohne Konten oder externe Server."
        },
        {
          tag: "Sprachen",
          title: "Zweisprachige Unterstützung (Arabisch & Englisch)",
          desc: "Vollständige Oberfläche auf Arabisch (RTL) und Englisch (LTR) mit sofortigem Sprachwechsel sowie intelligenter Datums- und Textformatierung."
        }
      ]
    },
    fr: {
      pageTitle: "Traveler Diary | Carnet de Voyage",
      appTitle: "Traveler Diary",
      appSubtitle: "Vos voyages et souvenirs au même endroit<span>Votre compagnon numérique pour chaque aventure</span>",
      badges: [
        { text: "Android", gold: false },
        { text: "100 % Hors ligne", gold: true },
        { text: "5 Langues", gold: false },
        { text: "Sans compte", gold: false }
      ],
      lead: "Une application Android complète fonctionnant hors ligne pour organiser vos voyages, consigner vos souvenirs quotidiens, suivre vos dépenses avec des statistiques interactives, exporter des rapports PDF et sauvegarder vos voyages et photos localement dans une archive ZIP unique sans connexion ni compte cloud.",
      privacyBtn: "Politique de confidentialité",
      featuresHeading: "Fonctionnalités principales",
      featuresCount: "7 fonctionnalités clés",
      features: [
        {
          tag: "Planification",
          title: "Organisation des voyages et itinéraires",
          desc: "Gérez clairement en un seul endroit les détails quotidiens de vos voyages, dates, vols, hôtels et compagnons."
        },
        {
          tag: "Souvenirs",
          title: "Souvenirs et positions GPS",
          desc: "Immortalisez vos moments avec plusieurs photos haute qualité, les coordonnées Google Maps et des notes pour chaque étape."
        },
        {
          tag: "Finances",
          title: "Suivi des dépenses et rapports PDF",
          desc: "Suivez vos dépenses par catégorie et par jour avec des statistiques interactives et exportez un relevé de voyage détaillé au format PDF."
        },
        {
          tag: "ZIP + Photos",
          title: "Sauvegarde complète (données et photos)",
          desc: "Exportez et restaurez une sauvegarde complète dans un seul fichier ZIP contenant tous vos voyages, dépenses et photos pour changer d'appareil facilement.",
          highlight: true
        },
        {
          tag: "Hors ligne",
          title: "Fonctionnement 100 % hors ligne",
          desc: "Utilisation instantanée et fiable lors de vos déplacements internationaux sans dépendre du réseau mobile ni consommer de données."
        },
        {
          tag: "Confidentialité",
          title: "Confidentialité locale à 100 %",
          desc: "Toutes vos données et photos restent uniquement sur votre appareil, sans création de compte ni serveur externe."
        },
        {
          tag: "Langues",
          title: "Support bilingue (Arabe et Anglais)",
          desc: "Interface complète en arabe (RTL) et en anglais (LTR) avec basculement instantané et mise en forme intelligente des dates et textes."
        }
      ]
    },
    tr: {
      pageTitle: "Traveler Diary | Gezgin Günlüğü",
      appTitle: "Traveler Diary",
      appSubtitle: "Seyahatleriniz ve Anılarınız Tek Yerde<span>Her Macerada Dijital Yol Arkadaşınız</span>",
      badges: [
        { text: "Android", gold: false },
        { text: "İnternetsiz Çalışır", gold: true },
        { text: "5 Dil", gold: false },
        { text: "Hesap Gerektirmez", gold: false }
      ],
      lead: "Seyahatlerinizi düzenlemek, günlük anılarınızı kaydetmek, etkileşimli istatistiklerle harcamalarınızı takip etmek, PDF raporları dışa aktarmak ve internet veya bulut hesabı olmadan seyahatleriniz ile fotoğraflarınızı tek bir ZIP dosyasında cihazınıza yerel olarak yedeklemek için eksiksiz çevrimdışı Android uygulaması.",
      privacyBtn: "Gizlilik Politikası",
      featuresHeading: "Öne Çıkan Özellikler",
      featuresCount: "7 Temel Özellik",
      features: [
        {
          tag: "Planlama",
          title: "Seyahat ve Rota Düzenleme",
          desc: "Günlük seyahat detaylarınızı, tarihleri, uçuş, otel ve yol arkadaşları bilgilerinizi tek bir yerde düzenli şekilde yönetin."
        },
        {
          tag: "Anılar",
          title: "Anılar ve GPS Konumları",
          desc: "Yolculuğunuzdaki her durak için çoklu yüksek kaliteli fotoğraflar, Google Haritalar koordinatları ve notlarla anılarınızı kaydedin."
        },
        {
          tag: "Finans",
          title: "Harcama Takibi ve PDF Raporları",
          desc: "Etkileşimli istatistiklerle harcamalarınızı kategoriye ve güne göre takip edin, ayrıntılı seyahat faturasını PDF olarak dışa aktarın."
        },
        {
          tag: "ZIP + Fotoğraflar",
          title: "Kapsamlı Yedekleme (Veri ve Fotoğraflar)",
          desc: "Tüm seyahatleri, harcamaları ve fotoğrafları içeren tek bir ZIP yedek dosyasını dışa aktarın ve geri yükleyerek başka bir cihaza kolayca taşıyın.",
          highlight: true
        },
        {
          tag: "Çevrimdışı",
          title: "%100 Çevrimdışı Çalışma",
          desc: "Uluslararası seyahatlerde mobil ağa bağlı kalmadan ve internet kotası harcamadan hızlı ve güvenilir kullanım."
        },
        {
          tag: "Gizlilik",
          title: "%100 Yerel Gizlilik",
          desc: "Tüm kayıtlarınız ve fotoğraflarınız hesap oluşturmadan veya harici sunuculara gönderilmeden yalnızca cihazınızda saklanır."
        },
        {
          tag: "Diller",
          title: "Çift Dil Desteği (Arapça ve İngilizce)",
          desc: "Anında dil geçişi ve akıllı tarih/metin biçimlendirmesiyle eksiksiz Arapça (RTL) ve İngilizce (LTR) arayüz."
        }
      ]
    }
  };

  const PRIVACY_CONTENT = {
    ar: {
      pageTitle: "سياسة الخصوصية — مذكرة المسافر",
      bannerTitle: "مذكرة المسافر",
      bannerSubtitle: "رحلاتك وذكرياتك في مكان واحد<span>رفيقك الرقمي لكل مغامرة</span>",
      heading: "سياسة الخصوصية — مذكرة المسافر",
      meta: "آخر تحديث: 7 ديسمبر 2026 | المطور: ZAID BIN SAEED | المعرّف: com.zaid.travelerdiary",
      intro: "يحترم تطبيق <strong>مذكرة المسافر (Traveler Diary)</strong> خصوصية مستخدميه بشكل كامل. تم تصميم التطبيق للعمل محلياً على جهاز المستخدم دون جمع أو إرسال أو بيع أو مشاركة أي بيانات شخصية مع خوادم خارجية.",
      sections: [
        {
          title: "1. البيانات التي يعالجها التطبيق",
          items: [
            "الرحلات والملاحظات والمصاريف والذكريات والمواقع والصور التي يضيفها المستخدم يتم حفظها محلياً داخل مساحة التخزين الخاصة بالتطبيق على جهاز المستخدم فقط.",
            "لا يتطلب التطبيق إنشاء حساب أو تسجيل دخول ولا يجمع معلومات تعريف شخصية."
          ]
        },
        {
          title: "2. الأذونات المطلوبة وطريقة استخدامها",
          items: [
            "<strong>الكاميرا والصور (Camera &amp; Media):</strong> تُستخدم اختيارياً فقط عند رغبة المستخدم في التقاط صورة أو إرفاق صورة فاتورة أو ذكرى داخل رحلته، وتُحفظ محلياً على الجهاز دون رفعها لأي خادم.",
            "<strong>الموقع الجغرافي (Location):</strong> يُستخدم اختيارياً عند طلب المستخدم تسجيل إحداثيات موقع محطة أو ذكرى ضمن رحلته محلياً، ولا يقوم التطبيق بتتبع موقعك في الخلفية أو مشاركته مع أي طرف ثالث.",
            "<strong>تصدير التقارير والنسخ الاحتياطي (PDF &amp; ZIP):</strong> عند قيام المستخدم بتصدير فاتورة PDF أو ملف نسخ احتياطي شامل بصيغة ZIP (يضم بيانات الرحلات والصور المرفقة)، تتم العملية محلياً وبأمر مباشر من المستخدم عبر نظام إدارة ومشاركة الملفات في أندرويد دون رفع أي ملفات لخوادم خارجية."
          ]
        },
        {
          title: "3. التتبع والإعلانات والتحليلات",
          items: [
            "لا يحتوي التطبيق على إعلانات طرف ثالث أو أدوات تتبع سلوكية أو تحليلات خارجية تجمع بيانات المستخدم.",
            "قد تستخدم صفحة الويب التعريفية على GitHub Pages أدوات قياس زيارات عامة للموقع فقط دون ربطها ببيانات مستخدمي التطبيق أو تتبعهم داخل التطبيق."
          ]
        },
        {
          title: "4. النسخ الاحتياطي والتحكم بالبيانات وحذفها",
          items: [
            "يمكن للمستخدم تصدير واستيراد نسخة احتياطية محلية شاملة للبيانات والصور بصيغة (ZIP) — مع دعم استعادة ملفات (JSON) السابقة — وتعديل أو حذف أي رحلة أو بيان أو مسح بيانات التطبيق بالكامل في أي وقت مباشرة من جهازه."
          ]
        }
      ],
      contactHeading: "5. التواصل",
      contactBody: 'لأي استفسار يتعلق بسياسة الخصوصية أو التطبيق، يمكنك التواصل مع المطور <strong>ZAID BIN SAEED</strong> عبر البريد الإلكتروني: <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a> أو زيارة الموقع الرسمي عبر GitHub Pages: <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>',
      backText: "العودة إلى صفحة التطبيق"
    },
    en: {
      pageTitle: "Privacy Policy — Traveler Diary",
      bannerTitle: "Traveler Diary",
      bannerSubtitle: "Your Trips &amp; Memories in One Place<span>Your Digital Travel Companion</span>",
      heading: "Privacy Policy — Traveler Diary",
      meta: "Last Updated: December 7, 2026 | Developer: ZAID BIN SAEED | Package: com.zaid.travelerdiary",
      intro: "<strong>Traveler Diary</strong> respects user privacy completely. The app is designed to operate locally on the user's device without collecting, transmitting, selling, or sharing personal data with external servers.",
      sections: [
        {
          title: "1. Data Handled by the App",
          items: [
            "Trips, notes, expenses, memories, places, and photos entered by the user are stored locally within the app's private storage on the user's device only.",
            "The app does not require account creation or sign-in and does not collect personally identifiable information."
          ]
        },
        {
          title: "2. App Permissions and Usage",
          items: [
            "<strong>Camera &amp; Photos:</strong> Used optionally only when the user chooses to capture or attach a photo or receipt to a trip, saved strictly locally on the device without uploading to any server.",
            "<strong>Location:</strong> Used optionally only when the user chooses to record location coordinates for a trip stop or memory locally; the app never tracks background location or shares location data with third parties.",
            "<strong>PDF Reports &amp; ZIP Backups:</strong> Exporting PDF invoices or complete local ZIP backup archives (containing trip records and attached photos) happens strictly locally upon direct user action via Android's native file picker and share sheet, with zero uploads to external servers."
          ]
        },
        {
          title: "3. Tracking, Ads, and Analytics",
          items: [
            "The app does not include third-party ads, behavioral trackers, or external analytics collecting user data.",
            "The informational web page on GitHub Pages may use basic page-visit analytics for the website only, without linking to app user data or tracking users inside the app."
          ]
        },
        {
          title: "4. Backup, Data Control, and Deletion",
          items: [
            "Users can export and restore complete local backups (trips and photos) as a single ZIP archive — with backward compatibility for legacy JSON backups — and edit or permanently delete any trip, record, or all app data at any time directly on their device."
          ]
        }
      ],
      contactHeading: "5. Contact",
      contactBody: 'For privacy or app-related inquiries, contact developer <strong>ZAID BIN SAEED</strong> via email at: <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a> or visit the official GitHub Pages site: <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>',
      backText: "Back to App Page"
    },
    es: {
      pageTitle: "Política de Privacidad — Traveler Diary",
      bannerTitle: "Traveler Diary",
      bannerSubtitle: "Tus Viajes y Recuerdos en un Solo Lugar<span>Tu Compañero Digital en Cada Aventura</span>",
      heading: "Política de Privacidad — Traveler Diary",
      meta: "Última actualización: 7 de diciembre de 2026 | Desarrollador: ZAID BIN SAEED | Paquete: com.zaid.travelerdiary",
      intro: "<strong>Traveler Diary</strong> respeta por completo la privacidad de sus usuarios. La aplicación está diseñada para funcionar localmente en el dispositivo del usuario sin recopilar, transmitir, vender ni compartir datos personales con servidores externos.",
      sections: [
        {
          title: "1. Datos Tratados por la Aplicación",
          items: [
            "Los viajes, notas, gastos, recuerdos, lugares y fotos introducidos por el usuario se almacenan localmente dentro del almacenamiento privado de la aplicación en el dispositivo del usuario únicamente.",
            "La aplicación no requiere creación de cuenta ni inicio de sesión y no recopila información de identificación personal."
          ]
        },
        {
          title: "2. Permisos de la Aplicación y su Uso",
          items: [
            "<strong>Cámara y Fotos:</strong> Se utilizan de forma opcional únicamente cuando el usuario decide tomar o adjuntar una foto o recibo a un viaje, guardándose de forma local en el dispositivo sin subirlos a ningún servidor.",
            "<strong>Ubicación:</strong> Se utiliza de forma opcional solo cuando el usuario solicita registrar las coordenadas de una parada o recuerdo en su viaje de forma local; la aplicación nunca rastrea la ubicación en segundo plano ni la comparte con terceros.",
            "<strong>Informes PDF y Respaldos ZIP:</strong> La exportación de recibos en PDF o de archivos de respaldo locales completos en ZIP (que incluyen registros de viajes y fotos adjuntas) ocurre de forma estrictamente local por acción directa del usuario mediante el selector y menú de compartir nativo de Android, sin subir archivos a servidores externos."
          ]
        },
        {
          title: "3. Rastreo, Anuncios y Analítica",
          items: [
            "La aplicación no incluye publicidad de terceros, rastreadores de comportamiento ni herramientas de analítica externa que recopilen datos del usuario.",
            "La página web informativa en GitHub Pages puede utilizar estadísticas básicas de visitas del sitio únicamente, sin vincularlas a datos de usuarios de la aplicación ni rastrearlos dentro de ella."
          ]
        },
        {
          title: "4. Respaldo, Control y Eliminación de Datos",
          items: [
            "Los usuarios pueden exportar y restaurar respaldos locales completos (viajes y fotos) en un único archivo ZIP — con compatibilidad con respaldos JSON anteriores — y editar o eliminar permanentemente cualquier viaje, registro o todos los datos de la aplicación en cualquier momento desde su dispositivo."
          ]
        }
      ],
      contactHeading: "5. Contacto",
      contactBody: 'Para consultas relacionadas con la privacidad o la aplicación, contacte al desarrollador <strong>ZAID BIN SAEED</strong> por correo electrónico a: <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a> o visite el sitio oficial en GitHub Pages: <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>',
      backText: "Volver a la Página de la Aplicación"
    },
    pt: {
      pageTitle: "Política de Privacidade — Traveler Diary",
      bannerTitle: "Traveler Diary",
      bannerSubtitle: "Suas Viagens e Memórias em um Só Lugar<span>Seu Companheiro Digital em Cada Aventura</span>",
      heading: "Política de Privacidade — Traveler Diary",
      meta: "Última atualização: 7 de dezembro de 2026 | Desenvolvedor: ZAID BIN SAEED | Pacote: com.zaid.travelerdiary",
      intro: "O <strong>Traveler Diary</strong> respeita totalmente a privacidade dos usuários. O aplicativo foi projetado para operar localmente no dispositivo do usuário sem coletar, transmitir, vender ou compartilhar dados pessoais com servidores externos.",
      sections: [
        {
          title: "1. Dados Tratados pelo Aplicativo",
          items: [
            "Viagens, anotações, despesas, memórias, locais e fotos inseridos pelo usuário são armazenados localmente no armazenamento privado do aplicativo no dispositivo do usuário apenas.",
            "O aplicativo não exige criação de conta ou login e não coleta informações de identificação pessoal."
          ]
        },
        {
          title: "2. Permissões do Aplicativo e Uso",
          items: [
            "<strong>Câmera e Fotos:</strong> Usadas opcionalmente apenas quando o usuário decide capturar ou anexar uma foto ou recibo a uma viagem, salvas localmente no dispositivo sem envio para qualquer servidor.",
            "<strong>Localização:</strong> Usada opcionalmente apenas quando o usuário solicita registrar as coordenadas de uma parada ou memória da viagem localmente; o aplicativo nunca rastreia localização em segundo plano nem compartilha dados de localização com terceiros.",
            "<strong>Relatórios PDF e Backups ZIP:</strong> A exportação de relatórios em PDF ou de arquivos completos de backup local em ZIP (contendo registros de viagens e fotos anexadas) ocorre estritamente localmente por ação direta do usuário pelo seletor e menu de compartilhamento nativo do Android, sem envio para servidores externos."
          ]
        },
        {
          title: "3. Rastreamento, Anúncios e Análises",
          items: [
            "O aplicativo não contém anúncios de terceiros, rastreadores comportamentais nem ferramentas externas de análise que coletem dados do usuário.",
            "A página informativa no GitHub Pages pode usar métricas básicas de visitas do site apenas, sem vincular aos dados dos usuários do aplicativo nem rastreá-los dentro do app."
          ]
        },
        {
          title: "4. Backup, Controle e Exclusão de Dados",
          items: [
            "Os usuários podem exportar e restaurar backups locais completos (viagens e fotos) em um único arquivo ZIP — com compatibilidade com backups JSON legados — e editar ou excluir permanentemente qualquer viagem, registro ou todos os dados do aplicativo a qualquer momento diretamente no dispositivo."
          ]
        }
      ],
      contactHeading: "5. Contato",
      contactBody: 'Para dúvidas relacionadas à privacidade ou ao aplicativo, entre em contato com o desenvolvedor <strong>ZAID BIN SAEED</strong> pelo e-mail: <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a> ou visite o site oficial no GitHub Pages: <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>',
      backText: "Voltar para a Página do Aplicativo"
    },
    id: {
      pageTitle: "Kebijakan Privasi — Traveler Diary",
      bannerTitle: "Traveler Diary",
      bannerSubtitle: "Perjalanan &amp; Kenangan Anda di Satu Tempat<span>Teman Digital di Setiap Petualangan</span>",
      heading: "Kebijakan Privasi — Traveler Diary",
      meta: "Terakhir Diperbarui: 7 Desember 2026 | Pengembang: ZAID BIN SAEED | Paket: com.zaid.travelerdiary",
      intro: "<strong>Traveler Diary</strong> sepenuhnya menghormati privasi pengguna. Aplikasi ini dirancang untuk beroperasi secara lokal di perangkat pengguna tanpa mengumpulkan, mengirimkan, menjual, atau membagikan data pribadi ke server eksternal.",
      sections: [
        {
          title: "1. Data yang Diproses Aplikasi",
          items: [
            "Perjalanan, catatan, pengeluaran, kenangan, tempat, dan foto yang dimasukkan pengguna disimpan secara lokal di penyimpanan pribadi aplikasi pada perangkat pengguna saja.",
            "Aplikasi tidak memerlukan pembuatan akun atau masuk dan tidak mengumpulkan informasi identitas pribadi."
          ]
        },
        {
          title: "2. Izin Aplikasi dan Penggunaannya",
          items: [
            "<strong>Kamera &amp; Foto:</strong> Digunakan secara opsional hanya ketika pengguna memilih mengambil atau melampirkan foto atau struk ke perjalanan, disimpan lokal di perangkat tanpa diunggah ke server mana pun.",
            "<strong>Lokasi:</strong> Digunakan secara opsional hanya ketika pengguna meminta mencatat koordinat lokasi pemberhentian atau kenangan perjalanan secara lokal; aplikasi tidak pernah melacak lokasi di latar belakang atau membagikannya kepada pihak ketiga.",
            "<strong>Laporan PDF &amp; Cadangan ZIP:</strong> Ekspor laporan PDF atau arsip cadangan ZIP lokal lengkap (berisi catatan perjalanan dan foto terlampir) dilakukan secara lokal atas tindakan langsung pengguna melalui pemilih file dan menu berbagi bawaan Android tanpa mengunggah ke server eksternal."
          ]
        },
        {
          title: "3. Pelacakan, Iklan, dan Analitik",
          items: [
            "Aplikasi tidak menyertakan iklan pihak ketiga, pelacak perilaku, atau analitik eksternal yang mengumpulkan data pengguna.",
            "Halaman web informasi di GitHub Pages dapat menggunakan analitik kunjungan dasar untuk situs web saja, tanpa menautkannya ke data pengguna aplikasi atau melacak pengguna di dalam aplikasi."
          ]
        },
        {
          title: "4. Cadangan, Kontrol Data, dan Penghapusan",
          items: [
            "Pengguna dapat mengekspor dan memulihkan cadangan lokal lengkap (perjalanan dan foto) dalam satu file ZIP — dengan kompatibilitas mundur untuk cadangan JSON lama — serta mengedit atau menghapus permanen perjalanan, catatan, atau seluruh data aplikasi kapan saja langsung dari perangkatnya."
          ]
        }
      ],
      contactHeading: "5. Kontak",
      contactBody: 'Untuk pertanyaan terkait privasi atau aplikasi, hubungi pengembang <strong>ZAID BIN SAEED</strong> melalui email di: <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a> atau kunjungi situs resmi GitHub Pages: <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>',
      backText: "Kembali ke Halaman Aplikasi"
    },
    hi: {
      pageTitle: "गोपनीयता नीति — Traveler Diary",
      bannerTitle: "Traveler Diary",
      bannerSubtitle: "आपकी यात्राएं और यादें एक ही जगह<span>हर रोमांच में आपका डिजिटल साथी</span>",
      heading: "गोपनीयता नीति — Traveler Diary",
      meta: "अंतिम अपडेट: 7 दिसंबर 2026 | डेवलपर: ZAID BIN SAEED | पैकेज: com.zaid.travelerdiary",
      intro: "<strong>Traveler Diary</strong> उपयोगकर्ताओं की गोपनीयता का पूर्ण सम्मान करता है। इस ऐप को किसी भी व्यक्तिगत डेटा को एकत्र किए, प्रेषित किए, बेचे या बाहरी सर्वर के साथ साझा किए बिना उपयोगकर्ता के डिवाइस पर स्थानीय रूप से कार्य करने के लिए डिज़ाइन किया गया है।",
      sections: [
        {
          title: "1. ऐप द्वारा संसाधित डेटा",
          items: [
            "उपयोगकर्ता द्वारा दर्ज की गई यात्राएं, नोट्स, खर्चे, यादें, स्थान और फ़ोटो केवल उपयोगकर्ता के डिवाइस पर ऐप के निजी स्टोरेज के भीतर स्थानीय रूप से सहेजे जाते हैं।",
            "ऐप के लिए खाता बनाने या साइन-इन करने की आवश्यकता नहीं है और यह व्यक्तिगत पहचान योग्य जानकारी एकत्र नहीं करता है।"
          ]
        },
        {
          title: "2. ऐप अनुमतियां और उनका उपयोग",
          items: [
            "<strong>कैमरा और फ़ोटो (Camera &amp; Photos):</strong> वैकल्पिक रूप से केवल तभी उपयोग किया जाता है जब उपयोगकर्ता किसी यात्रा में फ़ोटो या रसीद लेने या संलग्न करने का विकल्प चुनता है, जिसे बिना किसी सर्वर पर अपलोड किए सीधे डिवाइस पर स्थानीय रूप से सहेजा जाता है।",
            "<strong>स्थान (Location):</strong> वैकल्पिक रूप से केवल तभी उपयोग किया जाता है जब उपयोगकर्ता अपनी यात्रा के किसी पड़ाव या याद के स्थान निर्देशांक को स्थानीय रूप से सहेजने का अनुरोध करता है; ऐप कभी भी बैकग्राउंड में स्थान ट्रैक नहीं करता है और न ही तृतीय पक्षों के साथ स्थान डेटा साझा करता है।",
            "<strong>PDF रिपोर्ट और ZIP बैकअप:</strong> PDF बिल या संपूर्ण स्थानीय ZIP बैकअप फ़ाइल (जिसमें यात्रा रिकॉर्ड और संलग्न फ़ोटो शामिल हैं) का निर्यात सीधे उपयोगकर्ता की कार्रवाई पर Android के मूल फ़ाइल पिकर और शेयर शीट के माध्यम से पूरी तरह स्थानीय रूप से होता है, और बाहरी सर्वर पर कुछ भी अपलोड नहीं किया जाता है।"
          ]
        },
        {
          title: "3. ट्रैकिंग, विज्ञापन और एनालिटिक्स",
          items: [
            "ऐप में तृतीय-पक्ष विज्ञापन, व्यवहार ट्रैकर या उपयोगकर्ता डेटा एकत्र करने वाले बाहरी एनालिटिक्स टूल शामिल नहीं हैं।",
            "GitHub Pages पर स्थित सूचनात्मक वेब पेज केवल वेबसाइट के लिए बुनियादी पेज-विज़िट एनालिटिक्स का उपयोग कर सकता है, जिसे ऐप उपयोगकर्ता डेटा से नहीं जोड़ा जाता है और न ही ऐप के भीतर उपयोगकर्ताओं को ट्रैक किया जाता है।"
          ]
        },
        {
          title: "4. बैकअप, डेटा नियंत्रण और विलोपन",
          items: [
            "उपयोगकर्ता एक ही ZIP फ़ाइल के रूप में संपूर्ण स्थानीय बैकअप (यात्राएं और फ़ोटो) निर्यात और पुनर्स्थापित कर सकते हैं — पुराने JSON बैकअप के समर्थन के साथ — और किसी भी समय सीधे अपने डिवाइस से किसी भी यात्रा, रिकॉर्ड या ऐप के सभी डेटा को संपादित या स्थायी रूप से हटा सकते हैं।"
          ]
        }
      ],
      contactHeading: "5. संपर्क",
      contactBody: 'गोपनीयता या ऐप से संबंधित किसी भी प्रश्न के लिए डेवलपर <strong>ZAID BIN SAEED</strong> से ईमेल पर संपर्क करें: <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a> या आधिकारिक GitHub Pages साइट देखें: <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>',
      backText: "ऐप पेज पर वापस जाएं"
    },
    de: {
      pageTitle: "Datenschutzerklärung — Traveler Diary",
      bannerTitle: "Traveler Diary",
      bannerSubtitle: "Ihre Reisen &amp; Erinnerungen an einem Ort<span>Ihr digitaler Begleiter für jedes Abenteuer</span>",
      heading: "Datenschutzerklärung — Traveler Diary",
      meta: "Zuletzt aktualisiert: 7. Dezember 2026 | Entwickler: ZAID BIN SAEED | Paket: com.zaid.travelerdiary",
      intro: "<strong>Traveler Diary</strong> respektiert die Privatsphäre seiner Nutzer vollständig. Die App wurde für den lokalen Betrieb auf dem Gerät des Nutzers entwickelt, ohne personenbezogene Daten zu erheben, zu übertragen, zu verkaufen oder mit externen Servern zu teilen.",
      sections: [
        {
          title: "1. Von der App verarbeitete Daten",
          items: [
            "Vom Nutzer eingegebene Reisen, Notizen, Ausgaben, Erinnerungen, Orte und Fotos werden ausschließlich lokal im privaten Speicher der App auf dem Gerät des Nutzers gespeichert.",
            "Die App erfordert weder eine Kontoerstellung noch eine Anmeldung und erfasst keine personenbezogenen Identifikationsdaten."
          ]
        },
        {
          title: "2. App-Berechtigungen und deren Verwendung",
          items: [
            "<strong>Kamera &amp; Fotos:</strong> Werden optional nur dann verwendet, wenn der Nutzer ein Foto oder einen Beleg aufnehmen oder einer Reise anhängen möchte; die Speicherung erfolgt strikt lokal auf dem Gerät ohne Upload auf einen Server.",
            "<strong>Standort:</strong> Wird optional nur dann verwendet, wenn der Nutzer Standortkoordinaten für eine Reisestation oder Erinnerung lokal speichern möchte; die App verfolgt den Standort niemals im Hintergrund und gibt keine Standortdaten an Dritte weiter.",
            "<strong>PDF-Berichte &amp; ZIP-Backups:</strong> Das Exportieren von PDF-Abrechnungen oder vollständigen lokalen ZIP-Backup-Archiven (mit Reisedaten und angehängten Fotos) erfolgt ausschließlich lokal auf direkte Veranlassung des Nutzers über die systemeigene Dateiauswahl- und Teilen-Funktion von Android, ohne Uploads auf externe Server."
          ]
        },
        {
          title: "3. Tracking, Werbung und Analysen",
          items: [
            "Die App enthält keine Werbung von Drittanbietern, keine Verhaltens-Tracker und keine externen Analyse-Tools, die Nutzerdaten erfassen.",
            "Die Informationswebseite auf GitHub Pages verwendet gegebenenfalls grundlegende Seitenaufruf-Statistiken ausschließlich für die Website, ohne Verknüpfung mit App-Nutzerdaten oder Tracking innerhalb der App."
          ]
        },
        {
          title: "4. Backup, Datenkontrolle und Löschung",
          items: [
            "Nutzer können jederzeit direkt auf ihrem Gerät vollständige lokale Backups (Reisen und Fotos) als einzelnes ZIP-Archiv exportieren und wiederherstellen – einschließlich Abwärtskompatibilität für ältere JSON-Backups – sowie einzelne Reisen, Einträge oder alle App-Daten bearbeiten oder dauerhaft löschen."
          ]
        }
      ],
      contactHeading: "5. Kontakt",
      contactBody: 'Bei Fragen zum Datenschutz oder zur App kontaktieren Sie den Entwickler <strong>ZAID BIN SAEED</strong> per E-Mail unter: <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a> oder besuchen Sie die offizielle Website auf GitHub Pages: <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>',
      backText: "Zurück zur App-Seite"
    },
    fr: {
      pageTitle: "Politique de confidentialité — Traveler Diary",
      bannerTitle: "Traveler Diary",
      bannerSubtitle: "Vos voyages et souvenirs au même endroit<span>Votre compagnon numérique pour chaque aventure</span>",
      heading: "Politique de confidentialité — Traveler Diary",
      meta: "Dernière mise à jour : 7 décembre 2026 | Développeur : ZAID BIN SAEED | Package : com.zaid.travelerdiary",
      intro: "<strong>Traveler Diary</strong> respecte pleinement la vie privée de ses utilisateurs. L'application est conçue pour fonctionner localement sur l'appareil de l'utilisateur sans collecter, transmettre, vendre ni partager de données personnelles avec des serveurs externes.",
      sections: [
        {
          title: "1. Données traitées par l'application",
          items: [
            "Les voyages, notes, dépenses, souvenirs, lieux et photos saisis par l'utilisateur sont enregistrés localement dans le stockage privé de l'application sur l'appareil de l'utilisateur uniquement.",
            "L'application ne nécessite aucune création de compte ni connexion et ne collecte aucune information personnelle identifiable."
          ]
        },
        {
          title: "2. Autorisations de l'application et utilisation",
          items: [
            "<strong>Appareil photo et photos :</strong> Utilisés de manière facultative uniquement lorsque l'utilisateur choisit de prendre ou de joindre une photo ou un reçu à un voyage, enregistrés strictement en local sur l'appareil sans aucun envoi vers un serveur.",
            "<strong>Localisation :</strong> Utilisée de manière facultative uniquement lorsque l'utilisateur choisit d'enregistrer localement les coordonnées d'une étape ou d'un souvenir de voyage ; l'application ne suit jamais la position en arrière-plan et ne la partage avec aucun tiers.",
            "<strong>Rapports PDF et sauvegardes ZIP :</strong> L'exportation de factures PDF ou d'archives complètes de sauvegarde locale au format ZIP (contenant les enregistrements de voyages et les photos jointes) s'effectue strictement en local sur action directe de l'utilisateur via le sélecteur et le menu de partage natifs d'Android, sans aucun envoi vers des serveurs externes."
          ]
        },
        {
          title: "3. Suivi, publicités et analyses",
          items: [
            "L'application ne contient aucune publicité tierce, aucun traqueur comportemental ni outil d'analyse externe collectant des données utilisateur.",
            "La page web d'information sur GitHub Pages peut utiliser des statistiques de visite basiques uniquement pour le site web, sans lien avec les données des utilisateurs de l'application ni suivi au sein de celle-ci."
          ]
        },
        {
          title: "4. Sauvegarde, contrôle et suppression des données",
          items: [
            "Les utilisateurs peuvent à tout moment, directement depuis leur appareil, exporter et restaurer des sauvegardes locales complètes (voyages et photos) sous la forme d'une archive ZIP unique — avec rétrocompatibilité pour les anciennes sauvegardes JSON — et modifier ou supprimer définitivement tout voyage, enregistrement ou l'intégralité des données de l'application."
          ]
        }
      ],
      contactHeading: "5. Contact",
      contactBody: 'Pour toute question relative à la confidentialité ou à l\'application, contactez le développeur <strong>ZAID BIN SAEED</strong> par e-mail à : <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a> ou visitez le site officiel sur GitHub Pages : <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>',
      backText: "Retour à la page de l'application"
    },
    tr: {
      pageTitle: "Gizlilik Politikası — Traveler Diary",
      bannerTitle: "Traveler Diary",
      bannerSubtitle: "Seyahatleriniz ve Anılarınız Tek Yerde<span>Her Macerada Dijital Yol Arkadaşınız</span>",
      heading: "Gizlilik Politikası — Traveler Diary",
      meta: "Son Güncelleme: 7 Aralık 2026 | Geliştirici: ZAID BIN SAEED | Paket: com.zaid.travelerdiary",
      intro: "<strong>Traveler Diary</strong>, kullanıcı gizliliğine eksiksiz saygı duyar. Uygulama, herhangi bir kişisel veriyi harici sunuculara toplamadan, iletmeden, satmadan veya paylaşmadan kullanıcının cihazında yerel olarak çalışacak şekilde tasarlanmıştır.",
      sections: [
        {
          title: "1. Uygulama Tarafından İşlenen Veriler",
          items: [
            "Kullanıcı tarafından girilen seyahatler, notlar, harcamalar, anılar, yerler ve fotoğraflar yalnızca kullanıcının cihazındaki uygulamanın özel depolama alanında yerel olarak saklanır.",
            "Uygulama hesap oluşturmayı veya oturum açmayı gerektirmez ve kişisel olarak tanımlanabilir hiçbir bilgi toplamaz."
          ]
        },
        {
          title: "2. Uygulama İzinleri ve Kullanımı",
          items: [
            "<strong>Kamera ve Fotoğraflar:</strong> Yalnızca kullanıcı bir seyahate fotoğraf veya fiş çekmeyi ya da eklemeyi seçtiğinde isteğe bağlı olarak kullanılır ve hiçbir sunucuya yüklenmeden doğrudan cihazda yerel olarak saklanır.",
            "<strong>Konum:</strong> Yalnızca kullanıcı seyahatindeki bir durağın veya anının konum koordinatlarını yerel olarak kaydetmeyi talep ettiğinde isteğe bağlı olarak kullanılır; uygulama arka planda asla konum takibi yapmaz ve konum verilerini üçüncü taraflarla paylaşmaz.",
            "<strong>PDF Raporları ve ZIP Yedekleri:</strong> PDF faturalarının veya kapsamlı yerel ZIP yedek arşivlerinin (seyahat kayıtları ve ekli fotoğrafları içeren) dışa aktarılması, harici sunuculara hiçbir yükleme yapılmadan, doğrudan kullanıcının komutuyla Android'in yerel dosya seçicisi ve paylaşım menüsü üzerinden tamamen yerel olarak gerçekleştirilir."
          ]
        },
        {
          title: "3. İzleme, Reklamlar ve Analitik",
          items: [
            "Uygulama üçüncü taraf reklamlar, davranışsal izleyiciler veya kullanıcı verilerini toplayan harici analitik araçları içermez.",
            "GitHub Pages üzerindeki bilgilendirme web sayfası, uygulama kullanıcı verileriyle ilişkilendirilmeden veya uygulama içinde kullanıcıları izlemeden yalnızca web sitesi için temel sayfa ziyareti istatistikleri kullanabilir."
          ]
        },
        {
          title: "4. Yedekleme, Veri Kontrolü ve Silme",
          items: [
            "Kullanıcılar diledikleri zaman doğrudan cihazlarından tek bir ZIP arşivi olarak kapsamlı yerel yedekleri (seyahatler ve fotoğraflar) dışa aktarabilir ve geri yükleyebilir — eski JSON yedekleriyle geriye dönük uyumluluk dahil — ve herhangi bir seyahati, kaydı veya tüm uygulama verilerini düzenleyebilir ya da kalıcı olarak silebilir."
          ]
        }
      ],
      contactHeading: "5. İletişim",
      contactBody: 'Gizlilik politikası veya uygulama ile ilgili sorularınız için geliştirici <strong>ZAID BIN SAEED</strong> ile e-posta üzerinden iletişime geçebilirsiniz: <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a> veya resmi GitHub Pages sitesini ziyaret edebilirsiniz: <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>',
      backText: "Uygulama Sayfasına Dön"
    }
  };

  function renderIndexPage(lang) {
    const appTitleEl = document.getElementById("app-title");
    const featuresGridEl = document.getElementById("features-grid");
    if (!appTitleEl && !featuresGridEl) return;

    const data = PAGE_CONTENT[lang] || PAGE_CONTENT.ar;
    document.title = data.pageTitle;

    if (appTitleEl) appTitleEl.textContent = data.appTitle;

    const appSubtitleEl = document.getElementById("app-subtitle");
    if (appSubtitleEl) appSubtitleEl.innerHTML = data.appSubtitle;

    const appBadgesEl = document.getElementById("app-badges");
    if (appBadgesEl) {
      appBadgesEl.innerHTML = data.badges
        .map((b) => `<span class="badge${b.gold ? " badge-gold" : ""}">${b.text}</span>`)
        .join("");
    }

    const appLeadEl = document.getElementById("app-lead");
    if (appLeadEl) appLeadEl.textContent = data.lead;

    const playBtnTextEl = document.getElementById("play-btn-text");
    if (playBtnTextEl) playBtnTextEl.textContent = "Google Play";

    const btnPrivacyEl = document.getElementById("btn-privacy");
    if (btnPrivacyEl) btnPrivacyEl.textContent = data.privacyBtn;

    const featuresHeadingEl = document.getElementById("features-heading");
    if (featuresHeadingEl) featuresHeadingEl.textContent = data.featuresHeading;

    const featuresCountEl = document.getElementById("features-count");
    if (featuresCountEl) featuresCountEl.textContent = data.featuresCount;

    if (featuresGridEl) {
      featuresGridEl.innerHTML = data.features
        .map(
          (f, idx) => `<div class="feature-box${f.highlight ? " feature-highlight" : ""}">
            <div class="feature-head">
              <span class="feature-icon">${FEATURE_ICONS[idx] || ""}</span>
              <span class="feature-tag">${f.tag}</span>
            </div>
            <h3>${f.title}</h3>
            <p>${f.desc}</p>
          </div>`
        )
        .join("");
    }
  }

  function renderPrivacyPage(lang) {
    const privacyContentEl = document.getElementById("privacy-content");
    if (!privacyContentEl) return;

    const data = PRIVACY_CONTENT[lang] || PRIVACY_CONTENT.ar;
    document.title = data.pageTitle;

    const sectionsHtml = data.sections
      .map(
        (sec) => `<h2>${sec.title}</h2><ul>${sec.items.map((item) => `<li>${item}</li>`).join("")}</ul>`
      )
      .join("");

    privacyContentEl.innerHTML = `
      <div class="hero-banner">
        <img src="banner_traveler_diary.jpg" alt="Traveler Diary Banner" class="hero-banner-img">
        <div class="hero-banner-content">
          <div class="hero-brand-title">${data.bannerTitle}</div>
          <p class="hero-subtitle">${data.bannerSubtitle}</p>
        </div>
      </div>
      <h1>${data.heading}</h1>
      <p class="meta">${data.meta}</p>
      <p>${data.intro}</p>
      ${sectionsHtml}
      <h2>${data.contactHeading}</h2>
      <p>${data.contactBody}</p>
      <a href="https://zaidsa9.github.io/TravelerDiary/index.html" class="back-link">${data.backText}</a>
    `;
  }

  window.onSiteLangChangeMulti = function (lang) {
    renderIndexPage(lang);
    renderPrivacyPage(lang);
  };
})();
