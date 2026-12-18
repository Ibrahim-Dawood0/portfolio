"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import { useTranslation } from "@/context/LanguageContext";

/**
 * Editorial Magazine Hero calibrated across Mobile (360–767px), Tablet (768–1023px),
 * 1080p Laptop/Desktop (1024–1535px), and 2K/QHD Displays (1536–2560px+).
 */
export const HeroSection = () => {
  const { t, locale } = useTranslation();

  const flagshipRoles = [
    { href: "/project/mot7km", label: "Mot7km · Tech Lead" },
    { href: "/project/studysync", label: "StudySync · Team Lead" },
    { href: "/project/noorak", label: "Noorak · Creator" },
  ];

  const stackChips = [
    { label: "Flutter", variant: "dark" as const },
    { label: "Desktop POS", variant: "accent" as const },
    { label: "Next.js 16", variant: "dark" as const },
    { label: "Python RAG", variant: "outline" as const },
    { label: ".NET Core", variant: "dark" as const },
  ];

  return (
    <section
      id="hero"
      className="relative pt-[4.5rem] sm:pt-24 lg:pt-24 2xl:pt-28 pb-0 shell-container overflow-hidden lg:min-h-[calc(100svh-4.25rem)] lg:flex lg:flex-col lg:justify-between"
    >
      {/* Monumental Display Header Band (Layer behind Portrait Overlap) */}
      <div className="relative z-10 text-center select-none">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="font-display font-bold text-white uppercase rtl:normal-case tracking-[0.04em] rtl:tracking-normal leading-[0.95] rtl:leading-[1.12] text-[clamp(2.2rem,7.6vw,7.4rem)]"
        >
          {locale === "ar" ? "إبراهيم ناصر" : "IBRAHIM NASSER"}
        </motion.h1>

        {/* Mobile/Tablet Unified Role Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.06 }}
          className="lg:hidden mt-1.5 sm:mt-2 font-display text-lg sm:text-2xl font-medium tracking-[0.14em] rtl:tracking-normal uppercase rtl:normal-case text-gray-300"
        >
          <span>{t("hero.roleHeadline")} </span>
          <span className="italic text-[#DDA15E] rtl:not-italic font-semibold">
            {t("hero.roleHeadlineAccent")}
          </span>
        </motion.p>

        {/* Desktop Split Role Typography Flanking Portrait Crown */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="hidden lg:grid grid-cols-12 items-center mt-2 2xl:mt-3"
        >
          <div className="col-span-5 text-end pe-10 2xl:pe-14">
            <span className="font-display text-2xl xl:text-4xl 2xl:text-[2.65rem] font-light tracking-[0.22em] rtl:tracking-normal uppercase rtl:normal-case text-gray-300">
              {t("hero.roleHeadline")}
            </span>
          </div>
          <div className="col-span-2" aria-hidden="true" />
          <div className="col-span-5 text-start ps-10 2xl:ps-14">
            <span className="font-display text-2xl xl:text-4xl 2xl:text-[2.65rem] font-semibold italic rtl:not-italic tracking-[0.18em] rtl:tracking-normal uppercase rtl:normal-case text-[#DDA15E]">
              {t("hero.roleHeadlineAccent")}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Main 12-Col Overlapping Portrait & Editorial Stage */}
      <div className="relative mt-1 sm:mt-2 lg:-mt-16 xl:-mt-20 2xl:-mt-24 grid grid-cols-1 md:grid-cols-12 items-end gap-4 sm:gap-6 lg:gap-4">
        {/* Desktop Background Horizon & Petrol Circle (Bottom of Full Stage on lg+) */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-x-0 bottom-0 h-[500px] 2xl:h-[660px] overflow-hidden z-0"
        >
          <div
            className="absolute left-1/2 -translate-x-1/2 bottom-16 w-[360px] 2xl:w-[480px] h-[360px] 2xl:h-[480px] rounded-full blur-3xl opacity-45"
            style={{
              background:
                "radial-gradient(circle, rgba(221,161,94,0.28) 0%, rgba(42,111,125,0.22) 55%, transparent 100%)",
            }}
          />

          <div
            className="absolute left-1/2 -translate-x-[10%] bottom-10 w-[340px] 2xl:w-[460px] h-[340px] 2xl:h-[460px] rounded-full opacity-55"
            style={{
              background:
                "radial-gradient(circle at 40% 40%, rgba(42,111,125,0.34) 0%, rgba(16,23,29,0.2) 68%, transparent 100%)",
            }}
          />

          <div
            className="absolute left-1/2 -translate-x-1/2 -bottom-[360px] 2xl:-bottom-[440px] w-[140%] max-w-[1380px] 2xl:max-w-[1680px] h-[510px] 2xl:h-[640px] rounded-[100%] border-t border-[#DDA15E]/35"
            style={{
              background:
                "radial-gradient(ellipse at 50% 0%, rgba(221,161,94,0.16) 0%, rgba(42,111,125,0.10) 38%, rgba(9,13,16,0) 72%)",
            }}
          />
        </div>

        {/* Start Column: Stacked on Mobile, Left Half on Tablet (md), Flanking on Desktop/2K */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14 }}
          className="order-2 md:col-span-6 lg:order-1 lg:col-span-4 lg:self-end md:pb-8 lg:pb-10 2xl:pb-14 relative z-30 space-y-3 sm:space-y-4 text-center md:text-start"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#10171D]/95 border border-white/10 text-[#DDA15E] font-mono text-[10.5px] sm:text-[11px] 2xl:text-xs font-medium backdrop-blur-md">
            <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
            </span>
            <span>{t("hero.statusBadge")}</span>
          </div>

          <p className="text-[13.5px] sm:text-base 2xl:text-lg text-gray-300 font-light leading-relaxed max-w-md 2xl:max-w-lg mx-auto md:mx-0">
            {t("hero.tagline")}
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 pt-0.5">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-5 2xl:px-6 py-2.5 2xl:py-3 rounded-full bg-[#DDA15E] hover:bg-[#E9B97E] text-[#090D10] font-bold text-xs sm:text-sm 2xl:text-base transition-colors shadow-lg shadow-[#DDA15E]/15 group"
            >
              <span>{t("hero.startProject")}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5" />
            </Link>

            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 2xl:px-5 py-2.5 2xl:py-3 rounded-full bg-[#10171D]/90 border border-white/15 hover:border-[#DDA15E]/50 text-gray-200 hover:text-[#DDA15E] font-medium text-xs sm:text-sm 2xl:text-base transition-colors group"
            >
              <span>{t("hero.viewWork")}</span>
              <ArrowDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-0.5" />
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-1.5 sm:gap-2 pt-0.5 font-mono text-[10.5px] sm:text-[11px] 2xl:text-xs">
            {flagshipRoles.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#10171D]/80 border border-white/10 hover:border-[#DDA15E]/50 text-gray-300 hover:text-white transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#2A6F7D]" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Center Column: Cutout Portrait anchored tightly with its own Mobile/Tablet Halo & Horizon Arc */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="order-1 md:col-span-12 lg:order-2 lg:col-span-4 relative z-20 flex justify-center items-end"
        >
          {/* Mobile/Tablet Local Backdrop (sits directly behind portrait shoulders instead of bottom text!) */}
          <div
            aria-hidden="true"
            className="lg:hidden pointer-events-none absolute inset-x-[-20%] bottom-0 h-[270px] sm:h-[320px] overflow-hidden -z-10"
          >
            <div
              className="absolute left-1/2 -translate-x-1/2 bottom-6 w-[250px] sm:w-[300px] h-[250px] sm:h-[300px] rounded-full blur-2xl opacity-55"
              style={{
                background:
                  "radial-gradient(circle, rgba(221,161,94,0.24) 0%, rgba(42,111,125,0.28) 55%, transparent 100%)",
              }}
            />
            <div
              className="absolute left-1/2 -translate-x-1/2 -bottom-[190px] w-[125%] max-w-[680px] h-[270px] rounded-[100%] border-t border-[#DDA15E]/35"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 0%, rgba(221,161,94,0.16) 0%, rgba(42,111,125,0.10) 45%, rgba(9,13,16,0) 75%)",
              }}
            />
          </div>

          <div className="relative w-[240px] sm:w-[295px] md:w-[345px] lg:w-[min(400px,34vw)] 2xl:w-[min(520px,30vw)] h-[295px] sm:h-[365px] md:h-[430px] lg:h-[min(545px,63svh)] 2xl:h-[min(760px,67svh)] flex items-end justify-center">
            <Image
              src="/assets/images/me_hero-cutout.png"
              alt={personalInfo.name}
              fill
              sizes="(max-width: 640px) 250px, (max-width: 1024px) 345px, (max-width: 1536px) 400px, 520px"
              priority
              fetchPriority="high"
              quality={92}
              className="object-contain object-bottom drop-shadow-[0_20px_45px_rgba(0,0,0,0.75)]"
            />
          </div>
        </motion.div>

        {/* End Column: Stacked on Mobile, Right Half on Tablet (md), Flanking on Desktop/2K */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18 }}
          className="order-3 md:col-span-6 lg:order-3 lg:col-span-4 lg:self-end pb-6 sm:pb-8 lg:pb-10 2xl:pb-14 relative z-30 space-y-3 sm:space-y-4 text-center md:text-end"
        >
          {/* Architectural Circular Seal (Desktop/2K) */}
          <div className="hidden lg:inline-flex items-center justify-center relative w-[76px] h-[76px] 2xl:w-[88px] 2xl:h-[88px] ms-auto mb-1">
            <div className="w-full h-full animate-[spin_28s_linear_infinite]">
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                className="w-full h-full text-[#DDA15E]/75"
              >
                <defs>
                  <path
                    id="heroSealPath"
                    d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                  />
                </defs>
                <text className="fill-current font-mono text-[8.5px] uppercase tracking-[0.18em]">
                  <textPath href="#heroSealPath" textLength="232">
                    CLEAN ARCH · FLUTTER · AI ·
                  </textPath>
                </text>
              </svg>
            </div>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="w-4 h-4 text-[#DDA15E] absolute"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M12 2.5L21.5 12L12 21.5L2.5 12Z" />
              <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
            </svg>
          </div>

          <div className="space-y-1 max-w-sm 2xl:max-w-md mx-auto md:mx-0 md:ms-auto">
            <p className="text-[13.5px] sm:text-base 2xl:text-lg text-gray-200 font-light leading-relaxed">
              <span className="text-[#DDA15E] font-display text-lg me-1">“</span>
              {t("hero.editorialQuote")}
            </p>
            <p className="font-mono text-[10.5px] sm:text-[11px] 2xl:text-xs uppercase tracking-[0.16em] rtl:tracking-normal text-[#98A8B3]">
              {t("hero.location")}
            </p>
          </div>

          <div className="flex flex-wrap justify-center md:justify-end gap-1.5 sm:gap-2 font-mono text-[10.5px] sm:text-[11px] 2xl:text-xs max-w-[340px] 2xl:max-w-[390px] mx-auto md:mx-0 md:ms-auto">
            {stackChips.map((chip) => (
              <span
                key={chip.label}
                className={`px-2.5 sm:px-3 py-1 rounded-full ${
                  chip.variant === "accent"
                    ? "bg-[#DDA15E] text-[#090D10] font-bold"
                    : chip.variant === "outline"
                    ? "bg-[#2A6F7D]/20 border border-[#2A6F7D]/60 text-gray-100"
                    : "bg-[#10171D] border border-white/15 text-gray-200"
                }`}
              >
                {chip.label}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
