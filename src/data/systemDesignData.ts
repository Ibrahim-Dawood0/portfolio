export type SystemDesignDecisionId =
  | "clean-arch-vs-mvvm"
  | "supabase-vs-custom-backend"
  | "local-storage-matrix"
  | "api-protocols-matrix"
  | "native-vs-flutter";

export type OptionTone = "gold" | "teal" | "slate";

export interface SystemDesignOption {
  id: string;
  name: string;
  tagEn: string;
  tagAr: string;
  tone: OptionTone;
  bestForEn: string;
  bestForAr: string;
  strengthsEn: string[];
  strengthsAr: string[];
  watchOutEn: string;
  watchOutAr: string;
}

export interface AppliedProjectRef {
  id: string;
  labelEn: string;
  labelAr: string;
  href: string;
}

export interface SystemDesignDecision {
  id: SystemDesignDecisionId;
  index: string;
  shortTitleEn: string;
  shortTitleAr: string;
  subtitleEn: string;
  subtitleAr: string;
  questionEn: string;
  questionAr: string;
  ruleEn: string;
  ruleAr: string;
  options: SystemDesignOption[];
  appliedIn: AppliedProjectRef[];
}

export interface ProductionCodeDiff {
  id: string;
  index: string;
  titleEn: string;
  titleAr: string;
  tagEn: string;
  tagAr: string;
  projectEn: string;
  projectAr: string;
  beforeMetricEn: string;
  beforeMetricAr: string;
  afterMetricEn: string;
  afterMetricAr: string;
  beforeSummaryEn: string;
  beforeSummaryAr: string;
  afterSummaryEn: string;
  afterSummaryAr: string;
  beforeFile: string;
  afterFile: string;
  beforeCode: string;
  afterCode: string;
}

export interface QaDisciplinePillar {
  id: string;
  index: string;
  metric: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  pointsEn: string[];
  pointsAr: string[];
}

export interface WorkProofMetric {
  id: string;
  value: string;
  labelEn: string;
  labelAr: string;
  detailEn: string;
  detailAr: string;
}

export interface HandoverDeliverable {
  id: string;
  index: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
}

export const WORK_PROOF_METRICS: WorkProofMetric[] = [
  {
    id: "tests",
    value: "183",
    labelEn: "Automated Tests",
    labelAr: "اختبار مؤتمت",
    detailEn: "159 Noorak App (41 suites) + 24 Web",
    detailAr: "159 في تطبيق نورك (41 حزمة) + 24 ويب",
  },
  {
    id: "offline-fts5",
    value: "16,674",
    labelEn: "Offline FTS5 Records",
    labelAr: "سجل محلي ببحث FTS5",
    detailEn: "Sub-50ms local SQLite full-text search",
    detailAr: "بحث محلي عبر SQLite في أقل من 50ms",
  },
  {
    id: "realtime-sync",
    value: "~25ms",
    labelEn: "Real-Time Dispatch",
    labelAr: "زمن المزامنة اللحظية",
    detailEn: "SignalR POS ↔ KDS sync in Mot7km",
    detailAr: "تزامن SignalR بين الكاشير والمطبخ في متحكم",
  },
  {
    id: "surfaces",
    value: "4",
    labelEn: "Production Surfaces",
    labelAr: "منصات إنتاجية",
    detailEn: "Android · iOS · Windows · Next.js Web",
    detailAr: "Android · iOS · Windows · Next.js Web",
  },
];

