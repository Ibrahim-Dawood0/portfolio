import type { Metadata } from "next";

export const SITE_URL = "https://ibrahimdawood.vercel.app";
export const BRAND_NAME_EN = "Ibrahim Dawood";
export const BRAND_NAME_AR = "إبراهيم داود";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/opengraph-image`;

export const BILINGUAL_CORE_KEYWORDS: string[] = [
  // English core & service queries
  "Ibrahim Dawood",
  "Ibrahim Nasser",
  "Ibrahim Nasser Dawood",
  "Software Engineer",
  "Flutter Developer",
  "Flutter Developer Egypt",
  "Cross-Platform Mobile Developer",
  "Desktop POS Developer",
  "Clean Architecture Flutter",
  "BLoC State Management",
  "Drift SQLite FTS5",
  "ASP.NET Core Developer",
  "Next.js Developer",
  "Noorak App",
  "Mot7km POS",
  "StudySync AI",
  // Arabic high-intent queries
  "إبراهيم داود",
  "إبراهيم ناصر",
  "إبراهيم ناصر داود",
  "مهندس برمجيات",
  "مهندس برمجيات مصر",
  "مطور فلاتر",
  "مطور تطبيقات موبايل",
  "برمجة تطبيقات iOS و Android",
  "تطوير تطبيقات سطح المكتب",
  "نظام كاشير مطاعم POS",
  "تطبيق نورك",
  "نظام متحكم",
  "معمارية نظيفة Clean Architecture",
  "تطوير مواقع Next.js",
  "مطور Full-Stack مصر",
];

export const ROUTE_TITLES: Record<string, { en: string; ar: string }> = {
  "/": {
    en: "Ibrahim Dawood · Software Engineer & Flutter Developer",
    ar: "إبراهيم داود · مهندس برمجيات ومطور تطبيقات فلاتر وويب",
  },
  "/work": {
    en: "Selected Projects & System Design | Ibrahim Dawood",
    ar: "أعمالي ومشاريعي الهندسية | إبراهيم داود",
  },
  "/about": {
    en: "About, Stack & Credentials | Ibrahim Dawood",
    ar: "عني، الخبرات والمهارات | إبراهيم داود",
  },
  "/blog": {
    en: "Engineering Journal | Ibrahim Dawood",
    ar: "المدونة الهندسية وملاحظات البناء | إبراهيم داود",
  },
  "/contact": {
    en: "Contact & Project Inquiry | Ibrahim Dawood",
    ar: "تواصل معي وابدأ مشروعك | إبراهيم داود",
  },
  "/privacy": {
    en: "Privacy Policy | Ibrahim Dawood",
    ar: "سياسة الخصوصية | إبراهيم داود",
  },
  "/terms": {
    en: "Terms of Use | Ibrahim Dawood",
    ar: "شروط الاستخدام | إبراهيم داود",
  },
};

export interface PageMetadataOptions {
  title?: string;
  absoluteTitle?: string;
  description: string;
  path: string;
  keywords?: string[];
  ogType?: "website" | "article";
}

/**
 * Generates clean, canonical, bilingual EN+AR Next.js Metadata without Double Title duplication.
 */
export function buildPageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  keywords = [],
  ogType = "website",
}: PageMetadataOptions): Metadata {
  const canonicalUrl = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const socialTitle =
    absoluteTitle ??
    (title ? `${title} | ${BRAND_NAME_EN} · ${BRAND_NAME_AR}` : `${BRAND_NAME_EN} · ${BRAND_NAME_AR}`);

  const mergedKeywords = Array.from(
    new Set([...keywords, ...BILINGUAL_CORE_KEYWORDS])
  );

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: ogType,
      locale: "en_US",
      alternateLocale: ["ar_EG", "ar_SA"],
      url: canonicalUrl,
      siteName: `${BRAND_NAME_EN} · ${BRAND_NAME_AR}`,
      title: socialTitle,
      description,
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: `${BRAND_NAME_EN} · ${BRAND_NAME_AR} — Software Engineer`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}
