import type { Metadata } from "next";
import {
  Fraunces,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Readex_Pro,
  Reem_Kufi,
} from "next/font/google";
import "./globals.css";
import { GlobalAudioProvider } from "@/context/AudioContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { ResponsiveProvider } from "@/context/ResponsiveContext";
import { MotionProvider } from "@/components/motion/MotionProvider";
import {
  BILINGUAL_CORE_KEYWORDS,
  BRAND_NAME_AR,
  BRAND_NAME_EN,
  DEFAULT_OG_IMAGE,
  SITE_URL,
} from "@/lib/seo";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  adjustFontFallback: false,
  variable: "--next-font-display",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800"],
  display: "swap",
  adjustFontFallback: false,
  variable: "--next-font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  adjustFontFallback: false,
  variable: "--next-font-mono",
});

const reemKufi = Reem_Kufi({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  adjustFontFallback: false,
  variable: "--next-font-arabic-display",
});

const readexPro = Readex_Pro({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  adjustFontFallback: false,
  variable: "--next-font-arabic-body",
});

export const metadata: Metadata = {
  // Canonical Base: https://ibrahimdawood.vercel.app
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND_NAME_EN} · ${BRAND_NAME_AR} | Software Engineer & Flutter Developer`,
    template: `%s | ${BRAND_NAME_EN} · ${BRAND_NAME_AR}`,
  },
  description:
    "Software Engineer & Flutter Developer building offline-first Mobile, Desktop POS, Web & AI systems — مهندس برمجيات ومطور تطبيقات فلاتر ومواقع في مصر بمعايير Clean Architecture.",
  keywords: BILINGUAL_CORE_KEYWORDS,
  authors: [{ name: `${BRAND_NAME_EN} (${BRAND_NAME_AR})`, url: "https://github.com/Ibrahim-Nasser0" }],
  creator: BRAND_NAME_EN,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["ar_EG", "ar_SA"],
    url: SITE_URL,
    title: `${BRAND_NAME_EN} · ${BRAND_NAME_AR} | Software Engineer & Flutter Developer`,
    description:
      "Offline-first Mobile, Desktop POS, Web & AI systems with Clean Architecture — تطوير تطبيقات الموبايل وسطح المكتب والويب والذكاء الاصطناعي.",
    siteName: `${BRAND_NAME_EN} · ${BRAND_NAME_AR}`,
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
    title: `${BRAND_NAME_EN} · ${BRAND_NAME_AR} | Software Engineer & Flutter Developer`,
    description:
      "Offline-first Mobile, Desktop POS, Web & AI systems — مهندس برمجيات ومطور تطبيقات فلاتر وسطح مكتب وويب.",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ibrahim Dawood",
    alternateName: ["Ibrahim Nasser", "Ibrahim Nasser Dawood"],
    jobTitle: "Flutter & Cross-Platform Software Engineer",
    worksFor: {
      "@type": "Organization",
      name: "Mot7km",
    },
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "Suez Canal University",
    },
    url: "https://ibrahimdawood.vercel.app",
    sameAs: [
      "https://github.com/Ibrahim-Nasser0",
      "https://www.linkedin.com/in/ibrahim-nasser-mobile/",
    ],
    knowsAbout: [
      "Flutter",
      "Dart",
      "Clean Architecture",
      "BLoC",
      "SOLID Principles",
      ".NET Core",
      "SQL Server",
      "RESTful APIs",
    ],
  };

  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} ${reemKufi.variable} ${readexPro.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#090D10] text-[#F3F5F6] font-sans">
        <ResponsiveProvider>
          <LanguageProvider>
            <MotionProvider>
              <GlobalAudioProvider>
                {children}
              </GlobalAudioProvider>
            </MotionProvider>
          </LanguageProvider>
        </ResponsiveProvider>
      </body>
    </html>
  );
}