export const SYSTEM_DESIGN_DECISIONS: SystemDesignDecision[] = [
  {
    id: "clean-arch-vs-mvvm",
    index: "01",
    shortTitleEn: "Clean Architecture vs. MVVM",
    shortTitleAr: "Clean Architecture أم MVVM",
    subtitleEn: "Right-sizing layers without over-engineering",
    subtitleAr: "اختيار عمق الطبقات بواقعية دون تعقيد زائد",
    questionEn: "When does full Clean Architecture pay off, and when is pragmatic MVVM smarter?",
    questionAr: "متى تستحق Clean Architecture الكاملة تكلفتها، ومتى يكون MVVM العملي أذكى وأسرع؟",
    ruleEn:
      "Start with Pragmatic MVVM on simple CRUD/MVP modules; enforce full Clean Architecture the moment a feature owns offline queues, native OS engines, or multi-role business rules.",
    ruleAr:
      "ابدأ بـ MVVM العملي في شاشات الـ CRUD السريعة والـ MVP، والتزم بـ Clean Architecture الكاملة بمجرد دخول Offline Sync أو طبقة Native OS أو قواعد بيزنس متعددة الأدوار.",
    options: [
      {
        id: "mvvm",
        name: "Pragmatic MVVM (UI → Cubit → Repo)",
        tagEn: "Fast Iteration",
        tagAr: "سرعة تنفيذ",
        tone: "teal",
        bestForEn: "MVPs, content/CMS portals, admin panels, and straight CRUD flows.",
        bestForAr: "مشاريع الـ MVP، بوابات المحتوى والـ CMS، ولوحات الإدارة ذات الـ CRUD المباشر.",
        strengthsEn: [
          "Zero UseCase/Entity boilerplate — ships features ~40% faster.",
          "Low onboarding friction while keeping UI cleanly separated from APIs.",
        ],
        strengthsAr: [
          "بدون Boilerplate زائد للـ UseCases — يسرّع التسليم بنسبة ~40%.",
          "سهولة صيانة عالية مع بقاء واجهة المستخدم مفصولة عن استدعاءات الـ API.",
        ],
        watchOutEn: "Turns brittle once business rules span 3+ screens or dual offline/cloud sources.",
        watchOutAr: "يصبح مرهقاً إذا تشاركت قواعد البيزنس بين عدة شاشات أو مصادر محلية وسحابية معاً.",
      },
      {
        id: "clean-arch",
        name: "Full Clean Architecture + Either<Failure, T>",
        tagEn: "Long-Lived Core",
        tagAr: "نواة طويلة العمر",
        tone: "gold",
        bestForEn: "Multi-platform products, offline-first engines, native bridges, and multi-dev teams.",
        bestForAr: "المنتجات متعددة المنصات، أنظمة Offline-First، دمج الـ Native OS، والفرق المتنامية.",
        strengthsEn: [
          "100% framework-free Domain layer — pure Dart unit tests with zero widget pump overhead.",
          "Swap Drift, Hive, REST, or native channels without touching UI or business rules.",
        ],
        strengthsAr: [
          "طبقة Domain نقية 100% بدون اعتماد على UI — اختبارات وحدات سريعة ومضمونة.",
          "تبديل Drift أو الـ API أو الـ Native Channels بدون كسر أي شاشة أو منطق بيزنس.",
        ],
        watchOutEn: "Unnecessary ceremony for throwaway prototypes or simple static screens.",
        watchOutAr: "مبالغ فيها في النماذج الأولية السريعة أو الشاشات البسيطة غير المعقدة.",
      },
    ],
    appliedIn: [
      { id: "noorak", labelEn: "Noorak (16 Clean Features)", labelAr: "نُورَك (16 ميزة معزولة)", href: "/project/noorak" },
      { id: "mot7km", labelEn: "Mot7km POS Ecosystem", labelAr: "منظومة متحكم POS", href: "/project/mot7km" },
    ],
  },
  {
    id: "supabase-vs-custom-backend",
    index: "02",
    shortTitleEn: "Supabase vs. Custom Backend vs. Hybrid",
    shortTitleAr: "Supabase أم Backend مخصص أم الدمج",
    subtitleEn: "Balancing launch speed against complex domain control",
    subtitleAr: "الموازنة بين سرعة الإطلاق والتحكم الكامل في البيزنس",
    questionEn: "When is Supabase enough, when do we build .NET/NestJS, and when does Hybrid win?",
    questionAr: "متى يكفي Supabase، ومتى نبني Backend بـ .NET/NestJS، ومتى يكون الدمج هو الحل الأذكى؟",
    ruleEn:
      "Never hand-code Auth or Media Storage when Postgres RLS solves it in a day—and never cram multi-branch accounting or AI orchestration into edge functions when a custom service owns it cleanly.",
    ruleAr:
      "لا تضيّع وقتك في إعادة بناء Auth وتخزين الملفات طالما Supabase + RLS يحلّها في يوم، وفي المقابل لا تحشر حسابات الفروع أو محركات الـ AI داخل Edge Functions بل اعزلها في Backend مخصص.",
    options: [
      {
        id: "supabase",
        name: "Supabase (Postgres + RLS + Storage)",
        tagEn: "60% Faster Launch",
        tagAr: "إطلاق أسرع 60%",
        tone: "teal",
        bestForEn: "SaaS MVPs, CMS dashboards, feedback portals, and standard CRUD + Auth apps.",
        bestForAr: "إطلاق الـ MVP، لوحات الـ CMS، بوابات التحميل والملاحظات، وتطبيقات الـ Auth والـ CRUD.",
        strengthsEn: [
          "Row-Level Security (RLS) enforces per-user isolation right inside PostgreSQL.",
          "Instant Auth, Storage buckets, and typed SQL without DevOps boilerplate.",
        ],
        strengthsAr: [
          "عزل صارم لبيانات كل مستخدم داخل قاعدة البيانات نفسها عبر Postgres RLS.",
          "تجهيز فوري لـ Auth وStorage بدون بناء بنية خوادم من الصفر.",
        ],
        watchOutEn: "Complex distributed transactions, SignalR hubs, or on-premise policies outgrow pure BaaS.",
        watchOutAr: "لا يناسب المعاملات المحاسبية المعقدة أو الاستضافة الداخلية On-Premise بمفرده.",
      },
      {
        id: "custom-backend",
        name: "Custom Backend (.NET Core / NestJS)",
        tagEn: "Full Control",
        tagAr: "تحكم كامل",
        tone: "slate",
        bestForEn: "Multi-branch POS accounting, inventory locks, 4-tier RBAC, and background workers.",
        bestForAr: "أنظمة الـ POS متعددة الفروع، قفل المخزون، صلاحيات RBAC معقدة، والعمليات الخلفية.",
        strengthsEn: [
          "Complete ownership over domain services, SignalR rooms, caching, and private hosting.",
          "Zero vendor lock-in with predictable latency under heavy transactional load.",
        ],
        strengthsAr: [
          "تحكم مطلق في خدمات البيزنس، قنوات SignalR، الكاش، وخيارات الاستضافة الخاصة.",
          "صفر ارتهان لمزوّد خارجي مع أداء مستقر تحت ضغط المعاملات الكثيفة.",
        ],
        watchOutEn: "Longer initial bootstrap & ongoing infrastructure maintenance cost.",
        watchOutAr: "يتطلب وقت تأسيس أطول ومسؤولية صيانة ومراقبة للسيرفرات.",
      },
      {
        id: "hybrid",
        name: "Hybrid (Supabase Infra + Custom Core)",
        tagEn: "Sweet Spot",
        tagAr: "أفضل توازن",
        tone: "gold",
        bestForEn: "Growing products needing rapid Auth/Storage PLUS specialized AI, billing, or POS logic.",
        bestForAr: "المنتجات المتنامية التي تجمع بين Auth/Storage جاهز ومنطق بيزنس أو AI مخصص.",
        strengthsEn: [
          "Supabase handles commodity Auth, OAuth, and media uploads out of the box.",
          "Dedicated .NET / NestJS / Python API owns sensitive business rules & RAG pipelines.",
        ],
        strengthsAr: [
          "يتولى Supabase المصادقة والملفات والبث البسيط بدون مجهود متكرر.",
          "يتفرغ سيرفر .NET أو NestJS أو Python للبيزنس الحساس وخطوط الـ AI/RAG.",
        ],
        watchOutEn: "Requires shared JWT validation contract & clear boundary ownership.",
        watchOutAr: "يحتاج توحيد التحقق من الـ JWT وتحديد حدود المسؤولية بوضوح بين الخدمتين.",
      },
    ],
    appliedIn: [
      { id: "noorak-web", labelEn: "Noorak Web (Supabase)", labelAr: "بوابة نُورَك (Supabase)", href: "/project/noorak" },
      { id: "client-cms", labelEn: "Client CMS (Supabase RLS)", labelAr: "بوابة CMS (Supabase RLS)", href: "/project/client-portfolio-admin" },
      { id: "mot7km", labelEn: "Mot7km (.NET / NestJS)", labelAr: "متحكم (.NET / NestJS)", href: "/project/mot7km" },
      { id: "studysync", labelEn: "StudySync (Hybrid AI Core)", labelAr: "StudySync (نواة AI هجينة)", href: "/project/studysync" },
    ],
  },
  {
    id: "local-storage-matrix",
    index: "03",
    shortTitleEn: "Drift SQLite vs. Hive vs. SharedPrefs",
    shortTitleAr: "Drift SQLite أم Hive أم SharedPrefs",
    subtitleEn: "Choosing the right on-device persistence engine",
    subtitleAr: "اختيار محرك التخزين المحلي الأنسب لحجم البيانات",
    questionEn: "When do we use SharedPreferences, Hive, or Drift (SQLite + FTS5)—and why combine them?",
    questionAr: "متى نكتفي بـ SharedPreferences، ومتى نختار Hive، ومتى يصبح Drift SQLite أساسياً؟",
    ruleEn:
      "Match storage to query shape: SharedPreferences for flat flags, Hive for fast key-indexed caches, and Drift SQLite whenever you need relations, ACID queues, migrations, or FTS5 search. (Use FlutterSecureStorage for tokens.)",
    ruleAr:
      "اختر التخزين حسب طبيعة الاستعلام: SharedPreferences للإعدادات الخفيفة، Hive لكاش الـ APIs السريع، وDrift SQLite لأي علاقات أو طوابير Offline Sync أو بحث FTS5 (مع FlutterSecureStorage للتوكنز).",
    options: [
      {
        id: "shared-prefs",
        name: "SharedPreferences",
        tagEn: "Key-Value Flags",
        tagAr: "إعدادات خفيفة",
        tone: "slate",
        bestForEn: "Theme mode, locale (AR/EN), onboarding flags, audio & notification toggles.",
        bestForAr: "الثيم، اللغة (AR/EN)، حالة الـ Onboarding، وتفضيلات الإشعارات البسيطة.",
        strengthsEn: [
          "Near-zero footprint and instant startup read with no schema migrations.",
          "Ideal companion beside SQLite so preferences stay decoupled from domain tables.",
        ],
        strengthsAr: [
          "حجم شبه معدوم وقراءة فورية عند تشغيل التطبيق بدون تعقيد Schema.",
          "مكمّل مثالي بجانب SQLite لعزل إعدادات الواجهة عن جداول البيانات.",
        ],
        watchOutEn: "Never store large lists, relational records, or sensitive auth tokens here.",
        watchOutAr: "ممنوع تماماً لتخزين قوائم كبيرة أو سجلات مترابطة أو توكنز حساسة.",
      },
      {
        id: "hive",
        name: "Hive (NoSQL Binary Boxes)",
        tagEn: "Fast Object Cache",
        tagAr: "كاش كائنات سريع",
        tone: "teal",
        bestForEn: "Offline REST response caches, unsaved form drafts, and flat key-indexed models.",
        bestForAr: "كاش استجابات الـ APIs بدون نت، مسودات النماذج، والكائنات غير العلائقية.",
        strengthsEn: [
          "Pure-Dart binary reads/writes with built-in AES-256 box encryption.",
          "No SQL boilerplate for simple offline caching and quick lookups by key.",
        ],
        strengthsAr: [
          "قراءة وكتابة ثنائية فائقة السرعة بـ Dart نقي مع تشفير AES-256 مدمج.",
          "مثالي للكاش السريع بالـ Key بدون كتابة جداول أو استعلامات SQL.",
        ],
        watchOutEn: "No native SQL JOINs, complex filtering, ACID multi-table writes, or FTS5 search.",
        watchOutAr: "لا يدعم العلاقات (JOINs) ولا الاستعلامات المركّبة ولا بحث FTS5 على آلاف السجلات.",
      },
      {
        id: "drift-sqlite",
        name: "Drift (Type-Safe SQLite + FTS5)",
        tagEn: "Offline-First Core",
        tagAr: "محرك Offline-First",
        tone: "gold",
        bestForEn: "10K+ searchable catalogs, POS invoice queues, worship/activity logs, and reactive streams.",
        bestForAr: "مكتبات +10K سجل قابلة للبحث، طوابير فواتير الـ POS، السجلات اليومية، والبث التفاعلي.",
        strengthsEn: [
          "Compile-time checked Dart SQL, ACID transactions, safe migrations, and reactive .watch() streams.",
          "SQLite FTS5 powers sub-50ms full-text Arabic/English search completely offline.",
        ],
        strengthsAr: [
          "استعلامات آمنة وقت الترجمة، معاملات ACID، ترقيات Migrations موثوقة، وتدفقات .watch() حية.",
          "محرك FTS5 يبحث في 16,674 سجل في أقل من 50ms بدون إنترنت تماماً.",
        ],
        watchOutEn: "Requires schema design & code-gen setup—worth every minute for core data.",
        watchOutAr: "يتطلب تصميم Schema وتشغيل build_runner — استثمار مضمون لأي بيانات أساسية.",
      },
    ],
    appliedIn: [
      { id: "noorak", labelEn: "Noorak (Drift + SharedPrefs)", labelAr: "نُورَك (Drift + SharedPrefs)", href: "/project/noorak" },
      { id: "mot7km", labelEn: "Mot7km (Offline Sync Queue)", labelAr: "متحكم (طابور مزامنة محلي)", href: "/project/mot7km" },
    ],
  },
  {
    id: "api-protocols-matrix",
    index: "04",
    shortTitleEn: "REST API vs. WebSockets vs. SSE",
    shortTitleAr: "REST API أم WebSockets أم SSE",
    subtitleEn: "Picking the right transport protocol per workflow",
    subtitleAr: "اختيار بروتوكول الاتصال الأنسب لكل سيناريو",
    questionEn: "Which features belong on RESTful API, when do WebSockets/SignalR shine, and where is SSE cleaner?",
    questionAr: "أي الوظائف تشتغل على REST API، ومتى نحتاج WebSockets / SignalR، ومتى يكون SSE أخف وأذكى؟",
    ruleEn:
      "Default to REST for stateless actions and cacheable reads; upgrade to WebSockets/SignalR only for bi-directional live state, and choose SSE whenever only the server needs to stream updates.",
    ruleAr:
      "اجعل REST هو الأساس للعمليات القياسية والكاش، واستخدم WebSockets/SignalR فقط للتفاعل اللحظي ثنائي الاتجاه، واختَر SSE عندما يكون البث في اتجاه واحد من السيرفر للعميل.",
    options: [
      {
        id: "rest",
        name: "RESTful HTTP API",
        tagEn: "Default Backbone",
        tagAr: "العمود الفقري",
        tone: "slate",
        bestForEn: "Auth, CRUD resources, paginated catalogs, file uploads, and CDN-cacheable reads.",
        bestForAr: "المصادقة، عمليات الـ CRUD، القوائم المقسّمة، رفع الملفات، والقراءات القابلة للكاش.",
        strengthsEn: [
          "Stateless, easy idempotency keys for offline retries, and native HTTP/CDN caching.",
          "Predictable status codes, simple rate-limiting, and universal tooling.",
        ],
        strengthsAr: [
          "Stateless وسهل إعادة المحاولة بـ Idempotency Keys بعد انقطاع النت مع دعم HTTP Cache.",
          "تشخيص أخطاء واضح وحماية Rate-Limiting قياسية وتكامل عالمي.",
        ],
        watchOutEn: "Repeated HTTP polling drains battery and bandwidth for sub-second updates.",
        watchOutAr: "الاعتماد على Polling المتكرر يستنزف البطارية والسيرفر في التحديثات اللحظية.",
      },
      {
        id: "websockets",
        name: "WebSockets / SignalR",
        tagEn: "Bi-Directional Live",
        tagAr: "لحظي ثنائي الاتجاه",
        tone: "gold",
        bestForEn: "Cashier POS ↔ Kitchen Display (KDS), multi-branch dashboards, live delivery tracking, and chat.",
        bestForAr: "كاشير POS ⇄ شاشة المطبخ KDS، لوحات الفروع الحية، التتبع المباشر، والمحادثات.",
        strengthsEn: [
          "Sub-50ms persistent two-way messaging with room/branch groups and automatic reconnect.",
          "Eliminates polling lag so every branch screen stays synchronized in real time.",
        ],
        strengthsAr: [
          "تبادل رسائل ثنائي الاتجاه في أقل من 50ms مع مجموعات لكل فرع وإعادة اتصال تلقائي.",
          "يلغي تأخير التحديث ويضمن تطابق شاشات الكاشير والمطبخ والإدارة لحظياً.",
        ],
        watchOutEn: "Stateful connections need heartbeats, backoff, and sticky/backplane scaling.",
        watchOutAr: "الاتصالات المستمرة تحتاج Heartbeats ومعالجة انقطاع وRedis Backplane عند التوسع.",
      },
      {
        id: "sse",
        name: "SSE (Server-Sent Events)",
        tagEn: "One-Way Stream",
        tagAr: "بث أحادي خفيف",
        tone: "teal",
        bestForEn: "AI LLM token streaming, live deployment/export progress, and real-time alert feeds.",
        bestForAr: "تدفّق ردود الذكاء الاصطناعي Token-by-Token، شريط تقدم العمليات، وتنبيهات حية.",
        strengthsEn: [
          "Runs over standard HTTP/2 with native browser auto-reconnect and lower overhead than WS.",
          "Firewall- and proxy-friendly when the client only needs to listen.",
        ],
        strengthsAr: [
          "يعمل فوق HTTP/2 القياسي بإعادة اتصال مدمجة واستهلاك أقل من WebSockets.",
          "متوافق بسهولة مع الـ Proxies والجدران النارية حين يكون العميل مستقبلاً فقط.",
        ],
        watchOutEn: "Unidirectional only (Server → Client); pair with REST POST for sending prompts.",
        watchOutAr: "أحادي الاتجاه فقط (سيرفر ← عميل)؛ يُدمج مع طلب REST POST لإرسال المدخلات.",
      },
    ],
    appliedIn: [
      { id: "mot7km", labelEn: "Mot7km (REST + SignalR)", labelAr: "متحكم (REST + SignalR)", href: "/project/mot7km" },
      { id: "studysync", labelEn: "StudySync (REST + SSE)", labelAr: "StudySync (REST + SSE)", href: "/project/studysync" },
      { id: "noorak", labelEn: "Noorak Web (REST + Cache)", labelAr: "بوابة نُورَك (REST + Cache)", href: "/project/noorak" },
    ],
  },
  {
    id: "native-vs-flutter",
    index: "05",
    shortTitleEn: "Native OS vs. Flutter Cross-Platform",
    shortTitleAr: "متى Native OS ومتى Flutter",
    subtitleEn: "When to stay in Flutter vs. drop to Kotlin, Swift, or Win32",
    subtitleAr: "متى يكفي Flutter ومتى نحتاج Kotlin أو Swift أو C++",
    questionEn: "Which features belong in Flutter, when must we go Native, and how do Platform Channels bridge both?",
    questionAr: "ما الميزات التي تُبنى بـ Flutter، ومتى يصبح الكود الأصلي Native ضرورة، وكيف نربطهما؟",
    ruleEn:
      "Build 90% of the product in Flutter for visual unity and half the cost—drop to Kotlin, Swift, or Win32/C++ ONLY when OS lifecycle, zero-wake alarms, or raw hardware demands it, bridged via typed Platform Channels.",
    ruleAr:
      "ابنِ 90% من المنتج بـ Flutter لتوحيد التجربة وتقليل التكلفة للنصف، وانزل إلى Kotlin أو Swift أو Win32/C++ فقط عندما يفرض نظام التشغيل ذلك (خلفية مستمرة، شاشة قفل، أو هاردوير مباشر) مع ربطها عبر Platform Channels.",
    options: [
      {
        id: "flutter-shared",
        name: "Flutter Cross-Platform (90% Core)",
        tagEn: "Unified Speed",
        tagAr: "سرعة وتوحيد",
        tone: "teal",
        bestForEn: "Product UI, dashboards, forms, offline Drift/SQLite screens, charts, and responsive Mobile/Desktop views.",
        bestForAr: "واجهات المنتج، لوحات التحكم، النماذج، شاشات Drift Offline، والتصميم المتجاوب لكل المنصات.",
        strengthsEn: [
          "Single codebase ships iOS, Android, and Windows/macOS at 60 FPS with Impeller/Skia.",
          "Cuts build & feature iteration cost by ~50% while sharing the entire Domain layer.",
        ],
        strengthsAr: [
          "كود واحد يبني iOS وAndroid وWindows/macOS بسلاسة 60 FPS عبر محرك Impeller/Skia.",
          "يختصر ~50% من تكلفة التطوير والصيانة مع توحيد كامل طبقة الـ Domain.",
        ],
        watchOutEn: "Cannot survive OS app termination alone or render custom non-activating OS overlay windows.",
        watchOutAr: "لا يضمن العمل بعد قتل النظام للتطبيق، ولا يرسم نوافذ علوية مستقلة بدون خطف تركيز الويندوز.",
      },
      {
        id: "native-os",
        name: "Native OS (Kotlin · Swift · Win32/C++)",
        tagEn: "OS-Level Power",
        tagAr: "قدرات نظام أصلية",
        tone: "gold",
        bestForEn: "Reboot-proof alarms, lock-screen activities, non-activating desktop overlays, and direct USB/thermal printers.",
        bestForAr: "منبهات وأذان لا يتوقف بعد إعادة التشغيل، شاشات قفل، جزيرة Direct2D، وطابعات حرارية مباشرة.",
        strengthsEn: [
          "Runs with zero Flutter Engine warmup (Android AlarmManager, iOS BGAppRefreshTask, Win32 1Hz Direct2D).",
          "Direct access to low-level OS APIs, foreground services, and near-zero idle RAM/CPU.",
        ],
        strengthsAr: [
          "يعمل بدون تشغيل محرك Flutter (AlarmManager وBGAppRefreshTask وجزيرة Direct2D بـ 1Hz).",
          "وصول مباشر لواجهات النظام العميقة والخدمات الخلفية بأقل استهلاك للبطارية والرام.",
        ],
        watchOutEn: "Triples engineering cost if used for ordinary screens—keep native layers surgical and thin.",
        watchOutAr: "يضاعف التكلفة 3 مرات لو استُخدم للشاشات العادية — احصره في القدرات الحرجة فقط.",
      },
      {
        id: "platform-bridge",
        name: "Hybrid Bridge (MethodChannel Sync)",
        tagEn: "Surgical Pattern",
        tagAr: "الدمج الأذكى",
        tone: "slate",
        bestForEn: "Flagship Flutter products needing 1–2 OS superpowers without splitting into three separate teams.",
        bestForAr: "تطبيقات Flutter الرائدة التي تحتاج ميزة أو ميزتين بقدرات Native بدون 3 فرق منفصلة.",
        strengthsEn: [
          "Flutter owns product screens while typed MethodChannels invoke slim Kotlin/Swift/C++ engines.",
          "Bi-directional sync keeps native actions (Lock-Screen 'Prayed ✓', Island Tasbeeh) synced with Drift.",
        ],
        strengthsAr: [
          "Flutter يدير الواجهة بينما MethodChannels منظّمة تشغّل محركات Kotlin/Swift/C++ خفيفة.",
          "مزامنة ثنائية تحفظ تفاعلات شاشة القفل والجزيرة مباشرة داخل قاعدة بيانات Drift.",
        ],
        watchOutEn: "Needs clean channel contracts and graceful fallbacks on platforms without that hardware.",
        watchOutAr: "يتطلب عقود تواصل واضحة وبدائل آمنة (Fallbacks) على المنصات غير الداعمة للميزة.",
      },
    ],
    appliedIn: [
      { id: "noorak", labelEn: "Noorak (Flutter + Kotlin/Swift/Win32)", labelAr: "نُورَك (Flutter + Kotlin/Swift/Win32)", href: "/project/noorak" },
      { id: "mot7km", labelEn: "Mot7km (Flutter + ESC/POS Bridge)", labelAr: "متحكم (Flutter + جسر طابعات POS)", href: "/project/mot7km" },
    ],
  },
];

