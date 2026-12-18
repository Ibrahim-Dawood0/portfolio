import type { Metadata } from "next";
import "./globals.css";
import { GlobalAudioProvider } from "@/context/AudioContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { ResponsiveProvider } from "@/context/ResponsiveContext";
import { SplashScreen } from "@/components/ui/SplashScreen";
import { MotionProvider } from "@/components/motion/MotionProvider";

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
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..600&family=JetBrains+Mono:wght@400;600;700&family=Plus+Jakarta+Sans:wght@300;400;600;700;800&family=Readex+Pro:wght@300;400;500;600;700&family=Reem+Kufi:wght@400;500;600;700&display=swap"
        />
        <link rel="preload" as="image" href="/assets/images/me_hero-cutout.png" fetchPriority="high" />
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
                <SplashScreen />
                {children}
              </GlobalAudioProvider>
            </MotionProvider>
          </LanguageProvider>
        </ResponsiveProvider>
      </body>
    </html>
  );
}
