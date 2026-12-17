import React from "react";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { Navbar } from "@/components/shared/Navbar";
import { RightSectionNav } from "@/components/shared/RightSectionNav";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { DeveloperTerminalModal } from "@/components/shared/DeveloperTerminalModal";
import { AboutSection } from "@/features/about/sections/AboutSection";
import { ExperienceSection } from "@/features/about/sections/ExperienceSection";
import { SkillsSection } from "@/features/about/sections/SkillsSection";
import { ToolsSetupSection } from "@/features/stack/sections/ToolsSetupSection";
import { CertificatesSection } from "@/features/recognition/sections/CertificatesSection";
import { Footer } from "@/components/shared/Footer";

export const metadata = {
  title: "About, Stack & Credentials · Ibrahim Nasser",
  description:
    "Software Engineer & Flutter Developer specializing in Clean Architecture, BLoC state management, SOLID principles, and verified credentials.",
};

export default function AboutPage() {
  return (
    <AuroraBackground>
      <CustomCursor />
      <Navbar />
      <RightSectionNav />
      <main className="pt-16">
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ToolsSetupSection />
        <CertificatesSection />
      </main>
      <DeveloperTerminalModal />
      <Footer />
    </AuroraBackground>
  );
}
