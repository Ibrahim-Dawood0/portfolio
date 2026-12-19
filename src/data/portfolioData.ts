export interface ChallengeSolution {
  challenge: string;
  solution: string;
}

export type PlatformDiscipline = "mobile" | "desktop" | "web";

export type ProjectLayoutWeight = "spotlight" | "card";

export interface ProjectModel {
  id: string;
  name: string;
  nameAr?: string;
  category: "Mobile" | "Desktop" | "Other";
  platforms?: PlatformDiscipline[];
  layoutWeight?: ProjectLayoutWeight;
  timeline?: string;
  timelineAr?: string;
  isFeatured?: boolean;
  roleBadge?: string;
  roleBadgeAr?: string;
  statusBadge?: string;
  statusBadgeAr?: string;
  highlights?: string[];
  highlightsAr?: string[];
  heroDescription: string;
  heroDescriptionAr?: string;
  githubUrl: string;
  liveUrl?: string;
  imageUrl?: string;
  mockupUrl?: string;
  videoUrl?: string;
  skillsUsed: string[];
  descriptionPoints: string[];
  features: string[];
  techMobile: string[];
  techBackend: string[];
  techTools: string[];
  architectureFlow: string[];
  challenges: ChallengeSolution[];
}

export interface SkillCategoryModel {
  title: string;
  titleAr?: string;
  summary?: string;
  summaryAr?: string;
  iconName: string;
  skills: string[];
}

export interface CertificateModel {
  id: string;
  title: string;
  titleAr?: string;
  issuer: string;
  issuerAr?: string;
  date: string;
  dateAr?: string;
  category: "Mobile" | "Backend" | "UI/UX" | "Tools & Core";
  credentialId?: string;
  imageUrl: string;
  description?: string;
  descriptionAr?: string;
  skillsAcquired: string[];
}

export interface ExperienceItem {
  title: string;
  titleAr?: string;
  company: string;
  companyAr?: string;
  date: string;
  dateAr?: string;
  startDate: string;
  endDate?: string;
  descriptionPoints: string[];
  descriptionPointsAr?: string[];
}

export const personalInfo = {
  introName: "Ibrahim Dawood",
  name: "Ibrahim Dawood",
  fullName: "Ibrahim Nasser Ibrahim Mohamed Dawood",
  title: "Flutter & Cross-Platform Software Engineer · Co-Founder & Tech Lead @ Mot7km",
  profileImage: "/assets/images/me1.jpeg",
  cvUrl: "/assets/cv/Ibrahim NasserCV (Flutter).pdf",
  email: "12baraka34@gmail.com",
  phone: "+201055810234",
  location: "Ismailia, Egypt",
  linkedinUrl: "https://www.linkedin.com/in/ibrahim-nasser-mobile/",
  githubUrl: "https://github.com/Ibrahim-Nasser0",
  summaryHeadline:
    "Flutter & Cross-Platform Software Engineer · Offline-First Mobile, Desktop & AI Systems",
  summaryDetails:
    "Computer Science @ Suez Canal University (2027). Co-Founder & Technical Lead at Mot7km and Creator of Noorak (نُورَك) — shipping resilient, offline-first Mobile, Desktop & AI-powered products through Spec-Driven Engineering with Clean Architecture (BLoC/Cubit, get_it, dartz), Drift/SQLite + FTS5, Win32/Direct2D, Kotlin/Swift native engines, ASP.NET Core, NestJS, and Next.js 16.",
};

export type EndorsementKind = "project-review" | "linkedin";

export interface RecommendationModel {
  id: string;
  kind: EndorsementKind;
  name: string;
  nameAr?: string;
  date: string;
  dateAr?: string;
  projectId?: string;
  projectLabel?: string;
  projectLabelAr?: string;
  rating?: number;
  linkedinUrl?: string;
  avatarInitials?: string;
  pullQuote?: string;
  pullQuoteAr?: string;
  text?: string;
  textAr?: string;
  highlights?: string[];
  highlightsAr?: string[];
  dossierMetric?: string;
  dossierMetricLabel?: string;
  dossierMetricLabelAr?: string;
  relationship?: string;
  relationshipAr?: string;
  headline?: string;
  headlineAr?: string;
}

export const recommendations: RecommendationModel[] = [
  // Verified LinkedIn Recommendations
  {
    id: "amr-atef",
    kind: "linkedin",
    name: "Amr Atef",
    nameAr: "عمرو عاطف",
    date: "March 23, 2026",
    dateAr: "٢٣ مارس ٢٠٢٦",
    linkedinUrl: "https://www.linkedin.com/in/amratef/",
    avatarInitials: "AA",
  },
  // Mock Project Reviews — replace with real client/user quotes when ready
  {
    id: "review-mot7km",
    kind: "project-review",
    name: "Khaled Mansour",
    nameAr: "خالد منصور",
    date: "August 2026",
    dateAr: "أغسطس ٢٠٢٦",
    projectId: "mot7km",
    projectLabel: "Mot7km POS & SaaS",
    projectLabelAr: "منصة متحكم (Mot7km)",
    rating: 5,
    avatarInitials: "KM",
  },
  {
    id: "ahmed-elshazly",
    kind: "linkedin",
    name: "Ahmed El-Shazly",
    nameAr: "أحمد الشاذلي",
    date: "September 15, 2025",
    dateAr: "١٥ سبتمبر ٢٠٢٥",
    linkedinUrl: "https://www.linkedin.com/in/ahmedelshazly/",
    avatarInitials: "AS",
  },
  {
    id: "review-noorak",
    kind: "project-review",
    name: "Youssef El-Sayed",
    nameAr: "يوسف السيد",
    date: "July 2026",
    dateAr: "يوليو ٢٠٢٦",
    projectId: "noorak",
    projectLabel: "Noorak (نُورَك)",
    projectLabelAr: "تطبيق وبوابة نُورَك",
    rating: 5,
    avatarInitials: "YS",
  },
  {
    id: "review-studysync",
    kind: "project-review",
    name: "Mariam Tarek",
    nameAr: "مريم طارق",
    date: "June 2026",
    dateAr: "يونيو ٢٠٢٦",
    projectId: "studysync",
    projectLabel: "StudySync AI & Mobile",
    projectLabelAr: "منظومة StudySync",
    rating: 5,
    avatarInitials: "MT",
  },
  {
    id: "abdullah-mohammed",
    kind: "linkedin",
    name: "Abdullah Mohammed",
    nameAr: "عبد الله محمد",
    date: "September 14, 2025",
    dateAr: "١٤ سبتمبر ٢٠٢٥",
    linkedinUrl: "https://www.linkedin.com/in/abdullahmohammed/",
    avatarInitials: "AM",
  },
];

