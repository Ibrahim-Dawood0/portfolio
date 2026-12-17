"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import { useTranslation } from "@/context/LanguageContext";

/**
 * Editorial Centered Typographic Hero featuring a prominent cutout portrait
 * framed inside a textured studio-lit arch, flanked by balanced proof & stack blocks.
 */
export const HeroSection = () => {
  const { t } = useTranslation();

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
    { label: "Clean Arch", variant: "dark" as const },
  ];

  return (
    <section
      id="hero"
      className="relative pt-20 sm:pt-24 pb-0 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Subtle Ambient Warm Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-12 mx-auto w-[340px] sm:w-[520px] h-[340px] sm:h-[520px] rounded-full bg-[#E58A2B]/10 blur-[120px]"
      />

      {/* Top Centered Eyebrow & Editorial Serif Headline */}
      <div className="relative z-10 text-center max-w-4xl mx-auto space-y-2.5 sm:space-y-3">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1 rounded-full bg-[#15171E]/90 border border-white/10 text-[#E58A2B] font-mono text-[11px] sm:text-xs font-medium"
        >
          <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E58A2B] opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#E58A2B]" />
          </span>
          <span>{t("hero.statusBadge")}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-[-0.025em] text-white leading-[0.98] rtl:leading-[1.15]"
        >
          <span>{t("hero.roleHeadline")} </span>
          <span className="italic font-semibold text-[#E58A2B] rtl:not-italic">
            {t("hero.roleHeadlineAccent")}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="font-mono text-xs sm:text-sm uppercase tracking-[0.18em] text-[#9CA3AF]"
        >
          <span className="text-white font-semibold">{t("hero.name")}</span>
          <span className="mx-2 text-[#E58A2B]">·</span>
          <span>{t("hero.location")}</span>
        </motion.p>
      </div>

      {/* Main 12-Col Editorial Stage */}
      <div className="relative z-10 mt-5 sm:mt-6 grid grid-cols-1 lg:grid-cols-12 items-end gap-6 lg:gap-6">
        {/* Left/Start Column (4 cols): Vertically Centered Pitch & Flagship Roles */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16 }}
          className="order-2 lg:order-1 lg:col-span-4 lg:self-center lg:pb-10 space-y-4 text-center lg:text-start"
        >
          <p className="text-sm sm:text-base text-gray-300 font-light leading-relaxed max-w-md mx-auto lg:mx-0">
            {t("hero.tagline")}
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 font-mono text-[11px]">
            {flagshipRoles.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#15171E] border border-white/10 hover:border-[#E58A2B]/60 text-gray-200 hover:text-white transition-colors group"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#E58A2B]" aria-hidden="true" />
                <span>{item.label}</span>
                <ArrowUpRight className="w-3 h-3 text-[#E58A2B] opacity-70 group-hover:opacity-100 transition-opacity" />
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Center Column (4 cols): Portrait + Textured Studio Arch Backdrop + Dual-Pill CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="order-1 lg:order-2 lg:col-span-4 relative flex justify-center items-end"
        >
          <div className="relative w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[410px] h-[370px] sm:h-[430px] lg:h-[460px] flex items-end justify-center">
            {/* Architectural Textured Studio Backdrop Arch */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 w-[300px] sm:w-[350px] lg:w-[380px] h-[340px] sm:h-[400px] lg:h-[430px] rounded-t-full overflow-hidden border-t border-x border-[#E58A2B]/35 bg-[#191C26] shadow-[0_0_80px_rgba(229,138,43,0.12)]"
            >
              {/* Warm Studio Spotlight Behind Head & Shoulders */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 50% 34%, rgba(229,138,43,0.28) 0%, rgba(229,138,43,0.08) 42%, rgba(16,18,24,0.95) 82%)",
                }}
              />
              {/* Subtle Architectural Diagonal Studio Bands (Reference-Inspired) */}
              <div
                className="absolute inset-0 opacity-60"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(-16deg, rgba(255,255,255,0.045) 0px, rgba(255,255,255,0.045) 18px, transparent 18px, transparent 42px)",
                }}
              />
              {/* Bottom Seamless Fade */}
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B0C0E]/80 to-transparent" />
            </div>

            {/* Cutout Portrait */}
            <div className="relative z-10 w-[300px] sm:w-[345px] lg:w-[375px] h-[365px] sm:h-[420px] lg:h-[450px]">
              <Image
                src="/assets/images/me1-cutout.png"
                alt={personalInfo.name}
                fill
                sizes="(max-width: 640px) 300px, (max-width: 1024px) 345px, 375px"
                priority
                fetchPriority="high"
                quality={90}
                className="object-contain object-bottom drop-shadow-[0_18px_40px_rgba(0,0,0,0.9)]"
              />
            </div>

            {/* Unified Floating Dual-Pill CTA Bar */}
            <div className="absolute bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 inline-flex items-center p-1 rounded-full bg-[#0B0C0E]/95 border border-white/15 shadow-2xl shadow-black/90 whitespace-nowrap max-w-[92vw]">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full bg-[#E58A2B] hover:bg-[#F5A642] text-black font-bold text-xs sm:text-sm transition-colors group"
              >
                <span>{t("hero.startProject")}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5" />
              </Link>

              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-full text-gray-200 hover:text-[#E58A2B] font-medium text-xs sm:text-sm transition-colors group"
              >
                <span>{t("hero.viewWork")}</span>
                <ArrowDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right/End Column (4 cols): Vertically Centered Quote & Balanced 6-Chip Stack */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="order-3 lg:order-3 lg:col-span-4 lg:self-center pb-8 lg:pb-10 space-y-4 text-center lg:text-end"
        >
          <div className="space-y-1.5 max-w-xs mx-auto lg:mx-0 lg:ms-auto">
            <span
              aria-hidden="true"
              className="block font-display text-4xl leading-none text-[#E58A2B]"
            >
              “
            </span>
            <p className="text-sm sm:text-base text-gray-300 font-light leading-relaxed">
              {t("hero.editorialQuote")}
            </p>
          </div>

          <div className="flex flex-wrap justify-center lg:justify-end gap-2 font-mono text-[11px] max-w-[330px] mx-auto lg:mx-0 lg:ms-auto">
            {stackChips.map((chip) => (
              <span
                key={chip.label}
                className={`px-3 py-1 rounded-full ${
                  chip.variant === "accent"
                    ? "bg-[#E58A2B] text-black font-bold"
                    : chip.variant === "outline"
                    ? "bg-[#E58A2B]/15 border border-[#E58A2B]/40 text-[#E58A2B]"
                    : "bg-[#15171E] border border-white/15 text-gray-200"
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