export const PRODUCTION_CODE_DIFFS: ProductionCodeDiff[] = [
  {
    id: "drift-fts5",
    index: "01",
    titleEn: "Drift SQLite FTS5 vs. Full Table LIKE",
    titleAr: "بحث Drift FTS5 مقابل مسح LIKE الكامل",
    tagEn: "Offline Search · Noorak",
    tagAr: "بحث محلي · نُورَك",
    projectEn: "Noorak Hadith Catalog (16,674 rows)",
    projectAr: "مكتبة أحاديث نُورَك (16,674 حديث)",
    beforeMetricEn: "~420ms full scan",
    beforeMetricAr: "~420ms مسح كامل",
    afterMetricEn: "< 35ms FTS5 match",
    afterMetricAr: "< 35ms عبر FTS5",
    beforeSummaryEn:
      "Scanning 16,674 Arabic rows with LIKE '%query%' blocks the query runner on every keystroke and misses normalized diacritics.",
    beforeSummaryAr:
      "مسح 16,674 صفاً عربياً بـ LIKE يبطّئ البحث مع كل حرف ويفشل في توحيد التشكيل والهمزات.",
    afterSummaryEn:
      "Normalized Arabic tokens indexed in a Drift SQLite FTS5 virtual table deliver instant ranked results completely offline.",
    afterSummaryAr:
      "توحيد النص العربي وفهرسته في جدول افتراضي FTS5 داخل Drift يعيد نتائج فورية ومرتّبة بدون إنترنت.",
    beforeFile: "hadith_dao_naive.dart",
    afterFile: "hadith_catalog_fts5_dao.dart",
    beforeCode: `// ❌ Full table scan on 16,674 rows per keystroke
Future<List<HadithRow>> searchHadith(String raw) {
  return (select(hadiths)
        ..where((t) => t.arabicText.like('%$raw%'))
        ..limit(50))
      .get();
}`,
    afterCode: `// ✅ Sub-35ms normalized FTS5 index query (Noorak)
Future<List<HadithMatch>> searchHadith(String raw) {
  final normalized = ArabicNormalizer.stripTashkeel(raw);
  return customSelect(
    '''
    SELECT h.id, h.book_id, snippet(hadith_fts, 0, '[', ']', '…', 12)
    FROM hadith_fts
    JOIN hadiths h ON h.id = hadith_fts.rowid
    WHERE hadith_fts MATCH ?
    ORDER BY bm25(hadith_fts) LIMIT 40
    ''',
    variables: [Variable.withString('\$normalized*')],
  ).map(HadithMatch.fromRow).get();
}`,
  },
  {
    id: "isolate-sync",
    index: "02",
    titleEn: "Isolate.run Off-Main-Thread Sync",
    titleAr: "نقل المعالجة الثقيلة إلى Isolate.run",
    tagEn: "Zero Jank · Mot7km & Noorak",
    tagAr: "صفر تقطيع · متحكم ونُورَك",
    projectEn: "Large Catalog & JSON Payload Hydration",
    projectAr: "تفكيك بيانات الفروع والمكتبات الضخمة",
    beforeMetricEn: "48ms UI stall (dropped frames)",
    beforeMetricAr: "تجمّد 48ms (سقوط إطارات)",
    afterMetricEn: "0ms UI stall (60 FPS locked)",
    afterMetricAr: "0ms تجمّد (ثبات 60 FPS)",
    beforeSummaryEn:
      "Decoding multi-megabyte JSON catalogs on the root Dart isolate stalls animations and touch gestures past the 16.6ms frame budget.",
    beforeSummaryAr:
      "تفكيك ملفات JSON الضخمة على الـ Main Isolate يجمّد الرسوم والاستجابة للمس فوق حاجز 16.6ms.",
    afterSummaryEn:
      "Offloading deserialization and normalization to Isolate.run keeps the UI thread completely free for silky 60 FPS interaction.",
    afterSummaryAr:
      "نقل التفكيك والتنسيق إلى Isolate.run يبقي خيط الواجهة حراً تماماً لسلاسة 60 إطاراً في الثانية.",
    beforeFile: "catalog_repo_blocking.dart",
    afterFile: "catalog_repo_isolate.dart",
    beforeCode: `// ❌ Blocks UI thread (> 48ms frame drop)
Future<List<MenuItem>> parseBranchCatalog(String rawJson) async {
  final decoded = jsonDecode(rawJson) as List<dynamic>;
  return decoded
      .map((item) => MenuItemModel.fromJson(item).toEntity())
      .toList();
}`,
    afterCode: `// ✅ Zero main-thread jank via background Isolate.run
Future<List<MenuItem>> parseBranchCatalog(String rawJson) {
  return Isolate.run(() {
    final decoded = jsonDecode(rawJson) as List<dynamic>;
    return List<MenuItem>.unmodifiable(
      decoded.map((e) => MenuItemModel.fromJson(e).toEntity()),
    );
  });
}`,
  },
  {
    id: "bloc-buildwhen",
    index: "03",
    titleEn: "Scoped buildWhen & RepaintBoundary",
    titleAr: "عزل إعادة البناء عبر buildWhen وRepaintBoundary",
    tagEn: "60 FPS Rendering · POS & Cockpit",
    tagAr: "ثبات 60 FPS · الكاشير والرئيسية",
    projectEn: "Live 1Hz Timers & High-Frequency POS Cart",
    projectAr: "عدّادات 1Hz الحيّة وسلة الكاشير السريعة",
    beforeMetricEn: "Full screen rebuild every 1s",
    beforeMetricAr: "إعادة بناء الشاشة كل ثانية",
    afterMetricEn: "1 isolated leaf widget repainted",
    afterMetricAr: "تحديث عنصر واحد معزول فقط",
    beforeSummaryEn:
      "Listening to the entire Cubit state on a parent page forces complex lists and charts to repaint on every timer tick or cart change.",
    beforeSummaryAr:
      "الاستماع لكامل حالة الـ Cubit في الشاشة الأم يعيد رسم القوائم والمخططات مع كل ثانية أو تعديل بسيط.",
    afterSummaryEn:
      "Combining BlocSelector/buildWhen with RepaintBoundary isolates repaints to the exact leaf badge or total counter.",
    afterSummaryAr:
      "دمج buildWhen مع RepaintBoundary يحصر الرسم في العداد أو الإجمالي المتغير فقط بدون المساس بباقي الشاشة.",
    beforeFile: "pos_screen_naive.dart",
    afterFile: "pos_total_isolated.dart",
    beforeCode: `// ❌ Rebuilds the whole POS grid on every cart/tick emit
BlocBuilder<PosCubit, PosState>(
  builder: (context, state) => Scaffold(
    body: Column(children: [
      BranchHeader(state.branch),
      MenuGrid(state.items), // rebuilt needlessly!
      TotalBar(state.cartTotal),
    ]),
  ),
)`,
    afterCode: `// ✅ Only TotalBar rebuilds & repaints on cart total change
RepaintBoundary(
  child: BlocBuilder<PosCubit, PosState>(
    buildWhen: (prev, curr) => prev.cartTotal != curr.cartTotal,
    builder: (context, state) => TotalBar(
      total: state.cartTotal,
    ),
  ),
)`,
  },
  {
    id: "offline-queue",
    index: "04",
    titleEn: "Idempotent Offline Outbox Sync",
    titleAr: "طابور المزامنة الآمن بدون تكرار",
    tagEn: "Zero Data Loss · Mot7km POS",
    tagAr: "صفر فقدان بيانات · متحكم",
    projectEn: "Wi-Fi Drop Resilience at Peak Checkout",
    projectAr: "استمرارية الكاشير أثناء انقطاع الإنترنت",
    beforeMetricEn: "Failed checkouts & duplicate bills",
    beforeMetricAr: "فشل فواتير أو تكرارها",
    afterMetricEn: "0% lost orders · exact-once sync",
    afterMetricAr: "0% فقدان · مزامنة دقيقة مرة واحدة",
    beforeSummaryEn:
      "Posting directly to REST fails when branch Wi-Fi drops, or creates duplicate invoices when cashiers tap retry twice.",
    beforeSummaryAr:
      "الإرسال المباشر للـ API يفشل عند انقطاع الشبكة، أو ينشئ فاتورتين مكررتين عند إعادة المحاولة.",
    afterSummaryEn:
      "Writing locally in an ACID transaction with a client UUID idempotency key guarantees instant checkout and duplicate-free cloud sync.",
    afterSummaryAr:
      "الحفظ المحلي داخل معاملة ACID مع مفتاح Idempotency (UUID) يضمن طباعة فورية ومزامنة بلا أي تكرار.",
    beforeFile: "order_submit_fragile.dart",
    afterFile: "offline_outbox_sync.dart",
    beforeCode: `// ❌ Drops order on timeout or duplicates on manual retry
Future<void> submitOrder(OrderDraft draft) async {
  await api.post('/orders', data: draft.toJson());
  printer.printReceipt(draft); // never prints offline!
}`,
    afterCode: `// ✅ Local ACID commit first + idempotent background flush
Future<Either<Failure, OrderReceipt>> submitOrder(OrderDraft draft) async {
  final idempotencyKey = const Uuid().v4();
  final localOrder = await db.transaction(() async {
    final saved = await orderDao.insertLocal(draft, key: idempotencyKey);
    await outboxDao.enqueue(entityId: saved.id, idempotencyKey: idempotencyKey);
    return saved;
  });
  unawaited(syncCoordinator.flushOutbox()); // safe retry with same key
  return Right(localOrder.toReceipt());
}`,
  },
];

