"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import { useTranslation } from "@/context/LanguageContext";
import { useViewport } from "@/core/responsive/useViewport";
import { BrandLogo } from "@/components/icons/BrandLogo";

/**
 * Editorial Magazine Hero calibrated across Mobile, Tablet, 1080p, and 2K displays:
 * - Full-bleed edge-faded horizon crescent (zero container box clipping).
 * - True 3D magazine layering: portrait rises IN FRONT of monumental H1 while split role
 *   triggers remain independently interactive for directional studio rim lighting.
 * - Strict Von Restorff isolation: single solid Champagne Gold CTA above the fold.
 */
export const HeroSection = () => {
  const { t, locale } = useTranslation();
  const { isDesktop, pointer, isHydrated } = useViewport();
  const [lightTarget, setLightTarget] = useState<"none" | "both" | "software" | "engineer">("none");
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Luxury Editorial Depth Recede (GPU transform + opacity only)
  const headerY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.25]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 22]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.975]);
  const portraitOpacity = useTransform(scrollYProgress, [0, 0.92], [1, 0.35]);

  const isHoverStage = isHydrated && isDesktop && pointer === "fine";
  const softwareLightOn = isHoverStage && (lightTarget === "both" || lightTarget === "software");
  const engineerLightOn = isHoverStage && (lightTarget === "both" || lightTarget === "engineer");
  const anyLightOn = softwareLightOn || engineerLightOn;

  const flagshipVentures = [
    { href: "/project/mot7km", name: "Mot7km" },
    { href: "/project/studysync", name: "StudySync" },
    { href: "/project/noorak", name: locale === "ar" ? "نُورَك" : "Noorak" },
  ];

  const heroKpis = [
    { value: t("hero.kpi1Value"), label: t("hero.kpi1Label") },
    { value: t("hero.kpi2Value"), label: t("hero.kpi2Label") },
    { value: t("hero.kpi3Value"), label: t("hero.kpi3Label") },
  ];

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative w-full overflow-x-clip pt-[4.5rem] sm:pt-20 lg:pt-22 2xl:pt-26 pb-0 lg:min-h-[calc(100svh-4.25rem)] lg:flex lg:flex-col lg:justify-between"
    >
      {/* Full-Bleed Desktop Background Stage (Unclipped by shell-container max-width) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-0 overflow-hidden z-0"
      >
        {/* Single Centered Architectural Orbital Ring */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-10 w-[580px] xl:w-[680px] 2xl:w-[860px] h-[580px] xl:h-[680px] 2xl:h-[860px] rounded-full border border-white/[0.035]" />

        {/* Ambient Core Halo Behind Torso */}
        <div
          className={`absolute left-1/2 -translate-x-1/2 bottom-10 w-[520px] 2xl:w-[680px] h-[520px] 2xl:h-[680px] rounded-full transition-opacity duration-700 ease-out ${
            anyLightOn ? "opacity-85" : "opacity-45"
          }`}
          style={{
            background:
              "radial-gradient(circle closest-side at 50% 50%, rgba(42,111,125,0.24) 0%, rgba(221,161,94,0.10) 54%, transparent 100%)",
          }}
        />

        {/* Dual Angled Studio Light Beams Cast from SOFTWARE & ENGINEER (Closest-Side Zero-Clip Cones) */}
        <div className="absolute inset-0 rtl:-scale-x-100">
          <div
            className={`absolute left-1/2 -translate-x-[76%] top-28 w-[380px] 2xl:w-[500px] h-[500px] 2xl:h-[640px] rotate-[26deg] transition-opacity duration-700 ease-out ${
              softwareLightOn ? "opacity-100" : "opacity-0"
            }`}
            style={{
              background:
                "radial-gradient(ellipse closest-side at 50% 50%, rgba(226,232,240,0.22) 0%, rgba(42,111,125,0.26) 46%, transparent 100%)",
            }}
          />

          <div
            className={`absolute left-1/2 -translate-x-[24%] top-28 w-[380px] 2xl:w-[500px] h-[500px] 2xl:h-[640px] -rotate-[26deg] transition-opacity duration-700 ease-out ${
              engineerLightOn ? "opacity-100" : "opacity-0"
            }`}
            style={{
              background:
                "radial-gradient(ellipse closest-side at 50% 50%, rgba(233,185,126,0.28) 0%, rgba(221,161,94,0.22) 46%, transparent 100%)",
            }}
          />
        </div>

        {/* Full-Bleed Sweeping Horizon Crescent Arc with Smooth Viewport-Edge Fade */}
        <div
          className="absolute left-1/2 -translate-x-1/2 -bottom-[360px] 2xl:-bottom-[445px] w-[145vw] max-w-[2400px] h-[515px] 2xl:h-[645px] rounded-[100%] border-t border-[#DDA15E]/38 overflow-hidden [mask-image:linear-gradient(to_right,transparent_2%,black_18%,black_82%,transparent_98%)] [-webkit-mask-image:linear-gradient(to_right,transparent_2%,black_18%,black_82%,transparent_98%)]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(221,161,94,0.16) 0%, rgba(42,111,125,0.10) 38%, rgba(9,13,16,0) 72%)",
          }}
        />
      </div>

      {/* Constrained Editorial Shell Container */}
      <div className="shell-container relative flex-1 flex flex-col justify-between">
        {/* Monumental Display Header Band (Gentle Upward Editorial Recede on Scroll) */}
        <motion.div
          style={{ y: headerY, opacity: headerOpacity }}
          className="relative text-center select-none space-y-1.5 sm:space-y-2"
        >
          {/* Micro Architectural Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="relative z-10 hidden sm:inline-flex items-center gap-3 text-[10px] sm:text-[11px] font-mono uppercase rtl:normal-case tracking-[0.26em] rtl:tracking-normal text-[#98A8B3]/80"
          >
            <span className="w-8 h-px bg-gradient-to-r from-transparent to-[#DDA15E]/50" aria-hidden="true" />
            <span>{t("hero.specEyebrow")}</span>
            <span className="w-8 h-px bg-gradient-to-l from-transparent to-[#DDA15E]/50" aria-hidden="true" />
          </motion.div>

          {/* Giant H1 at z-10 so Portrait Head (z-20) Overlaps Cleanly IN FRONT of Letters */}
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="relative z-10 font-display font-bold text-white uppercase rtl:normal-case md:whitespace-nowrap tracking-[0.02em] rtl:tracking-normal leading-[0.95] rtl:leading-[1.1] text-[clamp(2.25rem,5.9vw,6.5rem)] rtl:text-[clamp(2.85rem,7.2vw,7.4rem)]"
          >
            {locale === "ar" ? "إبراهيم داود" : "IBRAHIM DAWOOD"}
          </motion.h1>

          {/* Mobile/Tablet Unified Role Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="relative z-10 lg:hidden mt-1 font-display text-lg sm:text-2xl font-medium tracking-[0.14em] rtl:tracking-normal uppercase rtl:normal-case text-gray-300"
          >
            <span>{t("hero.roleHeadline")} </span>
            <span className="italic text-[#DDA15E] rtl:not-italic font-semibold">
              {t("hero.roleHeadlineAccent")}
            </span>
          </motion.p>

          {/* Desktop Split Role Typography Flanking Portrait Crown (z-30 Interactive Spotlights) */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="relative z-30 hidden lg:grid grid-cols-12 items-center mt-1.5 2xl:mt-2 pointer-events-none"
          >
            <div className="col-span-5 text-end pe-10 2xl:pe-14 rtl:pe-6 rtl:2xl:pe-8">
              <span
                onMouseEnter={() => isHoverStage && setLightTarget("software")}
                onMouseLeave={() => setLightTarget("none")}
                className={`pointer-events-auto cursor-pointer inline-block font-display text-2xl xl:text-4xl 2xl:text-[2.65rem] rtl:text-3xl rtl:xl:text-5xl rtl:2xl:text-[3.25rem] font-light tracking-[0.22em] rtl:tracking-normal uppercase rtl:normal-case transition-all duration-700 ease-out ${
                  softwareLightOn
                    ? "text-white drop-shadow-[0_0_28px_rgba(186,216,226,0.7)]"
                    : "text-gray-300/85 hover:text-white"
                }`}
              >
                {t("hero.roleHeadline")}
              </span>
            </div>
            <div className="col-span-2" aria-hidden="true" />
            <div className="col-span-5 text-start ps-10 2xl:ps-14 rtl:ps-6 rtl:2xl:ps-8">
              <span
                onMouseEnter={() => isHoverStage && setLightTarget("engineer")}
                onMouseLeave={() => setLightTarget("none")}
                className={`pointer-events-auto cursor-pointer inline-block font-display text-2xl xl:text-4xl 2xl:text-[2.65rem] rtl:text-3xl rtl:xl:text-5xl rtl:2xl:text-[3.25rem] font-semibold italic rtl:not-italic tracking-[0.18em] rtl:tracking-normal uppercase rtl:normal-case transition-all duration-700 ease-out ${
                  engineerLightOn
                    ? "text-[#E9B97E] drop-shadow-[0_0_30px_rgba(221,161,94,0.78)]"
                    : "text-[#DDA15E]/90 hover:text-[#E9B97E]"
                }`}
              >
                {t("hero.roleHeadlineAccent")}
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Main 12-Col Overlapping Portrait & Editorial Stage */}
        <div className="relative mt-1 sm:mt-2 lg:-mt-14 xl:-mt-16 2xl:-mt-20 rtl:lg:-mt-10 rtl:xl:-mt-12 grid grid-cols-1 md:grid-cols-12 items-end gap-4 sm:gap-6 lg:gap-4">
          {/* Start Column: Availability, Value Pitch, Primary Gold CTA, Borderless Venture Links */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="order-2 md:col-span-6 lg:order-1 lg:col-span-4 lg:self-center lg:pt-8 lg:pb-8 2xl:pb-12 relative z-30 space-y-4 text-center md:text-start"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#10171D]/90 border border-white/10 text-[#E9B97E] font-mono text-[10.5px] sm:text-[11px] 2xl:text-xs font-medium backdrop-blur-md">
              <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
              </span>
              <span>{t("hero.statusBadge")}</span>
            </div>

            <p className="text-[13.5px] sm:text-base 2xl:text-lg text-gray-200 font-light leading-relaxed max-w-md 2xl:max-w-lg mx-auto md:mx-0">
              {t("hero.tagline")}
            </p>

            {/* Primary Solid Champagne Gold CTA (Sole Solid Gold Element Above the Fold) + Secondary Ghost Pill */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 pt-0.5">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 2xl:px-6 py-2.5 2xl:py-3 rounded-full bg-[#DDA15E] hover:bg-[#E9B97E] text-[#090D10] font-bold text-xs sm:text-sm 2xl:text-base transition-colors shadow-lg shadow-[#DDA15E]/20 group"
              >
                <span>{t("hero.startProject")}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
              </Link>

              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 2xl:px-5 py-2.5 2xl:py-3 rounded-full bg-[#10171D]/75 border border-white/15 hover:border-[#DDA15E]/50 text-gray-200 hover:text-[#DDA15E] font-medium text-xs sm:text-sm 2xl:text-base transition-colors group"
              >
                <span>{t("hero.viewWork")}</span>
                <ArrowDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-0.5" />
              </a>
            </div>

            {/* Clean Borderless Inline Venture Trail (Eliminates Duplicate Pill Clutter) */}
            <div className="pt-1 flex flex-wrap items-center justify-center md:justify-start gap-x-2 gap-y-1 font-mono text-[11px] 2xl:text-xs text-[#98A8B3]">
              <span>{t("hero.flagshipPrefix")}</span>
              {flagshipVentures.map((venture, idx) => (
                <React.Fragment key={venture.href}>
                  <Link
                    href={venture.href}
                    className="text-gray-200 hover:text-[#DDA15E] font-medium underline-offset-4 hover:underline transition-colors"
                  >
                    {venture.name}
                  </Link>
                  {idx < flagshipVentures.length - 1 && (
                    <span className="text-[#2A6F7D]" aria-hidden="true">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </motion.div>

          {/* Center Column (z-20): Commanding Cutout Portrait Overlapping H1 (z-10) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{ y: portraitY, scale: portraitScale, opacity: portraitOpacity }}
            className="order-1 md:col-span-12 lg:order-2 lg:col-span-4 relative z-20 flex justify-center items-end origin-bottom"
          >
            {/* Mobile/Tablet Local Horizon Backdrop */}
            <div
              aria-hidden="true"
              className="lg:hidden pointer-events-none absolute inset-x-[-20%] bottom-0 h-[310px] sm:h-[360px] overflow-hidden -z-10"
            >
              <div className="absolute left-1/2 -translate-x-1/2 bottom-4 w-[280px] sm:w-[340px] h-[280px] sm:h-[340px] rounded-full border border-white/[0.05]" />
              <div
                className="absolute left-1/2 -translate-x-1/2 bottom-6 w-[270px] sm:w-[320px] h-[270px] sm:h-[320px] rounded-full blur-2xl opacity-60"
                style={{
                  background:
                    "radial-gradient(circle closest-side at 50% 50%, rgba(221,161,94,0.24) 0%, rgba(42,111,125,0.28) 55%, transparent 100%)",
                }}
              />
              <div
                className="absolute left-1/2 -translate-x-1/2 -bottom-[190px] w-[125%] max-w-[680px] h-[275px] rounded-[100%] border-t border-[#DDA15E]/40"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 0%, rgba(221,161,94,0.16) 0%, rgba(42,111,125,0.10) 45%, rgba(9,13,16,0) 75%)",
                }}
              />
            </div>

            <div
              onMouseEnter={() => isHoverStage && setLightTarget("both")}
              onMouseLeave={() => setLightTarget("none")}
              className="relative w-[280px] sm:w-[340px] md:w-[390px] lg:w-[min(465px,39vw)] 2xl:w-[min(580px,35vw)] h-[340px] sm:h-[415px] md:h-[485px] lg:h-[min(635px,70svh)] 2xl:h-[min(845px,74svh)] flex items-end justify-center cursor-pointer"
            >
              {/* Subtle Crown Rim Separation Halo Behind Hair Curls */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 w-[190px] sm:w-[220px] h-[150px] rounded-full -z-10 opacity-75"
                style={{
                  background:
                    "radial-gradient(circle closest-side at 50% 50%, rgba(221,161,94,0.18) 0%, rgba(42,111,125,0.10) 55%, transparent 100%)",
                }}
              />

              <Image
                src="/assets/images/me_hero-cutout.png"
                alt={personalInfo.name}
                fill
                sizes="(max-width: 640px) 280px, (max-width: 1024px) 390px, (max-width: 1536px) 465px, 580px"
                priority
                fetchPriority="high"
                quality={92}
                className={`object-contain object-bottom transition-all duration-700 ease-out ${
                  isHoverStage
                    ? anyLightOn
                      ? "brightness-[1.05] contrast-[1.04] saturate-[1.05] drop-shadow-[0_22px_55px_rgba(221,161,94,0.20)]"
                      : "brightness-[0.95] contrast-[1.03] saturate-[0.98] drop-shadow-[0_20px_45px_rgba(0,0,0,0.82)]"
                    : "brightness-100 contrast-[1.02] drop-shadow-[0_20px_45px_rgba(0,0,0,0.75)]"
                }`}
              />

              {/* Independent Directional Shoulder Rim Highlights on Hover */}
              <div
                aria-hidden="true"
                className="hidden lg:block pointer-events-none absolute -inset-12 rtl:-scale-x-100 mix-blend-screen"
              >
                <div
                  className={`absolute left-[2%] top-[18%] w-[58%] h-[64%] transition-opacity duration-700 ease-out ${
                    softwareLightOn ? "opacity-100" : "opacity-0"
                  }`}
                  style={{
                    background:
                      "radial-gradient(ellipse closest-side at 50% 50%, rgba(186,216,226,0.16) 0%, rgba(42,111,125,0.08) 50%, transparent 100%)",
                  }}
                />
                <div
                  className={`absolute right-[2%] top-[18%] w-[58%] h-[64%] transition-opacity duration-700 ease-out ${
                    engineerLightOn ? "opacity-100" : "opacity-0"
                  }`}
                  style={{
                    background:
                      "radial-gradient(ellipse closest-side at 50% 50%, rgba(233,185,126,0.20) 0%, rgba(221,161,94,0.09) 50%, transparent 100%)",
                  }}
                />
              </div>
            </div>
          </motion.div>

          {/* End Column: Architectural ID Seal, Editorial Quote & Crisp 1-Line KPI Strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="order-3 md:col-span-6 lg:order-3 lg:col-span-4 lg:self-center lg:pt-8 pb-6 sm:pb-8 2xl:pb-12 xl:pe-8 rtl:xl:pe-0 rtl:xl:ps-8 relative z-30 space-y-4 text-center md:text-end"
          >
            {/* Architectural Circular Seal (LTR-Locked SVG textPath) */}
            <div
              dir="ltr"
              className="hidden lg:inline-flex items-center justify-center relative w-[86px] h-[86px] 2xl:w-[96px] 2xl:h-[96px] ms-auto"
            >
              <div className="w-full h-full animate-[spin_28s_linear_infinite]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 100"
                  className="w-full h-full text-[#DDA15E]/85"
                  style={{ direction: "ltr" }}
                >
                  <defs>
                    <path
                      id="heroSealPath"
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
                    <textPath href="#heroSealPath" textLength="232">
                      CLEAN ARCH · FLUTTER · AI ·
                    </textPath>
                  </text>
                </svg>
              </div>
              <BrandLogo size={20} variant="mark" className="absolute" />
            </div>

            <div className="space-y-1.5 max-w-sm 2xl:max-w-md mx-auto md:mx-0 md:ms-auto">
              <p className="text-[13.5px] sm:text-base 2xl:text-lg text-gray-200 font-light leading-relaxed">
                <span className="text-[#DDA15E] font-display text-lg me-1">
                  {locale === "ar" ? "«" : "“"}
                </span>
                {t("hero.editorialQuote")}
                {locale === "ar" && (
                  <span className="text-[#DDA15E] font-display text-lg ms-1">»</span>
                )}
              </p>
              <p className="font-mono text-[10.5px] sm:text-[11px] 2xl:text-xs uppercase tracking-[0.16em] rtl:tracking-normal text-[#98A8B3]">
                {t("hero.location")}
              </p>
            </div>

            {/* Clean Single-Line Engineering Proof Metrics (Zero Wrapping / Zero Stack Duplication) */}
            <div className="grid grid-cols-3 gap-3 pt-3.5 border-t border-white/[0.08] max-w-[350px] 2xl:max-w-[400px] mx-auto md:mx-0 md:ms-auto text-center md:text-end">
              {heroKpis.map((kpi) => (
                <div key={kpi.label} className="space-y-0.5">
                  <div
                    dir="ltr"
                    className="font-mono text-sm sm:text-base 2xl:text-lg font-bold text-[#DDA15E] tabular-nums"
                  >
                    {kpi.value}
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-gray-400 font-light whitespace-nowrap">
                    {kpi.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
