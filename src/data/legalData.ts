export type LegalDocKey = "privacy" | "terms";

export interface LegalSummaryPoint {
  id: string;
  labelEn: string;
  labelAr: string;
  valueEn: string;
  valueAr: string;
}

export interface LegalClause {
  id: string;
  index: string;
  titleEn: string;
  titleAr: string;
  bodyEn: string;
  bodyAr: string;
  bulletsEn?: string[];
  bulletsAr?: string[];
  noteEn?: string;
  noteAr?: string;
}

export interface LegalDocumentData {
  key: LegalDocKey;
  eyebrowEn: string;
  eyebrowAr: string;
  titleEn: string;
  titleAccentEn: string;
  titleAr: string;
  titleAccentAr: string;
  subtitleEn: string;
  subtitleAr: string;
  effectiveDateEn: string;
  effectiveDateAr: string;
  summary: LegalSummaryPoint[];
  clauses: LegalClause[];
}

export const PRIVACY_POLICY_DATA: LegalDocumentData = {
  key: "privacy",
  eyebrowEn: "LEGAL // PRIVACY POLICY",
  eyebrowAr: "قانوني // سياسة الخصوصية",
  titleEn: "Privacy",
  titleAccentEn: "Policy.",
  titleAr: "سياسة",
  titleAccentAr: "الخصوصية.",
  subtitleEn:
    "How ibrahimdawood.vercel.app respects your privacy—zero ad trackers, zero hidden databases, and full transparency on local preferences and direct inquiries.",
  subtitleAr:
    "كيف يحترم موقع ibrahimdawood.vercel.app خصوصيتك — بدون متعقّبات إعلانية أو قواعد بيانات خفية، وبشفافية كاملة حول التفضيلات المحلية والتواصل المباشر.",
  effectiveDateEn: "Effective: December 2026",
  effectiveDateAr: "سارية اعتباراً من: ديسمبر 2026",
  summary: [
    {
      id: "zero-tracking",
      labelEn: "Tracking & Ads",
      labelAr: "التتبع والإعلانات",
      valueEn: "Zero ad pixels or third-party trackers",
      valueAr: "صفر بيكسلات إعلانية أو تتبع خارجي",
    },
    {
      id: "local-prefs",
      labelEn: "Browser Storage",
      labelAr: "تخزين المتصفح",
      valueEn: "Only UI language preference (localStorage)",
      valueAr: "تفضيل اللغة فقط محلياً (localStorage)",
    },
    {
      id: "direct-contact",
      labelEn: "Inquiry Handling",
      labelAr: "التواصل المباشر",
      valueEn: "Direct Email / WhatsApp initiated by you",
      valueAr: "بريد مباشر أو واتساب بإرادتك الكاملة",
    },
  ],
  clauses: [
    {
      id: "overview",
      index: "01",
      titleEn: "Overview & Privacy Commitment",
      titleAr: "نظرة عامة والالتزام بالخصوصية",
      bodyEn:
        "This website (ibrahimdawood.vercel.app) is the personal software engineering portfolio of Ibrahim Dawood (Ibrahim Nasser Dawood). It is engineered with privacy by default: you can browse every case study, technical article, and architectural benchmark without creating an account or being profiled.",
      bodyAr:
        "يمثل هذا الموقع (ibrahimdawood.vercel.app) الملف الشخصي والهندسي لإبراهيم داود (إبراهيم ناصر داود). تم بناؤه بمبدأ الخصوصية افتراضياً: يمكنك تصفح كل دراسات الحالة والمقالات والاختبارات المعمارية بدون إنشاء حساب أو تتبع سلوكك.",
    },
    {
      id: "data-collected",
      index: "02",
      titleEn: "Information Collected (and What We Never Collect)",
      titleAr: "البيانات التي يتم التعامل معها (وما لا نجمعه أبداً)",
      bodyEn:
        "We intentionally minimize data collection so your visit stays lightweight and private.",
      bodyAr:
        "نقلّص التعامل مع البيانات إلى الحد الأدنى الممكن لتبقى زيارتك خفيفة وآمنة تماماً.",
      bulletsEn: [
        "No cookies for advertising, retargeting, or cross-site behavioral tracking.",
        "No hidden database storing contact form submissions on this portfolio.",
        "Local UI Preferences: Your chosen interface language (preferred_locale: 'en' or 'ar') is saved strictly inside your own browser's localStorage and never leaves your device.",
        "Self-Hosted Typography: All display, body, and monospace fonts are self-hosted via Next.js builds, avoiding third-party font tracking calls during browsing.",
      ],
      bulletsAr: [
        "لا نستخدم أي ملفات تعريف ارتباط (Cookies) للإعلانات أو إعادة الاستهداف أو تتبع النشاط.",
        "لا توجد قاعدة بيانات خفية تخزّن تلقائياً ما تكتبه داخل نموذج التواصل في البورتفوليو.",
        "التفضيلات المحلية فقط: يتم حفظ اختيار اللغة (preferred_locale) داخل localStorage في متصفحك فقط ولا يُرسل لأي سيرفر.",
        "خطوط مستضافة محلياً: جميع الخطوط مدمجة ومستضافة ذاتياً عبر Next.js بدون استدعاءات تتبع خارجية أثناء التصفح.",
      ],
    },
    {
      id: "direct-inquiries",
      index: "03",
      titleEn: "Contact Form, Email & WhatsApp Inquiries",
      titleAr: "نموذج التواصل والبريد الإلكتروني وواتساب",
      bodyEn:
        "When you fill out the project scope form on /contact, clicking submit prepares a direct email draft (mailto:) in your email app or opens a pre-filled WhatsApp chat (wa.me) controlled entirely by you.",
      bodyAr:
        "عند تعبئة نموذج مشروعك في صفحة /contact، يقوم زر الإرسال بتجهيز مسودة بريد إلكتروني مباشرة عبر تطبيق البريد لديك (mailto:) أو فتح محادثة واتساب جاهزة (wa.me) تحت تحكمك الكامل.",
      bulletsEn: [
        "Any details you voluntarily email or message (name, email, project scope, company details) are used solely to reply to your inquiry, estimate scope, or discuss employment/collaboration.",
        "We never sell, rent, or trade your contact details with third parties or marketing lists.",
      ],
      bulletsAr: [
        "أي بيانات ترسلها طواعية عبر البريد أو واتساب (الاسم، البريد، تفاصيل المشروع) تُستخدم حصراً للرد عليك وتقدير نطاق المشروع أو مناقشة فرص العمل.",
        "لا نبيع ولا نؤجر ولا نشارك بيانات تواصلك مطلقاً مع أي طرف ثالث أو قوائم تسويقية.",
      ],
    },
    {
      id: "hosting-logs",
      index: "04",
      titleEn: "Infrastructure & Standard Edge Logs",
      titleAr: "الاستضافة وسجلات الخادم القياسية",
      bodyEn:
        "This portfolio is delivered as a static Next.js site hosted on Vercel. Like any web infrastructure provider, Vercel may process transient technical metadata (such as IP address, request timestamp, HTTP status, and user-agent) strictly for edge routing, DDoS protection, and uptime reliability.",
      bodyAr:
        "يتم نشر الموقع كصفحات Next.js ثابتة عبر منصة Vercel. وكأي مزوّد بنية تحتية للويب، قد تعالج خوادم Vercel بيانات تقنية مؤقتة (مثل عنوان الـ IP وتوقيت الطلب ونوع المتصفح) حصراً لتوجيه الشبكة والحماية من الهجمات واستقرار الخدمة.",
    },
    {
      id: "external-links",
      index: "05",
      titleEn: "External Links & Standalone Products",
      titleAr: "الروابط الخارجية والمنتجات المستقلة",
      bodyEn:
        "Pages on this portfolio link to external platforms including GitHub, LinkedIn, WhatsApp, and standalone live products such as Noorak (noorak.vercel.app). Once you leave ibrahimdawood.vercel.app, those destinations operate under their own independent privacy policies.",
      bodyAr:
        "تحتوي صفحات البورتفوليو على روابط خارجية مثل GitHub وLinkedIn وWhatsApp وبوابات منتجات مستقلة مثل نُورَك (noorak.vercel.app). عند انتقالك خارج ibrahimdawood.vercel.app تخضع تلك الوجهات لسياسات الخصوصية الخاصة بها.",
    },
    {
      id: "your-rights",
      index: "06",
      titleEn: "Your Data Rights & Deletion Requests",
      titleAr: "حقوقك في البيانات وطلبات الحذف",
      bodyEn:
        "You may clear your local language preference at any time through your browser settings. If you previously emailed project or recruitment details and would like that correspondence permanently deleted from our inbox, reach out directly and we will confirm deletion promptly.",
      bodyAr:
        "يمكنك مسح تفضيل اللغة المحلي في أي وقت من إعدادات متصفحك. وإذا سبق وأرسلت تفاصيل مشروع أو توظيف عبر البريد وترغب في حذف المراسلات نهائياً، راسلنا مباشرة وسيتم الحذف والتأكيد فوراً.",
      noteEn:
        "Updates to this policy will be published on this page with a revised effective date.",
      noteAr:
        "أي تحديث مستقبلي لسياسة الخصوصية سيُنشر في هذه الصفحة مع تحديث تاريخ السريان في الأعلى.",
    },
  ],
};

