import React from "react";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { Navbar } from "@/components/shared/Navbar";
import { RightSectionNav } from "@/components/shared/RightSectionNav";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { WorkHeroSection } from "@/features/work/sections/WorkHeroSection";
import { ProjectsSection } from "@/features/work/sections/ProjectsSection";
import { WorkDeliveryProofSection } from "@/features/work/sections/WorkDeliveryProofSection";
import { EngineeringEdgeSection } from "@/features/home/sections/EngineeringEdgeSection";
import { WorkCodeDiffsSection } from "@/features/work/sections/WorkCodeDiffsSection";
import { WorkQaSecuritySection } from "@/features/work/sections/WorkQaSecuritySection";
import { WorkHandoverSection } from "@/features/work/sections/WorkHandoverSection";
import { SectionTransitionBridge } from "@/components/motion/SectionTransitionBridge";
import { Footer } from "@/components/shared/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { CmsDataProvider } from "@/context/CmsDataContext";
import { getPublishedProjects } from "@/lib/cms/repository";
import { buildPageMetadata } from "@/lib/seo";
import { buildWorkCollectionSchema } from "@/lib/seo-schema";

export const metadata = buildPageMetadata({
  title: "Selected Projects & System Design · أعمال ومشاريع",
  description:
    "Production Mobile, Desktop POS, and Web case studies (Noorak نُورَك, Mot7km متحكم, StudySync) backed by System Design trade-offs, 60 FPS code diffs, and QA gates.",
  path: "/work",
  keywords: ["مشاريع فلاتر", "أعمال إبراهيم داود", "System Design", "Case Studies"],
});

export default async function WorkPage() {
  const projects = await getPublishedProjects();

  return (
    <CmsDataProvider snapshot={{ projects }}>
      <AuroraBackground>
        <JsonLd data={buildWorkCollectionSchema(projects)} />
        <CustomCursor />
        <Navbar />
        <RightSectionNav />
        <main>
          <WorkHeroSection />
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
    </CmsDataProvider>
  );
}