export const education = {
  university: "Suez Canal University",
  degree: "Bachelor of Science (B.Sc.) in Computer Science",
  year: "Year: Third",
  expectedGraduation: "Expected 2027",
};

export const experiences: ExperienceItem[] = [
  {
    title: "Co-Founder & Technical Lead",
    titleAr: "شريك مؤسس وقائد تقني",
    company: "Mot7km (متحكم) — Multi-Tenant F&B SaaS",
    companyAr: "Mot7km (متحكم) — منصة SaaS متعددة الفروع للمطاعم",
    date: "May 2026 – Present",
    dateAr: "مايو 2026 – حتى الآن",
    startDate: "2026-05-01",
    descriptionPoints: [
      "Guiding product and technical architecture across PostgreSQL data flows, ASP.NET Core / NestJS API contracts, Next.js owner dashboards, and client apps.",
      "Designing and building the offline-resilient Flutter Desktop POS and role-based Mobile Ops apps with bilingual (Cairo / Inter) RTL/LTR UX.",
      "Implemented branch-level tenant isolation, 4-tier RBAC (Owner, Manager, Cashier, Worker), JWT/Refresh token handling, and live SignalR floor sync.",
    ],
    descriptionPointsAr: [
      "قيادة التوجه المنتج والمعماري عبر تدفقات بيانات PostgreSQL وعقود APIs في ASP.NET Core / NestJS ولوحات تحكم Next.js وتطبيقات العملاء.",
      "تصميم وبناء نظام كاشير سطح المكتب (Flutter Desktop POS) وتطبيقات التشغيل للموبايل بمرونة العمل بدون إنترنت وواجهات عربية/إنجليزية (RTL/LTR).",
      "تنفيذ عزل البيانات على مستوى الفروع، وصلاحيات من 4 مستويات (Owner, Manager, Cashier, Worker)، وتوثيق JWT/Refresh، ومزامنة فورية عبر SignalR.",
    ],
  },
  {
    title: "Creator & Principal Maintainer",
    titleAr: "المؤسس والمطور الرئيسي",
    company: "Noorak (نُورَك) · Open Source Ecosystem",
    companyAr: "Noorak (نُورَك) · منظومة وقف خيري مفتوحة المصدر",
    date: "Nov 2026 – Present",
    dateAr: "نوفمبر 2026 – حتى الآن",
    startDate: "2026-11-01",
    descriptionPoints: [
      "Architected an offline-first Islamic worship sanctuary across Android (Kotlin + adhan2), iOS (Swift + BGAppRefreshTask), and Windows Desktop (v0.1.0-beta.1) using the Celestial Sanctuary (3 Devices × 5 Tiers) adaptive system and 16 Clean Architecture feature modules.",
      "Engineered the Windows Win32/Direct2D interactive Dynamic Island (`Noorak Sanctuary Deck v3`) with 3 focus-free modes, embedded `Amiri` typography, zero-idle-overhead native C++ timers (`WTSRegisterSessionNotification` sleep freeze), `SanctuaryTopNavBar v2`, and `Hero Cockpit` (`5:7`).",
      "Built dual Drift SQLite databases indexing 16,674 Hadiths via FTS5, a 114-Surah Uthmani Mushaf, autonomous native lockscreen Adhan & Post-Prayer Check-In notifications (`159` unit/widget tests across `41` suites), plus an official Next.js 16.4 + Supabase portal with CPU ABI APK / Windows Beta routing (`24` localization tests).",
    ],
    descriptionPointsAr: [
      "تصميم وبناء منظومة عبادة تعمل بدون إنترنت عبر Android (Kotlin + adhan2) و iOS (Swift + BGAppRefreshTask) و Windows Desktop (`v0.1.0-beta.1`) بلغة Celestial Sanctuary (`3 أجهزة × 5 مستويات`) عبر 16 وحدة معمارية معزولة.",
      "هندسة الجزيرة التفاعلية على Windows بتقنية Win32/Direct2D (`Noorak Sanctuary Deck v3`) بثلاث وضعيات غير خاطفة للتركيز، وخط Amiri، ومؤقتات C++ بدون استنزاف موارد، مع شريط `SanctuaryTopNavBar v2` وتخطيط `Hero Cockpit`.",
      "بناء قاعدتي بيانات Drift SQLite (فهرسة 16,674 حديثاً عبر FTS5 + مصحف من 114 سورة) ومحرك أذان ومتابعة صلاة أصلي مغطى بـ 159 اختباراً (41 حزمة)، مع بوابة Next.js 16.4 + Supabase على `noorak.vercel.app` تدعم توجيه إصدارات Android و Windows Beta (24 اختبار تعريب).",
    ],
  },
  {
    title: "Mobile Development Track Organizer (Volunteer)",
    titleAr: "منظم مسار تطوير الموبايل (تطوع)",
    company: "GDG – Suez Canal University (Remote)",
    companyAr: "GDG – جامعة قناة السويس (عن بُعد)",
    date: "Apr 2026 – Present",
    dateAr: "أبريل 2026 – حتى الآن",
    startDate: "2026-04-01",
    descriptionPoints: [
      "Supported participants in Flutter development, state management, API integration, and responsive UI — reviewing assignments and providing technical feedback.",
      "Collaborated with the core team to organize workshops and hands-on sessions, contributing to track planning and content preparation.",
    ],
    descriptionPointsAr: [
      "إرشاد المشاركين في تطوير Flutter وإدارة الحالة وربط الـ APIs والواجهات المتجاوبة مع مراجعة التاسكات وتقديم التوجيه التقني.",
      "التعاون مع الفريق الأساسي في تخطيط المحتوى وتنظيم ورش العمل والجلسات التطبيقية للمسار.",
    ],
  },
  {
    title: "Flutter Developer Intern",
    titleAr: "متدرب تطوير Flutter",
    company: "Com Fab – Egypt (Remote)",
    companyAr: "Com Fab – مصر (عن بُعد)",
    date: "Nov 2025 – Jan 2026",
    dateAr: "نوفمبر 2025 – يناير 2026",
    startDate: "2025-11-01",
    endDate: "2026-01-31",
    descriptionPoints: [
      "Structured a multi-module Flutter application (e-commerce, chat, donation, support systems) with scalable architecture and UI/UX design.",
      "Contributed to MVP planning, feature prioritization, and future enhancements (notifications, localization).",
    ],
    descriptionPointsAr: [
      "هيكلة تطبيق Flutter متعدد الوحدات (تجارة إلكترونية، محادثات، تبرعات، دعم فني) بمعمارية قابلة للتوسع وتجربة مستخدم متناسقة.",
      "المساهمة في تخطيط الـ MVP وترتيب أولويات المزايا وتطوير الإشعارات والتعريب.",
    ],
  },
  {
    title: "Flutter Developer Trainee",
    titleAr: "متدرب تطوير تطبيقات Flutter",
    company: "Creativa Innovation Hub – Ismailia (On-site)",
    companyAr: "مركز إبداع مصر الرقمية (Creativa) – الإسماعيلية",
    date: "Jul 2025",
    dateAr: "يوليو 2025",
    startDate: "2025-07-01",
    endDate: "2025-07-31",
    descriptionPoints: [
      "Built cross-platform Flutter applications applying OOP, reusable widgets, and responsive UI principles.",
      "Participated in hands-on projects simulating real-world development workflows.",
    ],
    descriptionPointsAr: [
      "بناء تطبيقات Flutter متعددة المنصات بتطبيق مبادئ OOP وإعادة استخدام المكونات وتصميم واجهات متجاوبة.",
      "المشاركة في مشاريع عملية تحاكي بيئات العمل وسير التطوير الحقيقي.",
    ],
  },
];

