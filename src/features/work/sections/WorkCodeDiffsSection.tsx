"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  m,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
} from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";
import { useStickyRunwayEnabled } from "@/core/responsive/useViewport";
import {
  EditorialHeadingReveal,
  EditorialRuleReveal,
  VisualStageReveal,
} from "@/components/motion/SectionChoreography";
import { PRODUCTION_CODE_DIFFS } from "@/data/systemDesignData";
import { ProductionCodeDiffStage } from "@/features/work/components/ProductionCodeDiffStage";

export const WorkCodeDiffsSection = () => {
  const { t, locale } = useTranslation();
  const isAr = locale === "ar";
  const useRunway = useStickyRunwayEnabled();

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number>(0);

  const scrollTrackRef = useRef<HTMLDivElement | null>(null);
  const itemCount = PRODUCTION_CODE_DIFFS.length;
  const activeDiff =
    PRODUCTION_CODE_DIFFS[activeIndex] ?? PRODUCTION_CODE_DIFFS[0];

  const { scrollYProgress } = useScroll({
    target: scrollTrackRef,
    offset: ["start start", "end end"],
  });

  const progressScale = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!useRunway) return;
    const nextIdx = Math.min(
      itemCount - 1,
      Math.max(0, Math.floor(latest * itemCount * 0.9999))
    );
    if (nextIdx !== activeIndex) {
      setDirection(nextIdx > activeIndex ? 1 : -1);
      setActiveIndex(nextIdx);
    }
  });

  const selectDiffAt = (idx: number) => {
    const clamped = Math.min(itemCount - 1, Math.max(0, idx));
    if (clamped !== activeIndex) {
      setDirection(clamped > activeIndex ? 1 : -1);
      setActiveIndex(clamped);
    }

    const track = scrollTrackRef.current;
    if (useRunway && track) {
      const rect = track.getBoundingClientRect();
      const trackTop = rect.top + window.scrollY;
      const scrollable = track.offsetHeight - window.innerHeight;
      if (scrollable > 0) {
        const targetRatio = (clamped + 0.5) / itemCount;
        window.scrollTo({
          top: trackTop + targetRatio * scrollable,
          behavior: "smooth",
        });
      }
    }
  };

  const handlePrev = () =>
    selectDiffAt((activeIndex - 1 + itemCount) % itemCount);
  const handleNext = () => selectDiffAt((activeIndex + 1) % itemCount);

  const handleSkipNext = () => {
    const target = document.getElementById("qa-security");
    if (target) {
      const y = target.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section id="performance-diffs" className="relative overflow-x-clip">
      <div
        ref={scrollTrackRef}
        className={`relative py-14 sm:py-16 ${
          useRunway ? "lg:py-0 lg:min-h-[225vh]" : "lg:py-20"
        }`}
      >
        <div
          className={
            useRunway
              ? "lg:sticky lg:top-[4.5rem] lg:min-h-[calc(100svh-4.5rem)] lg:py-6 flex flex-col justify-center"
              : "flex flex-col justify-center"
          }
        >
          <div className="shell-container relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-10 items-start lg:items-center">
              {/* START COLUMN (4 Cols): Heading + 4-Benchmark Rail + Stepper */}
              <div className="lg:col-span-4 space-y-4">
                <div className="space-y-2.5">
                  <EditorialRuleReveal withRule={false}>
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#2A6F7D]/40 bg-[#2A6F7D]/12">
                      <Code2 className="w-3.5 h-3.5 text-[#6CC3D4]" aria-hidden="true" />
                      <span className="font-mono text-[11px] font-semibold uppercase rtl:normal-case tracking-[0.18em] rtl:tracking-normal text-[#6CC3D4]">
                        {t("workAtelier.codeDiffEyebrow")}
                      </span>
                    </span>
                  </EditorialRuleReveal>

                  <EditorialHeadingReveal>
                    <h2 className="font-display text-2xl sm:text-3xl xl:text-[2.2rem] font-bold text-[#F3F5F6] tracking-tight leading-[1.12] rtl:leading-[1.24] text-balance">
                      {t("workAtelier.codeDiffTitle")}{" "}
                      <span className="italic text-[#DDA15E] rtl:not-italic">
                        {t("workAtelier.codeDiffTitleAccent")}
                      </span>
                    </h2>
                  </EditorialHeadingReveal>

                  <p className="text-xs sm:text-[13px] text-[#94A3B8] leading-relaxed">
                    {t("workAtelier.codeDiffSubtitle")}
                  </p>
                </div>

                {/* Desktop Hairline Scroll-Synced 4-Benchmark Rail */}
                <div
                  role="tablist"
                  aria-label={t("workAtelier.diffsRailLabel")}
                  className="hidden lg:block border-y border-white/[0.08] divide-y divide-white/[0.06]"
                >
                  {PRODUCTION_CODE_DIFFS.map((diff, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={diff.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => selectDiffAt(idx)}
                        className={`relative w-full py-2.5 px-2.5 flex items-center justify-between gap-2.5 text-start transition-colors cursor-pointer group ${
                          isActive ? "bg-white/[0.035]" : "hover:bg-white/[0.02]"
                        }`}
                      >
                        {isActive && (
                          <m.span
                            layoutId="codeDiffRailBeam"
                            transition={{ type: "spring", stiffness: 320, damping: 30 }}
                            className="absolute inset-y-2 start-0 w-[2.5px] rounded-full bg-[#DDA15E]"
                          />
                        )}

                        <div className="flex items-start gap-2.5 min-w-0 ps-1.5">
                          <span
                            dir="ltr"
                            className={`font-mono text-xs font-bold tabular-nums mt-0.5 shrink-0 ${
                              isActive ? "text-[#DDA15E]" : "text-[#94A3B8]"
                            }`}
                          >
                            {diff.index}
                          </span>
                          <div className="min-w-0">
                            <span
                              className={`block text-xs xl:text-[13px] font-semibold truncate transition-colors ${
                                isActive
                                  ? "text-[#F3F5F6]"
                                  : "text-[#CBD5E1] group-hover:text-[#F3F5F6]"
                              }`}
                            >
                              {isAr ? diff.titleAr : diff.titleEn}
                            </span>
                            <span
                              dir={isAr ? undefined : "ltr"}
                              className="block font-mono text-[10.5px] text-[#6CC3D4] truncate"
                            >
                              {isAr ? diff.afterMetricAr : diff.afterMetricEn}
                            </span>
                          </div>
                        </div>

                        <ChevronRight
                          className={`w-3.5 h-3.5 shrink-0 transition-transform rtl:rotate-180 ${
                            isActive
                              ? "text-[#DDA15E] translate-x-0.5 rtl:-translate-x-0.5"
                              : "text-white/30 group-hover:text-white/65"
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Desktop Controls + Scroll Progress Bar */}
                <div className="hidden lg:block space-y-3 pt-0.5">
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label={t("workAtelier.prevDiff")}
                        className="min-w-[44px] min-h-[44px] lg:min-w-[36px] lg:min-h-[36px] inline-flex items-center justify-center rounded-full bg-[#0C1319] border border-white/10 hover:border-[#DDA15E]/50 text-[#CBD5E1] hover:text-[#E9B97E] transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                      </button>
                      <span
                        dir="ltr"
                        className="font-mono text-xs text-[#94A3B8] px-1.5 tabular-nums"
                      >
                        {`0${activeIndex + 1} / 0${itemCount}`}
                      </span>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label={t("workAtelier.nextDiff")}
                        className="min-w-[44px] min-h-[44px] lg:min-w-[36px] lg:min-h-[36px] inline-flex items-center justify-center rounded-full bg-[#0C1319] border border-white/10 hover:border-[#DDA15E]/50 text-[#CBD5E1] hover:text-[#E9B97E] transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleSkipNext}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] lg:min-h-[36px] rounded-full border border-white/10 hover:border-[#DDA15E]/45 bg-[#0C1319] text-[#CBD5E1] hover:text-[#E9B97E] font-mono text-[11px] font-semibold transition-colors cursor-pointer"
                    >
                      <span>{t("workAtelier.skipToQa")}</span>
                      <ArrowDown className="w-3.5 h-3.5 text-[#DDA15E]" />
                    </button>
                  </div>

                  {useRunway && (
                    <div className="flex items-center gap-2.5 font-mono text-[10.5px] text-[#94A3B8]">
                      <div className="w-24 h-[2px] rounded-full bg-white/10 overflow-hidden">
                        <m.div
                          style={{ scaleX: progressScale }}
                          className="h-full w-full origin-left rtl:origin-right bg-gradient-to-r from-[#2A6F7D] to-[#DDA15E]"
                        />
                      </div>
                      <span>{t("workAtelier.codeDiffScrollHint")}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* END COLUMN (8 Cols): Live Before/After Code Stage (Desktop lg+) */}
              <div className="hidden lg:block lg:col-span-8 lg:border-s lg:border-white/[0.08] lg:ps-8 xl:ps-10 min-w-0">
                <VisualStageReveal delay={0.08}>
                  <AnimatePresence mode="wait">
                    <ProductionCodeDiffStage
                      key={activeDiff.id}
                      diff={activeDiff}
                      direction={direction}
                    />
                  </AnimatePresence>
                </VisualStageReveal>
              </div>
            </div>

            {/* MOBILE & TABLET (< lg): Vertical Expandable Accordion */}
            <div className="lg:hidden mt-6 space-y-3">
              {PRODUCTION_CODE_DIFFS.map((diff, idx) => {
                const isOpen = mobileOpenIndex === idx;
                return (
                  <div
                    key={diff.id}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? "border-[#DDA15E]/45 bg-[#0C1319]/90"
                        : "border-white/[0.08] bg-[#0C1319]/55"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setMobileOpenIndex(isOpen ? -1 : idx)}
                      className="w-full min-h-[54px] px-4 py-3.5 flex items-center justify-between gap-3 text-start cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          dir="ltr"
                          className={`font-mono text-xs font-bold tabular-nums shrink-0 ${
                            isOpen ? "text-[#DDA15E]" : "text-[#94A3B8]"
                          }`}
                        >
                          {diff.index}
                        </span>
                        <span className="text-sm font-semibold text-[#F3F5F6] truncate">
                          {isAr ? diff.titleAr : diff.titleEn}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[#DDA15E] shrink-0 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="px-3.5 pb-4 pt-2 border-t border-white/[0.07]">
                        <ProductionCodeDiffStage diff={diff} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
