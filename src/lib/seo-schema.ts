import type { ArticleModel } from "@/data/insightsData";
import type { CertificateModel, ProjectModel } from "@/data/portfolioData";
import { BRAND_NAME_AR, BRAND_NAME_EN, DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo";

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const SERVICE_ID = `${SITE_URL}/#service`;

export interface BreadcrumbItemInput {
  name: string;
  path: string;
}

export interface FaqSchemaInput {
  question: string;
  answer: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItemInput[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildGlobalGraphSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: BRAND_NAME_EN,
        alternateName: [
          BRAND_NAME_AR,
          "إبراهيم ناصر",
          "إبراهيم ناصر داود",
          "Ibrahim Nasser",
          "Ibrahim Nasser Dawood",
        ],
        jobTitle:
          "Software Engineer & Cross-Platform Flutter Developer | مهندس برمجيات ومطور تطبيقات",
        description:
          "Cross-platform Software Engineer building offline-first Mobile (Android/iOS), Windows Desktop POS, Web, and Hybrid AI systems — مهندس برمجيات ومطور تطبيقات فلاتر ومواقع في مصر.",
        image: DEFAULT_OG_IMAGE,
        url: SITE_URL,
        email: "mailto:12baraka34@gmail.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Ismailia",
          addressRegion: "Ismailia Governorate",
          addressCountry: "EG",
        },
        knowsLanguage: ["ar", "en"],
        knowsAbout: [
          "Flutter",
          "Dart",
          "Clean Architecture",
          "BLoC State Management",
          "Drift SQLite",
          "SOLID Principles",
          "ASP.NET Core",
          "NestJS",
          "Next.js",
          "Supabase",
          "Python Hybrid RAG",
          "تطوير تطبيقات الموبايل",
          "تطوير تطبيقات فلاتر",
          "أنظمة نقاط البيع POS",
          "تطوير تطبيقات سطح المكتب",
        ],
        alumniOf: {
          "@type": "EducationalOrganization",
          name: "Suez Canal University · جامعة قناة السويس",
        },
        worksFor: {
          "@type": "Organization",
          name: "Mot7km · متحكم",
        },
        sameAs: [
          "https://github.com/Ibrahim-Nasser0",
          "https://www.linkedin.com/in/ibrahim-nasser-mobile/",
        ],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: `${BRAND_NAME_EN} Portfolio`,
        alternateName: `بورتفوليو ${BRAND_NAME_AR}`,
        inLanguage: ["en", "ar"],
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfessionalService",
        "@id": SERVICE_ID,
        name: `${BRAND_NAME_EN} Software Engineering · ${BRAND_NAME_AR} لتطوير البرمجيات`,
        url: SITE_URL,
        image: DEFAULT_OG_IMAGE,
        provider: { "@id": PERSON_ID },
        areaServed: [
          "Egypt",
          "Saudi Arabia",
          "United Arab Emirates",
          "Middle East",
          "Worldwide",
        ],
        serviceType: [
          "Cross-Platform Mobile App Development (iOS & Android)",
          "Desktop POS & Windows Software Engineering",
          "Next.js & Supabase Web Applications",
          "Clean Architecture & Technical Consulting",
          "برمجة تطبيقات الموبايل فلاتر",
          "تصميم أنظمة كاشير ومطاعم POS",
        ],
      },
    ],
  };
}

export function buildWorkCollectionSchema(projectList: ProjectModel[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/work#collection`,
        url: `${SITE_URL}/work`,
        name: "Selected Case Studies & System Design · أعمال ومشاريع إبراهيم داود",
        inLanguage: ["en", "ar"],
        isPartOf: { "@id": WEBSITE_ID },
        author: { "@id": PERSON_ID },
      },
      {
        "@type": "ItemList",
        itemListElement: projectList.map((project, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: project.nameAr ? `${project.name} (${project.nameAr})` : project.name,
          url: `${SITE_URL}/project/${project.id}`,
        })),
      },
      buildBreadcrumbSchema([
        { name: "Home · الرئيسية", path: "/" },
        { name: "Work · المشاريع", path: "/work" },
      ]),
    ],
  };
}

function resolveOperatingSystems(project: ProjectModel): string {
  const os = new Set<string>();
  const platforms = project.platforms ?? [];
  if (platforms.includes("mobile")) {
    os.add("Android");
    os.add("iOS");
  }
  if (platforms.includes("desktop")) {
    os.add("Windows");
    os.add("macOS");
  }
  if (platforms.includes("web")) {
    os.add("Web");
  }
  if (os.size === 0) {
    os.add(project.category);
  }
  return Array.from(os).join(", ");
}

