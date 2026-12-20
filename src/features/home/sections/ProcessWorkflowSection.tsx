"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  m,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  FileCode,
  Rocket,
  SearchCheck,
  Workflow,
} from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";
import { useStickyRunwayEnabled, useViewport } from "@/core/responsive/useViewport";
import {
  EditorialHeadingReveal,
  EditorialRuleReveal,
  LUXURY_EASE,
  SectionStageEntrance,
} from "@/components/motion/SectionChoreography";

interface WorkflowStepData {
  step: string;
  title: string;
  description: string;
  duration: string;
  deliverable: string;
  activities: string[];
  icon: React.ElementType;
}

interface HorizontalSlabCardProps {
  item: WorkflowStepData;
  index: number;
  isRevealed: boolean;
  isCurrent: boolean;
  isAr: boolean;
  outputPrefix: string;
  onSelect: () => void;
}

/**
 * Chamfered Architectural Spec Slab connected beneath the horizontal beam & diamond node.
 * Remains invisible until scroll unlocks its sequence (`isRevealed`), then animates smoothly in.
 */
function HorizontalSlabCard({
  item,
  isRevealed,
  isCurrent,
  isAr,
  outputPrefix,
  onSelect,
}: HorizontalSlabCardProps) {
  const Icon = item.icon;
  const chamferClip = isAr
    ? "polygon(24px 0, 100% 0, 100% 100%, 0 100%, 0 24px)"
    : "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 0 100%)";

  return (
    <m.div
      initial={false}
      animate={
        isRevealed
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 28, scale: 0.95 }
      }
      transition={{ duration: 0.45, ease: LUXURY_EASE }}
      onClick={onSelect}
      className={`relative w-[84vw] sm:w-[370px] xl:w-[360px] 2xl:w-[395px] shrink-0 pt-7 snap-start cursor-pointer ${
        isRevealed ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      {/* Top Vertical Drop Stem + Glowing Diamond Node on the Connecting Line */}
      <div
        aria-hidden="true"
        className="absolute top-0 start-7 flex flex-col items-center z-20"
      >
        <div
          className={`w-4 h-4 rotate-45 border flex items-center justify-center transition-transform duration-300 ${
            isCurrent
              ? "bg-[#DDA15E] border-[#E9B97E] shadow-[0_0_14px_rgba(221,161,94,0.8)] scale-110"
              : isRevealed
              ? "bg-[#090D10] border-[#DDA15E]"
              : "bg-[#090D10] border-white/15"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 ${
              isCurrent
                ? "bg-[#090D10]"
                : isRevealed
                ? "bg-[#DDA15E]"
                : "bg-white/25"
            }`}
          />
        </div>
        <span
          className={`w-[1.5px] h-5 transition-colors duration-300 ${
            isRevealed ? "bg-[#DDA15E]/60" : "bg-white/10"
          }`}
        />
      </div>

      {/* Double-Bevel Chamfered Card Container (Preserves Crisp 45deg Diagonal Border) */}
      <div
        style={{ clipPath: chamferClip }}
        className={`relative p-[1px] h-full ${
          isCurrent
            ? "bg-gradient-to-br from-[#DDA15E]/65 via-[#2A6F7D]/40 to-white/15 shadow-xl shadow-black/50"
            : "bg-gradient-to-br from-white/15 via-white/[0.07] to-white/[0.04] hover:from-[#DDA15E]/40"
        }`}
      >
        <article
          style={{ clipPath: chamferClip }}
          className="relative h-full bg-[#10171D]/95 p-5 sm:p-6 flex flex-col justify-between gap-4 overflow-hidden"
        >
          {/* Top Accent Spec Rule & Active Studio Key-Light Pool */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute top-0 start-0 h-[2px] w-2/5 bg-gradient-to-r rtl:bg-gradient-to-l from-[#DDA15E] via-[#2A6F7D] to-transparent transition-opacity duration-300 ${
              isCurrent ? "opacity-100" : "opacity-45"
            }`}
          />
          {isCurrent && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -end-10 w-44 h-44 rounded-full opacity-75"
              style={{
                background:
                  "radial-gradient(circle closest-side at 50% 50%, rgba(221,161,94,0.18) 0%, rgba(42,111,125,0.10) 55%, transparent 100%)",
              }}
            />
          )}

          {/* Ghosted Oversized Step Numeral */}
          <span
            aria-hidden="true"
            dir="ltr"
            className="pointer-events-none select-none absolute bottom-12 end-4 font-display text-6xl font-bold leading-none text-[#DDA15E]/[0.055]"
          >
            {item.step}
          </span>

          <div className="relative z-10 space-y-3.5">
            {/* Step Icon + Title Row + Subtle Duration Badge Opposite Title */}
            <div className="flex items-start justify-between gap-2.5">
              <div className="flex items-start gap-2.5 min-w-0">
                <div
                  className={`mt-0.5 p-1.5 rounded-lg border shrink-0 transition-colors ${
                    isCurrent
                      ? "bg-[#DDA15E]/15 border-[#DDA15E]/40 text-[#DDA15E]"
                      : "bg-[#090D10] border-white/10 text-[#98A8B3]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <h3 className="font-display text-lg sm:text-[1.18rem] font-bold text-white leading-snug">
                  <span dir="ltr" className="font-mono text-[#DDA15E] me-1.5 tabular-nums">
                    {item.step}.
                  </span>
                  <span>{item.title}</span>
                </h3>
              </div>

              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-[#DDA15E]/25 font-mono text-[10.5px] font-medium text-[#E9B97E]/90 shrink-0">
                <Clock className="w-3 h-3 text-[#DDA15E]/80 shrink-0" />
                <span>{item.duration}</span>
              </span>
            </div>

            {/* What Happens */}
            <p className="text-xs sm:text-[13.5px] text-gray-300 font-light leading-relaxed">
              {item.description}
            </p>

            {/* Key Activities (3 Concise Points) */}
            <ul className="space-y-1.5 pt-0.5">
              {item.activities.map((act, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-xs text-gray-200 font-light leading-relaxed"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#DDA15E] shrink-0 mt-0.5" />
                  <span>{act}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Concrete Deliverable Bar */}
          <div className="relative z-10 pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
            <span className="text-[#98A8B3]">{outputPrefix}</span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#DDA15E]/12 border border-[#DDA15E]/30 text-[#E9B97E] font-semibold">
              {item.deliverable}
            </span>
          </div>
        </article>
      </div>
    </m.div>
  );
}

/**
 * Scroll-Locked Horizontal "How I Work" Pipeline (`#process`):
 * - Pins the viewport ONLY when `useStickyRunwayEnabled()` is true AND cards overflow horizontally.
 * - On 2K Ultra-Wide where all 4 cards fit, displays them naturally without a dead vertical runway.
 * - Mobile/Tablet/Short Laptops keep an un-trapped horizontal swipe strip synced to `activeStep`.
 */
export const ProcessWorkflowSection = () => {
  const { t, locale } = useTranslation();
  const isAr = locale === "ar";
  const { isDesktop } = useViewport();
  const useRunway = useStickyRunwayEnabled();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [hasHorizontalOverflow, setHasHorizontalOverflow] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  // Always keep the 4-phase sequential scroll reveal & connecting beam active on desktop runways;
  // hasHorizontalOverflow solely governs whether trackRef needs horizontal X translation.
  const runwayActive = useRunway;

  const runwayRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const rawTrackX = useMotionValue(0);
  const smoothTrackX = useSpring(rawTrackX, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.5,
  });

  const steps: WorkflowStepData[] = [
    {
      step: "01",
      title: t("workflow.step1Title"),
      description: t("workflow.step1Desc"),
      duration: t("workflow.step1Duration"),
      deliverable: t("workflow.step1Deliverable"),
      activities: [t("workflow.step1C1"), t("workflow.step1C2"), t("workflow.step1C3")],
      icon: SearchCheck,
    },
    {
      step: "02",
      title: t("workflow.step2Title"),
      description: t("workflow.step2Desc"),
      duration: t("workflow.step2Duration"),
      deliverable: t("workflow.step2Deliverable"),
      activities: [t("workflow.step2C1"), t("workflow.step2C2"), t("workflow.step2C3")],
      icon: FileCode,
    },
    {
      step: "03",
      title: t("workflow.step3Title"),
      description: t("workflow.step3Desc"),
      duration: t("workflow.step3Duration"),
      deliverable: t("workflow.step3Deliverable"),
      activities: [t("workflow.step3C1"), t("workflow.step3C2"), t("workflow.step3C3")],
      icon: Workflow,
    },
    {
      step: "04",
      title: t("workflow.step4Title"),
      description: t("workflow.step4Desc"),
      duration: t("workflow.step4Duration"),
      deliverable: t("workflow.step4Deliverable"),
      activities: [t("workflow.step4C1"), t("workflow.step4C2"), t("workflow.step4C3")],
      icon: Rocket,
    },
  ];

  // Sync smooth horizontal track offset inside RAF to prevent forced synchronous reflow
  useEffect(() => {
    let rafId = 0;
    const syncTrackOffset = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!viewportRef.current || !trackRef.current) {
          rawTrackX.set(0);
          return;
        }
        const overflow = Math.max(
          0,
          trackRef.current.scrollWidth - viewportRef.current.clientWidth
        );
        const overflows = overflow > 24;
        setHasHorizontalOverflow((prev) => (prev === overflows ? prev : overflows));

        if (!useRunway || !overflows) {
          rawTrackX.set(0);
          return;
        }
        const shiftRatios = [0, 0.26, 0.64, 1];
        const shiftAmount = shiftRatios[activeStep] * overflow;
        rawTrackX.set(isAr ? shiftAmount : -shiftAmount);
      });
    };

    syncTrackOffset();
    window.addEventListener("resize", syncTrackOffset, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", syncTrackOffset);
    };
  }, [activeStep, isAr, useRunway, rawTrackX]);

  // Keep mobile/tablet swipe counter synced with horizontal scroll position
  useEffect(() => {
    const el = viewportRef.current;
    if (!el || runwayActive) return;

    const handleSwipeScroll = () => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) return;
      const ratio = Math.min(1, Math.max(0, Math.abs(el.scrollLeft) / maxScroll));
      const nextStep = Math.round(ratio * (steps.length - 1));
      setActiveStep((prev) => (prev === nextStep ? prev : nextStep));
    };

    el.addEventListener("scroll", handleSwipeScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleSwipeScroll);
  }, [runwayActive, steps.length]);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  const watermarkX = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion || !runwayActive ? [0, 0] : isAr ? [-44, 44] : [44, -44]
  );

  // Unlock phases sequentially across [0 -> 0.80], holding [0.80 -> 1.00] before releasing downward
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!runwayActive) return;
    const step =
      latest >= 0.62 ? 3 : latest >= 0.4 ? 2 : latest >= 0.18 ? 1 : 0;
    if (step !== activeStep) {
      setActiveStep(step);
    }
  });

  const handleJumpToStep = (idx: number) => {
    setActiveStep(idx);
    if (runwayActive && runwayRef.current) {
      const rect = runwayRef.current.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const scrollable = runwayRef.current.offsetHeight - window.innerHeight;
      if (scrollable > 0) {
        const stops = [0.06, 0.28, 0.5, 0.74];
        window.scrollTo({
          top: top + stops[idx] * scrollable,
          behavior: "smooth",
        });
      }
    } else if (!isDesktop && viewportRef.current) {
      const cardRatio = idx / (steps.length - 1);
      const maxMobileScroll =
        viewportRef.current.scrollWidth - viewportRef.current.clientWidth;
      viewportRef.current.scrollTo({
        left: isAr ? -cardRatio * maxMobileScroll : cardRatio * maxMobileScroll,
        behavior: "smooth",
      });
    }
  };

  const handleSkipToReviews = () => {
    const target = document.getElementById("testimonials");
    if (target) {
      const y = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  // Connecting beam grows smoothly to reach each unlocked phase node
  const beamProgress = (activeStep + 0.35) / steps.length;

  return (
    <section
      id="process"
      className="relative bg-[#0C1319]/75 border-y border-white/[0.06]"
    >
      {/* Desktop Sticky Pinned Runway holding viewport until all 4 phases reveal */}
      <div
        ref={runwayRef}
        className={`relative py-14 sm:py-16 ${
          runwayActive ? "lg:py-0 lg:h-[260vh]" : "lg:py-20"
        }`}
      >
        <div
          className={
            runwayActive
              ? "lg:sticky lg:top-20 lg:min-h-[calc(100svh-5rem)] lg:py-6 flex flex-col justify-center overflow-hidden"
              : "relative flex flex-col justify-center overflow-hidden"
          }
        >
          {/* Ambient Drifting Studio Watermark & Key Light Behind Pipeline */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
          >
            <div
              className="hidden lg:block absolute start-1/2 -translate-x-1/2 bottom-0 w-[620px] h-[280px] opacity-60"
              style={{
                background:
                  "radial-gradient(ellipse closest-side at 50% 60%, rgba(221,161,94,0.14) 0%, rgba(42,111,125,0.12) 55%, transparent 100%)",
              }}
            />
            <m.span
              style={{ x: watermarkX }}
              className="hidden xl:block absolute top-10 end-8 font-display font-bold uppercase rtl:normal-case tracking-[0.08em] rtl:tracking-normal text-[clamp(4.5rem,7vw,7.5rem)] leading-none text-white/[0.025] [-webkit-text-stroke:1px_rgba(221,161,94,0.08)]"
            >
              {t("pageHero.homeWatermarkProcess")}
            </m.span>
          </div>

          <div className="shell-container relative z-10">
            {/* Editorial Section Header + Disclaimer + Phase Jumpers & Skip Button */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6 sm:mb-8">
              <div className="max-w-2xl space-y-2.5">
                <EditorialRuleReveal>
                  <span className="text-[#98A8B3] font-bold">{"// 03"}</span>
                  <span className="text-white/20">|</span>
                  <span>{t("workflow.badge")}</span>
                </EditorialRuleReveal>

                <EditorialHeadingReveal>
                  <h2 className="font-display text-3xl sm:text-4xl xl:text-[2.65rem] 2xl:text-5xl font-bold text-white tracking-tight leading-[1.12] rtl:leading-[1.24] text-balance">
                    {t("workflow.title")}{" "}
                    <span className="italic font-semibold text-[#DDA15E] rtl:not-italic">
                      {t("workflow.titleAccent")}
                    </span>
                  </h2>
                </EditorialHeadingReveal>

                <p className="text-xs sm:text-sm text-gray-300 opacity-70 font-light leading-relaxed max-w-xl">
                  {t("workflow.disclaimer")}
                </p>
              </div>

              {/* Phase Jump Controls + Primary Discovery CTA */}
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <div
                  dir="ltr"
                  className="inline-flex items-center gap-1 p-1 rounded-full bg-[#090D10] border border-white/10"
                >
                  {steps.map((s, idx) => {
                    const isUnlocked = !runwayActive || idx <= activeStep;
                    const isCurrent = idx === activeStep;
                    return (
                      <button
                        key={s.step}
                        type="button"
                        onClick={() => handleJumpToStep(idx)}
                        className={`min-h-[44px] lg:min-h-[34px] px-3 py-1.5 rounded-full font-mono text-[11px] font-bold cursor-pointer ${
                          isCurrent
                            ? "bg-[#152129] text-[#E9B97E] border border-[#DDA15E]/50"
                            : isUnlocked
                            ? "text-gray-200 hover:text-white border border-transparent"
                            : "text-[#98A8B3] hover:text-white border border-transparent"
                        }`}
                      >
                        {s.step}
                      </button>
                    );
                  })}
                </div>

                <Link
                  href="/contact"
                  className="relative overflow-hidden inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#DDA15E] hover:bg-[#E9B97E] text-[#090D10] font-mono text-xs font-bold transition-colors shadow-lg shadow-[#DDA15E]/20 group"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -start-10 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent translate-x-[-140%] group-hover:translate-x-[420%] rtl:translate-x-[140%] rtl:group-hover:translate-x-[-420%] transition-transform duration-700 ease-out"
                  />
                  <span className="relative z-10">{t("workflow.startPhaseCta")}</span>
                  <ArrowUpRight className="relative z-10 w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
                </Link>
              </div>
            </div>

            {/* HORIZONTAL CONNECTED TRACK */}
            <SectionStageEntrance delay={0.08}>
            <div
              ref={viewportRef}
              className={`relative overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 ${
                runwayActive
                  ? hasHorizontalOverflow
                    ? "lg:overflow-hidden lg:snap-none"
                    : "lg:overflow-visible lg:snap-none"
                  : ""
              }`}
            >
              <m.div
                ref={trackRef}
                style={{ x: smoothTrackX }}
                className="relative flex items-stretch gap-5 sm:gap-6 w-max pe-4"
              >
                {/* Static Unlit Horizon Rail Across All Cards */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[7px] inset-x-0 h-[1.5px] bg-white/[0.08]"
                />

                {/* Active Lit Champagne Gold -> Petrol Teal Connecting Beam */}
                <m.span
                  aria-hidden="true"
                  animate={{ scaleX: runwayActive ? beamProgress : 1 }}
                  transition={{ duration: 0.45, ease: LUXURY_EASE }}
                  className="pointer-events-none absolute top-[7px] inset-x-0 h-[2px] origin-left rtl:origin-right bg-gradient-to-r from-[#2A6F7D] via-[#DDA15E] to-[#E9B97E] shadow-[0_0_12px_rgba(221,161,94,0.45)]"
                />

                {steps.map((item, idx) => (
                  <HorizontalSlabCard
                    key={item.step}
                    item={item}
                    index={idx}
                    isRevealed={!runwayActive || idx <= activeStep}
                    isCurrent={idx === activeStep}
                    isAr={isAr}
                    outputPrefix={t("workflow.outputPrefix")}
                    onSelect={() => handleJumpToStep(idx)}
                  />
                ))}
              </m.div>
            </div>
            </SectionStageEntrance>

            {/* Bottom Progress Status & Skip-to-Reviews Control */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-[11px] text-[#98A8B3]">
                {t("workflow.scrollCue")}
              </span>

              <div className="flex items-center gap-4">
                <span
                  dir="ltr"
                  className="font-mono text-xs font-bold text-[#DDA15E] tabular-nums"
                >
                  0{activeStep + 1} / 0{steps.length}
                </span>

                <button
                  type="button"
                  onClick={handleSkipToReviews}
                  className="inline-flex items-center gap-1.5 min-h-[44px] lg:min-h-[34px] px-3.5 py-1.5 rounded-full bg-[#090D10] hover:bg-[#152129] border border-white/10 hover:border-[#DDA15E]/45 font-mono text-[10.5px] font-semibold text-gray-300 hover:text-[#E9B97E] transition-colors cursor-pointer"
                >
                  <span>{t("workflow.skipToReviews")}</span>
                  <ArrowDown className="w-3 h-3 text-[#DDA15E]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
