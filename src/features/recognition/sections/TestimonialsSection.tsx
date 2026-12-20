"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { m, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Cpu,
  FolderGit2,
  Server,
  ShieldCheck,
  Star,
} from "lucide-react";
import {
  EndorsementKind,
  RecommendationModel,
  recommendations as staticRecommendations,
} from "@/data/portfolioData";
import { useCmsData } from "@/context/CmsDataContext";
import { Linkedin } from "@/components/icons/SocialIcons";
import { BrandLogo } from "@/components/icons/BrandLogo";
import { useTranslation } from "@/context/LanguageContext";
import { en } from "@/i18n/locales/en";
import { ar } from "@/i18n/locales/ar";
import {
  EditorialHeadingReveal,
  EditorialRuleReveal,
  LUXURY_EASE,
  SectionDepthReveal,
  SectionStageEntrance,
  VisualStageReveal,
} from "@/components/motion/SectionChoreography";

type ReviewFilter = "all" | EndorsementKind;

/** Contextual visual proof header inside the Verification Dossier card. */
function DossierVisualHeader({
  item,
  isAr,
}: {
  item: RecommendationModel;
  isAr: boolean;
}) {
  if (item.kind === "project-review" && item.projectId === "noorak") {
    return (
      <div className="relative aspect-[16/7] w-full overflow-hidden border-b border-white/[0.08] bg-[#060A0D]">
        <Image
          src="/assets/projectImages/noorak-web.jpg"
          alt="Noorak Official Web Portal Preview"
          width={760}
          height={332}
          sizes="(max-width: 1024px) 92vw, 36vw"
          className="h-full w-full object-cover object-top opacity-90"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1116] via-[#0B1116]/35 to-transparent"
        />
        <div
          dir="ltr"
          className="absolute bottom-2.5 start-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#090D10]/90 border border-[#DDA15E]/35 font-mono text-[10px] text-[#E9B97E] backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span>noorak.vercel.app · Android · Desktop</span>
        </div>
      </div>
    );
  }

  if (item.kind === "project-review" && item.projectId === "mot7km") {
    return (
      <div className="relative px-5 py-4 border-b border-white/[0.08] bg-gradient-to-br from-[#101C22] via-[#0B1116] to-[#080D10] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -end-10 -top-10 w-36 h-36 rounded-full bg-[#DDA15E]/15 blur-2xl"
        />
        <div className="relative z-10 flex items-center justify-between gap-2 mb-2.5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold text-[#E9B97E]">
            <Server className="w-3.5 h-3.5 text-[#DDA15E]" />
            <span>{isAr ? "بيئة إنتاج متعددة الفروع" : "Multi-Branch POS Architecture"}</span>
          </span>
          <span
            dir="ltr"
            className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 font-mono text-[9.5px] text-emerald-300 font-bold"
          >
            SignalR 22ms
          </span>
        </div>
        <div dir="ltr" className="relative z-10 flex flex-wrap gap-1.5 font-mono text-[10px]">
          <span className="px-2 py-0.5 rounded-md bg-[#090D10]/90 border border-white/10 text-gray-200">
            Flutter Desktop POS
          </span>
          <span className="px-2 py-0.5 rounded-md bg-[#090D10]/90 border border-white/10 text-gray-200">
            ASP.NET Core
          </span>
          <span className="px-2 py-0.5 rounded-md bg-[#090D10]/90 border border-white/10 text-[#E9B97E]">
            4-Tier RBAC
          </span>
        </div>
      </div>
    );
  }

  if (item.kind === "project-review" && item.projectId === "studysync") {
    return (
      <div className="relative px-5 py-4 border-b border-white/[0.08] bg-gradient-to-br from-[#0F1E24] via-[#0B1116] to-[#080D10] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -end-10 -top-10 w-36 h-36 rounded-full bg-[#2A6F7D]/25 blur-2xl"
        />
        <div className="relative z-10 flex items-center justify-between gap-2 mb-2.5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold text-[#E9B97E]">
            <Cpu className="w-3.5 h-3.5 text-[#2A6F7D]" />
            <span>{isAr ? "محرك استرجاع موثق بالصفحة" : "Verified Hybrid RAG Pipeline"}</span>
          </span>
          <span
            dir="ltr"
            className="px-2 py-0.5 rounded-full bg-[#2A6F7D]/20 border border-[#2A6F7D]/50 font-mono text-[9.5px] text-gray-200 font-bold"
          >
            ONNX + BM25
          </span>
        </div>
        <div dir="ltr" className="relative z-10 flex flex-wrap gap-1.5 font-mono text-[10px]">
          <span className="px-2 py-0.5 rounded-md bg-[#090D10]/90 border border-white/10 text-gray-200">
            Offline Flutter
          </span>
          <span className="px-2 py-0.5 rounded-md bg-[#090D10]/90 border border-white/10 text-gray-200">
            SSE Stream
          </span>
          <span className="px-2 py-0.5 rounded-md bg-[#090D10]/90 border border-white/10 text-[#E9B97E]">
            PDF Citations
          </span>
        </div>
      </div>
    );
  }

  // LinkedIn Verified Public Endorsement Plate (Brand-Harmonized Gold & Petrol)
  return (
    <div className="relative px-5 py-4 border-b border-white/[0.08] bg-gradient-to-br from-[#121A20] via-[#0B1116] to-[#080D10] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-8 -top-8 w-32 h-32 rounded-full bg-[#DDA15E]/15 blur-2xl"
      />
      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#DDA15E]/15 border border-[#DDA15E]/35 flex items-center justify-center text-[#DDA15E]">
            <Linkedin className="w-3.5 h-3.5 fill-current" />
          </div>
          <div>
            <span className="block font-mono text-[10.5px] font-bold text-white">
              {isAr ? "توصية مهنية عامة موثقة" : "Public Peer Endorsement"}
            </span>
            <span className="block font-mono text-[9.5px] text-[#98A8B3]">
              linkedin.com/in/ibrahim-nasser-mobile
            </span>
          </div>
        </div>
        <ShieldCheck className="w-4 h-4 text-[#DDA15E] shrink-0" />
      </div>
    </div>
  );
}

