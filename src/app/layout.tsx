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
  metadataBase: new URL("https://ibrahim-nasser.vercel.app"),
  title: {
    default: "Ibrahim Dawood · Software Engineer & Full-Stack Mobile Developer",
    template: "%s | Ibrahim Dawood",
  },
  description:
    "Software Engineer specialized in architecting enterprise mobile, web, and desktop solutions using Clean Architecture, BLoC state management, and SOLID principles.",
  keywords: [
    "Ibrahim Dawood",
    "Software Engineer",
    "Full-Stack Mobile Developer",
    "Clean Architecture",
    "BLoC State Management",
    "DotNet API",
    "Cross-Platform Developer",
    "Ismailia Egypt Software Engineer",
    "Suez Canal University Computer Science",
  ],
  authors: [{ name: "Ibrahim Dawood", url: "https://github.com/Ibrahim-Nasser0" }],
  creator: "Ibrahim Dawood",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ibrahim-nasser.vercel.app",
    title: "Ibrahim Dawood · Software Engineer & Full-Stack Mobile Developer",
    description:
      "Enterprise mobile, web, and desktop applications built with Flutter, Clean Architecture, and SOLID principles.",
    siteName: "Ibrahim Dawood Portfolio",
    images: [
      {
        url: "/assets/images/me1.jpeg",
        width: 1200,
        height: 630,
        alt: "Ibrahim Dawood · Software Engineer & Full-Stack Mobile Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ibrahim Dawood · Software Engineer & Full-Stack Mobile Developer",
    description:
      "Enterprise mobile, web, and desktop applications built with Flutter, Clean Architecture, and SOLID principles.",
    images: ["/assets/images/me1.jpeg"],
  },
  icons: {
    icon: [{ url: "/assets/images/avatar-favicon.png", type: "image/png" }],
    shortcut: "/assets/images/avatar-favicon.png",
    apple: "/assets/images/avatar-favicon.png",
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
    url: "https://ibrahim-nasser.vercel.app",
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
