"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import { useTranslation } from "@/context/LanguageContext";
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
  const [lightTarget, setLightTarget] = useState<"none" | "both" | "software" | "engineer">("none");
  const [spotlightMounted, setSpotlightMounted] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);
  const isRtl = locale === "ar";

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

  const softwareLightOn = lightTarget === "both" || lightTarget === "software";
  const engineerLightOn = lightTarget === "both" || lightTarget === "engineer";
  const anyLightOn = softwareLightOn || engineerLightOn;
  const softwareMaskAngle = isRtl ? "246deg" : "114deg";
  const engineerMaskAngle = isRtl ? "114deg" : "246deg";

  const handleDesktopPointerEnter =
    (target: "both" | "software" | "engineer") =>
    (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType !== "touch") {
        setSpotlightMounted(true);
        setLightTarget(target);
      }
    };

  const handleDesktopPointerLeave = () => {
    setLightTarget("none");
  };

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
      className="relative w-full overflow-x-clip pt-[4.25rem] sm:pt-[4.5rem] lg:pt-[4.5rem] xl:pt-[4.75rem] 2xl:pt-20 pb-0 lg:min-h-[calc(100svh-3.75rem)] lg:flex lg:flex-col lg:justify-end"
    >
      {/* Full-Bleed Desktop Background Stage (Unclipped by shell-container max-width) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-0 overflow-hidden z-0"
      >
        {/* Single Centered Architectural Orbital Ring */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-10 w-[560px] xl:w-[660px] 2xl:w-[860px] h-[560px] xl:h-[660px] 2xl:h-[860px] rounded-full border border-white/[0.035]" />

        {/* Split Ambient Core Halos Behind Torso (Follows Hovered Side Independently) */}
        <div className="absolute inset-0 rtl:-scale-x-100">
          <div
            className={`absolute left-1/2 -translate-x-[68%] bottom-12 w-[420px] 2xl:w-[560px] h-[440px] 2xl:h-[580px] rounded-full transition-opacity duration-500 ease-out ${
              softwareLightOn ? "opacity-95" : "opacity-20"
            }`}
            style={{
              background:
                "radial-gradient(circle closest-side at 50% 50%, rgba(42,111,125,0.34) 0%, rgba(186,216,226,0.12) 48%, transparent 100%)",
            }}
          />
          <div
            className={`absolute left-1/2 -translate-x-[32%] bottom-12 w-[420px] 2xl:w-[560px] h-[440px] 2xl:h-[580px] rounded-full transition-opacity duration-500 ease-out ${
              engineerLightOn ? "opacity-95" : "opacity-20"
            }`}
            style={{
              background:
                "radial-gradient(circle closest-side at 50% 50%, rgba(221,161,94,0.30) 0%, rgba(233,185,126,0.10) 48%, transparent 100%)",
            }}
          />

          {/* Dual Angled Studio Light Beams Cast from SOFTWARE & ENGINEER */}
          <div
            className={`absolute left-1/2 -translate-x-[82%] top-20 w-[400px] 2xl:w-[520px] h-[500px] 2xl:h-[640px] rotate-[28deg] transition-opacity duration-500 ease-out ${
              softwareLightOn ? "opacity-100" : "opacity-0"
            }`}
            style={{
              background:
                "radial-gradient(ellipse closest-side at 50% 45%, rgba(226,232,240,0.30) 0%, rgba(42,111,125,0.32) 46%, transparent 100%)",
            }}
          />

          <div
            className={`absolute left-1/2 -translate-x-[18%] top-20 w-[400px] 2xl:w-[520px] h-[500px] 2xl:h-[640px] -rotate-[28deg] transition-opacity duration-500 ease-out ${
              engineerLightOn ? "opacity-100" : "opacity-0"
            }`}
            style={{
              background:
                "radial-gradient(ellipse closest-side at 50% 45%, rgba(233,185,126,0.36) 0%, rgba(221,161,94,0.28) 46%, transparent 100%)",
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
      <div className="shell-container relative flex-1 flex flex-col justify-start lg:justify-end">
        {/* Top Header Layer Stack (Eyebrow + H1 at z-10 BEHIND Portrait z-20; Interactive Roles at z-30 ABOVE) */}
        <div className="relative select-none text-center">
          <motion.div
            style={{ y: headerY, opacity: headerOpacity }}
            className="relative z-10 space-y-1 sm:space-y-1.5"
          >
            {/* Micro Architectural Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="relative hidden sm:inline-flex items-center gap-3 text-[10px] sm:text-[11px] font-mono uppercase rtl:normal-case tracking-[0.26em] rtl:tracking-normal text-[#98A8B3]/80"
            >
              <span className="w-8 h-px bg-gradient-to-r from-transparent to-[#DDA15E]/50" aria-hidden="true" />
              <span>{t("hero.specEyebrow")}</span>
              <span className="w-8 h-px bg-gradient-to-l from-transparent to-[#DDA15E]/50" aria-hidden="true" />
            </motion.div>

            {/* Giant H1 paints immediately at opacity: 1 for optimal LCP */}
            <h1
              className="relative font-display font-bold text-white uppercase rtl:normal-case md:whitespace-nowrap tracking-[0.02em] rtl:tracking-normal leading-[0.95] rtl:leading-[1.06] text-[clamp(2.25rem,5.8vw,6.4rem)] rtl:text-[clamp(2.55rem,6.3vw,6.8rem)]"
            >
              {locale === "ar" ? "إبراهيم داود" : "IBRAHIM DAWOOD"}
            </h1>

            {/* Mobile/Tablet Unified Role Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.06 }}
              className="relative lg:hidden mt-1 font-display text-lg sm:text-2xl font-medium tracking-[0.14em] rtl:tracking-normal uppercase rtl:normal-case text-gray-300"
            >
              <span>{t("hero.roleHeadline")} </span>
              <span className="italic text-[#DDA15E] rtl:not-italic font-semibold">
                {t("hero.roleHeadlineAccent")}
              </span>
            </motion.p>
          </motion.div>

          {/* Desktop Split Role Typography in Independent z-30 Stacking Layer ABOVE Portrait */}
          <motion.div
            style={{ y: headerY, opacity: headerOpacity }}
            className="relative z-30 hidden lg:block mt-1 2xl:mt-1.5 pointer-events-none"
          >
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="grid grid-cols-12 items-center"
            >
              <div className="col-span-5 text-end pe-10 2xl:pe-14 rtl:pe-8 rtl:2xl:pe-12">
                <span
                  onPointerEnter={handleDesktopPointerEnter("software")}
                  onPointerLeave={handleDesktopPointerLeave}
                  className={`pointer-events-auto cursor-pointer inline-block px-3 py-1 font-display text-2xl xl:text-4xl 2xl:text-[2.65rem] rtl:text-2xl rtl:xl:text-[2.65rem] rtl:2xl:text-[3rem] font-light tracking-[0.22em] rtl:tracking-normal uppercase rtl:normal-case transition-all duration-500 ease-out ${
                    softwareLightOn
                      ? "text-white drop-shadow-[0_0_28px_rgba(186,216,226,0.8)] scale-[1.03]"
                      : "text-gray-300/80 hover:text-white"
                  }`}
                >
                  {t("hero.roleHeadline")}
                </span>
              </div>
              <div className="col-span-2" aria-hidden="true" />
              <div className="col-span-5 text-start ps-10 2xl:ps-14 rtl:ps-8 rtl:2xl:ps-12">
                <span
                  onPointerEnter={handleDesktopPointerEnter("engineer")}
                  onPointerLeave={handleDesktopPointerLeave}
                  className={`pointer-events-auto cursor-pointer inline-block px-3 py-1 font-display text-2xl xl:text-4xl 2xl:text-[2.65rem] rtl:text-2xl rtl:xl:text-[2.65rem] rtl:2xl:text-[3rem] font-semibold italic rtl:not-italic tracking-[0.18em] rtl:tracking-normal uppercase rtl:normal-case transition-all duration-500 ease-out ${
                    engineerLightOn
                      ? "text-[#E9B97E] drop-shadow-[0_0_32px_rgba(221,161,94,0.88)] scale-[1.03]"
                      : "text-[#DDA15E]/85 hover:text-[#E9B97E]"
                  }`}
                >
                  {t("hero.roleHeadlineAccent")}
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Main 12-Col Overlapping Portrait & Editorial Stage */}
        <div className="relative mt-1 sm:mt-2 lg:-mt-10 xl:-mt-12 2xl:-mt-14 rtl:lg:-mt-10 rtl:xl:-mt-12 rtl:2xl:-mt-14 grid grid-cols-1 md:grid-cols-12 items-end gap-4 sm:gap-6 lg:gap-4">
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
            className="order-1 md:col-span-12 lg:order-2 lg:col-span-4 lg:-mt-7 xl:-mt-8 2xl:-mt-10 rtl:lg:-mt-5 rtl:xl:-mt-6 rtl:2xl:-mt-8 relative z-20 flex justify-center items-end origin-bottom"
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

            <div className="relative pointer-events-none w-[290px] sm:w-[355px] md:w-[405px] lg:w-[min(500px,42vw)] 2xl:w-[min(640px,39vw)] h-[355px] sm:h-[430px] md:h-[505px] lg:h-[min(610px,64svh)] xl:h-[min(655px,66svh)] 2xl:h-[min(860px,68svh)] flex items-end justify-center">
              {/* Tight Silhouette Hover Zone (Prevents Stealing Hover from SOFTWARE / ENGINEER Triggers) */}
              <div
                aria-hidden="true"
                onPointerEnter={handleDesktopPointerEnter("both")}
                onPointerLeave={handleDesktopPointerLeave}
                className="pointer-events-auto cursor-pointer absolute bottom-0 left-1/2 -translate-x-1/2 w-[62%] h-[80%] z-30"
              />

              {/* Subtle Crown Rim Separation Halo Behind Hair Curls */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 w-[190px] sm:w-[220px] h-[150px] rounded-full -z-10 transition-opacity duration-500 ${
                  anyLightOn ? "opacity-80" : "opacity-40"
                }`}
                style={{
                  background:
                    "radial-gradient(circle closest-side at 50% 50%, rgba(221,161,94,0.18) 0%, rgba(42,111,125,0.12) 55%, transparent 100%)",
                }}
              />

              {/* Subtle Bottom Alpha Fade on Portrait Only (Zero Rectangular Box Over Glowing Horizon) */}
              <div className="relative w-full h-full [mask-image:linear-gradient(to_top,transparent_0%,rgba(0,0,0,0.48)_7%,black_20%)] [-webkit-mask-image:linear-gradient(to_top,transparent_0%,rgba(0,0,0,0.48)_7%,black_20%)]">
                {/* Base Balanced Moody Studio Portrait (Darker Low-Key Tone Merging Into #090D10) */}
                <Image
                  src="/assets/images/me_hero-cutout.png"
                  alt={personalInfo.name}
                  fill
                  sizes="(max-width: 640px) 280px, (max-width: 1024px) 380px, (max-width: 1536px) 380px, 460px"
                  priority
                  fetchPriority="high"
                  quality={92}
                  className="object-contain object-bottom lg:brightness-[0.78] max-lg:brightness-[0.92] contrast-[1.06] saturate-[0.96]"
                />

                {/* Mount Directional Spotlight Cutout Overlays Only After Hover Intent to Save Initial Image Bytes */}
                {spotlightMounted && (
                  <>
                    {/* Split Directional Spotlight Pass — Illuminates ONLY the SOFTWARE / مهندس Side */}
                    <div
                      aria-hidden="true"
                      className={`hidden lg:block pointer-events-none absolute inset-0 transition-opacity duration-500 ease-out ${
                        softwareLightOn && lightTarget !== "both" ? "opacity-100" : "opacity-0"
                      }`}
                      style={{
                        maskImage: `linear-gradient(${softwareMaskAngle}, black 0%, rgba(0,0,0,0.92) 34%, rgba(0,0,0,0.34) 50%, transparent 64%)`,
                        WebkitMaskImage: `linear-gradient(${softwareMaskAngle}, black 0%, rgba(0,0,0,0.92) 34%, rgba(0,0,0,0.34) 50%, transparent 64%)`,
                      }}
                    >
                      <Image
                        src="/assets/images/me_hero-cutout.png"
                        alt=""
                        fill
                        sizes="(max-width: 1536px) 380px, 460px"
                        quality={92}
                        className="object-contain object-bottom brightness-[1.18] contrast-[1.05] saturate-[1.06]"
                      />
                    </div>

                    {/* Split Directional Spotlight Pass — Illuminates ONLY the ENGINEER / برمجيات Side */}
                    <div
                      aria-hidden="true"
                      className={`hidden lg:block pointer-events-none absolute inset-0 transition-opacity duration-500 ease-out ${
                        engineerLightOn && lightTarget !== "both" ? "opacity-100" : "opacity-0"
                      }`}
                      style={{
                        maskImage: `linear-gradient(${engineerMaskAngle}, black 0%, rgba(0,0,0,0.92) 34%, rgba(0,0,0,0.34) 50%, transparent 64%)`,
                        WebkitMaskImage: `linear-gradient(${engineerMaskAngle}, black 0%, rgba(0,0,0,0.92) 34%, rgba(0,0,0,0.34) 50%, transparent 64%)`,
                      }}
                    >
                      <Image
                        src="/assets/images/me_hero-cutout.png"
                        alt=""
                        fill
                        sizes="(max-width: 1536px) 380px, 460px"
                        quality={92}
                        className="object-contain object-bottom brightness-[1.20] contrast-[1.05] saturate-[1.12]"
                      />
                    </div>

                    {/* Balanced Dual Studio Key Light when Hovering Portrait Center Directly */}
                    <div
                      aria-hidden="true"
                      className={`hidden lg:block pointer-events-none absolute inset-0 transition-opacity duration-500 ease-out ${
                        lightTarget === "both" ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <Image
                        src="/assets/images/me_hero-cutout.png"
                        alt=""
                        fill
                        sizes="(max-width: 1536px) 380px, 460px"
                        quality={92}
                        className="object-contain object-bottom brightness-[1.10] contrast-[1.04] saturate-[1.06]"
                      />
                    </div>
                  </>
                )}
              </div>

              {/* Independent Directional Rim Highlights Cast Across Shoulder Edge */}
              <div
                aria-hidden="true"
                className="hidden lg:block pointer-events-none absolute -inset-12 rtl:-scale-x-100 mix-blend-screen z-20"
              >
                <div
                  className={`absolute left-[2%] top-[14%] w-[56%] h-[68%] transition-opacity duration-500 ease-out ${
                    softwareLightOn ? "opacity-100" : "opacity-0"
                  }`}
                  style={{
                    background:
                      "radial-gradient(ellipse closest-side at 42% 45%, rgba(186,216,226,0.24) 0%, rgba(42,111,125,0.12) 52%, transparent 100%)",
                  }}
                />
                <div
                  className={`absolute right-[2%] top-[14%] w-[56%] h-[68%] transition-opacity duration-500 ease-out ${
                    engineerLightOn ? "opacity-100" : "opacity-0"
                  }`}
                  style={{
                    background:
                      "radial-gradient(ellipse closest-side at 58% 45%, rgba(233,185,126,0.28) 0%, rgba(221,161,94,0.14) 52%, transparent 100%)",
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