export const QA_DISCIPLINE_PILLARS: QaDisciplinePillar[] = [
  {
    id: "automated-qa",
    index: "01",
    metric: "183 Tests",
    titleEn: "Automated Verification & Regression",
    titleAr: "الاختبارات المؤتمتة ومنع التراجعات",
    descEn:
      "Pure domain unit tests, DAO migration checks, and UI/locale integrity suites catch regressions before any build ships.",
    descAr:
      "اختبارات وحدات للـ Domain، فحوصات قواعد البيانات، واختبارات تكامل الواجهة واللغات تمنع الأخطاء قبل النشر.",
    pointsEn: [
      "Noorak App: 159 passing tests across 41 suites (Domain, Drift DAOs, Widgets).",
      "Noorak Web & Portfolio: 24+ automated integrity, route, and performance checks.",
    ],
    pointsAr: [
      "تطبيق نُورَك: 159 اختباراً ناجحاً عبر 41 حزمة (Domain، Drift DAOs، وWidgets).",
      "بوابة نُورَك والبورتفوليو: 24+ اختباراً تلقائياً لتكامل المحتوى والأداء والمسارات.",
    ],
  },
  {
    id: "security-rbac",
    index: "02",
    metric: "RLS + 4-Tier RBAC",
    titleEn: "Defense-in-Depth Security & Privacy",
    titleAr: "أمان متعدد الطبقات وعزل الصلاحيات",
    descEn:
      "Access control is enforced at the database and API core—never trusted solely to client-side UI hiding.",
    descAr:
      "الصلاحيات تُفرض داخل قاعدة البيانات ونواة السيرفر — ولا يُعتمد أبداً على إخفاء الأزرار في الواجهة فقط.",
    pointsEn: [
      "Supabase PostgreSQL Row-Level Security (RLS) on every admin & analytics table.",
      "4-Tier Branch RBAC (Owner / Manager / Cashier / Kitchen) + FlutterSecureStorage tokens.",
    ],
    pointsAr: [
      "سياسات Row-Level Security (RLS) داخل PostgreSQL لكل جدول إدارة وتحليلات.",
      "صلاحيات 4 مستويات للفروع (مالك / مدير / كاشير / مطبخ) مع حفظ التوكنز المشفّر.",
    ],
  },
  {
    id: "release-pipeline",
    index: "03",
    metric: "Split-ABI · SHA-256",
    titleEn: "Predictable CI/CD & Release Packaging",
    titleAr: "خطوط نشر CI/CD وتغليف احترافي للإصدارات",
    descEn:
      "Automated linting, static analysis, checksum-verified artifacts, and slim per-architecture bundles.",
    descAr:
      "فحص تلقائي للكود والأنواع، وبناء حزم خفيفة لكل معمارية مع التحقق بالتوقيع الرقمي SHA-256.",
    pointsEn: [
      "Android Split-ABI builds + Windows Desktop Inno/MSIX installer packaging.",
      "Zero-warning TypeScript, ESLint, Dart analyze, and static SSG build gates.",
    ],
    pointsAr: [
      "حزم Android Split-ABI خفيفة مع حزمة تثبيت أصلية لنظام Windows Desktop.",
      "بوابات جودة صفرية التحذيرات (TypeScript · ESLint · Dart Analyze · SSG Build).",
    ],
  },
  {
    id: "maintainable-code",
    index: "04",
    metric: "≤ 200 Lines / Module",
    titleEn: "Clean Code & Zero-Lock-In Handover",
    titleAr: "كود نظيف وسهل الاستلام بدون تعقيد",
    descEn:
      "Disciplined file boundaries, semantic tokens, and architecture docs so any engineer can own the codebase on day one.",
    descAr:
      "تقسيم ملفات منضبط، توحيد نظام التصميم، وتوثيق معماري يمكّن أي مهندس من استلام المشروع فوراً.",
    pointsEn: [
      "Focused modular components & Either<Failure, T> typed error contracts.",
      "Full AR/EN RTL parity and documented ADRs explaining every key trade-off.",
    ],
    pointsAr: [
      "مكونات معيارية صغيرة مع معالجة أخطاء صريحة عبر Either<Failure, T>.",
      "توافق كامل للعربية والإنجليزية (RTL/LTR) وتوثيق واضح لقرارات التصميم (ADRs).",
    ],
  },
];

