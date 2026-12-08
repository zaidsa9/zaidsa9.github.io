(function () {
  const FEATURE_ICONS = [
    '<svg viewBox="0 0 24 24"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M12 3v18"/><path d="M5 7h14"/><path d="M5 7l-3 6h6l-3-6z"/><path d="M19 7l-3 6h6l-3-6z"/></svg>',
    '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    '<svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'
  ];

  const INDEX_CONTENT = {
    ar: {
      pageTitle: "حاسبة التسوق والمقارنة | Shopping & Compare",
      badges: [
        { text: "أندرويد", gold: false },
        { text: "يعمل بدون إنترنت", gold: true },
        { text: "6 لغات عالمية", gold: false },
        { text: "بدون حساب", gold: false }
      ],
      lead: "تطبيق أندرويد عملي لحساب مجموع مشترياتك لحظة بلحظة داخل المتجر، ومقارنة أسعار الأحجام والأوزان المختلفة لمعرفة الخيار الأوفر تلقائياً، مع مؤقت للتسوق وحدود للميزانية وتصدير الفواتير والمقارنات بصيغة PDF ونسخ احتياطي محلي بصيغة JSON دون الحاجة لاتصال إنترنت أو حسابات سحابية.",
      privacyBtn: "سياسة الخصوصية",
      featuresHeading: "أبرز المزايا",
      featuresCount: "7 مزايا رئيسية",
      features: [
        {
          tag: "التسوق الفوري",
          title: "حاسبة التسوق اليومية",
          desc: "إضافة الأصناف بالكمية والسعر والوزن أو الحجم (حبة، كجم، جرام) مع حساب المجموع الكلي الفوري وتعديل أو حذف أي صنف بسهولة."
        },
        {
          tag: "مقارنة ذكية",
          title: "مقارنة الأصناف ومعرفة الأوفر",
          desc: "توحيد الأسعار تلقائياً (سعر 1 كجم الموحد أو سعر الحبة) مع تمييز لوني فوري يوضح الأوفر سعراً والمتوسط والأغلى بين عدة خيارات.",
          highlight: true
        },
        {
          tag: "الميزانية والوقت",
          title: "مؤقت التسوق وحدود الإنفاق",
          desc: "تسجيل وقت بداية ونهاية التسوق وحساب المدة المستغرقة، مع تعيين حد أدنى وحد أعلى للميزانية وتنبيه لوني فوري عند التجاوز."
        },
        {
          tag: "PDF والسجل",
          title: "سجل الفواتير وتصدير PDF",
          desc: "حفظ فواتيرك في سجل التسوق السابق والرجوع إليها أو تعديلها في أي وقت، مع تصدير الفواتير وجداول المقارنة بصيغة PDF."
        },
        {
          tag: "حفظ تلقائي + JSON",
          title: "حماية المسودات والنسخ الاحتياطي",
          desc: "حفظ تلقائي فوري لقائمة التسوق والمقارنة الجارية لمنع ضياع البيانات عند الخروج بالخطأ، مع نسخ احتياطي واستعادة بملف JSON."
        },
        {
          tag: "بدون اتصال",
          title: "عمل كامل بدون إنترنت وخصوصية 100%",
          desc: "يعمل التطبيق بسرعة وموثوقية داخل المتاجر دون الحاجة للشبكة، وتبقى جميع بياناتك وفواتيرك داخل جهازك فقط دون حسابات."
        },
        {
          tag: "اللغات والمظهر",
          title: "دعم العربية والإنجليزية والمظهر الليلي",
          desc: "واجهة متكاملة باللغتين العربية (RTL) والإنجليزية (LTR) مع تبديل فوري بينهما ودعم المظهر الفاتح والداكن."
        }
      ]
    },
    en: {
      pageTitle: "Shopping & Compare | حاسبة التسوق والمقارنة",
      badges: [
        { text: "Android", gold: false },
        { text: "Offline-First", gold: true },
        { text: "6 Languages", gold: false },
        { text: "No Account Needed", gold: false }
      ],
      lead: "A practical offline-first Android app to calculate shopping totals in real time, normalize unit prices across sizes and weights to find the best value, track shopping duration and budget limits, and export PDF reports and JSON backups locally without internet or cloud accounts.",
      privacyBtn: "Privacy Policy",
      featuresHeading: "Key Features",
      featuresCount: "7 Core Features",
      features: [
        {
          tag: "Live Cart",
          title: "Daily Shopping Calculator",
          desc: "Add items with quantity, unit price, and weight or size (Piece, Kg, Gram) with instant grand totals and easy editing or deletion."
        },
        {
          tag: "Smart Compare",
          title: "Unit Price & Size Comparison",
          desc: "Automatically normalizes prices (per 1 Kg or per Piece) with color-coded badges highlighting Best Value, Average, and Most Expensive options.",
          highlight: true
        },
        {
          tag: "Timer & Budget",
          title: "Shopping Timer & Spending Limits",
          desc: "Track shopping start/end times and total duration, and set minimum and maximum budget limits with instant color alerts."
        },
        {
          tag: "PDF & History",
          title: "Receipt History & PDF Export",
          desc: "Save receipts to your history, review or edit them anytime, and export formatted PDF receipts and comparison sheets."
        },
        {
          tag: "Auto-Save + JSON",
          title: "Draft Protection & JSON Backup",
          desc: "Automatic draft saving for active shopping carts and comparisons to prevent accidental data loss, plus full JSON backup and restore."
        },
        {
          tag: "Offline",
          title: "100% Offline & Local Privacy",
          desc: "Works reliably inside stores without network access, keeping all receipts and preferences strictly on your device with no accounts."
        },
        {
          tag: "Bilingual & Theme",
          title: "Arabic/English & Dark/Light Modes",
          desc: "Complete Arabic (RTL) and English (LTR) interface with instant language switching and adaptive light and dark themes."
        }
      ]
    },
    es: {
      pageTitle: "Shopping & Compare | Calculadora de Compras",
      badges: [
        { text: "Android", gold: false },
        { text: "Funciona Sin Internet", gold: true },
        { text: "6 Idiomas", gold: false },
        { text: "Sin Cuenta", gold: false }
      ],
      lead: "Una aplicación práctica para Android sin conexión para calcular el total de tus compras en tiempo real, comparar precios por peso o tamaño para detectar la opción más económica, controlar el tiempo y el presupuesto, y exportar recibos en PDF y copias de seguridad locales en JSON sin internet ni cuentas en la nube.",
      privacyBtn: "Política de Privacidad",
      featuresHeading: "Características Principales",
      featuresCount: "7 Funciones Clave",
      features: [
        {
          tag: "Carrito en Vivo",
          title: "Calculadora de Compras Diaria",
          desc: "Añade artículos con cantidad, precio unitario y peso o tamaño (unidad, kg, gramo) con cálculo total instantáneo y edición sencilla."
        },
        {
          tag: "Comparación Inteligente",
          title: "Comparación de Precios y Tamaños",
          desc: "Normaliza precios automáticamente (por 1 kg o por unidad) con indicadores de color que destacan la mejor oferta, el promedio y el más caro.",
          highlight: true
        },
        {
          tag: "Tiempo y Presupuesto",
          title: "Temporizador y Límites de Gasto",
          desc: "Registra la hora de inicio y fin de compra con duración total, y define límites mínimos y máximos de presupuesto con alertas visuales."
        },
        {
          tag: "PDF e Historial",
          title: "Historial de Recibos y Exportación PDF",
          desc: "Guarda tus recibos en el historial para consultarlos o editarlos cuando quieras, y exporta facturas y tablas comparativas en PDF."
        },
        {
          tag: "Autoguardado + JSON",
          title: "Protección de Borradores y Respaldo JSON",
          desc: "Guardado automático instantáneo de tu lista y comparación activa para evitar pérdidas accidentales, además de copia de seguridad en JSON."
        },
        {
          tag: "Sin Conexión",
          title: "100% Offline y Privacidad Local",
          desc: "Funciona de forma rápida y fiable dentro de tiendas sin cobertura, manteniendo tus datos y facturas solo en tu dispositivo."
        },
        {
          tag: "Idiomas y Tema",
          title: "Soporte RTL/LTR y Modo Oscuro/Claro",
          desc: "Interfaz completa en árabe (RTL) e inglés (LTR) con cambio instantáneo y temas adaptables claro y oscuro."
        }
      ]
    },
    pt: {
      pageTitle: "Shopping & Compare | Calculadora de Compras",
      badges: [
        { text: "Android", gold: false },
        { text: "Funciona Offline", gold: true },
        { text: "6 Idiomas", gold: false },
        { text: "Sem Conta", gold: false }
      ],
      lead: "Um aplicativo Android prático e offline para calcular o total das compras em tempo real, comparar preços por peso e tamanho para encontrar a opção mais econômica, acompanhar o tempo e limites de orçamento e exportar recibos em PDF e backups locais em JSON sem internet ou contas na nuvem.",
      privacyBtn: "Política de Privacidade",
      featuresHeading: "Principais Recursos",
      featuresCount: "7 Recursos Principais",
      features: [
        {
          tag: "Carrinho ao Vivo",
          title: "Calculadora de Compras Diária",
          desc: "Adicione itens com quantidade, preço unitário e peso ou tamanho (unidade, kg, grama) com soma total imediata e edição fácil."
        },
        {
          tag: "Comparação Inteligente",
          title: "Comparação de Preços e Tamanhos",
          desc: "Padroniza preços automaticamente (por 1 kg ou por unidade) com destaque em cores para o melhor preço, médio e mais caro.",
          highlight: true
        },
        {
          tag: "Tempo e Orçamento",
          title: "Cronômetro e Limites de Gastos",
          desc: "Registre o horário de início e término das compras com duração total e defina limites mínimo e máximo de orçamento com alertas visuais."
        },
        {
          tag: "PDF e Histórico",
          title: "Histórico de Recibos e Exportação PDF",
          desc: "Salve seus recibos no histórico para revisar ou editar a qualquer momento e exporte notas e tabelas comparativas em PDF."
        },
        {
          tag: "Salvamento + JSON",
          title: "Proteção de Rascunhos e Backup JSON",
          desc: "Salvamento automático imediato da lista e comparação atual para evitar perda de dados, além de backup e restauração em JSON."
        },
        {
          tag: "Sem Internet",
          title: "100% Offline e Privacidade Total",
          desc: "Funciona com rapidez dentro de mercados sem conexão, mantendo todos os recibos e preferências apenas no seu dispositivo."
        },
        {
          tag: "Idiomas e Tema",
          title: "Suporte RTL/LTR e Modo Escuro/Claro",
          desc: "Interface completa em árabe (RTL) e inglês (LTR) com troca instantânea e temas claro e escuro adaptáveis."
        }
      ]
    },
    id: {
      pageTitle: "Shopping & Compare | Kalkulator Belanja",
      badges: [
        { text: "Android", gold: false },
        { text: "100% Offline", gold: true },
        { text: "6 Bahasa", gold: false },
        { text: "Tanpa Akun", gold: false }
      ],
      lead: "Aplikasi Android praktis tanpa internet untuk menghitung total belanja secara langsung di toko, membandingkan harga berdasarkan berat dan ukuran untuk menemukan pilihan paling hemat, memantau durasi belanja dan batas anggaran, serta mengekspor laporan PDF dan cadangan JSON secara lokal tanpa akun cloud.",
      privacyBtn: "Kebijakan Privasi",
      featuresHeading: "Fitur Utama",
      featuresCount: "7 Fitur Inti",
      features: [
        {
          tag: "Belanja Langsung",
          title: "Kalkulator Belanja Harian",
          desc: "Tambahkan barang dengan jumlah, harga satuan, dan berat atau ukuran (buah, kg, gram) dengan total keseluruhan instan serta edit atau hapus mudah."
        },
        {
          tag: "Perbandingan Cerdas",
          title: "Bandingkan Harga & Ukuran Kemasan",
          desc: "Menyamakan harga satuan secara otomatis (per 1 kg atau per buah) dengan penanda warna untuk pilihan paling hemat, rata-rata, dan termahal.",
          highlight: true
        },
        {
          tag: "Waktu & Anggaran",
          title: "Pengatur Waktu & Batas Belanja",
          desc: "Catat waktu mulai dan selesai belanja beserta total durasinya, serta atur batas minimum dan maksimum anggaran dengan peringatan warna."
        },
        {
          tag: "PDF & Riwayat",
          title: "Riwayat Struk & Ekspor PDF",
          desc: "Simpan struk ke riwayat belanja untuk dilihat atau diubah kapan saja, serta ekspor struk dan tabel perbandingan dalam format PDF."
        },
        {
          tag: "Simpan Otomatis + JSON",
          title: "Perlindungan Draf & Cadangan JSON",
          desc: "Penyimpanan otomatis instan untuk daftar belanja dan perbandingan aktif agar data tidak hilang, dilengkapi cadangan dan pemulihan JSON."
        },
        {
          tag: "Tanpa Internet",
          title: "Sepenuhnya Offline & Privasi 100%",
          desc: "Bekerja cepat dan andal di dalam toko tanpa jaringan internet, menjaga seluruh data dan struk tetap tersimpan lokal di perangkat Anda."
        },
        {
          tag: "Bahasa & Tampilan",
          title: "Dukungan Arab/Inggris & Mode Gelap",
          desc: "Antarmuka lengkap dalam bahasa Arab (RTL) dan Inggris (LTR) dengan pergantian instan serta dukungan tema terang dan gelap."
        }
      ]
    },
    hi: {
      pageTitle: "Shopping & Compare | शॉपिंग कैलकुलेटर",
      badges: [
        { text: "Android", gold: false },
        { text: "100% ऑफ़लाइन", gold: true },
        { text: "6 भाषाएं", gold: false },
        { text: "बिना खाता", gold: false }
      ],
      lead: "दुकान के अंदर रीयल-टाइम में खरीदारी का कुल योग जोड़ने, सबसे किफ़ायती विकल्प पहचानने के लिए विभिन्न वज़न व पैक आकारों की प्रति-यूनिट कीमतों की तुलना करने, खरीदारी के समय और बजट सीमा पर नज़र रखने, तथा बिना इंटरनेट या क्लाउड खाते के स्थानीय रूप से PDF रिपोर्ट और JSON बैकअप निर्यात करने वाला व्यावहारिक Android ऐप।",
      privacyBtn: "गोपनीयता नीति",
      featuresHeading: "मुख्य विशेषताएं",
      featuresCount: "7 प्रमुख विशेषताएं",
      features: [
        {
          tag: "लाइव कार्ट",
          title: "दैनिक शॉपिंग कैलकुलेटर",
          desc: "मात्रा, इकाई मूल्य और वज़न या आकार (पीस, किग्रा, ग्राम) के साथ वस्तुएं जोड़ें, तुरंत कुल योग देखें और किसी भी वस्तु को आसानी से संपादित या हटाएं।"
        },
        {
          tag: "स्मार्ट तुलना",
          title: "इकाई मूल्य और पैक आकार तुलना",
          desc: "कीमतों को स्वचालित रूप से मानकीकृत करता है (प्रति 1 किग्रा या प्रति पीस) और रंगीन बैज के साथ सबसे किफ़ायती, औसत और सबसे महंगे विकल्प को तुरंत दर्शाता है।",
          highlight: true
        },
        {
          tag: "टाइमर और बजट",
          title: "शॉपिंग टाइमर और खर्च सीमा",
          desc: "खरीदारी शुरू और समाप्त होने का समय व कुल अवधि दर्ज करें, तथा न्यूनतम और अधिकतम बजट सीमा निर्धारित करें जो सीमा पार होने पर रंगीन अलर्ट देती है।"
        },
        {
          tag: "PDF और इतिहास",
          title: "बिल इतिहास और PDF निर्यात",
          desc: "अपने बिलों को पिछले खरीदारी इतिहास में सहेजें, कभी भी देखें या संपादित करें, और बिल व तुलना तालिकाओं को PDF प्रारूप में निर्यात करें।"
        },
        {
          tag: "ऑटो-सेव + JSON",
          title: "ड्राफ़्ट सुरक्षा और JSON बैकअप",
          desc: "गलती से ऐप बंद होने पर डेटा हानि रोकने के लिए सक्रिय खरीदारी सूची व तुलना की तत्काल ऑटो-सेविंग, साथ ही स्थानीय JSON बैकअप और रीस्टोर।"
        },
        {
          tag: "ऑफ़लाइन",
          title: "100% ऑफ़लाइन और पूर्ण गोपनीयता",
          desc: "बिना नेटवर्क के स्टोर के भीतर तेज़ी और विश्वसनीयता से काम करता है, और आपके सभी बिल व डेटा बिना किसी खाते के केवल आपके फ़ोन में सुरक्षित रहते हैं।"
        },
        {
          tag: "भाषा और थीम",
          title: "अरबी/अंग्रेज़ी और डार्क/लाइट मोड",
          desc: "तत्काल भाषा स्विचिंग और अनुकूलित लाइट व डार्क थीम के साथ अरबी (RTL) और अंग्रेज़ी (LTR) इंटरफ़ेस का पूर्ण समर्थन।"
        }
      ]
    }
  };

  const PRIVACY_CONTENT = {
    ar: {
      pageTitle: "سياسة الخصوصية — حاسبة التسوق والمقارنة",
      bannerTitle: "حاسبة التسوق والمقارنة",
      bannerSubtitle: "تسوق بذكاء وقارن الأسعار بدقة<span>مجموعك الفوري والأوفر سعراً في مكان واحد</span>",
      heading: "سياسة الخصوصية — حاسبة التسوق والمقارنة",
      meta: "آخر تحديث: 7 ديسمبر 2026 | المطور: ZAID BIN SAEED | المعرّف: com.zaid.shoppingcalculator",
      intro: "يحترم تطبيق <strong>حاسبة التسوق والمقارنة (Shopping &amp; Compare)</strong> خصوصية مستخدميه بشكل كامل. تم تصميم التطبيق للعمل محلياً على جهاز المستخدم دون جمع أو إرسال أو بيع أو مشاركة أي بيانات شخصية أو مالية مع خوادم خارجية.",
      sections: [
        {
          title: "1. البيانات التي يعالجها التطبيق",
          items: [
            "قوائم المشتريات، وأسماء المتاجر، وأسعار الأصناف وأوزانها وكمياتها، وبيانات مقارنة الأسعار، وأوقات بداية ونهاية التسوق، وحدود الميزانية، وإعدادات اللغة والمظهر يتم حفظها محلياً داخل مساحة التخزين الخاصة بالتطبيق على جهاز المستخدم فقط.",
            "لا يتطلب التطبيق إنشاء حساب أو تسجيل دخول ولا يجمع معلومات تعريف شخصية."
          ]
        },
        {
          title: "2. الأذونات والعمليات على الملفات",
          items: [
            "<strong>عدم طلب أذونات حساسة:</strong> لا يطلب التطبيق الوصول إلى الكاميرا أو الموقع الجغرافي أو جهات الاتصال أو الميكروفون.",
            "<strong>تصدير التقارير والنسخ الاحتياطي (PDF &amp; JSON):</strong> عند قيام المستخدم بتصدير فاتورة أو جدول مقارنة بصيغة PDF، أو تصدير واستيراد ملف النسخ الاحتياطي بصيغة JSON، تتم العملية محلياً وبأمر مباشر من المستخدم عبر نظام إدارة ومشاركة الملفات في أندرويد دون رفع أي ملفات لخوادم خارجية."
          ]
        },
        {
          title: "3. التتبع والإعلانات والتحليلات",
          items: [
            "لا يحتوي التطبيق على إعلانات طرف ثالث أو أدوات تتبع سلوكية أو تحليلات خارجية تجمع بيانات المستخدم."
          ]
        },
        {
          title: "4. النسخ الاحتياطي والتحكم بالبيانات وحذفها",
          items: [
            "يمكن للمستخدم تصدير واستيراد نسخة احتياطية محلية بصيغة (JSON)، ومسح المسودات الجارية، وتعديل أو حذف أي فاتورة محفوظة أو مسح بيانات التطبيق بالكامل في أي وقت مباشرة من جهازه."
          ]
        }
      ],
      contactHeading: "5. التواصل",
      contactBody: 'لأي استفسار يتعلق بسياسة الخصوصية أو التطبيق، يمكنك التواصل مع المطور <strong>ZAID BIN SAEED</strong> عبر البريد الإلكتروني: <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a> أو زيارة الموقع الرسمي عبر GitHub Pages: <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>',
      backText: "العودة إلى صفحة التطبيق"
    },
    en: {
      pageTitle: "Privacy Policy — Shopping & Compare",
      bannerTitle: "Shopping &amp; Compare",
      bannerSubtitle: "Shop Smart &amp; Compare Unit Prices<span>Instant Totals &amp; Best Value in One Place</span>",
      heading: "Privacy Policy — Shopping & Compare",
      meta: "Last Updated: December 7, 2026 | Developer: ZAID BIN SAEED | Package: com.zaid.shoppingcalculator",
      intro: "<strong>Shopping &amp; Compare</strong> respects user privacy completely. The app is designed to operate locally on the user's device without collecting, transmitting, selling, or sharing personal or financial data with external servers.",
      sections: [
        {
          title: "1. Data Handled by the App",
          items: [
            "Shopping lists, store names, item prices, weights, quantities, price comparison entries, shopping start/end timestamps, budget limits, and language/theme preferences are stored strictly locally within the app's private storage on the user's device only.",
            "The app does not require account creation or sign-in and does not collect personally identifiable information."
          ]
        },
        {
          title: "2. Permissions and File Operations",
          items: [
            "<strong>No Sensitive Permissions:</strong> The app does not request access to the camera, location, contacts, or microphone.",
            "<strong>PDF Reports &amp; JSON Backups:</strong> Exporting PDF receipts or comparison sheets, or exporting and importing local JSON backup files, occurs strictly locally upon direct user action via Android's native file picker and share sheet, with zero uploads to external servers."
          ]
        },
        {
          title: "3. Tracking, Ads, and Analytics",
          items: [
            "The app does not include third-party ads, behavioral trackers, or external analytics collecting user data."
          ]
        },
        {
          title: "4. Backup, Data Control, and Deletion",
          items: [
            "Users can export and restore local JSON backups, clear ongoing drafts, edit or permanently delete any saved receipt, or clear all app data at any time directly on their device."
          ]
        }
      ],
      contactHeading: "5. Contact",
      contactBody: 'For privacy or app-related inquiries, contact developer <strong>ZAID BIN SAEED</strong> via email at: <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a> or visit the official GitHub Pages site: <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>',
      backText: "Back to App Page"
    },
    es: {
      pageTitle: "Política de Privacidad — Shopping & Compare",
      bannerTitle: "Shopping &amp; Compare",
      bannerSubtitle: "Compra Inteligente y Compara Precios<span>Totales al Instante y la Mejor Opción</span>",
      heading: "Política de Privacidad — Shopping & Compare",
      meta: "Última actualización: 7 de diciembre de 2026 | Desarrollador: ZAID BIN SAEED | Paquete: com.zaid.shoppingcalculator",
      intro: "<strong>Shopping &amp; Compare</strong> respeta por completo la privacidad de sus usuarios. La aplicación está diseñada para funcionar localmente en el dispositivo del usuario sin recopilar, transmitir, vender ni compartir datos personales o financieros con servidores externos.",
      sections: [
        {
          title: "1. Datos Procesados por la Aplicación",
          items: [
            "Las listas de compras, nombres de tiendas, precios, pesos, cantidades, comparaciones de precios, horas de inicio y fin de compra, límites de presupuesto y preferencias de idioma/tema se almacenan estrictamente de forma local en el almacenamiento privado de la aplicación en el dispositivo del usuario.",
            "La aplicación no requiere creación de cuenta ni inicio de sesión y no recopila información de identificación personal."
          ]
        },
        {
          title: "2. Permisos y Operaciones de Archivos",
          items: [
            "<strong>Sin Permisos Sensibles:</strong> La aplicación no solicita acceso a la cámara, ubicación, contactos ni micrófono.",
            "<strong>Informes PDF y Copias de Seguridad JSON:</strong> La exportación de recibos o tablas comparativas en PDF, así como la exportación e importación de archivos de respaldo locales en JSON, se realizan estrictamente de forma local mediante el selector y menú de compartir nativo de Android, sin subir archivos a servidores externos."
          ]
        },
        {
          title: "3. Rastreo, Anuncios y Analítica",
          items: [
            "La aplicación no incluye publicidad de terceros, rastreadores de comportamiento ni herramientas de analítica externa que recopilen datos del usuario."
          ]
        },
        {
          title: "4. Respaldo, Control y Eliminación de Datos",
          items: [
            "Los usuarios pueden exportar y restaurar copias de seguridad locales en JSON, borrar borradores activos, editar o eliminar permanentemente cualquier recibo guardado o borrar todos los datos de la aplicación en cualquier momento desde su dispositivo."
          ]
        }
      ],
      contactHeading: "5. Contacto",
      contactBody: 'Para consultas relacionadas con la privacidad o la aplicación, contacte al desarrollador <strong>ZAID BIN SAEED</strong> por correo electrónico a: <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a> o visite el sitio oficial en GitHub Pages: <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>',
      backText: "Volver a la Página de la Aplicación"
    },
    pt: {
      pageTitle: "Política de Privacidade — Shopping & Compare",
      bannerTitle: "Shopping &amp; Compare",
      bannerSubtitle: "Compre com Inteligência e Compare Preços<span>Totais Instantâneos e Melhor Custo-Benefício</span>",
      heading: "Política de Privacidade — Shopping & Compare",
      meta: "Última atualização: 7 de dezembro de 2026 | Desenvolvedor: ZAID BIN SAEED | Pacote: com.zaid.shoppingcalculator",
      intro: "O <strong>Shopping &amp; Compare</strong> respeita totalmente a privacidade dos usuários. O aplicativo foi projetado para operar localmente no dispositivo do usuário sem coletar, transmitir, vender ou compartilhar dados pessoais ou financeiros com servidores externos.",
      sections: [
        {
          title: "1. Dados Tratados pelo Aplicativo",
          items: [
            "Listas de compras, nomes de lojas, preços, pesos, quantidades, comparações de preços, horários de início e término das compras, limites de orçamento e preferências de idioma/tema são armazenados estritamente localmente no armazenamento privado do aplicativo no dispositivo do usuário.",
            "O aplicativo não exige criação de conta ou login e não coleta informações de identificação pessoal."
          ]
        },
        {
          title: "2. Permissões e Operações de Arquivos",
          items: [
            "<strong>Sem Permissões Sensíveis:</strong> O aplicativo não solicita acesso à câmera, localização, contatos ou microfone.",
            "<strong>Relatórios PDF e Backups JSON:</strong> A exportação de recibos ou tabelas comparativas em PDF, bem como a exportação e importação de arquivos de backup locais em JSON, ocorre estritamente localmente por ação direta do usuário através do seletor e menu de compartilhamento nativo do Android, sem envio para servidores externos."
          ]
        },
        {
          title: "3. Rastreamento, Anúncios e Análises",
          items: [
            "O aplicativo não contém anúncios de terceiros, rastreadores comportamentais nem ferramentas externas de análise que coletem dados do usuário."
          ]
        },
        {
          title: "4. Backup, Controle e Exclusão de Dados",
          items: [
            "Os usuários podem exportar e restaurar backups locais em JSON, limpar rascunhos em andamento, editar ou excluir permanentemente qualquer recibo salvo ou apagar todos os dados do aplicativo a qualquer momento diretamente no dispositivo."
          ]
        }
      ],
      contactHeading: "5. Contato",
      contactBody: 'Para dúvidas relacionadas à privacidade ou ao aplicativo, entre em contato com o desenvolvedor <strong>ZAID BIN SAEED</strong> pelo e-mail: <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a> ou visite o site oficial no GitHub Pages: <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>',
      backText: "Voltar para a Página do Aplicativo"
    },
    id: {
      pageTitle: "Kebijakan Privasi — Shopping & Compare",
      bannerTitle: "Shopping &amp; Compare",
      bannerSubtitle: "Belanja Cerdas &amp; Bandingkan Harga Satuan<span>Total Instan &amp; Nilai Terbaik di Satu Tempat</span>",
      heading: "Kebijakan Privasi — Shopping & Compare",
      meta: "Terakhir Diperbarui: 7 Desember 2026 | Pengembang: ZAID BIN SAEED | Paket: com.zaid.shoppingcalculator",
      intro: "<strong>Shopping &amp; Compare</strong> sepenuhnya menghormati privasi pengguna. Aplikasi ini dirancang untuk beroperasi secara lokal di perangkat pengguna tanpa mengumpulkan, mengirimkan, menjual, atau membagikan data pribadi maupun keuangan ke server eksternal.",
      sections: [
        {
          title: "1. Data yang Diproses Aplikasi",
          items: [
            "Daftar belanja, nama toko, harga barang, berat, jumlah, data perbandingan harga, waktu mulai dan selesai belanja, batas anggaran, serta preferensi bahasa/tema disimpan secara lokal di penyimpanan pribadi aplikasi pada perangkat pengguna saja.",
            "Aplikasi tidak memerlukan pembuatan akun atau masuk dan tidak mengumpulkan informasi identitas pribadi."
          ]
        },
        {
          title: "2. Izin dan Operasi File",
          items: [
            "<strong>Tanpa Izin Sensitif:</strong> Aplikasi tidak meminta akses ke kamera, lokasi, kontak, atau mikrofon.",
            "<strong>Laporan PDF &amp; Cadangan JSON:</strong> Ekspor struk atau tabel perbandingan dalam format PDF, serta ekspor dan impor file cadangan JSON lokal, dilakukan sepenuhnya secara lokal atas perintah langsung pengguna melalui pemilih file dan menu berbagi bawaan Android tanpa mengunggah ke server eksternal."
          ]
        },
        {
          title: "3. Pelacakan, Iklan, dan Analitik",
          items: [
            "Aplikasi tidak menyertakan iklan pihak ketiga, pelacak perilaku, atau analitik eksternal yang mengumpulkan data pengguna."
          ]
        },
        {
          title: "4. Cadangan, Kontrol Data, dan Penghapusan",
          items: [
            "Pengguna dapat mengekspor dan memulihkan cadangan JSON lokal, menghapus draf yang sedang berjalan, mengedit atau menghapus permanen struk tersimpan mana pun, atau menghapus seluruh data aplikasi kapan saja langsung dari perangkatnya."
          ]
        }
      ],
      contactHeading: "5. Kontak",
      contactBody: 'Untuk pertanyaan terkait privasi atau aplikasi, hubungi pengembang <strong>ZAID BIN SAEED</strong> melalui email di: <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a> atau kunjungi situs resmi GitHub Pages: <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>',
      backText: "Kembali ke Halaman Aplikasi"
    },
    hi: {
      pageTitle: "गोपनीयता नीति — Shopping & Compare",
      bannerTitle: "Shopping &amp; Compare",
      bannerSubtitle: "समझदारी से खरीदारी करें और प्रति-यूनिट कीमतों की तुलना करें<span>तत्काल कुल योग और सर्वोत्तम मूल्य एक ही जगह</span>",
      heading: "गोपनीयता नीति — Shopping & Compare",
      meta: "अंतिम अपडेट: 7 दिसंबर 2026 | डेवलपर: ZAID BIN SAEED | पैकेज: com.zaid.shoppingcalculator",
      intro: "<strong>Shopping &amp; Compare</strong> उपयोगकर्ताओं की गोपनीयता का पूर्ण सम्मान करता है। इस ऐप को उपयोगकर्ता के डिवाइस पर स्थानीय रूप से काम करने के लिए डिज़ाइन किया गया है, और यह किसी भी व्यक्तिगत या वित्तीय डेटा को बाहरी सर्वर पर एकत्र, प्रेषित, विक्रय या साझा नहीं करता है।",
      sections: [
        {
          title: "1. ऐप द्वारा संसाधित डेटा",
          items: [
            "खरीदारी सूचियां, स्टोर के नाम, वस्तुओं की कीमतें, वज़न, मात्रा, मूल्य तुलना प्रविष्टियां, खरीदारी शुरू व समाप्त होने का समय, बजट सीमाएं और भाषा/थीम प्राथमिकताएं केवल उपयोगकर्ता के डिवाइस पर ऐप के निजी स्टोरेज में स्थानीय रूप से सहेजी जाती हैं।",
            "ऐप को खाता बनाने या साइन-इन करने की आवश्यकता नहीं है और यह कोई भी व्यक्तिगत पहचान योग्य जानकारी एकत्र नहीं करता है।"
          ]
        },
        {
          title: "2. अनुमतियां और फ़ाइल संचालन",
          items: [
            "<strong>कोई संवेदनशील अनुमति नहीं:</strong> ऐप कैमरा, स्थान (लोकेशन), संपर्क या माइक्रोफ़ोन तक पहुँच का अनुरोध नहीं करता है।",
            "<strong>PDF रिपोर्ट और JSON बैकअप:</strong> PDF बिल या तुलना शीट निर्यात करना, या स्थानीय JSON बैकअप फ़ाइलें निर्यात व आयात करना उपयोगकर्ता की प्रत्यक्ष कार्रवाई पर Android के मूल फ़ाइल पिकर और शेयर शीट के माध्यम से पूरी तरह स्थानीय रूप से होता है, और बाहरी सर्वर पर कुछ भी अपलोड नहीं किया जाता।"
          ]
        },
        {
          title: "3. ट्रैकिंग, विज्ञापन और एनालिटिक्स",
          items: [
            "ऐप में तृतीय-पक्ष विज्ञापन, व्यवहार ट्रैकर या उपयोगकर्ता डेटा एकत्र करने वाले बाहरी एनालिटिक्स शामिल नहीं हैं।"
          ]
        },
        {
          title: "4. बैकअप, डेटा नियंत्रण और विलोपन",
          items: [
            "उपयोगकर्ता स्थानीय JSON बैकअप निर्यात और पुनर्स्थापित कर सकते हैं, चालू ड्राफ़्ट साफ़ कर सकते हैं, किसी भी सहेजे गए बिल को संपादित या स्थायी रूप से हटा सकते हैं, या किसी भी समय सीधे अपने डिवाइस से ऐप का सारा डेटा साफ़ कर सकते हैं।"
          ]
        }
      ],
      contactHeading: "5. संपर्क",
      contactBody: 'गोपनीयता या ऐप से संबंधित किसी भी प्रश्न के लिए डेवलपर <strong>ZAID BIN SAEED</strong> से ईमेल पर संपर्क करें: <a href="mailto:zaidsa9@gmail.com" class="inline-link">zaidsa9@gmail.com</a> या आधिकारिक GitHub Pages साइट देखें: <a href="https://zaidsa9.github.io/index.html" class="inline-link">zaidsa9.github.io</a>',
      backText: "ऐप पेज पर वापस जाएं"
    }
  };

  window.onSiteLangChangeMulti = function (lang) {
    if (document.getElementById("features-grid")) {
      const data = INDEX_CONTENT[lang] || INDEX_CONTENT.ar;
      document.title = data.pageTitle;
      const badgesEl = document.getElementById("app-badges");
      if (badgesEl) {
        badgesEl.innerHTML = data.badges
          .map((b) => `<span class="badge${b.gold ? " badge-gold" : ""}">${b.text}</span>`)
          .join("");
      }
      const leadEl = document.getElementById("app-lead");
      if (leadEl) leadEl.textContent = data.lead;
      const playBtnEl = document.getElementById("play-btn-text");
      if (playBtnEl) playBtnEl.textContent = "Google Play";
      const privacyBtnEl = document.getElementById("btn-privacy");
      if (privacyBtnEl) privacyBtnEl.textContent = data.privacyBtn;
      const featuresHeadingEl = document.getElementById("features-heading");
      if (featuresHeadingEl) featuresHeadingEl.textContent = data.featuresHeading;
      const featuresCountEl = document.getElementById("features-count");
      if (featuresCountEl) featuresCountEl.textContent = data.featuresCount;
      const featuresGridEl = document.getElementById("features-grid");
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

    const privacyEl = document.getElementById("privacy-content");
    if (privacyEl) {
      const pData = PRIVACY_CONTENT[lang] || PRIVACY_CONTENT.ar;
      document.title = pData.pageTitle;
      const sectionsHtml = pData.sections
        .map(
          (sec) => `<h2>${sec.title}</h2><ul>${sec.items.map((item) => `<li>${item}</li>`).join("")}</ul>`
        )
        .join("");
      privacyEl.innerHTML = `
        <div class="hero-banner">
          <img src="banner_shopping_calculator.jpg" onerror="this.onerror=null;this.src='../banner.jpg';" alt="Shopping & Compare Banner" class="hero-banner-img">
          <div class="hero-banner-content">
            <div class="hero-brand-title">${pData.bannerTitle}</div>
            <p class="hero-subtitle">${pData.bannerSubtitle}</p>
          </div>
        </div>
        <h1>${pData.heading}</h1>
        <p class="meta">${pData.meta}</p>
        <p>${pData.intro}</p>
        ${sectionsHtml}
        <h2>${pData.contactHeading}</h2>
        <p>${pData.contactBody}</p>
        <a href="https://zaidsa9.github.io/ShoppingCalculator/index.html" class="back-link">${pData.backText}</a>
      `;
    }
  };
})();
