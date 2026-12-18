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

  it("renders Hero H1 immediately for LCP and defers hover cutout overlays", () => {
    const hero = readSrc("src/features/home/sections/HeroSection.tsx");

    assert.match(hero, /const \[spotlightMounted, setSpotlightMounted\] = useState\(false\)/);
    assert.match(hero, /\{spotlightMounted && \(/);
    assert.doesNotMatch(hero, /motion\.h1[\s\S]{0,180}opacity:\s*0/);
  });

  it("ensures all dot carousel controls meet 24x24px minimum tap target sizing", () => {
    const services = readSrc("src/features/home/sections/ServicesCapabilitiesSection.tsx");
    const featured = readSrc("src/features/home/sections/FeaturedProjectsSection.tsx");

    assert.match(services, /min-w-\[24px\]\s+min-h-\[24px\]/);
    assert.match(featured, /min-w-\[24px\]\s+min-h-\[24px\]/);
    assert.match(featured, /pt-12 sm:pt-14/);
    assert.match(featured, /top-6 left-1\/2/);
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
});
