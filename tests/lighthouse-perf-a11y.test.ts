import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

function readSrc(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

describe("Lighthouse Performance, LCP & Accessibility Regression Suite", () => {
  it("uses self-hosted next/font/google without render-blocking external font CSS or 1.6MB raw PNG preloads", () => {
    const layout = readSrc("src/app/layout.tsx");

    assert.match(layout, /from\s+["']next\/font\/google["']/);
    assert.match(layout, /adjustFontFallback:\s*false/);
    assert.doesNotMatch(layout, /fonts\.googleapis\.com\/css2/);
    assert.doesNotMatch(layout, /rel=["']preload["'][^>]*me_hero-cutout\.png/);
    assert.doesNotMatch(layout, /<SplashScreen\s*\/>/);
  });

  it("keeps RTL & LTR font stacks free of Next.js Fallback local fonts intercepting Reem Kufi & Readex Pro", () => {
    const layout = readSrc("src/app/layout.tsx");
    const css = readSrc("src/app/globals.css");

    assert.match(layout, /Reem_Kufi\(\{\s*subsets:\s*\["arabic"\]/);
    assert.match(layout, /Readex_Pro\(\{\s*subsets:\s*\["arabic"\]/);
    assert.match(css, /--font-display:\s*"Fraunces",\s*"Reem Kufi",\s*var\(--next-font-display\)/);
    assert.match(css, /--font-sans:\s*"Plus Jakarta Sans",\s*"Readex Pro",\s*var\(--next-font-sans\)/);
    assert.match(css, /\[dir="rtl"\]\s+\.font-display\s*\{\s*font-family:\s*"Reem Kufi",\s*"Fraunces",\s*var\(--next-font-arabic-display\)/);
    assert.match(css, /\[dir="rtl"\]\s+\.font-sans\s*\{\s*font-family:\s*"Readex Pro",\s*"Plus Jakarta Sans",\s*var\(--next-font-arabic-body\)/);
    assert.match(css, /\[dir="rtl"\]\s+\.font-mono\s*\{\s*font-family:\s*"JetBrains Mono",\s*"Readex Pro",\s*var\(--next-font-mono\)/);
  });

  it("renders Hero section and route template immediately without opacity:0 LCP delay and tightens image sizes", () => {
    const hero = readSrc("src/features/home/sections/HeroSection.tsx");
    const template = readSrc("src/app/template.tsx");
    const nextConfig = readSrc("next.config.ts");

    assert.match(hero, /const \[spotlightMounted, setSpotlightMounted\] = useState\(false\)/);
    assert.match(hero, /\{spotlightMounted && \(/);
    assert.doesNotMatch(hero, /initial=\{\{\s*opacity:\s*0/);
    assert.doesNotMatch(template, /initial=\{\{\s*opacity:\s*0\s*\}\}[\s\S]{0,120}\{children\}/);
    assert.match(hero, /sizes="\(max-width: 640px\) 320px, \(max-width: 1024px\) 405px, \(max-width: 1536px\) 520px, 640px"/);
    assert.match(hero, /quality=\{84\}/);
    assert.match(nextConfig, /inlineCss:\s*true/);
    assert.match(nextConfig, /imageSizes:\s*\[16,\s*32,\s*48,\s*64,\s*96,\s*128,\s*256,\s*350,\s*440,\s*520\]/);
  });

  it("defers below-the-fold solution mockup DOM via IntersectionObserver + layout skeleton", () => {
    const stage = readSrc("src/features/home/sections/SolutionStagePreview.tsx");

    assert.match(stage, /const \[shouldMount, setShouldMount\] = useState\(false\)/);
    assert.match(stage, /IntersectionObserver/);
    assert.match(stage, /PreviewSkeleton/);
    assert.match(stage, /min-h-\[295px\]/);
    assert.doesNotMatch(stage, /AiRagPreview/);
  });

  it("keeps Solutions section non-alternating across 4 focused chapters (Mobile, Desktop, Web, Ecosystem)", () => {
    const services = readSrc("src/features/home/sections/ServicesCapabilitiesSection.tsx");
    const chapter = readSrc("src/features/home/sections/SolutionEditorialChapter.tsx");
    const contact = readSrc("src/app/contact/ContactClient.tsx");
    const stage = readSrc("src/features/home/sections/SolutionStagePreview.tsx");

    assert.match(services, /lg:col-span-4/);
    assert.match(services, /lg:col-span-8/);
    assert.match(services, /role="tablist"/);
    assert.match(services, /aria-expanded=\{isOpen\}/);
    assert.match(services, /anchorId:\s*"solution-01"/);
    assert.match(services, /anchorId:\s*"solution-04"/);
    assert.match(stage, /MobileAppsPreview/);
    assert.match(stage, /DesktopSystemsPreview/);
    assert.match(stage, /WebPortalsPreview/);
    assert.match(stage, /BackendSyncPreview/);
    assert.doesNotMatch(chapter, /isReversed/);
    assert.match(chapter, /\/contact\?scope=\$\{chapter\.contactScope\}/);
    assert.match(contact, /URLSearchParams\(window\.location\.search\)\.get\("scope"\)/);
    assert.doesNotMatch(services, /from\s+["']framer-motion["'][\s\S]{0,60}\bmotion\b/);
    assert.doesNotMatch(chapter, /from\s+["']framer-motion["'][\s\S]{0,40}\bmotion\b/);
  });

  it("renders /work project cards with hybrid Spotlight + Studio grid, custom stages, and LazyMotion", () => {
    const workSection = readSrc("src/features/work/sections/ProjectsSection.tsx");
    const caseCard = readSrc("src/components/shared/EditorialCaseRow.tsx");
    const visualStage = readSrc("src/components/shared/ProjectVisualStage.tsx");

    assert.match(workSection, /resolvedShowcaseCards/);
    assert.match(workSection, /lg:grid-cols-12/);
    assert.match(workSection, /layoutId="workFilterPill"/);
    assert.doesNotMatch(workSection, /from\s+["']framer-motion["'][\s\S]{0,30}\bmotion\b/);
    assert.match(caseCard, /ProjectVisualStage/);
    assert.match(caseCard, /lg:col-span-12/);
    assert.match(caseCard, /lg:col-span-6/);
    assert.doesNotMatch(caseCard, /isReversed/);
    assert.doesNotMatch(caseCard, /from\s+["']framer-motion["'][\s\S]{0,30}\bmotion\b/);
    assert.match(visualStage, /project\.id === "mot7km"/);
    assert.match(visualStage, /project\.id === "studysync"/);
    assert.match(visualStage, /project\.id === "client-portfolio-admin"/);
  });

  it("composes /work with separate scroll-driven sections (System Design, 60 FPS Code Diffs, QA Gates) and Handover CTA", () => {
    const workPage = readSrc("src/app/work/page.tsx");
    const proof = readSrc("src/features/work/sections/WorkDeliveryProofSection.tsx");
    const atelier = readSrc("src/features/home/sections/EngineeringEdgeSection.tsx");
    const codeDiffsSection = readSrc("src/features/work/sections/WorkCodeDiffsSection.tsx");
    const qaSection = readSrc("src/features/work/sections/WorkQaSecuritySection.tsx");
    const designStage = readSrc("src/features/work/components/SystemDesignStage.tsx");
    const codeDiff = readSrc("src/features/work/components/ProductionCodeDiffStage.tsx");
    const handover = readSrc("src/features/work/sections/WorkHandoverSection.tsx");
    const rightNav = readSrc("src/components/shared/RightSectionNav.tsx");

    assert.match(workPage, /WorkDeliveryProofSection/);
    assert.match(workPage, /EngineeringEdgeSection/);
    assert.match(workPage, /WorkCodeDiffsSection/);
    assert.match(workPage, /WorkQaSecuritySection/);
    assert.match(workPage, /WorkHandoverSection/);
    assert.match(proof, /id="delivery-proof"/);
    assert.match(atelier, /id="engineering"/);
    assert.doesNotMatch(atelier, /engineeringModePill/);
    assert.match(atelier, /layoutId="engineeringRailBeam"/);
    assert.match(atelier, /skipToCodeDiffs/);
    assert.match(codeDiffsSection, /id="performance-diffs"/);
    assert.match(codeDiffsSection, /layoutId="codeDiffRailBeam"/);
    assert.match(codeDiffsSection, /skipToQa/);
    assert.match(qaSection, /id="qa-security"/);
    assert.match(qaSection, /skipToHandover/);
    assert.match(handover, /id="handover"/);
    assert.match(handover, /\/contact\?scope=/);
    assert.match(codeDiff, /isAfter \? diff\.afterCode : diff\.beforeCode/);
    assert.match(rightNav, /id:\s*"delivery-proof"/);
    assert.match(rightNav, /id:\s*"performance-diffs"/);
    assert.match(rightNav, /id:\s*"qa-security"/);
    assert.match(rightNav, /id:\s*"handover"/);

    for (const scrollSection of [atelier, codeDiffsSection, qaSection]) {
      assert.match(scrollSection, /overflow-x-clip/);
      assert.match(scrollSection, /useScroll/);
      assert.match(scrollSection, /useMotionValueEvent/);
    }

    for (const src of [proof, atelier, codeDiffsSection, qaSection, designStage, codeDiff, handover]) {
      assert.doesNotMatch(src, /from\s+["']framer-motion["'][\s\S]{0,40}\bmotion\b/);
      assert.doesNotMatch(src, /\b(purple|violet|indigo|fuchsia)-/);
    }
  });

  it("wires Footer Privacy Policy and Terms of Use routes with LazyMotion and sticky-safe legal layout", () => {
    const footer = readSrc("src/components/shared/Footer.tsx");
    const legalLayout = readSrc("src/components/shared/LegalDocumentLayout.tsx");
    const privacyPage = readSrc("src/app/privacy/page.tsx");
    const termsPage = readSrc("src/app/terms/page.tsx");
    const rightNav = readSrc("src/components/shared/RightSectionNav.tsx");

    assert.match(footer, /href="\/privacy"/);
    assert.match(footer, /href="\/terms"/);
    assert.match(privacyPage, /PRIVACY_POLICY_DATA/);
    assert.match(termsPage, /TERMS_OF_USE_DATA/);
    assert.match(legalLayout, /overflow-x-clip/);
    assert.match(legalLayout, /id="legal-summary"/);
    assert.match(legalLayout, /id="legal-clauses"/);
    assert.doesNotMatch(legalLayout, /from\s+["']framer-motion["'][\s\S]{0,40}\bmotion\b/);
    assert.doesNotMatch(legalLayout, /\b(purple|violet|indigo|fuchsia)-/);
    assert.match(rightNav, /pathname === "\/privacy" \|\| pathname === "\/terms"/);
  });

  it("structures /project/[id] as Story-First Stepper followed by Technical Deep-Dive with LazyMotion", () => {
    const client = readSrc("src/features/project-detail/components/ProjectDetailClient.tsx");
    const story = readSrc("src/features/project-detail/components/CaseStoryStepper.tsx");
    const tech = readSrc("src/features/project-detail/components/CaseTechnicalDeepDive.tsx");
    const rightNav = readSrc("src/components/shared/RightSectionNav.tsx");

    assert.match(client, /CaseHeroShowcase/);
    assert.match(client, /CaseStoryStepper/);
    assert.match(client, /CaseTechnicalDeepDive/);
    assert.ok(client.indexOf("CaseStoryStepper") < client.indexOf("CaseTechnicalDeepDive"));
    assert.match(story, /caseStoryRail/);
    assert.doesNotMatch(story, /from\s+["']framer-motion["'][\s\S]{0,40}\bmotion\b/);
    assert.match(tech, /caseTechTabPill/);
    assert.doesNotMatch(tech, /from\s+["']framer-motion["'][\s\S]{0,40}\bmotion\b/);
    assert.match(rightNav, /pathname\.startsWith\("\/project\/"\)/);
  });

  it("uses LazyMotion + modern browserslist baseline to trim unused and legacy JS", () => {
    const provider = readSrc("src/components/motion/MotionProvider.tsx");
    const pkg = readSrc("package.json");
    const navbar = readSrc("src/components/shared/Navbar.tsx");

    assert.match(provider, /LazyMotion/);
    assert.match(provider, /import\(["']framer-motion["']\)\.then/);
    assert.match(pkg, /chrome >= 111/);
    assert.match(pkg, /safari >= 16\.4/);
    assert.doesNotMatch(navbar, /from\s+["']framer-motion["'][\s\S]{0,40}\bmotion\b/);
  });

  it("uses architectural ID brand favicon and Hero-style OpenGraph & Twitter image routes", () => {
    const layout = readSrc("src/app/layout.tsx");
    const iconSvg = readSrc("src/app/icon.svg");
    const ogRoute = readSrc("src/app/opengraph-image.tsx");
    const twitterRoute = readSrc("src/app/twitter-image.tsx");

    assert.equal(fs.existsSync(path.join(ROOT, "src/app/icon.png")), false);
    assert.match(iconSvg, /#0B1116/);
    assert.match(iconSvg, /#DDA15E/);
    assert.match(ogRoute, /createHeroSocialImage/);
    assert.match(twitterRoute, /createHeroSocialImage/);
    assert.match(layout, /https:\/\/ibrahimdawood\.vercel\.app/);
    assert.doesNotMatch(layout, /avatar-favicon\.png/);
    assert.doesNotMatch(layout, /me1\.jpeg/);
  });

  it("ensures all carousel and solution controls meet minimum tap target sizing", () => {
    const services = readSrc("src/features/home/sections/ServicesCapabilitiesSection.tsx");
    const featured = readSrc("src/features/home/sections/FeaturedProjectsSection.tsx");

    assert.match(services, /min-w-\[38px\]\s+min-h-\[38px\]/);
    assert.match(services, /min-h-\[54px\]/);
    assert.match(featured, /min-w-\[32px\]\s+min-h-\[32px\]/);
    assert.match(featured, /pt-14 sm:pt-16/);
    assert.match(featured, /top-7 sm:top-8 left-1\/2/);
  });

  it("avoids non-composited color/border animations in cursor and workflow nodes", () => {
    const cursor = readSrc("src/components/ui/CustomCursor.tsx");
    const process = readSrc("src/features/home/sections/ProcessWorkflowSection.tsx");

    assert.doesNotMatch(cursor, /borderColor:/);
    assert.doesNotMatch(cursor, /backgroundColor:/);
    assert.doesNotMatch(process, /text-gray-500/);
    assert.match(process, /requestAnimationFrame/);
  });

  it("keeps SectionDepthReveal opacity above contrast-safe threshold prior to scroll", () => {
    const choreography = readSrc("src/components/motion/SectionChoreography.tsx");

    assert.doesNotMatch(choreography, /\[0\.55,\s*1\]/);
    assert.match(choreography, /\[0\.94,\s*1\]/);
  });

  it("enforces Phase 0 global adaptive foundation, CSS layers, and hardened shared chrome", () => {
    const css = readSrc("src/app/globals.css");
    const navbar = readSrc("src/components/shared/Navbar.tsx");
    const rightNav = readSrc("src/components/shared/RightSectionNav.tsx");
    const footer = readSrc("src/components/shared/Footer.tsx");
    const cursor = readSrc("src/components/ui/CustomCursor.tsx");
    const aurora = readSrc("src/components/ui/AuroraBackground.tsx");

    assert.match(css, /@layer components\s*\{[\s\S]*\.shell-container/);
    assert.match(css, /\.no-scrollbar/);
    assert.match(css, /@keyframes marquee-scroll-rtl/);
    assert.match(css, /@media \(hover: hover\)/);

    assert.doesNotMatch(navbar, /<ScrollProgress\s*\/>/);
    assert.match(navbar, /className="hidden lg:flex items-center gap-1"/);
    assert.match(navbar, /max-h-\[calc\(100dvh-5\.5rem\)\]/);
    assert.match(navbar, /whitespace-nowrap/);

    assert.doesNotMatch(rightNav, /dir="ltr"/);
    assert.match(rightNav, /end-4 2xl:end-8/);
    assert.match(rightNav, /rtl:tracking-normal/);
    assert.match(rightNav, /id:\s*"contact-pitch"/);
    assert.match(rightNav, /passive:\s*true/);

    assert.match(footer, /sm:grid-cols-3 lg:grid-cols-12/);
    assert.match(footer, /rtl:-scale-x-100/);

    assert.doesNotMatch(cursor, /from\s+["']framer-motion["'][\s\S]{0,40}\bmotion\b/);
    assert.match(cursor, /pointermove/);
    assert.match(cursor, /pointerleave/);
    assert.match(cursor, /useMotionValue/);

    assert.match(aurora, /min\(72vh,90vw\)/);
    assert.match(aurora, /shouldReseed/);
  });

  it("enforces Phase 1 Home Page adaptive runways, mobile previews, modal a11y, and LazyMotion", () => {
    const hero = readSrc("src/features/home/sections/HeroSection.tsx");
    const marquee = readSrc("src/features/home/sections/ImpactMetricsSection.tsx");
    const services = readSrc("src/features/home/sections/ServicesCapabilitiesSection.tsx");
    const desktopPrev = readSrc("src/features/home/sections/solution-previews/DesktopSystemsPreview.tsx");
    const webPrev = readSrc("src/features/home/sections/solution-previews/WebPortalsPreview.tsx");
    const backendPrev = readSrc("src/features/home/sections/solution-previews/BackendSyncPreview.tsx");
    const noorakPhone = readSrc("src/features/home/sections/noorak-mockups/NoorakPhoneMockup.tsx");
    const featured = readSrc("src/features/home/sections/FeaturedProjectsSection.tsx");
    const folder = readSrc("src/features/home/sections/FolderProjectCard.tsx");
    const modal = readSrc("src/components/shared/ProjectQuickModal.tsx");
    const process = readSrc("src/features/home/sections/ProcessWorkflowSection.tsx");
    const testimonials = readSrc("src/features/recognition/sections/TestimonialsSection.tsx");

    assert.match(hero, /useReducedMotion/);
    assert.match(hero, /sm:whitespace-nowrap/);
    assert.match(hero, /max-height:759px/);
    assert.match(marquee, /dir=\{locale === "ar" \? "rtl" : "ltr"\}/);

    assert.match(services, /useStickyRunwayEnabled/);
    assert.match(featured, /useStickyRunwayEnabled/);
    assert.match(process, /useStickyRunwayEnabled/);
    assert.match(process, /hasHorizontalOverflow/);
    assert.match(process, /handleSwipeScroll/);

    assert.match(desktopPrev, /min-h-\[230px\]/);
    assert.doesNotMatch(webPrev, /hidden sm:inline-flex items-center gap-1 p-0\.5 rounded-full/);
    assert.match(backendPrev, /grid-cols-1 sm:grid-cols-3/);
    assert.match(noorakPhone, /divide-x rtl:divide-x-reverse/);

    assert.match(modal, /role="dialog"/);
    assert.match(modal, /aria-modal="true"/);
    assert.match(modal, /Escape/);
    assert.match(testimonials, /prefersReducedMotion/);

    for (const src of [featured, folder, modal, process, testimonials]) {
      assert.doesNotMatch(src, /from\s+["']framer-motion["'][\s\S]{0,60}\bmotion\b/);
    }
  });

  it("enforces Phase 2 /work .shell-container parity, sticky gating, visual stages, and RTL fixes", () => {
    const proof = readSrc("src/features/work/sections/WorkDeliveryProofSection.tsx");
    const atelier = readSrc("src/features/home/sections/EngineeringEdgeSection.tsx");
    const codeDiffs = readSrc("src/features/work/sections/WorkCodeDiffsSection.tsx");
    const codeDiffStage = readSrc("src/features/work/components/ProductionCodeDiffStage.tsx");
    const qa = readSrc("src/features/work/sections/WorkQaSecuritySection.tsx");
    const handover = readSrc("src/features/work/sections/WorkHandoverSection.tsx");
    const stage = readSrc("src/components/shared/ProjectVisualStage.tsx");
    const designStage = readSrc("src/features/work/components/SystemDesignStage.tsx");

    for (const sec of [proof, atelier, codeDiffs, qa, handover]) {
      assert.match(sec, /shell-container/);
      assert.doesNotMatch(sec, /max-w-7xl/);
    }

    for (const runway of [atelier, codeDiffs, qa]) {
      assert.match(runway, /useStickyRunwayEnabled/);
    }

    assert.match(stage, /min-h-\[265px\] sm:aspect-\[16\/10\]/);
    assert.match(proof, /gap-px bg-white\/\[0\.06\]/);
    assert.match(designStage, /md:grid-cols-2 xl:grid-cols-3/);
    assert.match(codeDiffStage, /lg:max-h-\[36svh\]/);
    assert.match(qa, /md:grid-cols-2 xl:grid-cols-4/);
    assert.match(handover, /rtl:not-italic/);
    assert.match(handover, /rtl:-scale-x-100/);
  });

  it("enforces Phase 3 /project/[id] mobile surface parity, sticky safety, and RTL deep-dive grids", () => {
    const hero = readSrc("src/features/project-detail/components/CaseHeroShowcase.tsx");
    const story = readSrc("src/features/project-detail/components/CaseStoryStepper.tsx");
    const tech = readSrc("src/features/project-detail/components/CaseTechnicalDeepDive.tsx");

    assert.match(hero, /isHydrated && isMobile \? "mobile" : "desktop"/);
    assert.match(hero, /min-w-\[680px\]/);
    assert.match(hero, /max-w-5xl mx-auto rounded-3xl/);
    assert.match(hero, /rounded-2xl sm:rounded-full/);

    assert.match(story, /lg:max-h-\[calc\(100svh-6rem\)\]/);
    assert.match(story, /ch\.callout &&/);
    assert.equal((story.match(/onClick=\{jumpToTech\}/g) ?? []).length, 2);

    assert.match(tech, /md:grid-cols-3 gap-4/);
    assert.match(tech, /md:grid-cols-2 lg:grid-cols-3 gap-5/);
    assert.match(tech, /rtl:tracking-normal/);
    assert.match(tech, /rtl:-scale-x-100/);
  });

  it("enforces Phase 4 /about LazyMotion m.*, lg timeline, mobile domain pills, and lightbox scroll safety", () => {
    const about = readSrc("src/features/about/sections/AboutSection.tsx");
    const experience = readSrc("src/features/about/sections/ExperienceSection.tsx");
    const skills = readSrc("src/features/about/sections/SkillsSection.tsx");
    const certs = readSrc("src/features/recognition/sections/CertificatesSection.tsx");

    for (const src of [about, experience, skills, certs]) {
      assert.doesNotMatch(src, /from\s+["']framer-motion["'][\s\S]{0,60}\bmotion\b/);
    }

    assert.match(experience, /hidden lg:block absolute right-0 top-10/);
    assert.match(experience, /motion-reduce:animate-none/);

    assert.match(skills, /lg:hidden flex items-center gap-2 overflow-x-auto no-scrollbar/);
    assert.match(skills, /min-h-\[44px\] flex items-center font-mono text-xs font-semibold/);

    assert.match(certs, /document\.body\.style\.overflow = "hidden"/);
    assert.match(certs, /max-h-\[90dvh\]/);
    assert.match(certs, /text-base sm:text-xs font-mono text-white/);
    assert.match(certs, /min-w-\[44px\] min-h-\[44px\]/);
  });

  it("enforces Phase 5 /blog LazyMotion, compact mobile jump bar, race-safe jump, reader modal lock, and CodeBlock tap targets", () => {
    const blog = readSrc("src/app/blog/BlogClient.tsx");
    const detail = readSrc("src/features/insight-detail/components/InsightDetailClient.tsx");
    const codeBlock = readSrc("src/components/ui/CodeBlock.tsx");

    assert.doesNotMatch(blog, /from\s+["']framer-motion["'][\s\S]{0,60}\bmotion\b/);
    assert.match(blog, /pendingJumpRef/);
    assert.match(blog, /document\.body\.style\.overflow = "hidden"/);
    assert.match(blog, /max-h-\[90dvh\]/);
    assert.match(blog, /text-base sm:text-xs font-mono text-white/);
    assert.match(blog, /insights\.publicationSingular/);
    assert.doesNotMatch(blog, /"PUBLICATION"/);
    assert.match(blog, /rtl:bg-gradient-to-l/);

    assert.match(detail, /max-w-4xl mx-auto/);
    assert.match(detail, /p-4 sm:p-8 md:p-12/);
    assert.match(detail, /min-h-\[44px\] sm:min-h-\[40px\]/);

    assert.match(codeBlock, /min-h-\[40px\] sm:min-h-\[32px\]/);
  });

  it("enforces Phase 6 /contact & legal LazyMotion, runway gating, form a11y, and .shell-container parity", () => {
    const contact = readSrc("src/app/contact/ContactClient.tsx");
    const legal = readSrc("src/components/shared/LegalDocumentLayout.tsx");

    assert.doesNotMatch(contact, /from\s+["']framer-motion["'][\s\S]{0,60}\bmotion\b/);
    assert.match(contact, /useStickyRunwayEnabled/);
    assert.match(contact, /htmlFor="contact-name"/);
    assert.match(contact, /htmlFor="contact-email"/);
    assert.match(contact, /htmlFor="contact-message"/);
    assert.match(contact, /text-base sm:text-sm/);
    assert.match(contact, /disableForReducedMotion:\s*true/);
    assert.match(contact, /scroll-mt-16/);
    assert.match(contact, /rtl:bg-gradient-to-l/);
    assert.match(contact, /rtl:-scale-x-100/);

    assert.match(legal, /shell-container/);
    assert.doesNotMatch(legal, /max-w-7xl/);
    assert.match(legal, /lg:max-h-\[calc\(100dvh-7rem\)\]/);
    assert.match(legal, /rtl:-scale-x-100/);
    assert.match(legal, /dir=\{copied \? undefined : "ltr"\}/);
  });
});
