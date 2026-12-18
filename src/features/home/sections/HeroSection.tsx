"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  m,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import { useTranslation } from "@/context/LanguageContext";
import { BrandLogo } from "@/components/icons/BrandLogo";
import { LUXURY_EASE } from "@/components/motion/SectionChoreography";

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
  const prefersReducedMotion = useReducedMotion();

  // Normalized pointer coordinates (-1..1) driving 60fps zero-rerender 3D studio parallax
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothPointerX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.4 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 120, damping: 24, mass: 0.4 });

  // Multi-plane pointer depth transforms (opposite directions create true 3D magazine separation)
  const ringParallaxX = useTransform(smoothPointerX, [-1, 1], prefersReducedMotion ? [0, 0] : [-18, 18]);
  const ringParallaxY = useTransform(smoothPointerY, [-1, 1], prefersReducedMotion ? [0, 0] : [-12, 12]);
  const h1ParallaxX = useTransform(smoothPointerX, [-1, 1], prefersReducedMotion ? [0, 0] : [-10, 10]);
  const h1ParallaxY = useTransform(smoothPointerY, [-1, 1], prefersReducedMotion ? [0, 0] : [-6, 6]);
  const portraitParallaxX = useTransform(smoothPointerX, [-1, 1], prefersReducedMotion ? [0, 0] : [12, -12]);
  const portraitParallaxY = useTransform(smoothPointerY, [-1, 1], prefersReducedMotion ? [0, 0] : [7, -7]);
  const rolesParallaxX = useTransform(smoothPointerX, [-1, 1], prefersReducedMotion ? [0, 0] : [-14, 14]);
  const rolesParallaxY = useTransform(smoothPointerY, [-1, 1], prefersReducedMotion ? [0, 0] : [-4, 4]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Luxury Editorial Depth Recede & Split-Curtain Scroll Choreography (GPU transform + opacity only)
  const headerY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, -34]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.8], prefersReducedMotion ? [1, 1] : [1, 0.25]);
  const startRoleScrollX = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : isRtl ? [0, 48] : [0, -48]
  );
  const endRoleScrollX = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : isRtl ? [0, -48] : [0, 48]
  );
  const ringScrollRotate = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 24]);
  const ringScrollScale = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [1, 1] : [1, 1.07]);
  const horizonScrollY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, -14]);
  const horizonScrollScaleX = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [1, 1] : [1, 1.04]);
  const portraitY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 26]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [1, 1] : [1, 0.965]);
  const portraitOpacity = useTransform(scrollYProgress, [0, 0.92], prefersReducedMotion ? [1, 1] : [1, 0.35]);

  const softwareLightOn = lightTarget === "both" || lightTarget === "software";
  const engineerLightOn = lightTarget === "both" || lightTarget === "engineer";
  const anyLightOn = softwareLightOn || engineerLightOn;
  const softwareMaskAngle = isRtl ? "246deg" : "114deg";
  const engineerMaskAngle = isRtl ? "114deg" : "246deg";

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerX.set(Math.max(-1, Math.min(1, normX)));
    pointerY.set(Math.max(-1, Math.min(1, normY)));
  };

  const handleHeroPointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    setLightTarget("none");
  };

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
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      className="relative w-full overflow-x-clip pt-[4.25rem] sm:pt-[4.5rem] lg:pt-[4.5rem] xl:pt-[4.75rem] 2xl:pt-20 pb-0 lg:min-h-[calc(100svh-3.75rem)] lg:flex lg:flex-col lg:justify-end"
    >
      {/* Full-Bleed Desktop Background Stage (Unclipped by shell-container max-width) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-0 overflow-hidden z-0"
      >
        {/* Multi-Plane Architectural Orbital Ring + Subtle Counter-Rotating Inner Dial */}
        <m.div
          style={{ x: ringParallaxX, y: ringParallaxY }}
          className="absolute inset-0"
        >
          <m.div
            style={{ rotate: ringScrollRotate, scale: ringScrollScale }}
            className="absolute left-1/2 -translate-x-1/2 bottom-10 w-[560px] xl:w-[660px] 2xl:w-[860px] h-[560px] xl:h-[660px] 2xl:h-[860px]"
          >
            <div className="hero-ring-expand w-full h-full rounded-full border border-white/[0.045] flex items-center justify-center">
              <div className="w-[82%] h-[82%] rounded-full border border-dashed border-[#DDA15E]/[0.07] animate-[spin_56s_linear_infinite_reverse] motion-reduce:animate-none" />
            </div>
          </m.div>
        </m.div>

        {/* Split Ambient Core Halos Behind Torso (Follows Hovered Side Independently) */}
        <div className="absolute inset-0 rtl:-scale-x-100">
          {/* Initial Studio Key-Light Ignition Wave on Mount */}
          <div
            className="hero-studio-ignite absolute left-1/2 -translate-x-[62%] bottom-10 w-[440px] 2xl:w-[580px] h-[440px] 2xl:h-[580px] rounded-full"
            style={{
              background:
                "radial-gradient(circle closest-side at 50% 50%, rgba(42,111,125,0.42) 0%, transparent 100%)",
            }}
          />
          <div
            className="hero-studio-ignite absolute left-1/2 -translate-x-[38%] bottom-10 w-[440px] 2xl:w-[580px] h-[440px] 2xl:h-[580px] rounded-full"
            style={{
              background:
                "radial-gradient(circle closest-side at 50% 50%, rgba(221,161,94,0.38) 0%, transparent 100%)",
            }}
          />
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

        {/* Full-Bleed Sweeping Horizon Crescent Arc with Smooth Edge Fade & Rim Glint */}
        <m.div
          style={{ y: horizonScrollY, scaleX: horizonScrollScaleX }}
          className="absolute left-1/2 -translate-x-1/2 -bottom-[360px] 2xl:-bottom-[445px] w-[145vw] max-w-[2400px] h-[515px] 2xl:h-[645px]"
        >
          <m.div
            initial={prefersReducedMotion ? false : { y: 18, scaleX: 0.96 }}
            animate={{ y: 0, scaleX: 1 }}
            transition={{ duration: 0.95, ease: LUXURY_EASE }}
            className="relative w-full h-full rounded-[100%] border-t border-[#DDA15E]/40 overflow-hidden [mask-image:linear-gradient(to_right,transparent_2%,black_18%,black_82%,transparent_98%)] [-webkit-mask-image:linear-gradient(to_right,transparent_2%,black_18%,black_82%,transparent_98%)]"
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 0%, rgba(221,161,94,0.16) 0%, rgba(42,111,125,0.10) 38%, rgba(9,13,16,0) 72%)",
              }}
            />
            {!prefersReducedMotion && (
              <m.div
                initial={{ x: "-100%" }}
                animate={{ x: "220%" }}
                transition={{
                  duration: 4.2,
                  repeat: Infinity,
                  repeatDelay: 5.5,
                  ease: [0.4, 0, 0.2, 1],
                }}
                className="absolute top-0 inset-x-0 h-[1.5px] w-[42%] bg-gradient-to-r from-transparent via-[#E9B97E]/80 to-transparent"
              />
            )}
          </m.div>
        </m.div>
      </div>

      {/* Constrained Editorial Shell Container */}
      <div className="shell-container relative flex-1 flex flex-col justify-start lg:justify-end">
        {/* Top Header Layer Stack (Eyebrow + H1 at z-10 BEHIND Portrait z-20; Interactive Roles at z-30 ABOVE) */}
        <div className="relative select-none text-center">
          <m.div
            style={{ y: headerY, opacity: headerOpacity }}
            className="relative z-10 space-y-1 sm:space-y-1.5"
          >
            <m.div style={{ x: h1ParallaxX, y: h1ParallaxY }} className="space-y-1 sm:space-y-1.5">
              {/* Micro Architectural Eyebrow with Drawing Gold Hairlines */}
              <div className="relative hidden sm:inline-flex items-center gap-3 text-[10px] sm:text-[11px] font-mono uppercase rtl:normal-case tracking-[0.26em] rtl:tracking-normal text-[#98A8B3]/80">
                <span
                  className="hero-eyebrow-rule w-8 h-px origin-right bg-gradient-to-r from-transparent to-[#DDA15E]/55"
                  aria-hidden="true"
                />
                <span
                  className="hero-rise-stagger"
                  style={{ "--hero-delay": "0.04s" } as React.CSSProperties}
                >
                  {t("hero.specEyebrow")}
                </span>
                <span
                  className="hero-eyebrow-rule w-8 h-px origin-left bg-gradient-to-l from-transparent to-[#DDA15E]/55"
                  aria-hidden="true"
                />
              </div>

              {/* Giant H1: Split-Word Convergence From Frame 0 at opacity: 1 (Zero LCP Penalty) */}
              <h1
                key={`hero-h1-${locale}`}
                className="relative font-display font-bold text-white uppercase rtl:normal-case md:whitespace-nowrap tracking-[0.02em] rtl:tracking-normal leading-[0.95] rtl:leading-[1.06] text-[clamp(2.25rem,5.8vw,6.4rem)] rtl:text-[clamp(2.55rem,6.3vw,6.8rem)]"
              >
                <span className="hero-name-first">
                  {locale === "ar" ? "إبراهيم" : "IBRAHIM"}
                </span>{" "}
                <span className="hero-name-second">
                  {locale === "ar" ? "داود" : "DAWOOD"}
                </span>
              </h1>

              {/* Mobile/Tablet Unified Role Subtitle (Frame-0 rise, opacity: 1) */}
              <p
                key={`hero-role-mob-${locale}`}
                className="hero-rise-stagger relative lg:hidden mt-1 font-display text-lg sm:text-2xl font-medium tracking-[0.14em] rtl:tracking-normal uppercase rtl:normal-case text-gray-300"
                style={{ "--hero-delay": "0.12s" } as React.CSSProperties}
              >
                <span>{t("hero.roleHeadline")} </span>
                <span className="italic text-[#DDA15E] rtl:not-italic font-semibold">
                  {t("hero.roleHeadlineAccent")}
                </span>
              </p>
            </m.div>
          </m.div>

          {/* Desktop Split Role Typography — Portrait-Parting Entrance + Split-Curtain Scroll + Hover Beams */}
          <m.div
            style={{ y: headerY, opacity: headerOpacity }}
            className="relative z-30 hidden lg:block mt-1 2xl:mt-1.5 pointer-events-none"
          >
            <m.div
              key={`hero-roles-desk-${locale}`}
              style={{ x: rolesParallaxX, y: rolesParallaxY }}
              className="grid grid-cols-12 items-center"
            >
              <m.div
                style={{ x: startRoleScrollX }}
                className="col-span-5 text-end pe-10 2xl:pe-14 rtl:pe-8 rtl:2xl:pe-12"
              >
                <span
                  onPointerEnter={handleDesktopPointerEnter("software")}
                  onPointerLeave={handleDesktopPointerLeave}
                  className={`hero-role-part-start pointer-events-auto cursor-pointer relative inline-block px-3 py-1 font-display text-2xl xl:text-4xl 2xl:text-[2.65rem] rtl:text-2xl rtl:xl:text-[2.65rem] rtl:2xl:text-[3rem] font-light tracking-[0.22em] rtl:tracking-normal uppercase rtl:normal-case transition-all duration-500 ease-out ${
                    softwareLightOn
                      ? "text-white drop-shadow-[0_0_28px_rgba(186,216,226,0.8)] scale-[1.03]"
                      : "text-gray-300/80 hover:text-white"
                  }`}
                >
                  <span>{t("hero.roleHeadline")}</span>
                  <span
                    aria-hidden="true"
                    className={`block h-[1.5px] mt-1 origin-center bg-gradient-to-r from-transparent via-[#98C1C9] to-transparent transition-transform duration-300 ${
                      softwareLightOn ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </span>
              </m.div>
              <div className="col-span-2" aria-hidden="true" />
              <m.div
                style={{ x: endRoleScrollX }}
                className="col-span-5 text-start ps-10 2xl:ps-14 rtl:ps-8 rtl:2xl:ps-12"
              >
                <span
                  onPointerEnter={handleDesktopPointerEnter("engineer")}
                  onPointerLeave={handleDesktopPointerLeave}
                  className={`hero-role-part-end pointer-events-auto cursor-pointer relative inline-block px-3 py-1 font-display text-2xl xl:text-4xl 2xl:text-[2.65rem] rtl:text-2xl rtl:xl:text-[2.65rem] rtl:2xl:text-[3rem] font-semibold italic rtl:not-italic tracking-[0.18em] rtl:tracking-normal uppercase rtl:normal-case transition-all duration-500 ease-out ${
                    engineerLightOn
                      ? "text-[#E9B97E] drop-shadow-[0_0_32px_rgba(221,161,94,0.88)] scale-[1.03]"
                      : "text-[#DDA15E]/85 hover:text-[#E9B97E]"
                  }`}
                >
                  <span>{t("hero.roleHeadlineAccent")}</span>
                  <span
                    aria-hidden="true"
                    className={`block h-[1.5px] mt-1 origin-center bg-gradient-to-r from-transparent via-[#DDA15E] to-transparent transition-transform duration-300 ${
                      engineerLightOn ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </span>
              </m.div>
            </m.div>
          </m.div>
        </div>

        {/* Main 12-Col Overlapping Portrait & Editorial Stage */}
        <div className="relative mt-1 sm:mt-2 lg:-mt-10 xl:-mt-12 2xl:-mt-14 rtl:lg:-mt-10 rtl:xl:-mt-12 rtl:2xl:-mt-14 grid grid-cols-1 md:grid-cols-12 items-start lg:items-end gap-4 sm:gap-6 lg:gap-4">
          {/* Start Column: Frame-0 Staggered Editorial Pitch (Badge -> Tagline -> CTAs -> Ventures) */}
          <div className="order-2 md:col-span-6 lg:order-1 lg:col-span-4 lg:self-center lg:pt-8 lg:pb-8 2xl:pb-12 relative z-30 space-y-4 text-center md:text-start">
            <div
              className="hero-rise-stagger inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#10171D]/90 border border-white/10 text-[#E9B97E] font-mono text-[10.5px] sm:text-[11px] 2xl:text-xs font-medium backdrop-blur-md"
              style={{ "--hero-delay": "0.08s" } as React.CSSProperties}
            >
              <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
                <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
              </span>
              <span>{t("hero.statusBadge")}</span>
            </div>

            <p
              className="hero-rise-stagger text-[13.5px] sm:text-base 2xl:text-lg text-gray-200 font-light leading-relaxed max-w-md 2xl:max-w-lg mx-auto md:mx-0"
              style={{ "--hero-delay": "0.18s" } as React.CSSProperties}
            >
              {t("hero.tagline")}
            </p>

            {/* Primary Solid Champagne Gold CTA (Auto Sheen + Hover Sheen) + Secondary Ghost Pill */}
            <div
              className="hero-rise-stagger flex flex-wrap items-center justify-center md:justify-start gap-2.5 pt-0.5"
              style={{ "--hero-delay": "0.26s" } as React.CSSProperties}
            >
              <m.div
                whileHover={prefersReducedMotion ? undefined : { scale: 1.025 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.975 }}
                transition={{ duration: 0.22, ease: LUXURY_EASE }}
              >
                <Link
                  href="/contact"
                  className="relative overflow-hidden inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 2xl:px-6 py-2.5 2xl:py-3 rounded-full bg-[#DDA15E] hover:bg-[#E9B97E] text-[#090D10] font-bold text-xs sm:text-sm 2xl:text-base transition-colors shadow-lg shadow-[#DDA15E]/25 group"
                >
                  <span
                    aria-hidden="true"
                    className="hero-cta-sheen-auto pointer-events-none absolute inset-y-0 -start-10 w-10 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -start-10 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent translate-x-[-140%] group-hover:translate-x-[420%] rtl:translate-x-[140%] rtl:group-hover:translate-x-[-420%] transition-transform duration-700 ease-out"
                  />
                  <span className="relative z-10">{t("hero.startProject")}</span>
                  <ArrowUpRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
                </Link>
              </m.div>

              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 2xl:px-5 py-2.5 2xl:py-3 rounded-full bg-[#10171D]/75 border border-white/15 hover:border-[#DDA15E]/50 text-gray-200 hover:text-[#DDA15E] font-medium text-xs sm:text-sm 2xl:text-base transition-colors group"
              >
                <span>{t("hero.viewWork")}</span>
                <ArrowDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-0.5" />
              </a>
            </div>

            {/* Clean Borderless Inline Venture Trail (Staggered Reveal) */}
            <div className="pt-1 flex flex-wrap items-center justify-center md:justify-start gap-x-2 gap-y-1 font-mono text-[11px] 2xl:text-xs text-[#98A8B3]">
              <span
                className="hero-rise-stagger"
                style={{ "--hero-delay": "0.34s" } as React.CSSProperties}
              >
                {t("hero.flagshipPrefix")}
              </span>
              {flagshipVentures.map((venture, idx) => (
                <React.Fragment key={venture.href}>
                  <Link
                    href={venture.href}
                    style={{ "--hero-delay": `${0.4 + idx * 0.08}s` } as React.CSSProperties}
                    className="hero-rise-stagger inline-flex items-center min-h-[44px] lg:min-h-0 px-1.5 lg:px-0 py-1.5 lg:py-0 text-gray-200 hover:text-[#DDA15E] font-medium underline-offset-4 hover:underline transition-colors"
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
          </div>

          {/* Center Column (z-20): Commanding Cutout Portrait Overlapping H1 (z-10) */}
          <m.div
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

            <m.div
              style={{ x: portraitParallaxX, y: portraitParallaxY }}
              className="relative pointer-events-none origin-bottom w-[290px] sm:w-[340px] md:w-[360px] lg:w-[min(420px,34vw)] xl:w-[min(500px,35vw)] 2xl:w-[min(620px,36vw)] h-[340px] sm:h-[400px] md:h-[400px] lg:h-[min(580px,62svh)] xl:h-[min(640px,65svh)] 2xl:h-[min(840px,68svh)] [@media(max-height:759px)]:lg:h-[54svh]"
            >
              <div className="hero-portrait-rise relative w-full h-full origin-bottom flex items-end justify-center">
              {/* Tight Silhouette Hover Zone (Desktop fine pointer only; prevents stealing touch taps) */}
              <div
                aria-hidden="true"
                onPointerEnter={handleDesktopPointerEnter("both")}
                onPointerLeave={handleDesktopPointerLeave}
                className="hidden lg:block pointer-events-auto cursor-pointer absolute bottom-0 left-1/2 -translate-x-1/2 w-[62%] h-[80%] z-30"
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
                  sizes="(max-width: 640px) 320px, (max-width: 1024px) 405px, (max-width: 1536px) 520px, 640px"
                  priority
                  fetchPriority="high"
                  quality={84}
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
                        sizes="(max-width: 1536px) 520px, 640px"
                        quality={84}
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
                        sizes="(max-width: 1536px) 520px, 640px"
                        quality={84}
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
                        sizes="(max-width: 1536px) 520px, 640px"
                        quality={84}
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
            </m.div>
          </m.div>

          {/* End Column: Frame-0 Staggered ID Seal, Quote & KPI Metric Wave */}
          <div className="order-3 md:col-span-6 lg:order-3 lg:col-span-4 lg:self-center lg:pt-8 pb-6 sm:pb-8 2xl:pb-12 relative z-30 space-y-4 text-center md:text-end">
            {/* Architectural Circular Seal (Frame-0 Scale/Spin Entrance + Hover Pop) */}
            <m.div
              dir="ltr"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="hero-seal-enter hidden lg:inline-flex items-center justify-center relative w-[86px] h-[86px] 2xl:w-[96px] 2xl:h-[96px] ms-auto cursor-default"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-1.5 rounded-full border border-dashed border-[#2A6F7D]/40 animate-[spin_42s_linear_infinite_reverse] motion-reduce:animate-none"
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
            </m.div>

            <div className="space-y-1.5 max-w-sm 2xl:max-w-md mx-auto md:mx-0 md:ms-auto">
              <p
                className="hero-rise-stagger text-[13.5px] sm:text-base 2xl:text-lg text-gray-200 font-light leading-relaxed"
                style={{ "--hero-delay": "0.22s" } as React.CSSProperties}
              >
                <span className="text-[#DDA15E] font-display text-lg me-1">
                  {locale === "ar" ? "«" : "“"}
                </span>
                {t("hero.editorialQuote")}
                {locale === "ar" && (
                  <span className="text-[#DDA15E] font-display text-lg ms-1">»</span>
                )}
              </p>
              <p
                className="hero-rise-stagger font-mono text-[10.5px] sm:text-[11px] 2xl:text-xs uppercase tracking-[0.16em] rtl:tracking-normal text-[#98A8B3]"
                style={{ "--hero-delay": "0.3s" } as React.CSSProperties}
              >
                {t("hero.location")}
              </p>
            </div>

            {/* Clean Single-Line Engineering Proof Metrics (Wave Stagger) */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-3.5 border-t border-white/[0.08] max-w-[350px] 2xl:max-w-[400px] mx-auto md:mx-0 md:ms-auto text-center md:text-end">
              {heroKpis.map((kpi, idx) => (
                <div
                  key={kpi.label}
                  className="hero-rise-stagger space-y-0.5 min-w-0"
                  style={{ "--hero-delay": `${0.36 + idx * 0.09}s` } as React.CSSProperties}
                >
                  <div
                    dir="ltr"
                    className="font-mono text-sm sm:text-base 2xl:text-lg font-bold text-[#DDA15E] tabular-nums"
                  >
                    {kpi.value}
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-gray-400 font-light sm:whitespace-nowrap text-balance leading-tight">
                    {kpi.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
