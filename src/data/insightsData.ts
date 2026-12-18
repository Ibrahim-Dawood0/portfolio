export type ArticleCategory =
  | "Software Engineering"
  | "Built Projects"
  | "Applied AI"
  | "Learning Log"
  | "Client ROI";

export interface ArticleModel {
  id: string;
  title: string;
  titleAr: string;
  slug: string;
  category: ArticleCategory;
  date: string;
  dateAr: string;
  readTime: string;
  readTimeAr: string;
  excerpt: string;
  excerptAr: string;
  tags: string[];
  codeSnippet: string;
  content: string;
  contentAr: string;
}

export const ARTICLE_TRACKS: ArticleCategory[] = [
  "Software Engineering",
  "Built Projects",
  "Applied AI",
  "Learning Log",
  "Client ROI",
];

export const articles: ArticleModel[] = [
  // 01 · Software Engineering
  {
    id: "clean-architecture-flutter",
    title: "Architecting Enterprise Flutter Apps with Clean Architecture & BLoC",
    titleAr: "هندسة تطبيقات Flutter الاحترافية بـ Clean Architecture وBLoC",
    slug: "clean-architecture-flutter",
    category: "Software Engineering",
    date: "Jan 2026",
    dateAr: "يناير 2026",
    readTime: "6 min read",
    readTimeAr: "6 دقائق للقراءة",
    excerpt:
      "Decoupling Domain, Data, and Presentation layers in Flutter apps so UI stays predictable, testable, and decoupled from APIs.",
    excerptAr:
      "فصل طبقات Domain وData وPresentation في تطبيقات Flutter لضمان استقرار الواجهة وسهولة الاختبار والتوسع.",
    tags: ["Flutter", "Clean Architecture", "BLoC", "Dart"],
    codeSnippet: `// Pure Domain Use Case Contract
class GetUserData {
  final UserRepository repository;
  const GetUserData(this.repository);

  Future<Either<Failure, UserEntity>> call(String userId) {
    return repository.getUserProfile(userId);
  }
}`,
    content: `Clean Architecture enforces strict dependency rules between business logic, storage infrastructure, and Flutter UI widgets.

### The 3 Core Layers
1. **Domain Layer**: Pure Dart Entities, Use Cases, and Repository contracts with zero Flutter dependencies.
2. **Data Layer**: Coordinates remote Dio APIs and local Drift SQLite caches, mapping DTO models cleanly.
3. **Presentation Layer**: BLoC and Cubit state managers emit immutable states without leaking storage logic.

\`\`\`dart
class GetUserData {
  final UserRepository repository;
  const GetUserData(this.repository);

  Future<Either<Failure, UserEntity>> call(String userId) {
    return repository.getUserProfile(userId);
  }
}
\`\`\`

### Production Payoff
When APIs evolve or local databases change, screen widgets and domain rules stay protected.`,
    contentAr: `تفرض المعمارية النظيفة حدوداً واضحة بين منطق البيزنس وقواعد البيانات وواجهات Flutter.

### الطبقات الثلاث الأساسية
1. **طبقة النطاق (Domain)**: كود Dart نقي يضم الكيانات وحالات الاستخدام وعقود المستودعات بدون أي اعتماد على الواجهة.
2. **طبقة البيانات (Data)**: تنفذ عقود المستودعات وتربط واجهات Dio بالتخزين المحلي Drift مع تحويل الـ DTOs.
3. **طبقة العرض (Presentation)**: تدير BLoC وCubit حالات الشاشة بثبات وتوقع كامل.

\`\`\`dart
class GetUserData {
  final UserRepository repository;
  const GetUserData(this.repository);

  Future<Either<Failure, UserEntity>> call(String userId) {
    return repository.getUserProfile(userId);
  }
}
\`\`\`

### الفائدة في المشاريع الحية
عند تغيير الـ API أو قاعدة البيانات، تظل الشاشات وقواعد الأعمال محمية دون كسر.`,
  },
  {
    id: "flutter-performance-profiling",
    title: "Keeping Flutter Locked at 60 FPS: Isolates, RepaintBoundary & buildWhen",
    titleAr: "تثبيت أداء Flutter على 60 FPS: Isolates وRepaintBoundary",
    slug: "flutter-performance-profiling",
    category: "Software Engineering",
    date: "Oct 2025",
    dateAr: "أكتوبر 2025",
    readTime: "4 min read",
    readTimeAr: "4 دقائق للقراءة",
    excerpt:
      "Practical Flutter DevTools profiling patterns to eliminate scroll jank, narrow widget rebuilds, and move heavy parsing off the UI thread.",
    excerptAr:
      "خطوات عملية باستخدام DevTools لمنع تقطيع السكرول وعزل إعادة الرسم ونقل المعالجة الثقيلة خارج خيط الواجهة.",
    tags: ["60 FPS", "Flutter DevTools", "Isolates", "RepaintBoundary"],
    codeSnippet: `// Offload Parsing + Narrow BlocBuilder Scope
final items = await compute(parseCatalogItems, rawJson);

BlocBuilder<CartBloc, CartState>(
  buildWhen: (prev, curr) => prev.itemCount != curr.itemCount,
  builder: (context, state) => CartBadge(count: state.itemCount),
);`,
    content: `Maintaining responsive 60–120 FPS motion on mid-range Android devices requires controlling build scope and GPU raster areas.

### Three Core Techniques
- **Background Isolates**: Move heavy JSON parsing off the main thread via compute().
- **RepaintBoundary**: Isolate pulsing loaders or live timers so they do not repaint parent trees.
- **Selective buildWhen**: Rebuild only the exact widget leaf tied to mutated properties.

\`\`\`dart
final items = await compute(parseCatalogItems, rawJson);

BlocBuilder<CartBloc, CartState>(
  buildWhen: (prev, curr) => prev.itemCount != curr.itemCount,
  builder: (context, state) => CartBadge(count: state.itemCount),
);
\`\`\``,
    contentAr: `تحقيق سلاسة 60–120 إطاراً في الثانية على الأجهزة المتوسطة يتطلب تقليل تكلفة إعادة البناء والطلاء على GPU.

### ثلاث تقنيات أساسية
- **Dart Isolates**: نقل تحليل البيانات الكبيرة عبر compute() بعيداً عن خيط الواجهة.
- **RepaintBoundary**: عزل العناصر المتحركة حتى لا تعيد رسم الشاشة كلها في كل إطار.
- **شروط buildWhen**: تحديث الجزء المتغير فقط من الشاشة دون إعادة بناء الشجرة بالكامل.

\`\`\`dart
final items = await compute(parseCatalogItems, rawJson);

BlocBuilder<CartBloc, CartState>(
  buildWhen: (prev, curr) => prev.itemCount != curr.itemCount,
  builder: (context, state) => CartBadge(count: state.itemCount),
);
\`\`\``,
  },

  // 02 · Built Projects
  {
    id: "noorak-offline-adhan-fts5",
    title: "Inside Noorak: 16,674 Offline Hadiths, Native Adhan & Win32 Direct2D Island",
    titleAr: "من كواليس نُورَك: فهرسة 16,674 حديثاً ومحرك الأذان والجزيرة التفاعلية Direct2D",
    slug: "noorak-offline-adhan-fts5",
    category: "Built Projects",
    date: "Nov 2026",
    dateAr: "نوفمبر 2026",
    readTime: "7 min read",
    readTimeAr: "7 دقائق للقراءة",
    excerpt:
      "How Noorak combines Drift FTS5 offline search, autonomous Kotlin/Swift Adhan engines, and a Win32/Direct2D Windows Desktop Island across 159 automated tests.",
    excerptAr:
      "كيف يجمع نُورَك بين بحث FTS5 لـ 16,674 حديثاً، محرك الأذان الأصلي على Android/iOS، والجزيرة التفاعلية Direct2D على Windows مع بوابة Next.js 16.4.",
    tags: ["Noorak", "Drift FTS5", "Win32 / Direct2D", "Kotlin & Swift"],
    codeSnippet: `-- Drift SQLite FTS5 Virtual Index Query (<50ms)
SELECT rowid, arabic_text, book_name
FROM hadiths_fts
WHERE hadiths_fts MATCH ?
ORDER BY rank LIMIT 30;`,
    content: `Building Noorak meant guaranteeing two non-negotiable promises: zero trackers and autonomous offline reliability across Android, iOS, Windows Desktop (v0.1.0-beta.1), and the Next.js 16.4 + Supabase portal.

### Architectural Decisions Behind Noorak
1. **FTS5 Full-Text Indexing**: Indexing 16,674 narrations inside SQLite FTS5 delivered sub-50ms offline Arabic & English search.
2. **Autonomous Native Engines**: Android (Kotlin adhan2 14-day schedule + 03:15 AM replenish + SanctuaryLockActivity) and iOS (Swift 64-notification rolling scheduler + BGAppRefreshTask) paired with Post-Prayer Check-Ins.
3. **Win32/Direct2D Sanctuary Deck v3 & Web Portal**: Focus-free DirectWrite desktop island with 0% idle polling alongside noorak.vercel.app (Auto-OS ABI/Windows router, SHA-256, llms.txt, and 159 Flutter tests + 24 web i18n tests).

\`\`\`sql
-- Drift SQLite FTS5 Virtual Index Query (<50ms)
SELECT rowid, arabic_text, book_name
FROM hadiths_fts
WHERE hadiths_fts MATCH ?
ORDER BY rank LIMIT 30;
\`\`\``,
    contentAr: `بناء منظومة نُورَك قام على مبدأين أساسيين: صفر إعلانات أو تتبع، واعتمادية كاملة بدون إنترنت عبر Android و iOS و Windows Desktop (v0.1.0-beta.1) وبوابة Next.js 16.4 + Supabase.

### أهم القرارات الهندسية في نُورَك
1. **فهرسة FTS5 النصية**: فهرسة 16,674 حديثاً داخل SQLite وفّرت بحثاً عربياً وإنجليزياً في أقل من 50ms محلياً.
2. **محرك الأذان ومتابعة الصلاة الأصلي**: جدولة فلكية ذاتية التجدد في Android (Kotlin + adhan2) و iOS (Swift + BGAppRefreshTask) مع شاشة قفل أصلية وإشعار متابعة ما بعد الأذان.
3. **الجزيرة التفاعلية Direct2D وبوابة الويب**: نافذة Win32 شفافة بلا استهلاك للموارد بجانب بوابة noorak.vercel.app (توجيه تلقائي لملفات Android و Windows Beta وتوثيق SHA-256 و llms.txt مع 159 اختباراً للتطبيق و 24 اختباراً للبوابة).

\`\`\`sql
-- Drift SQLite FTS5 Virtual Index Query (<50ms)
SELECT rowid, arabic_text, book_name
FROM hadiths_fts
WHERE hadiths_fts MATCH ?
ORDER BY rank LIMIT 30;
\`\`\``,
  },
  {
    id: "mot7km-offline-pos-sync",
    title: "Inside Mot7km POS: Zero-Downtime Checkout & Multi-Branch SignalR Sync",
    titleAr: "كواليس كاشير متحكم (Mot7km): العمل عند انقطاع النت ومزامنة الفروع",
    slug: "mot7km-offline-pos-sync",
    category: "Built Projects",
    date: "May 2026",
    dateAr: "مايو 2026",
    readTime: "6 min read",
    readTimeAr: "6 دقائق للقراءة",
    excerpt:
      "Designing an offline-resilient Flutter Desktop POS paired with SignalR live kitchen sync, 4-tier RBAC, and ASP.NET Core / NestJS contracts.",
    excerptAr:
      "تصميم نظام كاشير Desktop يعمل بسلاسة عند سقوط الإنترنت مع مزامنة SignalR للمطبخ وصلاحيات الفروع الـ RBAC.",
    tags: ["Mot7km", "Flutter Desktop", "SignalR", "RBAC"],
    codeSnippet: `// Local Write-Ahead Cashier Queue + SignalR Reconcile
Future<void> submitOrderOfflineFirst(OrderDraft draft) async {
  final localId = await localPosDb.enqueuePendingOrder(draft);
  emit(CashierState.receiptPrinted(localId));
  unawaited(syncCoordinator.flushWhenOnline());
}`,
    content: `In live restaurants and cafés, unstable Wi-Fi cannot freeze the cashier register during rush hour.

### How Mot7km Handles Connectivity Drops
- **Local-First Receipt Printing**: Orders commit to local persistence immediately so cashiers print receipts with 0ms wait.
- **4-Tier Branch Isolation**: Owner, Manager, Cashier, and Worker scopes are enforced cleanly across Desktop POS, Mobile Ops, and owner dashboards.
- **SignalR Live Hub**: The moment connectivity recovers, queued branch orders sync cleanly to kitchen monitors without duplicate billing.

\`\`\`dart
Future<void> submitOrderOfflineFirst(OrderDraft draft) async {
  final localId = await localPosDb.enqueuePendingOrder(draft);
  emit(CashierState.receiptPrinted(localId));
  unawaited(syncCoordinator.flushWhenOnline());
}
\`\`\``,
    contentAr: `في المطاعم والكافيهات المزدحمة، ضعف الإنترنت لا يمكن أن يوقف الكاشير أو يعطل طباعة الفواتير وقت الذروة.

### كيف تحل منظومة متحكم هذه التحديات؟
- **تسجيل وطباعة محلية فورية**: يُحفظ الطلب محلياً أولاً ليطبع الكاشير الفاتورة في لحظتها بدون انتظار الشبكة.
- **عزل الفروع بـ 4 مستويات RBAC**: صلاحيات دقيقة للمالك والمدير والكاشير والعامل عبر سطح المكتب والموبايل والويب.
- **مزامنة SignalR فورية**: بمجرد عودة الاتصال تُرسل الطلبات المعلقة لشاشات المطبخ وتقارير المالك بدون تكرار فواتير.

\`\`\`dart
Future<void> submitOrderOfflineFirst(OrderDraft draft) async {
  final localId = await localPosDb.enqueuePendingOrder(draft);
  emit(CashierState.receiptPrinted(localId));
  unawaited(syncCoordinator.flushWhenOnline());
}
\`\`\``,
  },

  // 03 · Applied AI
  {
    id: "hybrid-rag-page-citations",
    title: "Building StudySync Hybrid RAG: Vector + BM25 Search with Page Citations",
    titleAr: "بناء محرك ذكاء اصطناعي بدون هلوسة: ChromaDB + BM25 مع توثيق الصفحات",
    slug: "hybrid-rag-page-citations",
    category: "Applied AI",
    date: "Jan 2026",
    dateAr: "يناير 2026",
    readTime: "6 min read",
    readTimeAr: "6 دقائق للقراءة",
    excerpt:
      "Lessons from wiring a CPU-friendly Python RAG pipeline that retrieves bilingual lecture chunks and streams cited answers over SSE.",
    excerptAr:
      "تجربة عملية في بناء محرك Python RAG خفيف يبحث دلالياً ولفظياً في المحاضرات ويُرجع رقم الصفحة الدقيق عبر SSE.",
    tags: ["Python RAG", "ChromaDB ONNX", "BM25", "SSE"],
    codeSnippet: `# Hybrid Vector + Keyword Score Fusion (RRF)
dense_hits = chroma.query(query_texts=[q], n_results=12)
sparse_hits = bm25_index.search(tokenize_bilingual(q), top_k=12)
ranked_chunks = reciprocal_rank_fusion(dense_hits, sparse_hits)
# Stream cited response including exact slide / PDF page_number`,
    content: `Pure semantic vector search often misses exact course codes or Arabic terminology; combining dense embeddings with BM25 lexical matching solved both problems on affordable CPU servers.

### What Worked in StudySync AI
1. **ONNX Embeddings on CPU**: Kept embedding latency predictable without requiring GPU instances.
2. **Reciprocal Rank Fusion (RRF)**: Blended semantic similarity from ChromaDB with exact keyword matching from BM25.
3. **Mandatory Citation Guardrails**: Every streamed SSE token block traces directly back to source filename and page number.

\`\`\`python
dense_hits = chroma.query(query_texts=[q], n_results=12)
sparse_hits = bm25_index.search(tokenize_bilingual(q), top_k=12)
ranked_chunks = reciprocal_rank_fusion(dense_hits, sparse_hits)
\`\`\``,
    contentAr: `البحث الدلالي وحده قد يخطئ المصطلحات الدقيقة أو الكلمات العربية المتخصصة، لذلك جمعنا بين الـ Embeddings وBM25 على خوادم CPU بتكلفة اقتصادية.

### ما الذي نجح في مساعد StudySync الذكي؟
1. **نماذج ONNX بدون GPU**: استجابة مستقرة وسريعة على معالجات CPU العادية.
2. **الدمج الهجين (RRF)**: جمع نتائج المعنى من ChromaDB مع المطابقة اللفظية الدقيقة من BM25.
3. **التوثيق الإجباري**: ربط كل إجابة مباشرة باسم ملف المحاضرة ورقم الصفحة مع البث المباشر عبر SSE.

\`\`\`python
dense_hits = chroma.query(query_texts=[q], n_results=12)
sparse_hits = bm25_index.search(tokenize_bilingual(q), top_k=12)
ranked_chunks = reciprocal_rank_fusion(dense_hits, sparse_hits)
\`\`\``,
  },

  // 04 · Learning Log
  {
    id: "learning-log-fullstack-rls",
    title: "What I Learned Combining Flutter Clean Arch with Next.js 16 & Supabase RLS",
    titleAr: "دروس تعلمتها من دمج معمارية Flutter مع Next.js 16 وSupabase RLS",
    slug: "learning-log-fullstack-rls",
    category: "Learning Log",
    date: "Apr 2026",
    dateAr: "أبريل 2026",
    readTime: "5 min read",
    readTimeAr: "5 دقائق للقراءة",
    excerpt:
      "Honest takeaways from shipping full-stack client admin dashboards alongside mobile apps—security policies, spec-driven AI workflows, and real trade-offs.",
    excerptAr:
      "خلاصة ما تعلمته عملياً من بناء لوحات تحكم Supabase وحماية البيانات بالـ RLS بجانب تطوير الموبايل واستخدام أدوات الـ AI الحديثة.",
    tags: ["Learning Log", "Supabase RLS", "Next.js 16", "Spec-Driven"],
    codeSnippet: `-- Supabase Row-Level Security Keeping Admin Mutations Strictly Scoped
create policy "Owner manages portfolio entries"
on public.projects for all
using (auth.uid() = owner_id)
with check (auth.uid() = owner_id);`,
    content: `Expanding from pure Flutter engineering into full-stack portals with Next.js 16 and Supabase changed how I design systems end to end.

### Biggest Practical Takeaways So Far
- **Database Security at the Row Level**: Writing RLS rules directly in PostgreSQL eliminated fragile API permission boilerplate across client admin dashboards.
- **Spec-Driven AI Workflows**: Giving coding agents crisp architecture contracts first produces cleaner, testable modules instead of throwaway prototypes.
- **Shared Contracts First**: Defining response payloads before coding Mobile or Web UI saves days of integration rewrites.

\`\`\`sql
create policy "Owner manages portfolio entries"
on public.projects for all
using (auth.uid() = owner_id)
with check (auth.uid() = owner_id);
\`\`\``,
    contentAr: `التوسع من بناء تطبيقات Flutter إلى إطلاق بوابات متكاملة بـ Next.js 16 وSupabase غيّر طريقة تفكيري في تصميم الأنظمة من البداية للنهاية.

### أهم الدروس التي استفدت منها عملياً حتى الآن
- **أمان البيانات داخل قاعدة البيانات نفسها (RLS)**: كتابة صلاحيات الوصول في PostgreSQL مباشرة وفّرت تعقيداً كبيراً في لوحات تحكم العملاء.
- **هندسة المواصفات مع أدوات AI**: تحديد البنية والشروط قبل التنفيذ ينتج كوداً منظماً وقابلاً للصيانة أسرع بكتير.
- **توحيد عقود البيانات مبكراً**: الاتفاق على شكل الـ API قبل برمجة الموبايل أو الويب يمنع أياماً من إعادة الشغل.

\`\`\`sql
create policy "Owner manages portfolio entries"
on public.projects for all
using (auth.uid() = owner_id)
with check (auth.uid() = owner_id);
\`\`\``,
  },

  // 05 · Client ROI (Recommended 5th Track)
  {
    id: "single-codebase-client-roi",
    title: "When One Codebase Saves 50%: Mobile + Desktop Economics for Founders",
    titleAr: "امتى كود واحد يوفر 50% من التكلفة؟ معادلة الموبايل وسطح المكتب للبيزنس",
    slug: "single-codebase-client-roi",
    category: "Client ROI",
    date: "Mar 2026",
    dateAr: "مارس 2026",
    readTime: "5 min read",
    readTimeAr: "5 دقائق للقراءة",
    excerpt:
      "A transparent breakdown for founders and agencies on when unified Flutter delivery outperforms separate native mobile and desktop teams.",
    excerptAr:
      "دليل عملي للمؤسسين والشركات: متى يحقق تطوير iOS وAndroid وWindows من كود واحد سرعة إطلاق وتوفير حقيقي في الصيانة؟",
    tags: ["Client ROI", "Single Codebase", "Product Strategy", "POS"],
    codeSnippet: `// Shared Business Rules Across Mobile & Desktop
class CalculateOrderTotalUseCase {
  OrderTotals execute(List<OrderItem> items, TaxPolicy policy) {
    // Runs identically on iOS, Android, and Windows Desktop POS
    return OrderTotals.compute(items, policy);
  }
}`,
    content: `When founders plan a product targeting phones and cashier/office desktops, hiring three separate native teams multiplies delays and calculation bugs.

### Where Unified Engineering Delivers Real ROI
1. **Zero Business Logic Drift**: Discounts, invoices, and permissions compute identically across Android, iOS, and Windows Desktop.
2. **Half the Maintenance Cost**: One modular Domain layer means updating a tax rule or workflow ships everywhere together.
3. **Weekly Testable Progress**: Vertical feature slices let stakeholders verify working builds from Week 2 instead of waiting months.

\`\`\`dart
class CalculateOrderTotalUseCase {
  OrderTotals execute(List<OrderItem> items, TaxPolicy policy) {
    return OrderTotals.compute(items, policy);
  }
}
\`\`\``,
    contentAr: `عندما يخطط صاحب عمل لمنتج يعمل على الموبايل والكاشير أو الكمبيوتر معاً، بناء 3 فرق منفصلة يضاعف التكلفة وأخطاء اختلاف الحسابات.

### أين يظهر العائد الحقيقي للكود الموحد؟
1. **تطابق الحسابات 100%**: نفس قواعد الخصومات والفواتير والصلاحيات تعمل بدقة متطابقة على الموبايل والويندوز.
2. **توفير ~50% في الصيانة والتطوير**: أي تعديل في منطق البيزنس يُطبق في طبقة واحدة وينعكس على جميع الأجهزة فوراً.
3. **نتائج أسبوعية ملموسة**: تسليم نسخ قابلة للتجربة أسبوعياً يضمن وضوح المسار وسرعة الوصول للسوق.

\`\`\`dart
class CalculateOrderTotalUseCase {
  OrderTotals execute(List<OrderItem> items, TaxPolicy policy) {
    return OrderTotals.compute(items, policy);
  }
}
\`\`\``,
  },
];
