import React from "react";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { Navbar } from "@/components/shared/Navbar";
import { RightSectionNav } from "@/components/shared/RightSectionNav";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { AboutHeroSection } from "@/features/about/sections/AboutHeroSection";
import { AboutSection } from "@/features/about/sections/AboutSection";
import { ExperienceSection } from "@/features/about/sections/ExperienceSection";
import { SkillsSection } from "@/features/about/sections/SkillsSection";
import { CertificatesSection } from "@/features/recognition/sections/CertificatesSection";
import { SectionTransitionBridge } from "@/components/motion/SectionTransitionBridge";
import { Footer } from "@/components/shared/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { CmsDataProvider } from "@/context/CmsDataContext";
import {
  getPublishedCareerBundle,
  getPublishedProfileSettings,
} from "@/lib/cms/repository";
import { buildPageMetadata } from "@/lib/seo";
import { buildAboutProfileSchema } from "@/lib/seo-schema";

export const metadata = buildPageMetadata({
  title: "About, Stack & Credentials · عن المهندس والخبرات",
  description:
    "Co-Founder & Technical Lead specializing in Clean Architecture, Flutter Mobile & Desktop POS, .NET/NestJS, Next.js & Python RAG — نبذة عن إبراهيم داود ومسيرته الهندسية.",
  path: "/about",
  keywords: ["سيرة ذاتية مهندس برمجيات", "خبرات إبراهيم داود", "Clean Architecture Egypt"],
});

export default async function AboutPage() {
  const [profile, career] = await Promise.all([
    getPublishedProfileSettings(),
    getPublishedCareerBundle(),
  ]);

  return (
    <CmsDataProvider snapshot={{ profile, career }}>
      <AuroraBackground>
        <JsonLd data={buildAboutProfileSchema(career.certifications)} />
        <CustomCursor />
        <Navbar />
        <RightSectionNav />
        <main>
          <AboutHeroSection />
          <AboutSection />
          <SectionTransitionBridge />
          <ExperienceSection />
          <SectionTransitionBridge />
          <SkillsSection />
          <SectionTransitionBridge />
          <CertificatesSection />
          <SectionTransitionBridge />
        </main>
        <Footer />
      </AuroraBackground>
    </CmsDataProvider>
  );
}
