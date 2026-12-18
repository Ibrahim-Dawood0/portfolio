import dynamic from "next/dynamic";
import { Navbar } from "@/components/shared/Navbar";
import { RightSectionNav } from "@/components/shared/RightSectionNav";
import { HeroSection } from "@/features/home/sections/HeroSection";
import { Footer } from "@/components/shared/Footer";

// Dynamic Client-Side Component Lazy Imports (Below-the-fold Code Splitting)
const AuroraBackground = dynamic(() =>
  import("@/components/ui/AuroraBackground").then((mod) => mod.AuroraBackground)
);

const CustomCursor = dynamic(() =>
  import("@/components/ui/CustomCursor").then((mod) => mod.CustomCursor)
);

const ImpactMetricsSection = dynamic(() =>
  import("@/features/home/sections/ImpactMetricsSection").then(
    (mod) => mod.ImpactMetricsSection
  )
);

const ServicesCapabilitiesSection = dynamic(() =>
  import("@/features/home/sections/ServicesCapabilitiesSection").then(
    (mod) => mod.ServicesCapabilitiesSection
  )
);

const FeaturedProjectsSection = dynamic(() =>
  import("@/features/home/sections/FeaturedProjectsSection").then(
    (mod) => mod.FeaturedProjectsSection
  )
);

const ProcessWorkflowSection = dynamic(() =>
  import("@/features/home/sections/ProcessWorkflowSection").then(
    (mod) => mod.ProcessWorkflowSection
  )
);

const TestimonialsSection = dynamic(() =>
  import("@/features/recognition/sections/TestimonialsSection").then(
    (mod) => mod.TestimonialsSection
  )
);

const SectionTransitionBridge = dynamic(() =>
  import("@/components/motion/SectionTransitionBridge").then(
    (mod) => mod.SectionTransitionBridge
  )
);

export const metadata = {
  title: "Ibrahim Dawood · Software Engineer & Full-Stack Mobile Developer",
  description:
    "Detail-oriented Flutter Developer & Software Engineer experienced in architecting modular mobile, web, and desktop solutions using BLoC, Clean Architecture, and SOLID principles.",
};

export default function HomePage() {
  return (
    <AuroraBackground>
      <CustomCursor />
      <Navbar />
      <RightSectionNav />
      <main>
        <HeroSection />
        <ImpactMetricsSection />
        <ServicesCapabilitiesSection />
        <SectionTransitionBridge />
        <FeaturedProjectsSection />
        <SectionTransitionBridge />
        <ProcessWorkflowSection />
        <SectionTransitionBridge />
        <TestimonialsSection />
        <SectionTransitionBridge />
      </main>

      <Footer />
    </AuroraBackground>
  );
}