export function buildProjectSchema(project: ProjectModel) {
  const projectUrl = `${SITE_URL}/project/${project.id}`;
  const description = project.heroDescriptionAr
    ? `${project.heroDescription} — ${project.heroDescriptionAr}`
    : project.heroDescription;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${projectUrl}#software`,
        name: project.name,
        ...(project.nameAr ? { alternateName: project.nameAr } : {}),
        description,
        url: project.liveUrl ?? projectUrl,
        mainEntityOfPage: projectUrl,
        operatingSystem: resolveOperatingSystems(project),
        applicationCategory: "BusinessApplication",
        inLanguage: ["en", "ar"],
        author: { "@id": PERSON_ID },
        creator: { "@id": PERSON_ID },
        codeRepository: project.githubUrl,
        keywords: [
          project.name,
          ...(project.nameAr ? [project.nameAr] : []),
          ...project.skillsUsed,
        ],
      },
      buildBreadcrumbSchema([
        { name: "Home · الرئيسية", path: "/" },
        { name: "Work · المشاريع", path: "/work" },
        {
          name: project.nameAr ? `${project.name} (${project.nameAr})` : project.name,
          path: `/project/${project.id}`,
        },
      ]),
    ],
  };
}

export function buildAboutProfileSchema(certs: CertificateModel[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/about#profile`,
        url: `${SITE_URL}/about`,
        name: "About, Stack & Credentials · عن إبراهيم داود",
        inLanguage: ["en", "ar"],
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: {
          "@id": PERSON_ID,
          hasCredential: certs.slice(0, 12).map((cert) => ({
            "@type": "EducationalOccupationalCredential",
            name: cert.title,
            recognizedBy: {
              "@type": "Organization",
              name: cert.issuer,
            },
          })),
        },
      },
      buildBreadcrumbSchema([
        { name: "Home · الرئيسية", path: "/" },
        { name: "About · عني", path: "/about" },
      ]),
    ],
  };
}

export function buildBlogCollectionSchema(articleList: ArticleModel[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${SITE_URL}/blog#blog`,
        url: `${SITE_URL}/blog`,
        name: "Engineering Journal · المدونة الهندسية لإبراهيم داود",
        inLanguage: ["en", "ar"],
        author: { "@id": PERSON_ID },
        blogPost: articleList.map((article) => ({
          "@type": "BlogPosting",
          headline: article.title,
          alternativeHeadline: article.titleAr,
          url: `${SITE_URL}/blog/${article.slug}`,
          articleSection: article.category,
        })),
      },
      buildBreadcrumbSchema([
        { name: "Home · الرئيسية", path: "/" },
        { name: "Blog · المدونة", path: "/blog" },
      ]),
    ],
  };
}

export function buildArticleSchema(article: ArticleModel) {
  const articleUrl = `${SITE_URL}/blog/${article.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${articleUrl}#article`,
        url: articleUrl,
        mainEntityOfPage: articleUrl,
        headline: article.title,
        alternativeHeadline: article.titleAr,
        description: `${article.excerpt} — ${article.excerptAr}`,
        inLanguage: ["en", "ar"],
        articleSection: article.category,
        keywords: [article.titleAr, article.category, ...article.tags],
        author: { "@id": PERSON_ID },
        publisher: { "@id": PERSON_ID },
        image: DEFAULT_OG_IMAGE,
      },
      buildBreadcrumbSchema([
        { name: "Home · الرئيسية", path: "/" },
        { name: "Blog · المدونة", path: "/blog" },
        {
          name: `${article.title} · ${article.titleAr}`,
          path: `/blog/${article.slug}`,
        },
      ]),
    ],
  };
}

export function buildContactFaqSchema(faqs: FaqSchemaInput[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${SITE_URL}/contact#contact`,
        url: `${SITE_URL}/contact`,
        name: "Contact & Project Inquiry · تواصل مع إبراهيم داود",
        inLanguage: ["en", "ar"],
        mainEntity: { "@id": PERSON_ID },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/contact#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      buildBreadcrumbSchema([
        { name: "Home · الرئيسية", path: "/" },
        { name: "Contact · تواصل معي", path: "/contact" },
      ]),
    ],
  };
}

export function buildLegalPageSchema({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}${path}#legal`,
        url: `${SITE_URL}${path}`,
        name: title,
        description,
        inLanguage: ["en", "ar"],
        isPartOf: { "@id": WEBSITE_ID },
      },
      buildBreadcrumbSchema([
        { name: "Home · الرئيسية", path: "/" },
        { name: title, path },
      ]),
    ],
  };
}