export const projects: ProjectModel[] = [
  {
    id: "noorak",
    name: "Noorak (نُورَك) — Offline Worship Sanctuary",
    nameAr: "نُورَك (Noorak) — تطبيق وبوابة عبادة بدون إنترنت",
    category: "Mobile",
    platforms: ["mobile", "desktop", "web"],
    layoutWeight: "spotlight",
    timeline: "Nov 2026 – Present",
    timelineAr: "نوفمبر 2026 – حتى الآن",
    isFeatured: true,
    roleBadge: "Creator & Principal Maintainer",
    roleBadgeAr: "المؤسس والمطور الرئيسي",
    statusBadge: "Waqf Open Source · Android + iOS + Windows Beta",
    statusBadgeAr: "وقف خيري · Android + iOS + Windows Beta",
    highlights: [
      "16,674 Offline Hadiths via Drift FTS5 (<50ms)",
      "Win32 / Direct2D Sanctuary Deck v3 Desktop Island",
      "159 Flutter Tests + Next.js 16.4 Release Portal",
    ],
    highlightsAr: [
      "فهرسة 16,674 حديثاً بدون نت عبر Drift FTS5",
      "جزيرة Windows التفاعلية Win32/Direct2D (Sanctuary Deck v3)",
      "159 اختباراً للتطبيق + بوابة Next.js 16.4 و Supabase",
    ],
    heroDescription:
      "Offline-first Islamic companion across Android (v1.1.0), iOS & Windows Desktop (v0.1.0-beta.1 · Sanctuary Deck v3) paired with a Next.js 16.4 & Supabase release portal.",
    heroDescriptionAr:
      "رفيق عبادة شامل بلا إعلانات أو تتبع عبر Android و iOS و Windows Desktop (مع الجزيرة التفاعلية Direct2D)، وفهرسة 16,674 حديثاً عبر Drift FTS5 وبوابة Next.js 16.4 و Supabase.",
    githubUrl: "https://github.com/Ibrahim-Nasser0/islamic_app",
    liveUrl: "https://noorak.vercel.app/",
    imageUrl: "/assets/projectImages/noorak-web.jpg",
    mockupUrl: "/assets/projectImages/noorak-web.jpg",
    skillsUsed: [
      "Flutter (Android · iOS · Win)",
      "Win32 & Direct2D Island",
      "Drift SQLite + FTS5",
      "Kotlin & Swift Native",
      "Next.js 16.4 & Supabase",
    ],
    descriptionPoints: [
      "Engineered 16 isolated Clean Architecture + MVVM (BLoC/Cubit) features across Android, iOS, and Windows Desktop (`v0.1.0-beta.1`) using the Celestial Sanctuary adaptive matrix (`3 Devices × 5 Tiers`, Zero-`isDark`), backed by 159 unit & widget tests across 41 suites.",
      "Built native Win32/Direct2D Dynamic Island (`Noorak Sanctuary Deck v3`) with `UpdateLayeredWindow`, 3 non-focus-stealing modes, global hotkeys (`Ctrl+Alt+N` / `Ctrl+Alt+S`), `Hero Cockpit (5:7)`, `HeroDayArc`, and zero-overhead `1Hz` native timers.",
      "Implemented autonomous native offline Adhan & Post-Prayer Check-In engines (`Kotlin` + `adhan2:0.0.7` 14-day schedule & `03:15 AM` auto-replenish + `SanctuaryLockActivity`; `Swift` 64-notification rolling scheduler & `BGAppRefreshTask`) alongside dual Drift SQLite databases (`AppDatabase` + `16,674` Hadith FTS5 catalog).",
      "Paired with the official bilingual (`AR`/`EN`) Next.js 16.4.6 + React 19 + Supabase portal (`noorak.vercel.app`) offering Auto-OS release routing (`/api/download` for Android ABI APKs & Windows Beta + `SHA-256`), `llms.txt` GEO discovery, maintainer `/admin` dashboard, and 24 localization/ASO tests.",
    ],
    features: [
      "Windows Win32/Direct2D Dynamic Island (`Sanctuary Deck v3`) & `Hero Cockpit`",
      "Autonomous Kotlin (`adhan2`) & Swift Offline Adhan + Post-Prayer Check-In",
      "Dual Drift SQLite DBs: 16,674 FTS5 Hadiths, 114-Surah Mushaf & Azkar",
      "Celestial Sanctuary Responsive Matrix (`Mobile · Tablet · Desktop × sm..xxl`)",
      "Next.js 16.4 + Supabase Portal: ABI/Windows Router, `llms.txt` & `/admin` CMS",
    ],
    techMobile: [
      "Flutter 3.x (Dart 3.14+)",
      "Clean Arch + BLoC / Cubit",
      "Kotlin (adhan2) · Swift",
      "Win32 / Direct2D / C++",
    ],
    techBackend: [
      "Drift SQLite + FTS5",
      "Next.js 16.4 + React 19",
      "Supabase (Postgres + Auth)",
      "Tailwind CSS v4",
    ],
    techTools: [
      "159 Tests (41 Suites)",
      "24 Web ASO / i18n Tests",
      "AlarmManager · BGAppRefresh",
      "SHA-256 · llms.txt",
    ],
    architectureFlow: [
      "16 Clean Arch Cubit Features (Mobile · Tablet · Desktop)",
      "Dual Drift SQLite + 16,674 Hadith FTS5 Index",
      "Native Engines (Kotlin adhan2 · Swift · Win32/Direct2D Island)",
      "Next.js 16.4 + Supabase Portal & Auto-OS Release Router",
    ],
    challenges: [
      {
        challenge:
          "Keeping native Adhan alerts and check-ins 100% reliable across strict Android OEM battery savers, iOS notification caps, and Windows sleep states without background trackers.",
        solution:
          "Built autonomous native engines per OS: Kotlin 14-day rolling cache (`adhan2` + `03:15 AM` replenish + `SanctuaryLockActivity`), Swift 64-slot scheduler (`BGAppRefreshTask` + `ZadNotificationUI`), and a Win32 C++ `1Hz` timer frozen automatically on sleep (`WTSRegisterSessionNotification`).",
      },
      {
        challenge:
          "Building an always-available Windows Desktop reading & countdown HUD (`Sanctuary Deck v3`) that never steals keyboard focus or drains CPU.",
        solution:
          "Crafted a layered Direct2D/DirectWrite window (`WS_EX_LAYERED | WS_EX_NOACTIVATE`) with cached bitmap brushes, pixel-exact DIB rendering, and zero periodic Flutter MethodChannel polling.",
      },
    ],
  },
  {
    id: "studysync",
    name: "StudySync — Academic Ecosystem & Hybrid AI",
    nameAr: "StudySync — منظومة جامعية ومساعد ذكاء اصطناعي RAG",
    category: "Mobile",
    platforms: ["mobile", "web"],
    layoutWeight: "card",
    timeline: "Oct 2025 – Present",
    timelineAr: "أكتوبر 2025 – حتى الآن",
    isFeatured: true,
    roleBadge: "Graduation Lead · Mobile & AI",
    roleBadgeAr: "قائد مشروع التخرج · موبايل و AI",
    statusBadge: "Suez Canal University",
    statusBadgeAr: "مشروع التخرج · جامعة قناة السويس",
    highlights: [
      "Offline-First Multi-Role Flutter App & Bylaw Engine",
      "Hybrid Python RAG (ChromaDB ONNX + BM25) w/ Page Citations",
      "3-Branch GitHub Actions Split-ABI CI/CD Pipeline",
    ],
    highlightsAr: [
      "تطبيق Flutter متعدد الأدوار بدون نت ومحرك تعارض جداول",
      "مساعد Python RAG ثنائي اللغة يوثق الإجابات برقم الصفحة",
      "خط إطلاق تلقائي GitHub Actions من 3 فروع",
    ],
    heroDescription:
      "Complete university ecosystem for Suez Canal University spanning Web, Backend, a bilingual Python RAG AI tutor, and an offline-first multi-role Flutter app.",
    heroDescriptionAr:
      "منظومة جامعية متكاملة لجامعة قناة السويس تضم تطبيق Flutter متعدد الأدوار يعمل بدون إنترنت ومحرك Python RAG ثنائي اللغة يوثق الإجابات برقم الصفحة.",
    githubUrl: "https://github.com/Ibrahim-Nasser0",
    skillsUsed: [
      "Offline-First Flutter",
      "BLoC / Cubit",
      "Python RAG",
      "ChromaDB ONNX",
      "BM25",
      "GitHub Actions",
    ],
    descriptionPoints: [
      "Leading the engineering team across Web, Landing, and Backend deliverables while enforcing clean API contracts, bilingual RTL/LTR tokens, and unified release standards.",
      "Sole owner of the offline-first Flutter app serving Students, Instructors, and Admins (BLoC/Cubit, GetIt, Either<Failure, T>, QR attendance, course media vault, and deterministic academic bylaw & timetable clash engine).",
      "Sole owner of the CPU-friendly Python RAG pipeline ingesting .pdf/.pptx/.md lectures with hybrid ChromaDB (ONNX) + BM25 retrieval, page citations, SSE streaming, Bayesian course ratings, and auto-generated quizzes.",
    ],
    features: [
      "Multi-Role Offline-First Flutter App (Student · Instructor · Admin)",
      "Hybrid Python RAG (ChromaDB ONNX + BM25) with Page Citations",
      "On-Device Deterministic Bylaw & Timetable Clash Engine",
      "SSE Streaming AI Tutor & Auto-Generated Quizzes",
      "3-Branch CI/CD Pipeline (Split-ABI APKs, Universal APK & AAB)",
    ],
    techMobile: ["Flutter", "Dart", "BLoC / Cubit", "GetIt", "Either<Failure, T>"],
    techBackend: ["Python RAG", "ChromaDB (ONNX)", "BM25", "SSE Streaming", "REST API"],
    techTools: ["GitHub Actions CI/CD", "Split-ABI Releases", "QR Attendance"],
    architectureFlow: [
      "Multi-Role Flutter App",
      "Clean UseCases & Cache",
      "SSE / REST Contracts",
      "Python Hybrid RAG Engine",
    ],
    challenges: [
      {
        challenge:
          "Delivering accurate bilingual lecture Q&A on CPU-constrained infrastructure without hallucinations.",
        solution:
          "Built a hybrid ChromaDB (ONNX embeddings) + BM25 retrieval pipeline with exact page citations and streamed responses via SSE.",
      },
      {
        challenge:
          "Shipping reliable multi-role releases across active development branches.",
        solution:
          "Automated a 3-branch CI/CD pipeline (development → test → main) producing verified Split-ABI APKs, Universal APK, and AAB artifacts.",
      },
    ],
  },
  {
    id: "mot7km",
    name: "Mot7km (متحكم) — Multi-Tenant F&B SaaS",
    nameAr: "متحكم (Mot7km) — منصة SaaS متعددة الفروع للمطاعم",
    category: "Desktop",
    platforms: ["mobile", "desktop", "web"],
    layoutWeight: "spotlight",
    timeline: "May 2026 – Present",
    timelineAr: "مايو 2026 – حتى الآن",
    isFeatured: true,
    roleBadge: "Co-Founder & Technical Lead",
    roleBadgeAr: "شريك مؤسس وقائد تقني",
    statusBadge: "Multi-Branch Commercial SaaS",
    statusBadgeAr: "منصة تجارية متعددة الفروع",
    highlights: [
      "Offline-Resilient Flutter Desktop POS & Staff Apps",
      "Live Kitchen & Floor Sync (~25ms via SignalR)",
      "Strict Branch Tenant Isolation & 4-Tier RBAC",
    ],
    highlightsAr: [
      "كاشير سطح مكتب Flutter POS لا يتوقف عند سقوط النت",
      "مزامنة فورية للمطبخ والصالة والفروع خلال ~25ms",
      "عزل تام لبيانات الفروع وصلاحيات من 4 مستويات RBAC",
    ],
    heroDescription:
      "End-to-end restaurant and café ecosystem uniting an owner web dashboard, customer QR menus, offline-resilient Flutter Desktop POS, and live SignalR floor operations.",
    heroDescriptionAr:
      "منظومة متكاملة للمطاعم والكافيهات توحّد كاشير سطح المكتب (Flutter POS) وتطبيقات الفروع ولوحة تحكم المالك على الويب بمزامنة SignalR لحظية.",
    githubUrl: "https://github.com/Ibrahim-Nasser0",
    skillsUsed: [
      "Flutter Desktop POS",
      "ASP.NET Core",
      "NestJS",
      "SignalR",
      "PostgreSQL",
      "Next.js",
    ],
    descriptionPoints: [
      "Guiding product and technical direction across PostgreSQL data flows, ASP.NET Core / NestJS API contracts, Next.js owner dashboards, and client applications.",
      "Designing and building the offline-resilient Flutter Desktop POS and role-based Mobile Ops apps with bilingual (Cairo / Inter) RTL/LTR UX from day one.",
      "Architected multi-branch tenant isolation, 4-tier RBAC (Owner, Manager, Cashier, Worker), JWT/Refresh token rotation, and real-time SignalR floor synchronization.",
    ],
    features: [
      "Offline-Resilient Flutter Desktop POS & Mobile Ops",
      "Multi-Branch Tenant Isolation & 4-Tier RBAC",
      "Live Floor & Kitchen Sync via SignalR",
      "Customer QR Menus & Owner Next.js Dashboard",
      "Bilingual RTL/LTR Design System (Cairo / Inter)",
    ],
    techMobile: ["Flutter (Mobile & Desktop POS)", "Dart", "BLoC / Cubit", "get_it"],
    techBackend: ["ASP.NET Core", "NestJS", "SignalR", "PostgreSQL", "Next.js"],
    techTools: ["Clean Architecture", "JWT / Refresh Auth", "GitHub Workflows"],
    architectureFlow: [
      "Desktop POS & Mobile Ops",
      "SignalR Live Hub",
      "ASP.NET / NestJS APIs",
      "PostgreSQL Multi-Tenant",
    ],
    challenges: [
      {
        challenge:
          "Keeping multi-branch POS terminals synchronized during unstable restaurant Wi-Fi without blocking cashier checkout.",
        solution:
          "Designed an offline-resilient local state queue paired with SignalR floor sync and idempotent order reconciliation.",
      },
      {
        challenge:
          "Enforcing strict permission boundaries across branches and staff roles.",
        solution:
          "Implemented branch-scoped tenant isolation and 4-tier RBAC (Owner, Manager, Cashier, Worker) with secure JWT/Refresh token flows.",
      },
    ],
  },
  {
    id: "client-portfolio-admin",
    name: "Personal Brand Portfolio & Supabase Admin CMS",
    nameAr: "موقع بورتفوليو شخصي + لوحة تحكم Supabase",
    category: "Other",
    platforms: ["web"],
    layoutWeight: "card",
    timeline: "Mar 2026 – Apr 2026",
    timelineAr: "مارس 2026 – أبريل 2026",
    isFeatured: true,
    roleBadge: "Full-Stack Web & CMS",
    roleBadgeAr: "تطوير ويب ولوحة إدارة",
    statusBadge: "Client Production",
    statusBadgeAr: "منتج فعلي لعميل",
    highlights: [
      "Protected Admin CMS Powered by Supabase Auth & RLS",
      "Instant Project, Bio & Media Publishing via Storage",
      "Sub-Second Public Portfolio with On-Demand Revalidation",
    ],
    highlightsAr: [
      "لوحة تحكم محمية عبر Supabase Auth وسياسات RLS",
      "تعديل المشاريع والصور والنبذة لحظياً بدون مبرمج",
      "واجهة عرض فائقة السرعة مع تحديث فوري للصفحات",
    ],
    heroDescription:
      "Bespoke personal portfolio paired with a role-protected Admin Panel powered by Supabase Auth, PostgreSQL RLS, and real-time content publishing.",
    heroDescriptionAr:
      "موقع بورتفوليو شخصي مصمم خصيصاً لعميل مع لوحة تحكم (Admin Panel) متكاملة مبنية على Supabase Auth وPostgreSQL RLS لإدارة الأعمال والمحتوى لحظياً.",
    githubUrl: "https://github.com/Ibrahim-Nasser0",
    skillsUsed: [
      "Next.js 16",
      "Supabase",
      "TypeScript",
      "Admin Dashboard",
      "Tailwind CSS",
    ],
    descriptionPoints: [
      "Designed and shipped a fast, responsive personal showcase paired with a full CRUD Admin Dashboard for managing projects, testimonials, and media assets without code redeploys.",
      "Configured Supabase PostgreSQL schemas, Row-Level Security (RLS) policies, and Supabase Auth to restrict admin mutations strictly to verified owners.",
      "Integrated Supabase Storage buckets with instant UI cache revalidation and SEO metadata management directly from the panel.",
    ],
    features: [
      "Protected Admin Panel with Supabase Auth & RLS",
      "Real-Time Projects, Bio & Media CMS Management",
      "Supabase Storage Buckets with Instant Previews",
      "Fast Pre-Rendered Public Storefront & SEO Controls",
    ],
    techMobile: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS"],
    techBackend: ["Supabase Auth", "Supabase PostgreSQL (RLS)", "Supabase Storage"],
    techTools: ["Vercel Deployment", "On-Demand Revalidation", "Responsive UX"],
    architectureFlow: [
      "Public Portfolio Frontend",
      "Protected Admin Panel UI",
      "Supabase Auth + RLS",
      "PostgreSQL & Storage Buckets",
    ],
    challenges: [
      {
        challenge:
          "Allowing a non-technical client to update case studies and images instantly while keeping admin routes locked down and public pages blazing fast.",
        solution:
          "Engineered a Supabase Auth + RLS admin panel writing straight to PostgreSQL and Storage buckets, paired with lightweight on-demand page revalidation.",
      },
    ],
  },
  {
    id: "donors-management",
    name: "Donation Management Ecosystem",
    nameAr: "منظومة إدارة التبرعات (موبايل وسطح مكتب وAPI)",
    category: "Desktop",
    platforms: ["mobile", "desktop"],
    layoutWeight: "card",
    timeline: "Feb 2025 – May 2025",
    timelineAr: "فبراير 2025 – مايو 2025",
    isFeatured: false,
    roleBadge: "Mobile, Desktop & C# API",
    roleBadgeAr: "موبايل وديسكتوب و C# API",
    statusBadge: "Cross-Platform Ecosystem",
    statusBadgeAr: "منظومة متعددة المنصات",
    highlights: [
      "Android Field App + Windows Desktop Admin Suite",
      "Clean Architecture + Centralized C# ASP.NET API",
    ],
    highlightsAr: [
      "تطبيق ميداني لـ Android ولوحة إدارة Windows Desktop",
      "ربط مركزي مع خادم ASP.NET Core بالمعمارية النظيفة",
    ],
    heroDescription:
      "Cross-platform donation ecosystem spanning an Android app, Windows Desktop dashboard, and C# ASP.NET Core backend with Clean Architecture and donor impact scoring.",
    heroDescriptionAr:
      "منظومة تبرعات متكاملة تجمع تطبيق Android ولوحة إدارة Windows Desktop وواجهة ASP.NET Core C# بالمعمارية النظيفة وحساب أثر المتبرعين.",
    githubUrl: "https://github.com/Ibrahim-Nasser0/donation_management_system_mobile",
    skillsUsed: ["Flutter", "Flutter Desktop", "BLoC / Cubit", "Dio", "C# API"],
    descriptionPoints: [
      "Architected a unified donation ecosystem across Android mobile, Windows desktop administration, and a C# backend API.",
      "Applied Clean Architecture, BLoC/Cubit state management, Dio networking with error handling, and donor impact scoring.",
      "Designed intuitive administrative dashboards focused on data integrity, auditability, and desktop performance.",
    ],
    features: [
      "Clean Architecture Across Mobile & Desktop",
      "Donor Impact Scoring & Campaign Tracking",
      "C# REST API Integration via Dio",
      "Administrative Dashboards & Reporting",
    ],
    techMobile: ["Flutter (Android & Desktop)", "Dart", "BLoC / Cubit", "Dio", "get_it"],
    techBackend: ["C# / ASP.NET Core API", "Relational DB Persistence"],
    techTools: ["VS Code", "Git / GitHub", "Flutter DevTools"],
    architectureFlow: [
      "Mobile & Desktop UI",
      "BLoC / Cubit",
      "Repository & Dio",
      "C# Backend API",
    ],
    challenges: [
      {
        challenge:
          "Keeping donor records, pledges, and impact metrics consistent across mobile and desktop clients.",
        solution:
          "Enforced strict repository contracts, validation layers, and centralized C# API endpoints consumed cleanly via Dio.",
      },
    ],
  },
  {
    id: "student-info-system",
    name: "Student Information System (Desktop)",
    nameAr: "نظام معلومات الطلاب (Windows Desktop)",
    category: "Desktop",
    platforms: ["desktop"],
    layoutWeight: "card",
    timeline: "Nov 2024 – Jan 2025",
    timelineAr: "نوفمبر 2024 – يناير 2025",
    roleBadge: "Windows Desktop (MVVM + Cubit)",
    roleBadgeAr: "تطبيق سطح مكتب Windows",
    statusBadge: "Open Source",
    statusBadgeAr: "مفتوح المصدر",
    highlights: [
      "500+ Student Records Managed Locally w/ Instant Filter",
      "Real-Time Analytics & Structured CSV/PDF Export",
    ],
    highlightsAr: [
      "إدارة أكثر من 500 سجل طلابي ببحث وفلترة فورية",
      "إحصائيات لحظية وتصدير تقارير CSV و PDF",
    ],
    heroDescription:
      "Windows desktop dashboard managing 500+ student records with real-time analytics, full CRUD workflows, and structured data export.",
    heroDescriptionAr:
      "لوحة سطح مكتب لـ Windows تدير أكثر من 500 سجل طلابي مع إحصائيات لحظية وعمليات CRUD كاملة وتصدير تقارير CSV/PDF.",
    githubUrl: "https://github.com/Ibrahim-Nasser0/student_info_system",
    skillsUsed: ["Flutter Desktop", "MVVM", "Cubit", "Analytics", "Export"],
    descriptionPoints: [
      "Developed a Windows desktop application managing 500+ student records with structured local persistence.",
      "Built an interactive analytics dashboard with real-time statistics, full CRUD workflows, and CSV/PDF data export.",
      "Achieved clean, testable separation through MVVM + Cubit architecture.",
    ],
    features: [
      "500+ Student Records Management",
      "Interactive Analytics Dashboard",
      "Real-Time Statistics & Search",
      "Structured CSV/PDF Data Export",
    ],
    techMobile: ["Flutter Windows", "Dart", "MVVM", "Cubit"],
    techBackend: ["Local Persistence & File Storage"],
    techTools: ["VS Code", "Windows SDK", "Git"],
    architectureFlow: ["Windows UI", "MVVM + Cubit", "Storage Service", "Local Files"],
    challenges: [
      {
        challenge: "Maintaining responsive filtering and analytics over 500+ desktop records.",
        solution:
          "Used MVVM + Cubit to isolate state computations and keep desktop table rendering smooth.",
      },
    ],
  },
  {
    id: "portfolio-web",
    name: "Interactive Developer Portfolio",
    nameAr: "البورتفوليو التفاعلي ثنائي اللغة (Next.js 16)",
    category: "Other",
    platforms: ["web"],
    layoutWeight: "card",
    timeline: "Jan 2026 – Present",
    timelineAr: "يناير 2026 – حتى الآن",
    roleBadge: "Next.js 16 & TypeScript",
    roleBadgeAr: "Next.js 16 و TypeScript",
    statusBadge: "Live Production",
    statusBadgeAr: "منشور على الإنترنت",
    highlights: [
      "Bilingual AR/EN Editorial System (100 A11y · 100 SEO)",
      "Adaptive SM→2K Matrix + Dynamic OG & LazyMotion",
    ],
    highlightsAr: [
      "نظام تحريري ثنائي اللغة (100 SEO و 100 Accessibility)",
      "تجاوب كامل من الموبايل حتى 2K وأداء محسّن",
    ],
    heroDescription:
      "Bilingual (EN/AR) Next.js 16 portfolio engineered for Freelance & Agency conversion with interactive Clean Architecture & 60 FPS visualizers.",
    heroDescriptionAr:
      "بورتفوليو ثنائي اللغة مبني بـ Next.js 16 مع تصميم تحريري متجاوب من الموبايل حتى 2K وحركات تنقل 60 FPS وتهيئة كاملة لمحركات البحث.",
    githubUrl: "https://github.com/Ibrahim-Nasser0/portfolio-web",
    liveUrl: "https://ibrahimdawood.vercel.app",
    skillsUsed: ["Next.js 16", "TypeScript", "Tailwind CSS", "Framer Motion", "RTL/LTR"],
    descriptionPoints: [
      "Designed and engineered a focused 5-page portfolio tailored for Freelance/Agency clients and Tech Leads.",
      "Built bilingual EN/AR localization with full RTL layout parity, floating section navigation, and interactive code visualizers.",
      "Deployed with static generation (SSG) and dynamic route metadata for optimal SEO.",
    ],
    features: [
      "Focused 5-Page Conversion Architecture",
      "Full Bilingual EN/AR & RTL Support",
      "Interactive Clean Architecture & Profiling Tabs",
      "Static Generation (SSG) & SEO Metadata",
    ],
    techMobile: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4"],
    techBackend: ["Vercel Static Hosting & Redirects"],
    techTools: ["Framer Motion", "Lucide Icons", "GitHub"],
    architectureFlow: ["App Router SSG", "Feature Modules", "Locale Context", "Vercel Edge"],
    challenges: [
      {
        challenge: "Balancing deep engineering proof with fast client-first navigation.",
        solution:
          "Consolidated 8 routes into 5 focused pages and merged Architecture + Profiling into a single tabbed showcase.",
      },
    ],
  },
];

