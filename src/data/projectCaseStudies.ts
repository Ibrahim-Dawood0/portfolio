export interface CaseMetric {
  value: string;
  label: string;
  labelAr: string;
  sub?: string;
  subAr?: string;
}

export interface StoryPoint {
  title: string;
  titleAr: string;
  detail: string;
  detailAr: string;
}

export interface StoryChapter {
  step: string;
  id: string;
  tag: string;
  tagAr: string;
  title: string;
  titleAr: string;
  summary: string;
  summaryAr: string;
  visualKind?: "problem-pillars" | "noorak-mobile" | "noorak-desktop" | "noorak-web";
  points: StoryPoint[];
  callout?: {
    label: string;
    labelAr: string;
    value: string;
    valueAr: string;
  };
}

export interface NativePlatformEngine {
  platform: string;
  badge: string;
  stack: string;
  summary: string;
  summaryAr: string;
  bullets: string[];
  bulletsAr: string[];
}

export interface WebEndpointSpec {
  route: string;
  role: string;
  roleAr: string;
  notes: string;
  notesAr: string;
}

export interface QaHighlight {
  metric: string;
  label: string;
  labelAr: string;
  desc: string;
  descAr: string;
}

export interface PrivacyFact {
  label: string;
  labelAr: string;
  value: string;
  valueAr: string;
}

export interface CreditItem {
  title: string;
  titleAr: string;
  source: string;
  url?: string;
}

export interface AdrChallenge {
  num: string;
  title: string;
  titleAr: string;
  problem: string;
  problemAr: string;
  decision: string;
  decisionAr: string;
  impact: string;
  impactAr: string;
}

export interface ProjectCaseStudy {
  projectId: string;
  eyebrow: string;
  eyebrowAr: string;
  verse?: string;
  verseRef?: string;
  waqfNote?: {
    en: string;
    ar: string;
  };
  metrics: CaseMetric[];
  storyChapters: StoryChapter[];
  nativeEngines: NativePlatformEngine[];
  architectureTree: string;
  architecturePillars: {
    label: string;
    labelAr: string;
    detail: string;
    detailAr: string;
  }[];
  webEndpoints: WebEndpointSpec[];
  webRoutesSummary: {
    route: string;
    desc: string;
    descAr: string;
  }[];
  qaHighlights: QaHighlight[];
  privacyFacts: PrivacyFact[];
  credits: CreditItem[];
  adrChallenges: AdrChallenge[];
}

