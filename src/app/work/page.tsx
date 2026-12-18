import React from "react";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { Navbar } from "@/components/shared/Navbar";
import { RightSectionNav } from "@/components/shared/RightSectionNav";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ProjectsSection } from "@/features/work/sections/ProjectsSection";
import { WorkDeliveryProofSection } from "@/features/work/sections/WorkDeliveryProofSection";
import { EngineeringEdgeSection } from "@/features/home/sections/EngineeringEdgeSection";
import { WorkCodeDiffsSection } from "@/features/work/sections/WorkCodeDiffsSection";
import { WorkQaSecuritySection } from "@/features/work/sections/WorkQaSecuritySection";
import { WorkHandoverSection } from "@/features/work/sections/WorkHandoverSection";
import { SectionTransitionBridge } from "@/components/motion/SectionTransitionBridge";
import { Footer } from "@/components/shared/Footer";

export const metadata = {
  title: "Selected Case Studies & System Design · Ibrahim Dawood",
  description:
    "Production mobile, desktop, and web case studies backed by pragmatic System Design trade-offs, 60 FPS code diffs, and verified QA & security gates.",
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
        <WorkDeliveryProofSection />
        <SectionTransitionBridge />
        <EngineeringEdgeSection />
        <SectionTransitionBridge />
        <WorkCodeDiffsSection />
        <SectionTransitionBridge />
        <WorkQaSecuritySection />
        <SectionTransitionBridge />
        <WorkHandoverSection />
        <SectionTransitionBridge />
      </main>
      <Footer />
    </AuroraBackground>
  );
}