/**
 * Luxury Architectural Proof Dossier & Editorial Reviews Stage (`#testimonials`).
 * Pairs an unboxed monumental Pull-Quote narrative (`7 cols`) with a bespoke
 * Verification Dossier (`5 cols`) and a spacious, non-truncating reviewer dock below.
 */
export const TestimonialsSection = () => {
  const { locale, t } = useTranslation();
  const { career } = useCmsData();
  const recommendations =
    career.recommendations.length > 0
      ? career.recommendations
      : staticRecommendations;
  const isAr = locale === "ar";
  const [filter, setFilter] = useState<ReviewFilter>("all");
  const [activeId, setActiveId] = useState<string>(recommendations[0].id);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const autoPaused = isPaused || Boolean(prefersReducedMotion);

  const filteredItems = useMemo(() => {
    if (filter === "all") return recommendations;
    return recommendations.filter((item) => item.kind === filter);
  }, [recommendations, filter]);

  const activeIndex = useMemo(() => {
    const idx = filteredItems.findIndex((item) => item.id === activeId);
    return idx >= 0 ? idx : 0;
  }, [filteredItems, activeId]);

  const current = filteredItems[activeIndex] ?? recommendations[0];
  const dict = isAr ? ar : en;
  const baseCopy =
    dict.testimonials.items[current.id as keyof typeof dict.testimonials.items];
  const itemCopy = {
    pullQuote:
      (isAr ? current.pullQuoteAr ?? current.pullQuote : current.pullQuote) ??
      baseCopy?.pullQuote ??
      "",
    text:
      (isAr ? current.textAr ?? current.text : current.text) ??
      baseCopy?.text ??
      "",
    highlights:
      (isAr ? current.highlightsAr ?? current.highlights : current.highlights) ??
      baseCopy?.highlights ??
      [],
    dossierMetric: current.dossierMetric ?? baseCopy?.dossierMetric ?? "100%",
    dossierMetricLabel:
      (isAr
        ? current.dossierMetricLabelAr ?? current.dossierMetricLabel
        : current.dossierMetricLabel) ??
      baseCopy?.dossierMetricLabel ??
      "Verified Delivery",
    relationship:
      (isAr
        ? current.relationshipAr ?? current.relationship
        : current.relationship) ??
      baseCopy?.relationship ??
      "Verified Endorsement",
    headline:
      (isAr ? current.headlineAr ?? current.headline : current.headline) ??
      baseCopy?.headline ??
      "",
  };

  // Gentle auto-advance every 9s, paused on hover, focus, touch, or reduced-motion
  useEffect(() => {
    if (autoPaused || filteredItems.length <= 1) return;
    const timer = setInterval(() => {
      setActiveId((prevId) => {
        const idx = filteredItems.findIndex((it) => it.id === prevId);
        const nextIdx = idx >= 0 ? (idx + 1) % filteredItems.length : 0;
        return filteredItems[nextIdx].id;
      });
    }, 9000);
    return () => clearInterval(timer);
  }, [autoPaused, filteredItems]);

  const handleFilterChange = (nextFilter: ReviewFilter) => {
    setFilter(nextFilter);
    const nextList =
      nextFilter === "all"
        ? recommendations
        : recommendations.filter((item) => item.kind === nextFilter);
    if (nextList.length > 0) {
      setActiveId(nextList[0].id);
    }
  };

  const handlePrev = () => {
    const prevIdx =
      (activeIndex - 1 + filteredItems.length) % filteredItems.length;
    setActiveId(filteredItems[prevIdx].id);
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % filteredItems.length;
    setActiveId(filteredItems[nextIdx].id);
  };

  const projectCount = recommendations.filter(
    (r) => r.kind === "project-review"
  ).length;
  const linkedinCount = recommendations.filter(
    (r) => r.kind === "linkedin"
  ).length;

  const filterTabs: { id: ReviewFilter; label: string; count: number }[] = [
    { id: "all", label: t("testimonials.filterAll"), count: recommendations.length },
    { id: "project-review", label: t("testimonials.filterProjects"), count: projectCount },
    { id: "linkedin", label: t("testimonials.filterLinkedin"), count: linkedinCount },
  ];

  const displayName = isAr ? current.nameAr ?? current.name : current.name;
  const displayDate = isAr ? current.dateAr ?? current.date : current.date;
  const displayProject = isAr
    ? current.projectLabelAr ?? current.projectLabel
    : current.projectLabel;

  return (
    <section
      id="testimonials"
      className="section-spacing shell-container"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
    >
      <SectionDepthReveal>
        {/* Top Editorial Header + Dual-Lens Filter & Stepper */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-10">
          <div className="max-w-3xl space-y-3">
            <EditorialRuleReveal>
              <span className="text-[#98A8B3] font-bold">{"// 04"}</span>
              <span className="text-white/20">|</span>
              <span>{t("testimonials.badge")}</span>
            </EditorialRuleReveal>

            <EditorialHeadingReveal>
              <h2 className="font-display text-3xl sm:text-4xl xl:text-5xl font-bold text-white tracking-tight leading-[1.12] rtl:leading-[1.24] text-balance">
                {t("testimonials.title")}{" "}
                <span className="italic font-semibold text-[#DDA15E] rtl:not-italic">
                  {t("testimonials.titleAccent")}
                </span>
              </h2>
            </EditorialHeadingReveal>

            <p className="text-gray-300 text-sm sm:text-base 2xl:text-lg font-light leading-relaxed max-w-2xl">
              {t("testimonials.subtitle")}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 shrink-0">
            <div
              role="tablist"
              aria-label="Filter reviews and endorsements"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl sm:rounded-full bg-[#10171D]/85 border border-white/10"
            >
              {filterTabs.map((tab) => {
                const isSelected = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleFilterChange(tab.id)}
                    className={`inline-flex items-center gap-1.5 min-h-[40px] sm:min-h-[34px] px-3 py-1.5 rounded-full font-mono text-[11px] transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#090D10] text-white font-bold border border-[#DDA15E]/50 shadow-sm"
                        : "text-gray-400 hover:text-gray-200 border border-transparent"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      dir="ltr"
                      className={`text-[10px] tabular-nums ${
                        isSelected ? "text-[#DDA15E]" : "text-[#98A8B3]"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous review"
                className="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] inline-flex items-center justify-center rounded-full bg-[#10171D] border border-white/10 hover:border-[#DDA15E]/60 text-gray-300 hover:text-[#E9B97E] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
              </button>
              <span
                dir="ltr"
                className="font-mono text-xs text-gray-400 px-1.5 tabular-nums"
              >
                0{activeIndex + 1} / 0{filteredItems.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next review"
                className="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] inline-flex items-center justify-center rounded-full bg-[#10171D] border border-white/10 hover:border-[#DDA15E]/60 text-gray-300 hover:text-[#E9B97E] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            </div>
          </div>
        </div>

        {/* MAIN 12-COL ARCHITECTURAL PROOF STAGE */}
        <div className="relative border-y border-white/10 py-10 sm:py-14 xl:py-16 overflow-hidden">
          {/* Subtle Auto-Advance Hairline Along Top Edge */}
          {!autoPaused && filteredItems.length > 1 && (
            <m.div
              key={`${current.id}-${filter}`}
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 9, ease: "linear" }}
              className="pointer-events-none absolute top-0 inset-x-0 h-[1.5px] origin-left rtl:origin-right bg-gradient-to-r from-[#2A6F7D] via-[#DDA15E] to-[#E9B97E] opacity-75"
            />
          )}

          {/* Soft Studio Radial Gradient & Watermark (Zero GPU Blur Overhead) */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-24 start-1/4 w-[480px] h-[280px] rounded-full opacity-40"
            style={{
              background:
                "radial-gradient(ellipse closest-side at 50% 50%, rgba(42,111,125,0.34) 0%, rgba(221,161,94,0.16) 55%, transparent 100%)",
            }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none select-none hidden xl:block absolute bottom-6 end-8 font-display font-bold uppercase rtl:normal-case tracking-[0.08em] rtl:tracking-normal text-[clamp(4rem,6vw,6.75rem)] leading-none text-white/[0.02] [-webkit-text-stroke:1px_rgba(221,161,94,0.08)]"
          >
            {t("pageHero.homeWatermarkProof")}
          </span>

          <AnimatePresence mode="wait">
            <m.div
              key={current.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.32, ease: LUXURY_EASE }}
              className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center"
            >
              {/* START COLUMN (7 Cols): Monumental Frameless Editorial Typography */}
              <div className="lg:col-span-7 space-y-6">
                {/* Oversized Numeral + Classification Row */}
                <div className="flex flex-wrap items-center gap-4">
                  <span
                    dir="ltr"
                    className="font-display text-5xl sm:text-6xl xl:text-7xl font-bold leading-none text-transparent bg-clip-text bg-gradient-to-b from-[#DDA15E] via-[#DDA15E]/40 to-white/5 select-none tabular-nums"
                  >
                    0{activeIndex + 1}
                  </span>

                  <span aria-hidden="true" className="h-9 w-px bg-white/10" />

                  <div className="space-y-1">
                    {current.kind === "project-review" ? (
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#E9B97E] uppercase rtl:normal-case tracking-wider rtl:tracking-normal">
                          <FolderGit2 className="w-3.5 h-3.5 text-[#2A6F7D]" />
                          <span>{t("testimonials.projectReviewTag")}</span>
                        </span>
                        {current.rating && (
                          <div
                            dir="ltr"
                            className="inline-flex items-center gap-0.5"
                            aria-label={`${current.rating} out of 5 stars`}
                          >
                            {Array.from({ length: current.rating }).map((_, i) => (
                              <Star
                                key={i}
                                className="w-3.5 h-3.5 fill-[#DDA15E] text-[#DDA15E]"
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#E9B97E] uppercase rtl:normal-case tracking-wider rtl:tracking-normal">
                        <Linkedin className="w-3.5 h-3.5 fill-current text-[#DDA15E]" />
                        <span>{t("testimonials.linkedinVerified")}</span>
                      </span>
                    )}
                    <p className="font-mono text-[11px] text-[#98A8B3]">
                      {displayProject ? `${displayProject} · ${displayDate}` : displayDate}
                    </p>
                  </div>
                </div>

                {/* Hero Pull-Quote Framed by Champagne Gold Architectural Rule */}
                <blockquote className="border-s-2 border-s-[#DDA15E] ps-5 sm:ps-7 font-display text-2xl sm:text-3xl xl:text-[2.1rem] 2xl:text-[2.35rem] font-semibold text-white leading-[1.28] rtl:leading-[1.45] tracking-tight text-balance">
                  {isAr ? `«${itemCopy.pullQuote}»` : `“${itemCopy.pullQuote}”`}
                </blockquote>

                {/* Full Un-Truncated Testimony */}
                <p className="text-sm sm:text-base 2xl:text-[17px] text-gray-300 font-light leading-[1.8] max-w-2xl">
                  {itemCopy.text}
                </p>

                {/* Inline Hairline Strengths Strip */}
                {itemCopy.highlights && itemCopy.highlights.length > 0 && (
                  <div className="pt-5 border-t border-white/[0.08] space-y-2.5">
                    <span className="font-mono text-[10.5px] font-bold uppercase rtl:normal-case tracking-[0.16em] rtl:tracking-normal text-[#98A8B3] block">
                      {t("testimonials.keyStrengths")}
                    </span>
                    <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
                      {itemCopy.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="inline-flex items-center gap-2 font-mono text-xs text-gray-200"
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rotate-45 bg-[#DDA15E] shrink-0"
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* END COLUMN (5 Cols): Bespoke Architectural Verification Dossier */}
              <VisualStageReveal delay={0.08} className="lg:col-span-5 w-full md:max-w-xl md:mx-auto lg:max-w-none">
                <div className="rounded-2xl p-[1px] bg-gradient-to-b from-[#DDA15E]/30 via-white/10 to-[#2A6F7D]/35 shadow-xl shadow-black/45">
                  <div className="rounded-[15px] bg-[#0B1116]/95 overflow-hidden">
                    {/* Top Dossier Seal Strip */}
                    <div className="px-5 py-2.5 bg-[#080D11] border-b border-white/[0.08] flex items-center justify-between gap-2 font-mono text-[10px] text-gray-200">
                      <span className="inline-flex items-center gap-2 uppercase rtl:normal-case tracking-wider rtl:tracking-normal">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        <span>{t("testimonials.dossierLabel")}</span>
                      </span>
                      <BrandLogo variant="mark" size={16} />
                    </div>

                    {/* Dynamic Contextual Visual Proof Header */}
                    <DossierVisualHeader item={current} isAr={isAr} />

                    {/* Key Verified Impact Metric Band */}
                    <div className="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between gap-4 bg-[#0D141A]/60">
                      <div>
                        <div
                          dir="ltr"
                          className="font-display text-2xl sm:text-3xl font-bold text-[#DDA15E] leading-none tabular-nums"
                        >
                          {itemCopy.dossierMetric}
                        </div>
                        <p className="font-mono text-[11px] text-gray-300 mt-1.5 leading-snug">
                          {itemCopy.dossierMetricLabel}
                        </p>
                      </div>

                      {current.kind === "project-review" && current.rating && (
                        <div
                          dir="ltr"
                          className="px-2.5 py-1.5 rounded-xl bg-[#090D10] border border-[#DDA15E]/30 text-center shrink-0"
                        >
                          <div className="font-mono text-sm font-bold text-white leading-none">
                            {current.rating}.0
                          </div>
                          <div className="font-mono text-[9px] text-[#DDA15E] mt-0.5">
                            / 5.0
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Reviewer Identity Plate */}
                    <div className="p-5 flex items-start gap-3.5">
                      <div className="relative w-12 h-12 rounded-full p-[2px] bg-gradient-to-br from-[#DDA15E]/60 via-[#2A6F7D]/45 to-white/10 shrink-0">
                        <div className="w-full h-full rounded-full bg-[#090D10] flex items-center justify-center font-mono text-xs font-bold text-[#E9B97E]">
                          {current.avatarInitials || "ID"}
                        </div>
                      </div>

                      <div className="space-y-1 min-w-0">
                        <h3 className="font-display text-lg font-bold text-white leading-snug">
                          {displayName}
                        </h3>
                        <p className="font-mono text-[11px] text-[#DDA15E] leading-snug">
                          {itemCopy.relationship}
                        </p>
                        <p className="text-xs text-gray-400 font-light leading-relaxed">
                          {itemCopy.headline}
                        </p>
                      </div>
                    </div>

                    {/* Full-Width Dossier Action Bar */}
                    {current.kind === "project-review" && current.projectId ? (
                      <Link
                        href={`/project/${current.projectId}`}
                        className="relative overflow-hidden px-5 py-3.5 border-t border-white/[0.08] bg-[#080D11]/80 hover:bg-[#152129] flex items-center justify-between font-mono text-xs font-bold text-[#E9B97E] hover:text-white transition-colors group"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 -start-10 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-[#DDA15E]/25 to-transparent translate-x-[-140%] group-hover:translate-x-[520%] rtl:translate-x-[140%] rtl:group-hover:translate-x-[-520%] transition-transform duration-700 ease-out"
                        />
                        <span className="relative z-10">
                          {t("testimonials.viewCaseStudy")} · {displayProject}
                        </span>
                        <ArrowUpRight className="relative z-10 w-4 h-4 text-[#DDA15E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
                      </Link>
                    ) : (
                      <a
                        href={
                          current.linkedinUrl ||
                          "https://www.linkedin.com/in/ibrahim-nasser-mobile/details/recommendations/"
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative overflow-hidden px-5 py-3.5 border-t border-white/[0.08] bg-[#080D11]/80 hover:bg-[#152129] flex items-center justify-between font-mono text-xs font-bold text-[#E9B97E] hover:text-white transition-colors group"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 -start-10 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-[#DDA15E]/25 to-transparent translate-x-[-140%] group-hover:translate-x-[520%] rtl:translate-x-[140%] rtl:group-hover:translate-x-[-520%] transition-transform duration-700 ease-out"
                        />
                        <span className="relative z-10">{t("testimonials.verifyOnLinkedin")}</span>
                        <ArrowUpRight className="relative z-10 w-4 h-4 text-[#DDA15E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
                      </a>
                    )}
                  </div>
                </div>
              </VisualStageReveal>
            </m.div>
          </AnimatePresence>
        </div>

        {/* AIRY NON-TRUNCATING REVIEWER DOCK */}
        <SectionStageEntrance delay={0.1}>
        <div className="pt-6 flex items-center gap-2.5 overflow-x-auto pb-1 no-scrollbar">
          {filteredItems.map((rec, idx) => {
            const isSelected = rec.id === current.id;
            const recName = isAr ? rec.nameAr ?? rec.name : rec.name;
            const recSub =
              rec.kind === "project-review"
                ? isAr
                  ? rec.projectLabelAr ?? rec.projectLabel
                  : rec.projectLabel
                : "LinkedIn";

            return (
              <button
                key={rec.id}
                type="button"
                onClick={() => setActiveId(rec.id)}
                className={`relative shrink-0 inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl border transition-transform cursor-pointer group ${
                  isSelected
                    ? "bg-[#10171D] border-[#DDA15E]/55 shadow-lg shadow-black/40"
                    : "bg-[#0B1116] border-white/[0.08] hover:border-white/25 hover:bg-[#10171D]"
                }`}
              >
                <span
                  dir="ltr"
                  className={`font-mono text-[10.5px] font-bold tabular-nums ${
                    isSelected ? "text-[#DDA15E]" : "text-[#98A8B3] group-hover:text-gray-200"
                  }`}
                >
                  0{idx + 1}
                </span>

                <div className="text-start">
                  <div
                    className={`font-display text-sm font-bold leading-tight whitespace-nowrap ${
                      isSelected ? "text-white" : "text-gray-200 group-hover:text-white"
                    }`}
                  >
                    {recName}
                  </div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                        rec.kind === "project-review"
                          ? "bg-[#2A6F7D]"
                          : "bg-[#DDA15E]"
                      }`}
                    />
                    <span className="font-mono text-[10px] text-gray-300 whitespace-nowrap">
                      {recSub}
                    </span>
                  </div>
                </div>

                {isSelected && (
                  <m.span
                    layoutId="activeReviewerDockBeam"
                    transition={{ type: "spring", stiffness: 280, damping: 28 }}
                    className="absolute bottom-0 inset-x-4 h-[2px] rounded-full bg-gradient-to-r from-[#2A6F7D] via-[#DDA15E] to-[#E9B97E]"
                  />
                )}
              </button>
            );
          })}
        </div>
        </SectionStageEntrance>
      </SectionDepthReveal>
    </section>
  );
};
