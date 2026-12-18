"use client";

import React, { useRef, useState } from "react";
import {
  m,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, CheckCircle2, ShieldCheck } from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";
import { useStickyRunwayEnabled } from "@/core/responsive/useViewport";
import {
  EditorialHeadingReveal,
  EditorialRuleReveal,
  LUXURY_EASE,
  VisualStageReveal,
} from "@/components/motion/SectionChoreography";
import { QA_DISCIPLINE_PILLARS } from "@/data/systemDesignData";

export const WorkQaSecuritySection = () => {
  const { t, locale } = useTranslation();
  const isAr = locale === "ar";
  const useRunway = useStickyRunwayEnabled();

  const [unlockedStep, setUnlockedStep] = useState(0);
  const scrollTrackRef = useRef<HTMLDivElement | null>(null);
  const totalGates = QA_DISCIPLINE_PILLARS.length;

  const { scrollYProgress } = useScroll({
    target: scrollTrackRef,
    offset: ["start start", "end end"],
  });

  const beamScale = useTransform(scrollYProgress, [0, 1], [0.12, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!useRunway) return;
    const nextUnlocked = Math.min(
      totalGates - 1,
      Math.max(0, Math.floor(latest * totalGates * 0.9999))
    );
    if (nextUnlocked !== unlockedStep) {
      setUnlockedStep(nextUnlocked);
    }
  });

  const scrollToGate = (idx: number) => {
    setUnlockedStep(idx);
    const track = scrollTrackRef.current;
    if (useRunway && track) {
      const rect = track.getBoundingClientRect();
      const trackTop = rect.top + window.scrollY;
      const scrollable = track.offsetHeight - window.innerHeight;
      if (scrollable > 0) {
        const targetRatio = (idx + 0.5) / totalGates;
        window.scrollTo({
          top: trackTop + targetRatio * scrollable,
          behavior: "smooth",
        });
      }
    }
  };

  const handleSkipNext = () => {
    const target = document.getElementById("handover");
    if (target) {
      const y = target.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section
      id="qa-security"
      className="relative bg-[#0C1319]/60 border-y border-white/[0.06] overflow-x-clip"
    >
      <div
        ref={scrollTrackRef}
        className={`relative py-14 sm:py-16 ${
          useRunway ? "lg:py-0 lg:min-h-[210vh]" : "lg:py-20"
        }`}
      >
        <div
          className={
            useRunway
              ? "lg:sticky lg:top-[4.5rem] lg:min-h-[calc(100svh-4.5rem)] lg:py-8 flex flex-col justify-center"
              : "flex flex-col justify-center"
          }
        >
          <div className="shell-container space-y-8">
            {/* Section Header + Readiness Telemetry + Skip */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-2.5">
                <EditorialRuleReveal withRule={false}>
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#DDA15E]/25 bg-[#DDA15E]/[0.06]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#DDA15E]" aria-hidden="true" />
                    <span className="font-mono text-[11px] font-semibold uppercase rtl:normal-case tracking-[0.18em] rtl:tracking-normal text-[#DDA15E]">
                      {t("workAtelier.qaSectionEyebrow")}
                    </span>
                  </span>
                </EditorialRuleReveal>

                <EditorialHeadingReveal>
                  <h2 className="font-display text-2xl sm:text-3xl xl:text-[2.25rem] font-bold text-[#F3F5F6] tracking-tight leading-[1.12] rtl:leading-[1.24] text-balance">
                    {t("workAtelier.qaSectionTitle")}{" "}
                    <span className="italic text-[#DDA15E] rtl:not-italic">
                      {t("workAtelier.qaSectionTitleAccent")}
                    </span>
                  </h2>
                </EditorialHeadingReveal>

                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                  {t("workAtelier.qaRailDesc")}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-[#090D10]/90">
                  <span className="font-mono text-xs font-bold text-[#DDA15E]">
                    <span dir="ltr">183</span> {t("workAtelier.qaMetricTests")}
                  </span>
                  <span className="w-px h-3.5 bg-white/15" aria-hidden="true" />
                  <span className="font-mono text-xs font-semibold text-[#6CC3D4]">
                    <span dir="ltr">0</span> {t("workAtelier.qaMetricWarnings")}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleSkipNext}
                  className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] lg:min-h-[36px] rounded-full border border-white/10 hover:border-[#DDA15E]/45 bg-[#090D10] text-[#CBD5E1] hover:text-[#E9B97E] font-mono text-[11px] font-semibold transition-colors cursor-pointer"
                >
                  <span>{t("workAtelier.skipToHandover")}</span>
                  <ArrowDown className="w-3.5 h-3.5 text-[#DDA15E]" />
                </button>
              </div>
            </div>

            {/* Desktop Connected 4-Gate Verification Beam */}
            <div className="hidden xl:block relative pt-3">
              <div className="relative h-8 flex items-center">
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] bg-white/[0.08] rounded-full overflow-hidden">
                  <m.div
                    style={{ scaleX: useRunway ? beamScale : 1 }}
                    className="h-full w-full origin-left rtl:origin-right bg-gradient-to-r from-[#2A6F7D] via-[#DDA15E] to-[#E9B97E]"
                  />
                </div>

                <div className="relative z-10 w-full grid grid-cols-4 gap-5">
                  {QA_DISCIPLINE_PILLARS.map((pillar, idx) => {
                    const isUnlocked = !useRunway || idx <= unlockedStep;
                    const isCurrent = useRunway && idx === unlockedStep;
                    return (
                      <div key={pillar.id} className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => scrollToGate(idx)}
                          aria-label={`${pillar.index} ${isAr ? pillar.titleAr : pillar.titleEn}`}
                          className="group inline-flex items-center gap-2.5 py-1.5 cursor-pointer"
                        >
                          <span
                            className={`w-4 h-4 rotate-45 rounded-[3px] border flex items-center justify-center transition-transform ${
                              isCurrent
                                ? "border-[#DDA15E] bg-[#DDA15E] scale-110"
                                : isUnlocked
                                  ? "border-[#DDA15E]/80 bg-[#10171D]"
                                  : "border-white/25 bg-[#090D10]"
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                isCurrent
                                  ? "bg-[#090D10]"
                                  : isUnlocked
                                    ? "bg-[#DDA15E]"
                                    : "bg-white/25"
                              }`}
                            />
                          </span>
                          <span
                            dir="ltr"
                            className={`px-2 py-0.5 rounded-md font-mono text-[11px] font-bold bg-[#090D10] border ${
                              isUnlocked
                                ? "border-[#DDA15E]/40 text-[#E9B97E]"
                                : "border-white/10 text-[#94A3B8]"
                            }`}
                          >
                            {`GATE ${pillar.index}`}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 4 Progressive Verification Gate Cards */}
            <VisualStageReveal delay={0.08} showSheen={false}>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 xl:gap-5">
              {QA_DISCIPLINE_PILLARS.map((pillar, idx) => {
                const points = isAr ? pillar.pointsAr : pillar.pointsEn;
                const isUnlocked = !useRunway || idx <= unlockedStep;
                const isCurrent = useRunway && idx === unlockedStep;

                return (
                  <m.div
                    key={pillar.id}
                    initial={false}
                    animate={{
                      opacity: isUnlocked ? 1 : 0.32,
                      y: isUnlocked ? 0 : 14,
                    }}
                    transition={{ duration: 0.35, ease: LUXURY_EASE }}
                    onClick={() => useRunway && scrollToGate(idx)}
                    className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
                      useRunway ? "cursor-pointer" : ""
                    } ${
                      isCurrent
                        ? "border-[#DDA15E]/45 bg-[#10171D] shadow-[0_12px_32px_-16px_rgba(221,161,94,0.3)]"
                        : isUnlocked
                          ? "border-white/12 bg-[#090D10]/90 hover:border-[#DDA15E]/30"
                          : "border-white/[0.06] bg-[#090D10]/60"
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          dir="ltr"
                          className={`font-mono text-xs font-bold tracking-widest ${
                            isUnlocked ? "text-[#DDA15E]" : "text-[#94A3B8]"
                          }`}
                        >
                          {pillar.index}
                        </span>
                        <span
                          dir="ltr"
                          className="px-2.5 py-0.5 rounded-full border border-[#2A6F7D]/45 bg-[#2A6F7D]/15 font-mono text-[10px] font-semibold text-[#6CC3D4]"
                        >
                          {pillar.metric}
                        </span>
                      </div>

                      <h3 className="font-display text-base xl:text-[17px] font-bold text-[#F3F5F6] leading-snug">
                        {isAr ? pillar.titleAr : pillar.titleEn}
                      </h3>

                      <p className="text-xs text-[#94A3B8] leading-relaxed">
                        {isAr ? pillar.descAr : pillar.descEn}
                      </p>
                    </div>

                    <ul className="space-y-2 pt-3 border-t border-white/[0.07]">
                      {points.map((point, pIdx) => (
                        <li
                          key={pIdx}
                          className="flex items-start gap-2 text-[11.5px] text-[#CBD5E1] leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[#DDA15E] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </m.div>
                );
              })}
            </div>
            </VisualStageReveal>

            {/* Desktop Bottom Scroll Reading Cue */}
            {useRunway && (
              <div className="hidden lg:flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
                <span>{t("workAtelier.qaScrollHint")}</span>
                <span dir="ltr" className="text-[#DDA15E] tabular-nums">
                  {`0${unlockedStep + 1} / 0${totalGates}`}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