export const projectCaseStudies: Record<string, ProjectCaseStudy> = {
  noorak: {
    projectId: "noorak",
    eyebrow: "FLAGSHIP CROSS-PLATFORM ECOSYSTEM · APP + DESKTOP + WEB",
    eyebrowAr: "منظومة متكاملة متعددة المنصات · موبايل + سطح مكتب + ويب",
    verse: "﴿ رَبَّنَا أَتْمِمْ لَنَا نُورَنَا وَاغْفِرْ لَنَا إِنَّكَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ ﴾",
    verseRef: "سورة التحريم: 8",
    waqfNote: {
      en: "100% Free & Ad-Free Waqf Project — Zero trackers, local-first storage, open source.",
      ar: "صدقة جارية مفتوحة المصدر — مجاني بالكامل، بلا إعلانات ولا تتبع، وبياناتك محفوظة محلياً على جهازك.",
    },
    metrics: [
      {
        value: "3 OS + Web",
        label: "Android · iOS · Windows Beta",
        labelAr: "Android · iOS · Windows Beta",
        sub: "Mobile v1.1.0 · Win v0.1.0-beta.1",
        subAr: "موبايل v1.1.0 · ويندوز v0.1.0-beta.1",
      },
      {
        value: "16,674",
        label: "Offline Hadiths (FTS5)",
        labelAr: "حديث نبوي محلي (FTS5)",
        sub: "Dual Drift SQLite DBs (<50ms)",
        subAr: "قاعدتا Drift SQLite (<50ms)",
      },
      {
        value: "159 + 24",
        label: "Automated Tests Passing",
        labelAr: "اختبار آلي ناجح",
        sub: "41 App Suites · 24 Web i18n",
        subAr: "41 حزمة للتطبيق · 24 للويب",
      },
      {
        value: "0 Ads",
        label: "Absolute Privacy · Waqf",
        labelAr: "صفر إعلانات أو تتبع",
        sub: "100% Local Worship Data",
        subAr: "حفظ محلي 100% للعبادات",
      },
    ],
    storyChapters: [
      {
        step: "01",
        id: "vision",
        tag: "The Problem & Vision",
        tagAr: "المشكلة ولماذا وُجد نُورَك",
        title: "Solving Broken Alarms, Ad Clutter & Disconnected Worship",
        titleAr: "علاج توقف الأذان، زحام الإعلانات، وغياب المتابعة اليومية",
        summary:
          "Traditional prayer apps frequently fail silently under OS battery killers, distract users with intrusive ads, and separate prayer times from daily Azkar, Quran Wird, and habit tracking.",
        summaryAr:
          "صُمّم نُورَك ليحل أبرز 3 مشكلات في تطبيقات المواقيت التقليدية: توقف الأذان في الخلفية، تشتّت الواجهات وكثرة الإعلانات، وغياب الربط العملي بين الصلاة والوِرد والأذكار.",
        visualKind: "problem-pillars",
        points: [
          {
            title: "Boundless Reliability",
            titleAr: "اعتمادية بلا حدود",
            detail:
              "Astronomical calculation and self-replenishing alarms live inside native OS layers (Kotlin, Swift, Windows) so Adhan fires even if the app is closed for weeks.",
            detailAr:
              "حساب فلكي وتجديد ذاتي للمواعيد داخل الطبقة الأصلية (Android Kotlin و iOS Swift و Windows) دون الحاجة لفتح التطبيق.",
          },
          {
            title: "Calm Adaptive Presence",
            titleAr: "تجربة هادئة متكيفة",
            detail:
              "Designed with the Celestial Sanctuary visual language across Mobile, Tablet, and Desktop (3 Devices × 5 Tiers) with zero ads or visual noise.",
            detailAr:
              "معمارية استجابة ثلاثية الأجهزة × خمس درجات بلغة Celestial Sanctuary، وبصفر إعلانات أو تشتيت بصري.",
          },
          {
            title: "Absolute Local Privacy",
            titleAr: "خصوصية مطلقة (وقف خيري)",
            detail:
              "All prayers, streaks, bookmarks, and preferences live strictly in local Drift SQLite & SharedPreferences—internet is only optional for nearby mosques.",
            detailAr:
              "جميع بيانات العبادة والتفضيلات تُحفظ محلياً على جهازك فقط، ولا يُستخدم الإنترنت إلا اختيارياً لخريطة المساجد القريبة.",
          },
        ],
        callout: {
          label: "Design Philosophy",
          labelAr: "فلسفة المنتج",
          value: "Celestial Sanctuary · Zero Ads · Offline-First",
          valueAr: "Celestial Sanctuary · بلا إعلانات · يعمل بدون إنترنت أولاً",
        },
      },
      {
        step: "02",
        id: "daily-worship",
        tag: "Mobile & Tablet Experience",
        tagAr: "تجربة العبادة اليومية (موبايل وتابلت)",
        title: "Connected Prayer, Smart Post-Adhan Check-In & Sacred Library",
        titleAr: "ربط حي بين مواقيت الصلاة، متابعة ما بعد الأذان، والمكتبة الشرعية",
        summary:
          "Every daily act of worship connects inside one calm flow—from time-aware atmospheric cards and interactive Qibla to Post-Prayer Check-Ins directly from the notification shade.",
        summaryAr:
          "كل عبادة يومية تتصل بسلاسة في مسار هادئ واحد: من البطاقة الجوية المتكيفة بالزمن وحتى تسجيل صلاتك مباشرة من الإشعار دون فتح التطبيق.",
        visualKind: "noorak-mobile",
        points: [
          {
            title: "Smart Post-Prayer Check-In",
            titleAr: "متابعة الصلاة بعد الأذان",
            detail:
              "Gentle follow-up after 15–60 min (or custom 5–120 min) with instant 'Prayed ✓' (idempotent DB log) and 'Remind me later' actions—auto-muted if already logged.",
            detailAr:
              "إشعار لطيف بعد الأذان (15–60 د أو مدة مخصصة 5–120 د) بزر «صلّيت ✓» للتسجيل الفوري أو «ذكّرني لاحقاً» مع الكتم التلقائي عند التسجيل المسبق.",
          },
          {
            title: "Uthmani Mushaf, 16,674 Hadiths & Azkar",
            titleAr: "المصحف العثماني، 16,674 حديثاً، والأذكار",
            detail:
              "114-Surah Quran with daily Wird & Khatma progress, standalone Drift FTS5 Hadith catalog, time-classified Azkar (waking/morning/evening/sleep), and Free/Wird Tasbeeh.",
            detailAr:
              "قراءة المصحف بالرسم العثماني مع الوِرد ونسبة الختمة، ومكتبة 16,674 حديثاً ببحث فوري، وأذكار مصنفة حسب الوقت وسبحة بوضعي الحر والوِرد.",
          },
          {
            title: "Worship Dashboard, Hijri (±4d), Seasons & Mosques",
            titleAr: "لوحة العبادات، التقويم الهجري (±4 أيام)، والمواسم",
            detail:
              "7-day streaks, ±4 day moonsighting calibration, Ramadan Imsakiyah, Eid Takbeerat, live Qibla compass, and optional OpenStreetMap nearby mosque finder.",
            detailAr:
              "متابعة الصلوات الخمس وسلاسل الالتزام، تعديل تحرّي الهلال (±4 أيام)، وضع رمضان وتكبيرات العيد، بوصلة القبلة، وخريطة المساجد القريبة.",
          },
        ],
        callout: {
          label: "Sacred Text Fidelity",
          labelAr: "حفظ النصوص الشرعية",
          value: "Quran, Azkar, Duas & Salawat always remain in authentic Arabic across all UI languages",
          valueAr: "تبقى الآيات والأذكار والأدعية وصيغ الصلاة على النبي ﷺ بنصها العربي الأصيل في كل اللغات",
        },
      },
      {
        step: "03",
        id: "desktop-island",
        tag: "Windows Desktop · v0.1.0-beta.1",
        tagAr: "تجربة Windows والجزيرة التفاعلية (Beta)",
        title: "Hero Cockpit (5:7) & Native Win32/Direct2D Sanctuary Deck v3",
        titleAr: "لوحة سطح المكتب Hero Cockpit والجزيرة التفاعلية Direct2D",
        summary:
          "Built specifically for desktop focus: a 5:7 Hero Cockpit with HeroDayArc paired with a pixel-crisp Win32/Direct2D floating Dynamic Island that never steals keyboard focus or drains CPU.",
        summaryAr:
          "إصدار سطح مكتب مستقل (`v0.1.0-beta.1`) يجمع بين لوحة Hero Cockpit (5:7) ومسار HeroDayArc ونافذة Win32/Direct2D علوية لا تخطف التركيز وبصفر استنزاف للموارد.",
        visualKind: "noorak-desktop",
        points: [
          {
            title: "3 Purposeful Island Modes",
            titleAr: "3 وضعيات مقصودة للجزيرة التفاعلية",
            detail:
              "Always Open Deck (hands-free reading with 1-click collapse), Slim Countdown Pill (prayer + 12h time + tnum HH:MM:SS + auto-open for Azkar), and Mini Rub el-Hizb Orb.",
            detailAr:
              "الوضع المفتوح للقراءة الحرة، شريط العدّاد المدمج (`HH:MM:SS` مع فتح تلقائي أثناء الأذكار)، وأيقونة ربع الحزب المصغّرة (`۞`).",
          },
          {
            title: "Contextual Stream Without TabBar Clutter",
            titleAr: "بث سياقي ذكي بدون شريط تبويبات مزدحم",
            detail:
              "Auto-flows from active Azkar → Daily Quran Wird & Hadith → Quick Tasbeeh with mouse-wheel paging, Amiri font, and global hotkeys (Ctrl+Alt+N / Ctrl+Alt+S).",
            detailAr:
              "ينتقل تلقائياً من أذكار الفترة حتى إتمامها ← الوِرد والحديث ← السبحة السريعة مع خط Amiri واختصارات `Ctrl+Alt+N` و `Ctrl+Alt+S`.",
          },
          {
            title: "True Optical Center Navigation & System Tray",
            titleAr: "شريط علوي متمركز بصرياً وصينية النظام",
            detail:
              "SanctuaryTopNavBar v2 with Ctrl+1..5 shortcuts, unified window controls, TickerMode freeze on tray minimize, and optional launch at Windows startup.",
            detailAr:
              "شريط `SanctuaryTopNavBar v2` باختصارات `Ctrl+1..5`، أزرار نافذة موحدة، إيقاف Tickers عند التصغير للـ Tray، وتشغيل اختياري مع بدء Windows.",
          },
        ],
        callout: {
          label: "Zero Idle Overhead",
          labelAr: "كفاءة الموارد على Windows",
          value: "1Hz C++ Native Timer · Zero MethodChannel Polling · Sleep/Fullscreen Auto-Freeze",
          valueAr: "عداد 1Hz محلي في C++ · بدون استدعاءات Flutter كل ثانية · تجميد تلقائي عند القفل أو ملء الشاشة",
        },
      },
      {
        step: "04",
        id: "web-portal",
        tag: "Official Portal · noorak.vercel.app",
        tagAr: "البوابة الرسمية والتوزيع الذكي",
        title: "Auto-Matched Release Router, Knowledge Hubs & Maintainer CMS",
        titleAr: "توجيه تحميل ذكي حسب الجهاز، محاور معرفية، ولوحة إدارة Supabase",
        summary:
          "A bilingual (AR default / EN) Next.js 16.4.6 + Supabase portal engineered to detect visitor hardware instantly, serve verified releases, and rank cleanly across Google & AI engines.",
        summaryAr:
          "بوابة رسمية ثنائية اللغة (`Next.js 16.4.6 + Supabase`) تتعرف تلقائياً على جهاز الزائر لتسليمه النسخة الأنسب مع توثيق SHA-256، محاور معرفية، ولوحة مشرفين.",
        visualKind: "noorak-web",
        points: [
          {
            title: "Smart OS & CPU ABI Release Router",
            titleAr: "بوابة تحميل ذكية (Android ABI + Windows Beta)",
            detail:
              "Windows visitors see v0.1.0-beta.1 + Android QR code; Android visitors route straight to their lightest ABI APK (arm64-v8a / armeabi-v7a / x86_64) with SHA-256.",
            detailAr:
              "زوار Windows يظهر لهم إصدار سطح المكتب مع QR للهاتف، وزوار Android يُوجَّهون فوراً لأخف حزمة APK مطابقة للمعالج ببصمة SHA-256.",
          },
          {
            title: "Interactive Dual Hero & 7-World Scroll Tour",
            titleAr: "معاينة مزدوجة تفاعلية وجولة 7 عوالم",
            detail:
              "Alternating Mobile + Windows Hero preview, 16-feature interactive catalog, 3 dedicated SEO/GEO knowledge hubs, and OEM/Windows permission guides.",
            detailAr:
              "معاينة حية للموبايل و Windows، دليل المميزات الـ 16، 3 محاور معرفية لـ SEO/GEO، ودليل ضبط الأذونات لهواتف Android و Windows.",
          },
          {
            title: "Maintainer Console & Zero-PII Feedback Pipeline",
            titleAr: "لوحة المشرفين (/admin) واستقبال البلاغات",
            detail:
              "Supabase Postgres + Auth dashboard managing releases, download counts, banners, and honeypot/idempotency-protected feedback with GitHub Issues fallback.",
            detailAr:
              "لوحة `/admin` لإدارة الإصدارات والتنزيلات والإعلانات الشريطية مع استقبال ملاحظات محمي بـ honeypot و idempotency_key.",
          },
        ],
        callout: {
          label: "AI & Search Discovery",
          labelAr: "تهيئة محركات البحث والذكاء الاصطناعي",
          value: "llms.txt (25 Markdown Links) · Bilingual JSON-LD · Arabic Cairo OpenGraph",
          valueAr: "ملف llms.txt (25 رابطاً) · بيانات JSON-LD ثنائية اللغة · صور OpenGraph بخط Cairo",
        },
      },
    ],
    nativeEngines: [
      {
        platform: "Android",
        badge: "v1.1.0 · Production",
        stack: "Kotlin · adhan2:0.0.7 · AlarmManager · ForegroundService",
        summary:
          "Self-sustaining 14-day native astronomical calendar with full lockscreen Sanctuary UI and zero tracker dependency.",
        summaryAr:
          "محرك فلكي ذاتي التجدد في الطبقة الأصلية يحسب 14 يوماً قادمة مع شاشة قفل أصلية كاملة ومستقبلات مستقلة للأذكار والمتابعة.",
        bullets: [
          "NativeCalendarCache.kt + NativeHijriHelper.kt computing 14-day rolling schedules via adhan2:0.0.7",
          "Daily 03:15 AM auto-replenish (AlarmReplenishReceiver + JobService + NativeBootReceiver)",
          "Full lockscreen Adhan (SanctuaryLockActivity + AdhanForegroundService) & PostPrayerCheckinReceiver",
        ],
        bulletsAr: [
          "حساب 14 يوماً قادمة محلياً عبر `NativeCalendarCache.kt` ومكتبة `com.batoulapps.adhan:adhan2:0.0.7`",
          "تجديد يومي تلقائي الساعة 03:15 ص عبر `AlarmReplenishReceiver` و `JobService` و `NativeBootReceiver`",
          "شاشة قفل أصلية كاملة (`SanctuaryLockActivity` + `AdhanForegroundService`) ومستقبلات متابعة الصلاة والأذكار",
        ],
      },
      {
        platform: "iOS",
        badge: "Native Swift Engine",
        stack: "Swift · BGAppRefreshTask · UNUserNotificationCenter · ZadNotificationUI",
        summary:
          "Rolling scheduler calibrated cleanly inside Apple's 64-notification budget with native UI extension and background refresh.",
        summaryAr:
          "حاسبة فلكية ومجدول متدحرج مكتوب بـ Swift يحترم حد Apple (64 إشعاراً) مع امتداد واجهة وتجديد تلقائي بالخلفية.",
        bullets: [
          "IosPrayerCalculator.swift + IosAlarmScheduler.swift & IosPeriodicRemindersScheduler.swift",
          "Strict 64-notification rolling slot allocation paired with BGAppRefreshTask in AppDelegate.swift",
          "Custom notification UI extension (ZadNotificationUI) & NativeSanctuarySheet.swift",
        ],
        bulletsAr: [
          "حاسبة ومجدول أصلي بـ Swift (`IosPrayerCalculator.swift` و `IosAlarmScheduler.swift`)",
          "إدارة ذكية لحد Apple (`64` إشعاراً) مع تجديد تلقائي في الخلفية عبر `BGAppRefreshTask`",
          "امتداد واجهة مخصص (`ZadNotificationUI`) وبطاقة `NativeSanctuarySheet.swift`",
        ],
      },
      {
        platform: "Windows Desktop",
        badge: "v0.1.0-beta.1 · Win32 / Direct2D",
        stack: "C++ Win32 · Direct2D & DirectWrite · WindowsAlarmRuntime",
        summary:
          "Pixel-exact layered transparency island paired with local audio runtime, Toast notifications, and zero idle CPU drain.",
        summaryAr:
          "جزيرة تفاعلية بشفافية بيكسل دقيقة عبر Direct2D/DirectWrite بجانب محرك مؤقتات وصوت محلي وإشعارات Windows Toast.",
        bullets: [
          "WS_EX_LAYERED | WS_EX_TOPMOST | WS_EX_NOACTIVATE rendered via UpdateLayeredWindow & cached DIBs",
          "1Hz local C++ countdown + WTSRegisterSessionNotification freeze on lock, sleep, or fullscreen apps",
          "Two-way MethodChannel bridge (`com.ibrahimnasser.noorak/windows_island`) + NativeSyncCoordinator",
        ],
        bulletsAr: [
          "نافذة `WS_EX_LAYERED | WS_EX_NOACTIVATE` برسم `Direct2D/DirectWrite` وفرش مخزّنة مؤقتاً بدون خطف التركيز",
          "عداد `1Hz` محلي بـ C++ مع تجميد فوري للمؤقتات عند قفل الشاشة أو السكون (`WTSRegisterSessionNotification`)",
          "جسر ثنائي الاتجاه مع Flutter (`com.ibrahimnasser.noorak/windows_island`) ومزامنة فورية مع Drift",
        ],
      },
    ],
    architectureTree: `lib/
├── core/
│   ├── database/      # AppDatabase + HadithCatalogDatabase (FTS5) + DAOs + Migrator
│   ├── di/            # GetIt Dependency Injection Container
│   ├── responsive/    # 3 Devices (Mobile/Tablet/Desktop) × 5 Tiers (sm..xxl)
│   ├── services/      # native/ (Android & iOS Bridge) + windows/ (Shell & Island Binder)
│   ├── theme/         # Celestial Sanctuary Tokens (Zero isDark conditionals)
│   └── widgets/       # MorphingNavBar · SanctuaryNavRail · SanctuaryTopNavBar v2
└── features/          # 16 Isolated Clean Architecture + Cubit Modules
    ├── home/          # KaabaHeroCard · Hero Cockpit (5:7) · HeroDayArc
    ├── notifications/ # Unified Android/iOS/Windows Scheduler + Permissions Checklist
    ├── quran/         # 114-Surah Uthmani Mushaf · Bookmarks · DailyWirdCubit
    ├── hadith/        # 16,674 Indexed Hadiths · Standalone Drift FTS5 Search
    ├── azkar/         # Time-Aware Azkar · Bi-Directional Lockscreen/Island Sync
    └── worship_stats/ # 7-Day Ledger · Streaks · Hijri (±4d) · Qibla · OSM Mosques`,
    architecturePillars: [
      {
        label: "Clean Architecture + MVVM",
        labelAr: "معمارية نظيفة + MVVM (BLoC/Cubit)",
        detail: "16 isolated feature slices with domain/data/presentation separation, GetIt DI, and Either<Failure, T>.",
        detailAr: "16 ميزة معزولة بفصل صارم للطبقات، حقن اعتماديات GetIt، ومعالجة أخطاء حتمية عبر Either<Failure, T>.",
      },
      {
        label: "3 × 5 Adaptive Matrix & Zero-isDark",
        labelAr: "مصفوفة 3×5 ومنع شروط isDark",
        detail: "Dedicated Mobile (<600dp), Tablet (600–1023dp), and Desktop (>=1024dp) layouts across sm..xxl with pure ThemeExtension tokens.",
        detailAr: "تخطيطات مخصصة للموبايل والتابلت وسطح المكتب عبر 5 درجات، مع استخلاص كل الألوان من ThemeTokens بدون أي شرط isDark.",
      },
      {
        label: "Dual Drift SQLite + FTS5",
        labelAr: "قاعدتا Drift SQLite وبحث FTS5",
        detail: "AppDatabase (Azkar, Duas, Quran, Tasbeeh, WorshipStats) isolated from HadithCatalogDatabase (16,674 narrations).",
        detailAr: "فصل قاعدة بيانات العبادات اليومية عن قاعدة الحديث الشريف (16,674 حديثاً) لتحقيق استعلامات فورية محلياً.",
      },
      {
        label: "Strict 200-Line Module Cap",
        labelAr: "انضباط جودة الكود (≤ 200 سطر)",
        detail: "Enforced file-length cap, zero silent exception swallowing, and full AR/EN parity verified in CI.",
        detailAr: "حد أقصى 200 سطر للملف البرمجي، منع ابتلاع الأخطاء الصامت، وتطابق كامل لملفات الترجمة العربية والإنجليزية.",
      },
    ],
    webEndpoints: [
      {
        route: "GET /api/download",
        role: "Smart Release Router",
        roleAr: "توجيه تحميل ذكي (302)",
        notes: "Matches Android CPU ABI (arm64-v8a / armeabi-v7a / x86_64 / universal) or Windows Beta (?platform=windows) with X-Robots-Tag: noindex & zero IP/cookie storage.",
        notesAr: "توجيه فوري لأخف حزمة APK حسب معمارية المعالج أو إصدار Windows Beta بدون حفظ IP أو Cookies.",
      },
      {
        route: "POST /api/feedback",
        role: "Zero-Spam Feedback API",
        roleAr: "استقبال البلاغات والمقترحات",
        notes: "Protected with honeypot + idempotency_key persisted in Supabase Postgres with automatic GitHub Issues fallback.",
        notesAr: "محمي بـ honeypot و idempotency_key ويُخزّن في Supabase مع بديل تلقائي عبر GitHub Issues.",
      },
      {
        route: "GET /llms.txt",
        role: "AI / GEO Discovery Charter",
        roleAr: "دليل محركات الذكاء الاصطناعي",
        notes: "llmstxt.org-compliant Markdown index linking 25 verified bilingual pages & knowledge hubs.",
        notesAr: "ملف Markdown قياسي متوافق مع llmstxt.org يربط 25 صفحة ومحور معرفي لنُورَك.",
      },
      {
        route: "GET /.well-known/*",
        role: "Deep-Link Verification",
        roleAr: "تحقق الروابط العميقة",
        notes: "Serves assetlinks.json (Android) and apple-app-site-association (iOS) alongside bilingual /sitemap.xml & /robots.txt.",
        notesAr: "ملفات assetlinks.json و apple-app-site-association بجانب خريطة الموقع الثنائية اللغة وحجب /admin.",
      },
    ],
    webRoutesSummary: [
      {
        route: "/ & /en",
        desc: "Dual Mobile+Windows Hero, 7-World Scroll Tour, OEM+Win Reliability & Smart Download",
        descAr: "الهيرو المزدوج، جولة 7 عوالم بالتمرير، موثوقية الأذان، وبوابة التحميل المزدوجة",
      },
      {
        route: "/features",
        desc: "Filterable guide to all 16 capabilities including Windows Sanctuary Deck v3",
        descAr: "الدليل التفاعلي للمميزات الـ 16 بما فيها نسخة Windows والجزيرة التفاعلية",
      },
      {
        route: "/prayer-times-adhan · /hadith-prophetic-sunnah · /quran-islamic-tools",
        desc: "3 Dedicated SEO/GEO knowledge hubs covering Adhan, 16,674 Hadiths & Mushaf",
        descAr: "3 محاور معرفية متخصصة لمواقيت الصلاة والأحاديث والمصحف العثماني",
      },
      {
        route: "/guide · /about · /privacy · /admin",
        desc: "Android/Windows permission guide, Waqf mission, unified privacy charter & Supabase console",
        descAr: "دليل ضبط الأذونات، رسالة الوقف، سياسة الخصوصية الموحّدة، ولوحة تحكم المشرفين",
      },
    ],
    qaHighlights: [
      {
        metric: "159",
        label: "App Unit & Widget Tests (41 Suites)",
        labelAr: "اختبار وحدة وواجهة للتطبيق (41 حزمة)",
        desc: "Covers prayer math, Post-Prayer Check-In, Drift migrations, native sync, Windows Island modes, HeroDayArc & 1.25x font scaling across sm..xxl.",
        descAr: "يغطي الحساب الفلكي، متابعة الصلاة، ترحيل Drift، المزامنة الأصلية، وضعيات الجزيرة التفاعلية، واختبارات AR/EN وتكبير الخطوط 1.25x.",
      },
      {
        metric: "24",
        label: "Web Localization & ASO Tests",
        labelAr: "اختبار تعريب وحدود ASO للبوابة",
        desc: "Validates 100% ar/en key symmetry, Play/App Store ASO length caps, and locale routing integrity.",
        descAr: "يتحقق من تطابق مفاتيح الترجمة العربية والإنجليزية بنسبة 100% وحدود المتاجر وتوجيه اللغات.",
      },
      {
        metric: "CSP + RLS",
        label: "Hardened Security & Headers",
        labelAr: "رؤوس أمان وسياسات RLS صارمة",
        desc: "Strict CSP, COOP, XFO, HSTS headers on Vercel plus Supabase Row-Level Security isolating /admin mutations.",
        descAr: "رؤوس أمان CSP و COOP و XFO و HSTS على البوابة مع سياسات Row-Level Security في Supabase.",
      },
    ],
    privacyFacts: [
      {
        label: "Application ID",
        labelAr: "معرّف التطبيق",
        value: "com.ibrahimnasser.noorak",
        valueAr: "com.ibrahimnasser.noorak",
      },
      {
        label: "Android Permission Discipline",
        labelAr: "انضباط صلاحيات Android",
        value: "SCHEDULE_EXACT_ALARM + FULL_SCREEN_INTENT (Excludes restricted USE_EXACT_ALARM & battery bypass)",
        valueAr: "يستخدم SCHEDULE_EXACT_ALARM و FULL_SCREEN_INTENT مع استبعاد الأذونات المقيدة (USE_EXACT_ALARM)",
      },
      {
        label: "Release Signing Hygiene",
        labelAr: "أمان توقيع الإصدارات",
        value: "Local android/key.properties & *.jks strictly git-ignored from source repository",
        valueAr: "استبعاد مفاتيح التوقيع (*.jks و key.properties) تماماً من المستودع البرمجي",
      },
      {
        label: "Zero-Tracker Charter",
        labelAr: "ميثاق الخصوصية الموحّد",
        value: "noorak.vercel.app/privacy mirrors in-app policy: zero analytics SDKs, zero ads, zero PII cookies",
        valueAr: "سياسة الخصوصية في الموقع متطابقة مع التطبيق: بلا SDKs تتبع، بلا إعلانات، وبلا Cookies تتبع",
      },
    ],
    credits: [
      {
        title: "Adhan Audio (Makkah, Abdelbaset, Alafasy)",
        titleAr: "تسجيلات الأذان (مكة، عبد الباسط، العفاسي)",
        source: "islamweb.net (Bundled offline)",
        url: "https://www.islamweb.net",
      },
      {
        title: "Eid Takbeerat (Sheikh Ali Mullah — Grand Mosque)",
        titleAr: "تكبيرات العيد (الحرم المكي — الشيخ علي ملا)",
        source: "Archive.org (EidTakbirBySheikhAliMullah)",
        url: "https://archive.org/details/EidTakbirBySheikhAliMullah",
      },
      {
        title: "Salawat & Pre-Adhan Alerts",
        titleAr: "تنبيه الصلاة على النبي ﷺ ونداء ما قبل الأذان",
        source: "ZEDGE (Ahmed_AbdElnaser & 3mrmokhtar) + Edge Neural + local chime",
      },
    ],
    adrChallenges: [
      {
        num: "ADR-01",
        title: "Autonomous Offline Adhan Across Android OEMs & iOS 64-Slot Limits",
        titleAr: "موثوقية الأذان بدون إنترنت عبر قيود بطاريات Android وحد إشعارات iOS",
        problem:
          "Mobile OS background restrictions kill Dart isolates and limit local notifications (64 slots on iOS), causing missed Fajr alarms when users don't reopen the app.",
        problemAr:
          "أنظمة تشغيل الهواتف تُنهي عمليات الخلفية وتفرض حدوداً صارمة (64 إشعاراً على iOS)، مما يتسبب في فوات أذان الفجر عند عدم فتح التطبيق لأيام.",
        decision:
          "Moved astronomical calculation directly into Kotlin (`adhan2` 14-day cache + 03:15 AM JobService replenish + `SanctuaryLockActivity`) and Swift (`IosPrayerCalculator` + `BGAppRefreshTask`), unified via `NativeSyncCoordinator`.",
        decisionAr:
          "نقل الحساب الفلكي للطبقة الأصلية في Kotlin (`adhan2` لكاش 14 يوماً وتجديد 03:15 ص وشاشة قفل أصلية) و Swift (`IosPrayerCalculator` + `BGAppRefreshTask`) مع جسر مزامنة فوري.",
        impact:
          "Zero missed alarms across locked devices and multi-week offline usage without requesting restricted battery-exemption permissions.",
        impactAr:
          "اعتمادية كاملة للأذان ومتابعة الصلاة لأسابيع بدون فتح التطبيق ودون استخدام أذونات مقيدة في المتجر.",
      },
      {
        num: "ADR-02",
        title: "Zero-Overhead Focus-Free Windows Dynamic Island (Sanctuary Deck v3)",
        titleAr: "بناء جزيرة تفاعلية على Windows بلا خطف للتركيز وبصفر استهلاك CPU",
        problem:
          "Rendering a floating Flutter window on Windows steals focus during typing/gaming and polling countdown strings every second over MethodChannel wastes CPU & memory.",
        problemAr:
          "إنشاء نافذة Flutter عائمة ثانية على Windows يخطف مؤشر الكتابة ويستهلك موارد عالية عند إرسال عدّاد الثواني عبر MethodChannel كل ثانية.",
        decision:
          "Built a pure Win32/Direct2D/DirectWrite layered window (`WS_EX_LAYERED | WS_EX_NOACTIVATE`) with cached brushes, a local 1Hz C++ countdown timer, and `WTSRegisterSessionNotification` sleep/fullscreen freeze.",
        decisionAr:
          "بناء نافذة Win32 أصلية برسم Direct2D/DirectWrite (`WS_EX_NOACTIVATE`) مع تخزين مؤقت للفرش وعدّاد `1Hz` محلي في C++ وتجميد تلقائي عند القفل أو ملء الشاشة.",
        impact:
          "Pixel-crisp Amiri Arabic typography floating peacefully over work windows with ~0% idle overhead and instant `Ctrl+Alt+N` / `Ctrl+Alt+S` ergonomics.",
        impactAr:
          "حضور بصري نقي بخط Amiri فوق نوافذ العمل دون خطف التركيز وبمعدل استهلاك موارد شبه صفري.",
      },
      {
        num: "ADR-03",
        title: "Sub-50ms Offline Bilingual Search Over 16,674 Hadiths & Zero-Friction APK Delivery",
        titleAr: "بحث فوري في 16,674 حديثاً وتوزيع إصدارات خفيف حسب معمارية المعالج",
        problem:
          "Scanning 16,674 Hadiths linearly freezes UI threads on mid-range phones, while shipping a single bloated universal APK doubles download size for users on limited mobile data.",
        problemAr:
          "البحث الخطي في 16,674 حديثاً يبطّئ الهواتف المتوسطة، وتوزيع حزمة APK موحدة كبيرة يضاعف حجم التحميل للمستخدمين.",
        decision:
          "Isolated `HadithCatalogDatabase` using Drift SQLite FTS5 virtual indexes for sub-50ms offline lookup, and built `GET /api/download` on Next.js 16.4 to route visitors straight to their exact CPU ABI APK or Windows Beta with SHA-256 verification.",
        decisionAr:
          "عزل قاعدة `HadithCatalogDatabase` بفهارس SQLite FTS5 للبحث في أقل من 50ms، وبناء مسار `/api/download` على Next.js 16.4 لتسليم أخف حزمة مطابقة للمعالج مع توثيق SHA-256.",
        impact:
          "Instant offline Arabic/English Hadith discovery on everyday devices plus minimal-size verified downloads across Android and Windows.",
        impactAr:
          "بحث فوري وسلس على الهواتف المتوسطة وتحميلات سريعة وموثّقة عبر Android و Windows.",
      },
    ],
  },
};

export function getProjectCaseStudy(projectId: string): ProjectCaseStudy | undefined {
  return projectCaseStudies[projectId];
}
