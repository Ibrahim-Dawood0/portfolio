"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { m, useTransform } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import {
  HeroLayer,
  PageHeroShell,
  usePageHeroParallax,
} from "@/components/shared/PageHero";
import { BrandLogo } from "@/components/icons/BrandLogo";
import {
  EditorialHeadingReveal,
  EditorialRuleReveal,
  LUXURY_EASE,
} from "@/components/motion/SectionChoreography";
import { useTranslation } from "@/context/LanguageContext";
import { useCmsData } from "@/context/CmsDataContext";

/**
 * Splits the Typographic Curtain plane (`z-10`) behind the portrait and renders the
 * frameless `me1-cutout.png` (`z-20`) with interactive Petrol/Gold key lights + 3-plane parallax.
 */
function AboutLayeredStage({
  personalInfo,
  isRtl,
}: {
  personalInfo: { name: string; cvUrl: string };
  isRtl: boolean;
}) {
  const { t } = useTranslation();
  const { progress, reduced } = usePageHeroParallax();
  const [hoveredCreed, setHoveredCreed] = useState<number | null>(null);
  const [portraitGlow, setPortraitGlow] = useState(false);

  const curtainStartX = useTransform(
    progress,
    [0, 1],
    reduced ? [0, 0] : isRtl ? [0, 52] : [0, -52]
  );
  const curtainEndX = useTransform(
    progress,
    [0, 1],
    reduced ? [0, 0] : isRtl ? [0, -52] : [0, 52]
  );
  const portraitY = useTransform(progress, [0, 1], reduced ? [0, 0] : [0, 26]);
  const portraitScale = useTransform(progress, [0, 1], reduced ? [1, 1] : [1, 0.965]);
  const portraitOpacity = useTransform(progress, [0, 0.92], reduced ? [1, 1] : [1, 0.35]);

  const creeds = [
    { num: "01", title: t("pageHero.aboutCreed1Title"), desc: t("pageHero.aboutCreed1Desc") },
    { num: "02", title: t("pageHero.aboutCreed2Title"), desc: t("pageHero.aboutCreed2Desc") },
    { num: "03", title: t("pageHero.aboutCreed3Title"), desc: t("pageHero.aboutCreed3Desc") },
  ];

  const lightActive = portraitGlow || hoveredCreed !== null;

  return (
    <>
      {/* TOP EDITORIAL CROWN (Eyebrow + Monumental H1 at Frame-0 opacity: 1) */}
      <HeroLayer
        kind="header"
        className="relative z-10 select-none text-center max-w-4xl mx-auto space-y-2 sm:space-y-3"
      >
        <div className="flex justify-center">
          <EditorialRuleReveal immediate>
            <span>{t("about.eyebrow")}</span>
          </EditorialRuleReveal>
        </div>

        <EditorialHeadingReveal immediate>
          <h1 className="font-display text-3xl sm:text-5xl lg:text-[2.75rem] xl:text-[3.35rem] 2xl:text-[4rem] font-bold text-white tracking-tight leading-[1.05] rtl:leading-[1.2] text-balance">
            {t("about.title")}{" "}
            <span className="italic font-semibold text-[#DDA15E] rtl:not-italic block sm:inline">
              {t("about.titleAccent")}
            </span>
          </h1>
        </EditorialHeadingReveal>
      </HeroLayer>

      {/* LAYERED 3-PLANE MAGAZINE STAGE: Giant Backdrop Curtain (z-10) -> Cutout (z-20) -> Sharp Dossier (z-30) */}
      <div className="relative mt-2 sm:mt-4 lg:-mt-4 xl:-mt-6 2xl:-mt-8 grid grid-cols-1 md:grid-cols-12 items-start lg:items-end gap-6 lg:gap-5">
        {/* Giant Background Typographic Curtain Passing Behind Portrait Shoulders (`z-10`) */}
        <div
          aria-hidden="true"
          className="hidden lg:flex pointer-events-none select-none absolute inset-x-0 top-[24%] xl:top-[22%] items-center justify-between z-10"
        >
          <m.span
            style={{ x: curtainStartX }}
            className="hero-role-part-start font-display font-bold uppercase rtl:normal-case tracking-[0.06em] rtl:tracking-normal leading-none text-[clamp(3.2rem,5.6vw,6.2rem)] text-white/[0.045] [-webkit-text-stroke:1px_rgba(255,255,255,0.08)]"
          >
            {t("pageHero.aboutCurtainStart")}
          </m.span>
          <m.span
            style={{ x: curtainEndX }}
            className="hero-role-part-end font-display font-bold uppercase rtl:normal-case tracking-[0.06em] rtl:tracking-normal leading-none text-[clamp(3.2rem,5.6vw,6.2rem)] text-[#DDA15E]/[0.05] [-webkit-text-stroke:1px_rgba(221,161,94,0.18)]"
          >
            {t("pageHero.aboutCurtainEnd")}
          </m.span>
        </div>

        {/* START COLUMN (4 cols, z-30): Profile Pill, Concise Narrative, Von Restorff Gold CTA + Sharp Meta */}
        <HeroLayer
          kind="header"
          className="order-2 md:col-span-6 lg:order-1 lg:col-span-4 lg:self-center lg:py-8 relative z-30 space-y-4 text-center md:text-start"
        >
          <div
            className="hero-rise-stagger inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#10171D]/90 border border-white/10 text-[#E9B97E] font-mono text-[10.5px] sm:text-[11px] 2xl:text-xs font-medium backdrop-blur-md"
            style={{ "--hero-delay": "0.08s" } as React.CSSProperties}
          >
            <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
              <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
            </span>
            <span>{t("about.portraitPill")}</span>
          </div>

          <p
            className="hero-rise-stagger text-[13.5px] sm:text-[15px] 2xl:text-base text-gray-200 font-light leading-relaxed max-w-md mx-auto md:mx-0"
            style={{ "--hero-delay": "0.16s" } as React.CSSProperties}
          >
            {t("about.bio")}
          </p>

          {/* Von Restorff Primary Gold CTA (Auto/Hover Sheen) + Resume Download */}
          <div
            className="hero-rise-stagger flex flex-wrap items-center justify-center md:justify-start gap-2.5 pt-0.5"
            style={{ "--hero-delay": "0.24s" } as React.CSSProperties}
          >
            <m.div
              whileHover={reduced ? undefined : { scale: 1.025 }}
              whileTap={reduced ? undefined : { scale: 0.975 }}
              transition={{ duration: 0.22, ease: LUXURY_EASE }}
            >
              <Link
                href="/contact"
                className="relative overflow-hidden inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 2xl:px-6 py-2.5 rounded-full bg-[#DDA15E] hover:bg-[#E9B97E] text-[#090D10] font-bold text-xs sm:text-sm transition-colors shadow-lg shadow-[#DDA15E]/25 group"
              >
                <span
                  aria-hidden="true"
                  className="hero-cta-sheen-auto pointer-events-none absolute inset-y-0 -start-10 w-10 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                />
                <span>{t("about.bookCall")}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
              </Link>
            </m.div>

            <a
              href={personalInfo.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-full bg-[#10171D]/85 hover:bg-[#152129] border border-white/15 hover:border-[#DDA15E]/45 text-gray-200 hover:text-white font-mono font-semibold text-xs transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#DDA15E]" />
              <span>{t("about.resumeCta")}</span>
            </a>
          </div>

          <p
            className="hero-rise-stagger pt-1 font-mono text-[11px] text-[#98A8B3]"
            style={{ "--hero-delay": "0.32s" } as React.CSSProperties}
          >
            {t("pageHero.aboutCredentialLine")}
          </p>
        </HeroLayer>

        {/* CENTER COLUMN (4 cols, z-20): Frameless Studio Cutout Portrait (`me1-cutout.png`) */}
        <m.div
          style={{ y: portraitY, scale: portraitScale, opacity: portraitOpacity }}
          className="order-1 md:col-span-12 lg:order-2 lg:col-span-4 relative flex items-end justify-center z-20"
        >
          {/* Petrol Teal & Champagne Gold Key-Light Halos Behind Shoulders */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 bottom-8 top-6 transition-opacity duration-500 ${
              lightActive ? "opacity-95" : "opacity-45"
            }`}
          >
            <div
              className="w-full h-full rounded-full"
              style={{
                background:
                  "radial-gradient(ellipse 62% 58% at 50% 44%, rgba(42,111,125,0.42) 0%, rgba(221,161,94,0.20) 48%, transparent 78%)",
              }}
            />
          </div>

          <div
            className="relative pointer-events-none origin-bottom w-[280px] sm:w-[340px] md:w-[360px] lg:w-[min(450px,37vw)] xl:w-[min(510px,37vw)] 2xl:w-[min(610px,37vw)] h-[340px] sm:h-[410px] md:h-[430px] lg:h-[min(560px,61svh)] xl:h-[min(630px,64svh)] 2xl:h-[min(780px,68svh)] [@media(max-height:759px)]:lg:h-[56svh]"
          >
            <div className="hero-portrait-rise relative w-full h-full origin-bottom flex items-end justify-center">
              {/* Desktop Fine-Pointer Hover Trigger for Studio Rim Key-Light */}
              <div
                aria-hidden="true"
                onPointerEnter={(e) => {
                  if (e.pointerType !== "touch") setPortraitGlow(true);
                }}
                onPointerLeave={() => setPortraitGlow(false)}
                className="hidden lg:block pointer-events-auto cursor-pointer absolute bottom-0 left-1/2 -translate-x-1/2 w-[66%] h-[82%] z-30"
              />

              {/* Subtle Bottom Fade Blending Suit Seamlessly Into Horizon Crescent */}
              <div className="relative w-full h-full [mask-image:linear-gradient(to_top,transparent_0%,rgba(0,0,0,0.52)_7%,black_22%)] [-webkit-mask-image:linear-gradient(to_top,transparent_0%,rgba(0,0,0,0.52)_7%,black_22%)]">
                <Image
                  src="/assets/images/me1-cutout.png"
                  alt={personalInfo.name}
                  fill
                  priority
                  fetchPriority="high"
                  quality={86}
                  sizes="(max-width: 640px) 280px, (max-width: 1024px) 360px, (max-width: 1536px) 485px, 580px"
                  className={`object-contain object-bottom transition-[filter] duration-500 ${
                    lightActive
                      ? "brightness-[1.06] contrast-[1.04] saturate-[1.05]"
                      : "lg:brightness-[0.86] max-lg:brightness-[0.95] contrast-[1.05]"
                  }`}
                />
              </div>
            </div>
          </div>
        </m.div>

        {/* END COLUMN (4 cols, z-30): Rotating Circular ID Seal + Sharp 1px Architectural Dossier Spine */}
        <HeroLayer
          kind="header"
          className="order-3 md:col-span-6 lg:order-3 lg:col-span-4 lg:self-center lg:py-8 relative z-30 space-y-5"
        >
          {/* Circular Seal (LTR-locked SVG textPath) */}
          <div className="hidden lg:flex items-center justify-between border-b border-white/[0.08] pb-3.5">
            <span className="font-mono text-[10.5px] uppercase rtl:normal-case tracking-[0.2em] rtl:tracking-normal text-[#DDA15E]">
              {t("pageHero.aboutDossierLabel")}
            </span>

            <m.div
              dir="ltr"
              whileHover={reduced ? undefined : { scale: 1.08 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="hero-seal-enter inline-flex items-center justify-center relative w-[74px] h-[74px] shrink-0 cursor-default"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-1.5 rounded-full border border-dashed border-[#2A6F7D]/45 animate-[spin_42s_linear_infinite_reverse] motion-reduce:animate-none"
              />
              <div className="w-full h-full animate-[spin_28s_linear_infinite] motion-reduce:animate-none">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 100"
                  className="w-full h-full text-[#DDA15E]/85"
                  style={{ direction: "ltr" }}
                >
                  <defs>
                    <path
                      id="aboutHeroSealPath"
                      d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                    />
                  </defs>
                  <text
                    className="fill-current uppercase"
                    style={{
                      direction: "ltr",
                      unicodeBidi: "bidi-override",
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "8.8px",
                      letterSpacing: "0.18em",
                    }}
                  >
                    <textPath href="#aboutHeroSealPath" textLength="232">
                      ENGINEER · FOUNDER · LEAD ·
                    </textPath>
                  </text>
                </svg>
              </div>
              <BrandLogo size={18} variant="mark" className="absolute" />
            </m.div>
          </div>

          {/* Sharp 0px-radius Architectural Principles Ledger (Breaking the rounded-card cliché) */}
          <ul className="border-y border-white/[0.10] divide-y divide-white/[0.08]">
            {creeds.map((creed, idx) => {
              const isRowHovered = hoveredCreed === idx;
              return (
                <li
                  key={creed.num}
                  onMouseEnter={() => setHoveredCreed(idx)}
                  onMouseLeave={() => setHoveredCreed(null)}
                  className="hero-rise-stagger relative py-3.5 ps-4 transition-colors duration-300"
                  style={{ "--hero-delay": `${0.18 + idx * 0.09}s` } as React.CSSProperties}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-y-2.5 start-0 w-[2px] transition-colors duration-300 ${
                      isRowHovered ? "bg-[#DDA15E]" : "bg-[#DDA15E]/35"
                    }`}
                  />
                  <div className="flex items-baseline gap-3">
                    <span
                      dir="ltr"
                      className={`font-mono text-xs font-bold tabular-nums shrink-0 transition-colors ${
                        isRowHovered ? "text-[#E9B97E]" : "text-[#DDA15E]"
                      }`}
                    >
                      {creed.num}
                    </span>
                    <div className="space-y-0.5 min-w-0">
                      <p className="font-display text-sm sm:text-[15px] font-bold text-white leading-snug">
                        {creed.title}
                      </p>
                      <p className="text-xs text-gray-300/90 font-light leading-relaxed">
                        {creed.desc}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </HeroLayer>
      </div>
    </>
  );
}

/**
 * /about Full-Viewport Layered Studio Hero (`100svh`, Concept 1):
 * - Giant background typographic curtain (`z-10`) drifting horizontally on scroll
 * - Frameless studio cutout portrait (`me1-cutout.png`, `z-20`) rising from the Horizon Crescent
 * - Sharp 1px Architectural Dossier Spine & circular ID seal (`z-30`)
 */
export const AboutHeroSection = () => {
  const { locale } = useTranslation();
  const { profile } = useCmsData();
  const personalInfo = profile.personalInfo;
  const isRtl = locale === "ar";

  return (
    <PageHeroShell
      id="about-hero"
      cueTarget="about"
      align="end"
      cuePosition="end"
    >
      <AboutLayeredStage personalInfo={personalInfo} isRtl={isRtl} />
    </PageHeroShell>
  );
};
