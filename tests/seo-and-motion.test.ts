import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  BILINGUAL_CORE_KEYWORDS,
  BRAND_NAME_AR,
  BRAND_NAME_EN,
  buildPageMetadata,
  ROUTE_TITLES,
  SITE_URL,
} from "../src/lib/seo.ts";
import { projects } from "../src/data/portfolioData.ts";
import { articles } from "../src/data/insightsData.ts";

const ROOT = process.cwd();

function readSrc(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

describe("Bilingual (EN + AR) SEO, GEO & Luxury Motion Choreography", () => {
  it("provides sitemap, robots, manifest, and bilingual llms.txt covering all projects and articles", () => {
    const sitemap = readSrc("src/app/sitemap.ts");
    const robots = readSrc("src/app/robots.ts");
    const manifest = readSrc("src/app/manifest.ts");
    const llms = readSrc("public/llms.txt");

    for (const staticRoute of ["/work", "/about", "/blog", "/contact", "/privacy", "/terms"]) {
      assert.match(sitemap, new RegExp(staticRoute));
    }
    assert.match(sitemap, /\/project\/\$\{project\.id\}/);
    assert.match(sitemap, /\/blog\/\$\{article\.slug\}/);

    assert.match(robots, /sitemap\.xml/);
    assert.match(robots, /allow:\s*"\/"/);
    assert.match(manifest, /إبراهيم داود/);
    assert.match(manifest, /#090D10/);

    assert.match(llms, /^# /m);
    assert.match(llms, /\[[^\]]+\]\(https:\/\/ibrahimdawood\.vercel\.app/);
    assert.match(llms, /إبراهيم داود/);
    assert.match(llms, /Noorak \(نُورَك\)/);
    assert.match(llms, /Mot7km \(متحكم\)/);
    for (const proj of projects.slice(0, 3)) {
      assert.match(llms, new RegExp(proj.id));
    }
  });

  it("prevents Double Title bugs and enforces canonical URLs & EN+AR metadata across all routes", () => {
    const pagePaths = [
      "src/app/work/page.tsx",
      "src/app/about/page.tsx",
      "src/app/blog/page.tsx",
      "src/app/contact/page.tsx",
      "src/app/privacy/page.tsx",
      "src/app/terms/page.tsx",
      "src/app/project/[id]/page.tsx",
      "src/app/blog/[slug]/page.tsx",
    ];

    for (const p of pagePaths) {
      const src = readSrc(p);
      assert.match(src, /buildPageMetadata/);
      assert.doesNotMatch(src, /· Ibrahim Dawood"/);
      assert.doesNotMatch(src, /· Ibrahim Dawood Blog`/);
      assert.doesNotMatch(src, /Case Study · Ibrahim Dawood`/);
    }

    assert.ok(BILINGUAL_CORE_KEYWORDS.includes("إبراهيم داود"));
    assert.ok(BILINGUAL_CORE_KEYWORDS.includes("مهندس برمجيات"));
    assert.ok(BILINGUAL_CORE_KEYWORDS.includes("مطور فلاتر"));

    const meta = buildPageMetadata({
      title: "Engineering Journal · المدونة الهندسية",
      description: "Bilingual articles",
      path: "/blog",
    });

    assert.equal(meta.alternates?.canonical, "/blog");
    assert.deepEqual(meta.openGraph?.alternateLocale, ["ar_EG", "ar_SA"]);
    assert.equal(meta.openGraph?.siteName, `${BRAND_NAME_EN} · ${BRAND_NAME_AR}`);
    assert.equal(meta.openGraph?.url, `${SITE_URL}/blog`);
    assert.equal(typeof ROUTE_TITLES["/work"]?.ar, "string");
    assert.match(ROUTE_TITLES["/"]?.ar ?? "", /إبراهيم داود/);
  });

  it("includes bilingual JSON-LD schemas (Person, WebSite, ProfessionalService, FAQPage, TechArticle, SoftwareApplication, ProfilePage)", () => {
    const jsonLdComp = readSrc("src/components/seo/JsonLd.tsx");
    const schemaLib = readSrc("src/lib/seo-schema.ts");
    const layout = readSrc("src/app/layout.tsx");
    const contactPage = readSrc("src/app/contact/page.tsx");
    const workPage = readSrc("src/app/work/page.tsx");
    const projectPage = readSrc("src/app/project/[id]/page.tsx");
    const aboutPage = readSrc("src/app/about/page.tsx");
    const blogPage = readSrc("src/app/blog/page.tsx");
    const articlePage = readSrc("src/app/blog/[slug]/page.tsx");

    assert.match(jsonLdComp, /application\/ld\+json/);
    assert.match(jsonLdComp, /replace\(\/<\/g,\s*"\\\\u003c"\)/);

    for (const expectedType of [
      "Person",
      "WebSite",
      "ProfessionalService",
      "CollectionPage",
      "SoftwareApplication",
      "ProfilePage",
      "Blog",
      "TechArticle",
      "ContactPage",
      "FAQPage",
      "BreadcrumbList",
    ]) {
      assert.match(schemaLib, new RegExp(`"@type":\\s*"${expectedType}"`));
    }

    assert.match(schemaLib, /إبراهيم ناصر/);
    assert.match(schemaLib, /knowsLanguage:\s*\["ar",\s*"en"\]/);
    assert.match(schemaLib, /alternativeHeadline:\s*article\.titleAr/);

    for (const wired of [layout, contactPage, workPage, projectPage, aboutPage, blogPage, articlePage]) {
      assert.match(wired, /<JsonLd/);
    }

    // Verify dynamic routes still know about all project/article items
    assert.ok(projects.length >= 4);
    assert.ok(articles.length >= 7);
  });

  it("implements 4-beat Luxury Editorial Motion primitives with reduced-motion and LCP immediate guards", () => {
    const choreography = readSrc("src/components/motion/SectionChoreography.tsx");
    const bridge = readSrc("src/components/motion/SectionTransitionBridge.tsx");
    const experience = readSrc("src/features/about/sections/ExperienceSection.tsx");

    for (const exportedFn of [
      "EditorialRuleReveal",
      "EditorialHeadingReveal",
      "SectionDepthReveal",
      "SectionStageEntrance",
      "EditorialStaggerGroup",
      "EditorialStaggerItem",
      "VisualStageReveal",
      "EditorialFadeRise",
    ]) {
      assert.match(choreography, new RegExp(`export const ${exportedFn}`));
    }

    assert.match(choreography, /useReducedMotion/);
    assert.match(choreography, /immediate\?:\s*boolean/);
    assert.match(choreography, /Math\.min\(index \* stagger,\s*0\.24\)/);
    assert.match(bridge, /useReducedMotion/);

    // Above-the-fold inner route H1s opt into immediate={true} so LCP is never delayed at opacity:0
    for (const opener of [
      "src/features/work/sections/WorkHeroSection.tsx",
      "src/features/project-detail/components/CaseHeroShowcase.tsx",
      "src/features/about/sections/AboutHeroSection.tsx",
      "src/app/blog/BlogClient.tsx",
      "src/features/insight-detail/components/InsightDetailClient.tsx",
      "src/app/contact/ContactClient.tsx",
      "src/components/shared/LegalDocumentLayout.tsx",
    ]) {
      const src = readSrc(opener);
      assert.match(src, /<EditorialHeadingReveal immediate/);
      assert.doesNotMatch(src, /from\s+["']framer-motion["'][\s\S]{0,60}\bmotion\b/);
    }

    // Timeline beam migrated from layout-triggering height to GPU-only scaleY with reduced-motion guard
    assert.match(experience, /scaleY:\s*beamScaleY/);
    assert.match(experience, /useReducedMotion/);
  });

  it("equips HeroSection with frame-0 per-element choreography, split-curtain scroll (without mouse parallax), and studio reticle cursor", () => {
    const hero = readSrc("src/features/home/sections/HeroSection.tsx");
    const css = readSrc("src/app/globals.css");
    const cursor = readSrc("src/components/ui/CustomCursor.tsx");

    assert.doesNotMatch(hero, /initial=\{\{\s*opacity:\s*0/);
    assert.doesNotMatch(hero, /portraitParallaxX/);
    assert.doesNotMatch(hero, /handleHeroPointerMove/);
    assert.match(hero, /startRoleScrollX/);
    assert.match(hero, /endRoleScrollX/);
    assert.match(hero, /ringScrollRotate/);
    assert.match(hero, /useReducedMotion/);
    assert.match(hero, /LUXURY_EASE/);

    for (const cls of [
      "hero-eyebrow-rule",
      "hero-name-first",
      "hero-name-second",
      "hero-portrait-rise",
      "hero-ring-expand",
      "hero-studio-ignite",
      "hero-role-part-start",
      "hero-role-part-end",
      "hero-rise-stagger",
      "hero-seal-enter",
      "hero-cta-sheen-auto",
    ]) {
      assert.match(hero, new RegExp(cls));
      assert.match(css, new RegExp(`\\.${cls}`));
    }
    assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*hero-portrait-rise/);

    assert.match(cursor, /useReducedMotion/);
    assert.match(cursor, /pointerdown/);
    assert.match(cursor, /TEXT_INPUT_SELECTOR/);
    assert.match(cursor, /data-cursor-label/);
  });

  it("upgrades Home Work section with directional deck transitions, hysteresis, segmented scroll rail, and media parallax", () => {
    const featured = readSrc("src/features/home/sections/FeaturedProjectsSection.tsx");
    const folderCard = readSrc("src/features/home/sections/FolderProjectCard.tsx");

    assert.doesNotMatch(featured, /from\s+["']framer-motion["'][\s\S]{0,60}\bmotion\b/);
    assert.doesNotMatch(folderCard, /from\s+["']framer-motion["'][\s\S]{0,60}\bmotion\b/);

    assert.match(featured, /HYSTERESIS\s*=\s*0\.04/);
    assert.match(featured, /mediaParallaxY/);
    assert.match(featured, /SegmentFill/);
    assert.match(featured, /ghostLabelVariants/);
    assert.match(featured, /counterRollVariants/);
    assert.match(featured, /useReducedMotion/);

    assert.match(folderCard, /folderDeckVariants/);
    assert.match(folderCard, /interiorMotionProps/);
    assert.match(folderCard, /mediaParallaxY/);
    assert.match(folderCard, /useReducedMotion/);
  });

  it("preserves scroll-effect target sync, wide-screen workflow reveal, Navbar clearance, and side margins", () => {
    const responsiveCtx = readSrc("src/context/ResponsiveContext.tsx");
    const css = readSrc("src/app/globals.css");
    const hero = readSrc("src/features/home/sections/HeroSection.tsx");
    const process = readSrc("src/features/home/sections/ProcessWorkflowSection.tsx");
    const services = readSrc("src/features/home/sections/ServicesCapabilitiesSection.tsx");
    const featured = readSrc("src/features/home/sections/FeaturedProjectsSection.tsx");

    assert.match(responsiveCtx, /ResizeObserver/);
    assert.match(responsiveCtx, /dispatchEvent\(new Event\("resize"\)\)/);

    assert.match(process, /const runwayActive = useRunway;/);
    assert.match(services, /lg:sticky lg:top-20/);
    assert.match(featured, /lg:sticky lg:top-20/);
    assert.match(process, /lg:sticky lg:top-20/);

    assert.match(hero, /pt-24 sm:pt-28/);
    assert.match(css, /--shell-max-w:\s*86rem/);
    assert.match(css, /--shell-max-w:\s*92rem/);
    assert.match(css, /\.hero-role-part-start\s*\{[\s\S]*?backwards;/);
    assert.match(css, /\.hero-seal-enter\s*\{[\s\S]*?backwards;/);
  });

  it("gives every route a bespoke 100svh PageHeroShell with scroll parallax and a single h1", () => {
    const shell = readSrc("src/components/shared/PageHero.tsx");
    assert.match(shell, /min-h-\[100svh\]/);
    assert.match(shell, /useScroll/);
    assert.match(shell, /useReducedMotion/);
    assert.doesNotMatch(shell, /from\s+["']framer-motion["'][\s\S]{0,60}\bmotion\b/);

    const wired: Array<[string, RegExp]> = [
      ["src/features/work/sections/WorkHeroSection.tsx", /id="work-hero"/],
      ["src/features/about/sections/AboutHeroSection.tsx", /id="about-hero"/],
      ["src/app/blog/BlogClient.tsx", /PageHeroShell id="featured"/],
      ["src/features/project-detail/components/CaseHeroShowcase.tsx", /id="case-hero"/],
      ["src/features/insight-detail/components/InsightDetailClient.tsx", /id="article-hero"/],
      ["src/components/shared/LegalDocumentLayout.tsx", /id="legal-summary"/],
    ];
    for (const [file, pattern] of wired) {
      const src = readSrc(file);
      assert.match(src, /PageHeroShell/);
      assert.match(src, pattern);
      assert.equal((src.match(/<h1\b/g) ?? []).length, 1, `${file} must render exactly one <h1>`);
    }

    const contact = readSrc("src/app/contact/ContactClient.tsx");
    assert.match(contact, /PageHorizonBackdrop/);
    assert.equal((readSrc("src/features/work/sections/ProjectsSection.tsx").match(/<h1\b/g) ?? []).length, 0);
    assert.equal((readSrc("src/features/about/sections/AboutSection.tsx").match(/<h1\b/g) ?? []).length, 0);

    const aboutHero = readSrc("src/features/about/sections/AboutHeroSection.tsx");
    assert.match(aboutHero, /me1-cutout\.png/);
    assert.match(aboutHero, /aboutCurtainStart/);
    assert.match(aboutHero, /usePageHeroParallax/);
    assert.doesNotMatch(aboutHero, /rounded-t-full/);

    const workHero = readSrc("src/features/work/sections/WorkHeroSection.tsx");
    assert.match(workHero, /workCurtainStart/);
    assert.match(workHero, /ProjectVisualStage/);
    assert.match(workHero, /usePageHeroParallax/);
    assert.doesNotMatch(workHero, /from\s+["']framer-motion["'][\s\S]{0,60}\bmotion\b/);
  });

  it("elevates below-the-fold Home sections with studio backdrops, bespoke folder visuals, and Horizon Footer arc", () => {
    const folder = readSrc("src/features/home/sections/FolderProjectCard.tsx");
    const services = readSrc("src/features/home/sections/ServicesCapabilitiesSection.tsx");
    const featured = readSrc("src/features/home/sections/FeaturedProjectsSection.tsx");
    const process = readSrc("src/features/home/sections/ProcessWorkflowSection.tsx");
    const testimonials = readSrc("src/features/recognition/sections/TestimonialsSection.tsx");
    const footer = readSrc("src/components/shared/Footer.tsx");

    assert.match(folder, /ProjectVisualStage/);
    assert.match(services, /homeWatermarkSolutions/);
    assert.match(featured, /homeWatermarkWork/);
    assert.match(process, /homeWatermarkProcess/);
    assert.match(testimonials, /homeWatermarkProof/);
    assert.match(footer, /rounded-\[100%\] border-t border-\[#DDA15E\]\/35/);
    assert.doesNotMatch(footer, /blur-\[130px\]/);
  });
});
