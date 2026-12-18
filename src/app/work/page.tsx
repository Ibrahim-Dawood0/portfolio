import React from "react";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { Navbar } from "@/components/shared/Navbar";
import { RightSectionNav } from "@/components/shared/RightSectionNav";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ProjectsSection } from "@/features/work/sections/ProjectsSection";
import { EngineeringEdgeSection } from "@/features/home/sections/EngineeringEdgeSection";
import { SectionTransitionBridge } from "@/components/motion/SectionTransitionBridge";
import { Footer } from "@/components/shared/Footer";

export const metadata = {
  title: "Selected Case Studies & Work · Ibrahim Dawood",
  description:
    "Enterprise mobile, desktop, and cross-platform applications built with Flutter, Clean Architecture, and SOLID principles.",
};

export default function WorkPage() {
  return (
    <AuroraBackground>
      <CustomCursor />
      <Navbar />
      <RightSectionNav />
      <main className="pt-16">
        <ProjectsSection />
        <SectionTransitionBridge />
        <EngineeringEdgeSection />
        <SectionTransitionBridge />
      </main>
      <Footer />
    </AuroraBackground>
  );
}