export const HANDOVER_DELIVERABLES: HandoverDeliverable[] = [
  {
    id: "clean-repo",
    index: "01",
    titleEn: "Clean Modular Codebase & ADRs",
    titleAr: "كود نظيف ومنظّم مع توثيق القرارات",
    descEn: "Well-structured Git history, environment templates, and architecture docs any developer can onboard to quickly.",
    descAr: "هيكل مشروع منضبط مع ملفات البيئة وتوثيق معماري واضح يسهّل استلام المشروع لأي فريق لاحقاً.",
  },
  {
    id: "verified-qa",
    index: "02",
    titleEn: "Automated Tests & Zero-Warning Builds",
    titleAr: "اختبارات مؤتمتة وبناء خالٍ من التحذيرات",
    descEn: "Critical business rules, offline sync flows, and production builds verified before handover.",
    descAr: "فحص آلي لمنطق البيزنس الأساسي وتدفقات الـ Offline وبناء الإنتاج قبل التسليم النهائي.",
  },
  {
    id: "deployment-ready",
    index: "03",
    titleEn: "Store, Desktop Installer & Cloud Ready",
    titleAr: "جاهز للمتاجر وسطح المكتب والسحابة",
    descEn: "Signed Android/iOS builds, Windows installer packaging, and live Vercel/Supabase/API deployment.",
    descAr: "حزم Android وiOS موقّعة، مثبت Windows جاهز، ونشر فعلي على Vercel أو Supabase أو السيرفر.",
  },
  {
    id: "full-ownership",
    index: "04",
    titleEn: "100% Ownership & Post-Launch Support",
    titleAr: "ملكية كاملة 100% ودعم ما بعد الإطلاق",
    descEn: "All repositories, accounts, and keys live under your organization—with smooth warranty & handover sessions.",
    descAr: "المستودعات والحسابات والمفاتيح بالكامل تحت ملكيتك المباشرة مع جلسة تسليم ودعم مستقر بعد الإطلاق.",
  },
];