export const TERMS_OF_USE_DATA: LegalDocumentData = {
  key: "terms",
  eyebrowEn: "LEGAL // TERMS OF USE",
  eyebrowAr: "قانوني // شروط الاستخدام",
  titleEn: "Terms of",
  titleAccentEn: "Use.",
  titleAr: "شروط",
  titleAccentAr: "الاستخدام.",
  subtitleEn:
    "Clear, fair guidelines covering portfolio content, intellectual property, educational code snippets, and how formal software engagements are governed.",
  subtitleAr:
    "ضوابط واضحة وعادلة تحكم استخدام محتوى الموقع، حقوق الملكية الفكرية، الأمثلة البرمجية التعليمية، وآلية التعاقد الرسمي على المشاريع.",
  effectiveDateEn: "Effective: December 2026",
  effectiveDateAr: "سارية اعتباراً من: ديسمبر 2026",
  summary: [
    {
      id: "ip-respect",
      labelEn: "Brand & Content IP",
      labelAr: "الملكية الفكرية",
      valueEn: "Original branding, copy & case studies reserved",
      valueAr: "الهوية والنصوص ودراسات الحالة محفوظة",
    },
    {
      id: "code-snippets",
      labelEn: "Technical Snippets",
      labelAr: "الأمثلة البرمجية",
      valueEn: "Educational reference, provided as-is",
      valueAr: "مرجع تعليمي يُقدَّم كما هو",
    },
    {
      id: "contracts",
      labelEn: "Client Work",
      labelAr: "التعاقد على المشاريع",
      valueEn: "Governed by a signed Statement of Work",
      valueAr: "يُحكم باتفاقية ونطاق عمل موقّع (SOW)",
    },
  ],
  clauses: [
    {
      id: "acceptance",
      index: "01",
      titleEn: "Acceptance of Terms",
      titleAr: "الموافقة على الشروط",
      bodyEn:
        "By accessing or browsing ibrahimdawood.vercel.app, you agree to these Terms of Use. This website showcases software engineering case studies, architectural decisions, and contact channels for Ibrahim Dawood (Ibrahim Nasser Dawood).",
      bodyAr:
        "بدخولك وتصفحك لموقع ibrahimdawood.vercel.app، فإنك توافق على شروط الاستخدام هذه. يُخصص الموقع لعرض دراسات الحالة الهندسية والقرارات المعمارية وقنوات التواصل الخاصة بإبراهيم داود (إبراهيم ناصر داود).",
    },
    {
      id: "intellectual-property",
      index: "02",
      titleEn: "Intellectual Property & Brand Assets",
      titleAr: "الملكية الفكرية والأصول البصرية",
      bodyEn:
        "Unless explicitly attributed to a third-party open-source library or client trademark, all original site content—including the custom ID monogram, editorial layouts, interactive UI mockups, photography, and written case studies—is the intellectual property of Ibrahim Dawood.",
      bodyAr:
        "ما لم يُنسب صراحةً إلى مكتبة مفتوحة المصدر أو علامة تجارية لعميل، فإن جميع محتويات الموقع الأصلية — بما في ذلك شعار ID، التصاميم التحريرية، الموكابس التفاعلية، الصور، ودراسات الحالة المكتوبة — هي ملكية فكرية محفوظة لإبراهيم داود.",
      bulletsEn: [
        "You may share links to any page or quote brief excerpts with clear attribution and a link back.",
        "You may not clone, re-skin, or republish this portfolio's brand assets, personal photography, or full case-study copy as your own.",
      ],
      bulletsAr: [
        "يُرحب بمشاركة روابط الصفحات أو اقتباس فقرات موجزة مع ذكر المصدر ورابط الصفحة بوضوح.",
        "لا يجوز نسخ الهوية البصرية أو الصور الشخصية أو إعادة نشر دراسات الحالة كاملة ونسبتها لجهة أخرى.",
      ],
    },
    {
      id: "code-examples",
      index: "03",
      titleEn: "Technical Articles & Code Snippets",
      titleAr: "المقالات التقنية والمقاطع البرمجية",
      bodyEn:
        "Code snippets featured in /blog and /work (such as Drift FTS5, Isolate.run, BLoC buildWhen, and Clean Architecture patterns) are published for educational study and engineering review.",
      bodyAr:
        "المقاطع البرمجية المنشورة في /blog و/work (مثل أنماط Drift FTS5 وIsolate.run وBLoC buildWhen وClean Architecture) معروضة لغرض الفائدة التعليمية والتقييم الهندسي.",
      bulletsEn: [
        "You are welcome to learn from and adapt short architectural patterns shown in articles for your own projects.",
        "All snippets are provided 'as-is' without warranty of fitness for a specific production workload—always test and audit code in your own environment.",
      ],
      bulletsAr: [
        "يمكنك التعلم من الأنماط المعمارية القصيرة وتكييفها بمسؤولية داخل مشاريعك الخاصة.",
        "تُقدّم جميع الأمثلة «كما هي» بدون ضمان ملاءمتها المباشرة لكل بيئة إنتاجية — يُنصح دائماً بالاختبار والمراجعة ضمن نظامك.",
      ],
    },
    {
      id: "engagements",
      index: "04",
      titleEn: "Project Inquiries, Estimates & Freelance Agreements",
      titleAr: "طلبات المشاريع والتقديرات واتفاقيات العمل",
      bodyEn:
        "Indicative timelines (such as Days 1–3 or Weeks 2–5), architectural examples, and scope options displayed on this website are informational guides only.",
      bodyAr:
        "المدد الزمنية الاسترشادية (مثل Days 1–3 أو Weeks 2–5) وخيارات النطاق المعروضة على الموقع هي مؤشرات تعريفية فقط ولا تشكل التزاماً تعاقدياً تلقائياً.",
      bulletsEn: [
        "Sending an inquiry via email or WhatsApp does not establish a binding client-contractor relationship.",
        "Actual deliverables, milestones, payment schedules, confidentiality (NDA), and 100% source-code IP handover are governed exclusively by a mutually agreed written Statement of Work (SOW) or service contract.",
      ],
      bulletsAr: [
        "إرسال استفسار عبر البريد أو واتساب لا يُنشئ علاقة تعاقدية ملزمة بشكل تلقائي.",
        "المخرجات الفعلية، المواعيد، الدفعات، السرية (NDA)، ونقل ملكية الكود بنسبة 100% تحكمها حصراً اتفاقية عمل مكتوبة وموقّعة (SOW) بين الطرفين.",
      ],
    },
    {
      id: "acceptable-use",
      index: "05",
      titleEn: "Acceptable Use & Third-Party Links",
      titleAr: "الاستخدام المقبول والروابط الخارجية",
      bodyEn:
        "You agree not to disrupt site availability, attempt unauthorized probing, or scrape contact channels for automated spam. External links (GitHub, LinkedIn, live client/product demos) are provided for convenience; we are not responsible for the uptime or policies of third-party services.",
      bodyAr:
        "توافق على عدم تعطيل الموقع أو محاولة الفحص غير المصرّح به أو جمع بيانات التواصل لأغراض الرسائل المزعجة (Spam). الروابط الخارجية متاحة للتيسير ولا نتحمل مسؤولية توافر أو سياسات الخدمات الخارجية.",
    },
    {
      id: "disclaimer",
      index: "06",
      titleEn: "Disclaimer, Liability & Updates",
      titleAr: "إخلاء المسؤولية والتحديثات",
      bodyEn:
        "This website is provided on an 'as-is' and 'as-available' basis. To the fullest extent permitted by applicable law, Ibrahim Dawood shall not be liable for any indirect or incidental damages arising from browsing this informational website or relying on general technical articles.",
      bodyAr:
        "يُقدّم هذا الموقع كما هو وحسب التوافر. وإلى أقصى حد يسمح به القانون، لا يتحمل إبراهيم داود مسؤولية أي أضرار غير مباشرة ناتجة عن تصفح الموقع أو الاعتماد غير المختبر على المقالات التقنية العامة.",
      noteEn:
        "We may refine these Terms of Use as the portfolio evolves; continued browsing after an update constitutes acceptance of the revised terms.",
      noteAr:
        "قد نقوم بتحديث شروط الاستخدام هذه مع تطور الموقع؛ ويعني استمرارك في التصفح بعد التحديث قبولك بالصيغة المحدّثة.",
    },
  ],
};