export const skillCategories: SkillCategoryModel[] = [
  {
    title: "Cross-Platform & UI Engineering",
    titleAr: "تطوير المنصات المتعددة وهندسة الواجهات",
    summary: "60 FPS production Flutter apps for Android, iOS, and Windows Desktop alongside Next.js 16 portals.",
    summaryAr: "تطبيقات Flutter إنتاجية بسرعة 60 إطار للموبايل وسطح المكتب، مع بوابات ويب بـ Next.js 16.",
    iconName: "Smartphone",
    skills: [
      "Flutter (Mobile & Desktop POS)",
      "Dart (Null Safety & Isolates)",
      "BLoC / Cubit",
      "Clean Architecture & MVVM",
      "GetIt DI & Dartz (Either)",
      "Next.js 16 & TypeScript",
      "Bilingual RTL / LTR UX",
      "60 FPS Profiling & DevTools",
    ],
  },
  {
    title: "Offline-First, Data & Real-Time",
    titleAr: "التخزين المحلي بدون إنترنت والمزامنة الفورية",
    summary: "Resilient local-first persistence paired with multi-tenant relational databases and live sync.",
    summaryAr: "بيانات موثوقة بدون إنترنت مع قواعد بيانات متعددة الفروع ومزامنة حية فورية.",
    iconName: "Database",
    skills: [
      "Drift SQLite + FTS5",
      "PostgreSQL (Multi-Tenant)",
      "Supabase",
      "SignalR Real-Time Sync",
      "Dio & REST Interceptors",
      "Microsoft SQL Server",
      "Hive Local Caching",
    ],
  },
  {
    title: "Backend APIs & Hybrid AI Systems",
    titleAr: "الأنظمة الخلفية والذكاء الاصطناعي الهجين",
    summary: "Clean API contracts, 4-tier RBAC security, and CPU-friendly Python RAG retrieval pipelines.",
    summaryAr: "عقود APIs نظيفة، صلاحيات RBAC متعددة المستويات، وأنظمة Python RAG خفيفة وسريعة.",
    iconName: "Server",
    skills: [
      "Python RAG (ChromaDB ONNX)",
      "BM25 Hybrid Retrieval & SSE",
      "ASP.NET Core & C#",
      "NestJS",
      "4-Tier RBAC & JWT/Refresh",
      "C++ & Data Structures",
    ],
  },
  {
    title: "Workflow, CI/CD & Technical Leadership",
    titleAr: "منهجية العمل والأتمتة والقيادة التقنية",
    summary: "Spec-driven delivery from Figma systems to automated GitHub Actions builds and team alignment.",
    summaryAr: "تسليم مبني على المواصفات من أنظمة Figma إلى خطوط نشر GitHub Actions وقيادة الفرق.",
    iconName: "ShieldCheck",
    skills: [
      "Agentic AI-Native Engineering",
      "Spec-Driven Architecture",
      "GitHub Actions CI/CD",
      "Split-ABI & AAB Pipelines",
      "Unit & Widget Testing",
      "Figma Design Systems",
      "Cross-Team Tech Leadership",
    ],
  },
];

