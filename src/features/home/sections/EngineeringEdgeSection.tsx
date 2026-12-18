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
  Cpu,
} from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";
import { useStickyRunwayEnabled } from "@/core/responsive/useViewport";
import {
  EditorialHeadingReveal,
  EditorialRuleReveal,
  VisualStageReveal,
} from "@/components/motion/SectionChoreography";
import { SYSTEM_DESIGN_DECISIONS } from "@/data/systemDesignData";
import { SystemDesignStage } from "@/features/work/components/SystemDesignStage";

export const EngineeringEdgeSection = () => {
  const { t, locale } = useTranslation();
  const isAr = locale === "ar";
  const useRunway = useStickyRunwayEnabled();

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number>(0);

  const scrollTrackRef = useRef<HTMLDivElement | null>(null);
  const itemCount = SYSTEM_DESIGN_DECISIONS.length;
  const activeDecision =
    SYSTEM_DESIGN_DECISIONS[activeIndex] ?? SYSTEM_DESIGN_DECISIONS[0];

  const { scrollYProgress } = useScroll({
    target: scrollTrackRef,
    offset: ["start start", "end end"],
  });

  const progressScale = useTransform(scrollYProgress, [0, 1], [0.06, 1]);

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

  const selectDecisionAt = (idx: number) => {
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
    selectDecisionAt((activeIndex - 1 + itemCount) % itemCount);
  const handleNext = () => selectDecisionAt((activeIndex + 1) % itemCount);

  const handleSkipNext = () => {
    const target = document.getElementById("performance-diffs");
    if (target) {
      const y = target.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section
      id="engineering"
      className="relative bg-[#0C1319]/60 border-y border-white/[0.06] overflow-x-clip"
    >
      <div
        ref={scrollTrackRef}
        className={`relative py-14 sm:py-16 ${
          useRunway ? "lg:py-0 lg:min-h-[275vh]" : "lg:py-20"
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
              {/* START COLUMN (4 Cols): Header + 5-Decision Scroll Rail + Stepper */}
              <div className="lg:col-span-4 space-y-4">
                <div className="space-y-2.5">
                  <EditorialRuleReveal withRule={false}>
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#DDA15E]/25 bg-[#DDA15E]/[0.06]">
                      <Cpu className="w-3.5 h-3.5 text-[#DDA15E]" aria-hidden="true" />
                      <span className="font-mono text-[11px] font-semibold uppercase rtl:normal-case tracking-[0.18em] rtl:tracking-normal text-[#DDA15E]">
                        {t("workAtelier.eyebrow")}
                      </span>
                    </span>
                  </EditorialRuleReveal>

                  <EditorialHeadingReveal>
                    <h2 className="font-display text-2xl sm:text-3xl xl:text-[2.2rem] font-bold text-[#F3F5F6] tracking-tight leading-[1.12] rtl:leading-[1.24] text-balance">
                      {t("workAtelier.title")}{" "}
                      <span className="italic text-[#DDA15E] rtl:not-italic">
                        {t("workAtelier.titleAccent")}
                      </span>
                    </h2>
                  </EditorialHeadingReveal>

                  <p className="text-xs sm:text-[13px] text-[#94A3B8] leading-relaxed">
                    {t("workAtelier.subtitle")}
                  </p>
                </div>

                {/* Desktop Hairline Scroll-Synced 5-Decision Rail */}
                <div
                  role="tablist"
                  aria-label={t("workAtelier.decisionsRailLabel")}
                  className="hidden lg:block border-y border-white/[0.08] divide-y divide-white/[0.06]"
                >
                  {SYSTEM_DESIGN_DECISIONS.map((decision, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={decision.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => selectDecisionAt(idx)}
                        className={`relative w-full py-2.5 px-2.5 flex items-center justify-between gap-2.5 text-start transition-colors cursor-pointer group ${
                          isActive ? "bg-white/[0.035]" : "hover:bg-white/[0.02]"
                        }`}
                      >
                        {isActive && (
                          <m.span
                            layoutId="engineeringRailBeam"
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
                            {decision.index}
                          </span>
                          <div className="min-w-0">
                            <span
                              className={`block text-xs xl:text-[13px] font-semibold truncate transition-colors ${
                                isActive
                                  ? "text-[#F3F5F6]"
                                  : "text-[#CBD5E1] group-hover:text-[#F3F5F6]"
                              }`}
                            >
                              {isAr ? decision.shortTitleAr : decision.shortTitleEn}
                            </span>
                            <span className="block text-[10.5px] text-[#94A3B8] truncate">
                              {isAr ? decision.subtitleAr : decision.subtitleEn}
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

                {/* Desktop Controls + Scroll Reading Beam */}
                <div className="hidden lg:block space-y-3 pt-0.5">
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label={t("workAtelier.prevItem")}
                        className="min-w-[44px] min-h-[44px] lg:min-w-[36px] lg:min-h-[36px] inline-flex items-center justify-center rounded-full bg-[#090D10] border border-white/10 hover:border-[#DDA15E]/50 text-[#CBD5E1] hover:text-[#E9B97E] transition-colors cursor-pointer"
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
                        aria-label={t("workAtelier.nextItem")}
                        className="min-w-[44px] min-h-[44px] lg:min-w-[36px] lg:min-h-[36px] inline-flex items-center justify-center rounded-full bg-[#090D10] border border-white/10 hover:border-[#DDA15E]/50 text-[#CBD5E1] hover:text-[#E9B97E] transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleSkipNext}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] lg:min-h-[36px] rounded-full border border-white/10 hover:border-[#DDA15E]/45 bg-[#090D10] text-[#CBD5E1] hover:text-[#E9B97E] font-mono text-[11px] font-semibold transition-colors cursor-pointer"
                    >
                      <span>{t("workAtelier.skipToCodeDiffs")}</span>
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
                      <span>{t("workAtelier.scrollHint")}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* END COLUMN (8 Cols): Active System Design Stage (Desktop lg+) */}
              <div className="hidden lg:block lg:col-span-8 lg:border-s lg:border-white/[0.08] lg:ps-8 xl:ps-10 min-w-0">
                <VisualStageReveal delay={0.08}>
                  <AnimatePresence mode="wait">
                    <SystemDesignStage
                      key={activeDecision.id}
                      decision={activeDecision}
                      direction={direction}
                    />
                  </AnimatePresence>
                </VisualStageReveal>
              </div>
            </div>

            {/* MOBILE & TABLET (< lg): Vertical Expandable Accordion */}
            <div className="lg:hidden mt-6 space-y-3">
              {SYSTEM_DESIGN_DECISIONS.map((decision, idx) => {
                const isOpen = mobileOpenIndex === idx;
                return (
                  <div
                    key={decision.id}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? "border-[#DDA15E]/45 bg-[#090D10]/90"
                        : "border-white/[0.08] bg-[#090D10]/55"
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
                          {decision.index}
                        </span>
                        <span className="text-sm font-semibold text-[#F3F5F6] truncate">
                          {isAr ? decision.shortTitleAr : decision.shortTitleEn}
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
                        <SystemDesignStage decision={decision} />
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