export const certifications: CertificateModel[] = [
  {
    id: "udemy-clean-arch",
    title: "Deep Dive into Clean Architecture in Flutter",
    issuer: "Udemy",
    date: "Feb 2026",
    category: "Mobile",
    credentialId: "UC-f88d0300-7241-4225-9cf2-e7d5fa969028",
    imageUrl: "/assets/certificate/Clean_Architecture.jpg",
    skillsAcquired: ["Flutter", "Clean Architecture"],
  },
  {
    id: "udemy-bloc-mvvm",
    title: "Flutter Advanced Course BLoC and MVVM Pattern",
    issuer: "Udemy",
    date: "Jan 2026",
    category: "Mobile",
    credentialId: "UC-cb3a7fed-5af1-4cd9-9c69-74ae7f389361",
    imageUrl: "/assets/certificate/Flutter_Advanced_Course_Bloc_and_MVVM_Pattern.jpg",
    skillsAcquired: ["API Integration", "Mobile App Development", "BLoC", "Flutter", "MVVM"],
  },
  {
    id: "udemy-dart-lang",
    title: "Dart programming language",
    issuer: "Udemy",
    date: "Oct 2025",
    category: "Mobile",
    credentialId: "UC-395577b0-5223-4fed-b0af-7a80a0c420d8",
    imageUrl: "/assets/certificate/Dart_programming.jpg",
    skillsAcquired: ["Dart", "OOP"],
  },
  {
    id: "udemy-flutter-81",
    title: "Mobile App Development with Flutter (81.5 H)",
    issuer: "Udemy",
    date: "Oct 2025",
    category: "Mobile",
    credentialId: "UC-054d9555-672d-479c-9b40-ad71ab2b7cae",
    imageUrl: "/assets/certificate/Flutter_for_beginner.jpg",
    skillsAcquired: ["Dart", "Flutter", "SQLite", "Android Studio", "Local data storage"],
  },
  {
    id: "creativa-flutter-internship",
    title: "Mobile App Development with Flutter",
    issuer: "Creativa Innovation Hub",
    date: "Jul 2025",
    category: "Mobile",
    imageUrl: "/assets/certificate/Flutter_106.jpg",
    description:
      "Developed cross-platform mobile applications using Flutter & Dart in a hybrid environment.",
    skillsAcquired: ["Dart", "Flutter", "Problem Solving", "OOP", "Android Studio"],
  },
  {
    id: "satr-flutter-106",
    title: "Mobile App Development with Flutter 106",
    issuer: "Satr Platform (سطر)",
    date: "Sep 2025",
    category: "Mobile",
    imageUrl: "/assets/certificate/Flutter_106.jpg",
    skillsAcquired: ["Dart", "Flutter", "HTTPS"],
  },
  {
    id: "satr-flutter-105",
    title: "Mobile App Development with Flutter 105",
    issuer: "Satr Platform (سطر)",
    date: "Sep 2025",
    category: "Mobile",
    imageUrl: "/assets/certificate/Flutter_105.jpg",
    skillsAcquired: ["Dart", "Flutter"],
  },
  {
    id: "satr-dart-104",
    title: "Programming language Dart 104",
    issuer: "Satr Platform (سطر)",
    date: "Sep 2025",
    category: "Mobile",
    imageUrl: "/assets/certificate/Dart_104.jpg",
    skillsAcquired: ["Dart", "Flutter"],
  },
  {
    id: "sprints-mobile-camp",
    title: "Sprints x Microsoft Summer Camp - Mobile Development",
    issuer: "Sprints",
    date: "Aug 2025",
    category: "Mobile",
    credentialId: "SPR - 1FB77R",
    imageUrl: "/assets/certificate/Sprints_x_Microsoft_Flutter.jpg",
    skillsAcquired: ["Dart", "Flutter", "OOP", "Android Studio"],
  },
  {
    id: "manara-db",
    title: "Database",
    issuer: "Manara",
    date: "Sep 2025",
    category: "Backend",
    credentialId: "1758040647-7FF8037C04C72755",
    imageUrl: "/assets/certificate/Database.jpg",
    skillsAcquired: ["MongoDB", "NoSQL", "Database Design", "SQL"],
  },
  {
    id: "mahara-mongodb",
    title: "Introduction to MongoDB",
    issuer: "MaharaTech",
    date: "Jan 2026",
    category: "Backend",
    credentialId: "u9qBQvGYCH",
    imageUrl: "/assets/certificate/Database.jpg",
    skillsAcquired: ["MongoDB", "NoSQL"],
  },
  {
    id: "datacamp-python",
    title: "Introduction to Python",
    issuer: "DataCamp",
    date: "Oct 2025",
    category: "Backend",
    credentialId: "421ac780724af82470e66281bda4d97bfe23c1d0",
    imageUrl: "/assets/certificate/Introduction_to_Python_DataCamp.jpg",
    skillsAcquired: ["Python", "NumPy"],
  },
  {
    id: "datacamp-sql",
    title: "Introduction to SQL",
    issuer: "DataCamp",
    date: "Oct 2025",
    category: "Backend",
    credentialId: "3c9a4ae458ec1befd407b6871ec8ec06da6aaada",
    imageUrl: "/assets/certificate/datacamp_sql.jpg",
    skillsAcquired: ["SQL", "Databases"],
  },
  {
    id: "mahara-db-fund",
    title: "Database Fundamentals",
    issuer: "MaharaTech",
    date: "Oct 2025",
    category: "Backend",
    credentialId: "Gga33mzdVG",
    imageUrl: "/assets/certificate/Database_Fundamentals.jpg",
    skillsAcquired: ["MS SQL Server", "SQL"],
  },
  {
    id: "satr-ui-design",
    title: "User Interface Design",
    issuer: "Satr Platform (سطر)",
    date: "Sep 2025",
    category: "UI/UX",
    imageUrl: "/assets/certificate/UI.jpg",
    skillsAcquired: ["Figma", "User Interface Design"],
  },
  {
    id: "mahara-ux",
    title: "UX Design Fundamentals",
    issuer: "MaharaTech",
    date: "Sep 2025",
    category: "UI/UX",
    credentialId: "vcluQL4WfG",
    imageUrl: "/assets/certificate/UX_Certificate_En.jpg",
    skillsAcquired: ["Prototyping", "UX", "Visual Design"],
  },
  {
    id: "sprints-uiux",
    title: "Sprints x Microsoft Summer Camp - UIUX Design",
    issuer: "Sprints x Microsoft",
    date: "Sep 2025",
    category: "UI/UX",
    credentialId: "SPR - 440IO6",
    imageUrl: "/assets/certificate/Sprints_x_Microsoft_UIUX.jpg",
    skillsAcquired: ["Prototyping", "UX", "Visual Design", "UI Design"],
  },
  {
    id: "mahara-oop",
    title: "Mastering Object-Oriented Programming (OOP) using C++",
    issuer: "MaharaTech",
    date: "Sep 2025",
    category: "Tools & Core",
    credentialId: "UcZaVWV6MW",
    imageUrl: "/assets/certificate/Mastering_Object_Oriented_Programming_OOP_using_C.jpg",
    skillsAcquired: ["Problem Solving", "OOP", "C++"],
  },
  {
    id: "mahara-clean-code",
    title: "The Principles of Writing Clean Code",
    issuer: "MaharaTech",
    date: "Sep 2025",
    category: "Tools & Core",
    credentialId: "jlkj5OzFFV",
    imageUrl: "/assets/certificate/The_Principles_of_Writing_Clean_Code.jpg",
    skillsAcquired: ["Clean Coding", "Clean Architecture", "Code Refactoring"],
  },
  {
    id: "almdrasa-git",
    title: "Git and GitHub",
    issuer: "Almdrasa (المدرسة)",
    date: "Sep 2025",
    category: "Tools & Core",
    credentialId: "733DA5CD10-733D963B87-13F557FB3",
    imageUrl: "/assets/certificate/Ibrahim_Nasser_Git_GitHub_Git_and_GitHub.jpg",
    skillsAcquired: ["GitHub", "Git"],
  },
  {
    id: "datacamp-github",
    title: "Introduction to GitHub Concepts",
    issuer: "DataCamp",
    date: "Oct 2025",
    category: "Tools & Core",
    credentialId: "21ab4df1772a1b3d59219b542e7d279964b9d4e8",
    imageUrl: "/assets/certificate/datacamp_github.jpg",
    skillsAcquired: ["GitHub", "Git"],
  },
];
