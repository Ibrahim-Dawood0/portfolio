"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  m,
  MotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { ProjectModel } from "@/data/portfolioData";
import { ProjectQuickModal } from "@/components/shared/ProjectQuickModal";
import { useTranslation } from "@/context/LanguageContext";
import { useCmsData } from "@/context/CmsDataContext";
import { useStickyRunwayEnabled } from "@/core/responsive/useViewport";
import {
  EditorialHeadingReveal,
  EditorialRuleReveal,
  LUXURY_EASE,
  VisualStageReveal,
} from "@/components/motion/SectionChoreography";
import { FolderProjectCard } from "./FolderProjectCard";

const HYSTERESIS = 0.04;

function makeDirectionalSlideVariants(distance: number) {
  return {
    enter: (custom: { dir: number; reduced: boolean }) =>
      custom.reduced
        ? { opacity: 0 }
        : { opacity: 0, y: custom.dir >= 0 ? distance : -distance },
    center: { opacity: 1, y: 0 },
    exit: (custom: { dir: number; reduced: boolean }) =>
      custom.reduced
        ? { opacity: 0 }
        : { opacity: 0, y: custom.dir >= 0 ? -distance : distance },
  };
}

const ghostLabelVariants = makeDirectionalSlideVariants(7);
const counterRollVariants = makeDirectionalSlideVariants(10);

function SegmentFill({
  progress,
  start,
  end,
}: {
  progress: MotionValue<number>;
  start: number;
  end: number;
}) {
  const scaleX = useTransform(progress, [start, end], [0, 1], { clamp: true });
  return (
    <span className="h-[3px] flex-1 rounded-full bg-white/10 overflow-hidden">
      <m.span
        style={{ scaleX }}
        className="block h-full w-full origin-left rtl:origin-right bg-gradient-to-r from-[#2A6F7D] to-[#DDA15E]"
      />
    </span>
  );
}

/**
 * Scroll-Driven Selected Projects Showcase (`#projects`):
 * - Displays the 4 selected flagship projects (`Noorak`, `StudySync`, `Mot7km`, `Client Portfolio + Supabase CMS`).
 * - Desktop (`lg+`) pins a lightweight 1-viewport Architectural Folder-Tab Deck (`lg:h-[225vh]`)
 *   that flips smoothly through all 4 folders as the user scrolls, while staying clickable via
 *   stacked ghost tabs, pagination dots, and Prev/Next controls.
 * - Includes an explicit 1-click Skip CTA (`Next Section ↓`) to jump directly to `#process`.
 */
export const FeaturedProjectsSection = () => {
  const { t, locale } = useTranslation();
  const { projects } = useCmsData();
  const isAr = locale === "ar";
  const useRunway = useStickyRunwayEnabled();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [[activeIndex, direction], setCardState] = useState<[number, number]>([0, 1]);
  const motionCustom = { dir: direction, reduced: prefersReducedMotion };
  const [activeProject, setActiveProject] = useState<ProjectModel | null>(null);
  const scrollTrackRef = useRef<HTMLDivElement | null>(null);

  const selectedProjects = useMemo(() => {
    const featured = projects.filter((p) => p.isFeatured).slice(0, 4);
    return featured.length > 0 ? featured : projects.slice(0, 4);
  }, [projects]);
  const total = selectedProjects.length;
  const current = selectedProjects[activeIndex] ?? selectedProjects[0];
  const nextOne = selectedProjects[(activeIndex + 1) % total];
  const nextTwo = selectedProjects[(activeIndex + 2) % total];

  const { scrollYProgress } = useScroll({
    target: scrollTrackRef,
    offset: ["start start", "end end"],
  });

  const segStart = activeIndex / Math.max(1, total);
  const segEnd = (activeIndex + 1) / Math.max(1, total);
  const mediaParallaxY = useTransform(
    scrollYProgress,
    [segStart, segEnd],
    prefersReducedMotion || !useRunway ? [0, 0] : [10, -10]
  );
  const watermarkX = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion || !useRunway ? [0, 0] : isAr ? [-42, 42] : [42, -42]
  );
  const haloRotate = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion || !useRunway ? [0, 0] : [-12, 16]
  );

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!useRunway || total <= 1) return;
    const scaled = latest * total;
    let nextIdx = activeIndex;
    if (scaled >= activeIndex + 1 + HYSTERESIS) {
      nextIdx = Math.min(total - 1, Math.floor(scaled));
    } else if (scaled < activeIndex - HYSTERESIS) {
      nextIdx = Math.max(0, Math.floor(scaled));
    }
    if (nextIdx !== activeIndex) {
      setCardState([nextIdx, nextIdx > activeIndex ? 1 : -1]);
    }
  });

  const selectProjectAt = (idx: number, explicitDir?: number) => {
    const nextDir = explicitDir ?? (idx >= activeIndex ? 1 : -1);
    setCardState([idx, nextDir]);
    const track = scrollTrackRef.current;
    if (useRunway && track) {
      const rect = track.getBoundingClientRect();
      const trackTop = rect.top + window.scrollY;
      const scrollable = track.offsetHeight - window.innerHeight;
      if (scrollable > 0) {
        const targetRatio = (idx + 0.14) / total;
        window.scrollTo({
          top: trackTop + targetRatio * scrollable,
          behavior: "smooth",
        });
      }
    }
  };

  const handlePrev = () => {
    selectProjectAt((activeIndex - 1 + total) % total, -1);
  };

  const handleNext = () => {
    selectProjectAt((activeIndex + 1) % total, 1);
  };

  const handleSkipToNextSection = () => {
    const nextSection = document.getElementById("process");
    if (nextSection) {
      const y = nextSection.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const cardLabels = {
    viewCaseStudy: t("featuredProjects.viewCaseStudy"),
    quickPreview: t("featuredProjects.quickPreview"),
    liveSite: t("featuredProjects.liveSite"),
  };

  const getShortTitle = (p: ProjectModel) => {
    const raw = isAr ? p.nameAr ?? p.name : p.name;
    return raw.split("—")[0].trim();
  };

  return (
    <section id="projects" className="relative">
      {/* Smooth Desktop Scroll Runway (240vh -> calm 4-folder switch gated by height/pointer/motion) */}
      <div
        ref={scrollTrackRef}
        className={`relative py-14 sm:py-16 ${
          useRunway ? "lg:py-0 lg:h-[240vh]" : "lg:py-20"
        }`}
      >
        <div
          className={
            useRunway
              ? "lg:sticky lg:top-20 lg:min-h-[calc(100svh-5rem)] lg:py-6 flex flex-col justify-center overflow-hidden"
              : "relative flex flex-col justify-center overflow-hidden"
          }
        >
          {/* Ambient 3D Studio Backdrop Behind Folder Deck (Zero CSS Blur Overhead) */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
          >
            <m.div
              style={{ rotate: haloRotate }}
              className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[620px] xl:w-[760px] aspect-square rounded-full border border-white/[0.035]"
            >
              <div className="w-[82%] h-[82%] m-[9%] rounded-full border border-dashed border-[#DDA15E]/[0.06]" />
            </m.div>

            <div
              className="hidden lg:block absolute left-1/2 -translate-x-1/2 bottom-0 w-[680px] h-[360px] transition-opacity duration-500"
              style={{
                background:
                  activeIndex % 2 === 0
                    ? "radial-gradient(ellipse closest-side at 50% 60%, rgba(42,111,125,0.22) 0%, rgba(221,161,94,0.10) 52%, transparent 100%)"
                    : "radial-gradient(ellipse closest-side at 50% 60%, rgba(221,161,94,0.20) 0%, rgba(42,111,125,0.12) 52%, transparent 100%)",
              }}
            />

            <m.span
              style={{ x: watermarkX }}
              className="hidden xl:block absolute top-14 start-8 font-display font-bold uppercase rtl:normal-case tracking-[0.08em] rtl:tracking-normal text-[clamp(4.5rem,7vw,7.5rem)] leading-none text-white/[0.025] [-webkit-text-stroke:1px_rgba(255,255,255,0.06)]"
            >
              {t("pageHero.homeWatermarkWork")}
            </m.span>
          </div>

          <div className="shell-container relative z-10">
            {/* Airy Header Row + Direct Next-Section Skip Button */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
              <div className="max-w-2xl space-y-2.5">
                <EditorialRuleReveal>
                  <span className="text-[#98A8B3] font-bold">{"// 02"}</span>
                  <span className="text-white/20">|</span>
                  <span>{t("featuredProjects.badge")}</span>
                </EditorialRuleReveal>

                <EditorialHeadingReveal>
                  <h2 className="font-display text-3xl sm:text-4xl xl:text-[2.65rem] 2xl:text-5xl font-bold text-white tracking-tight leading-[1.12] rtl:leading-[1.24] text-balance">
                    {t("featuredProjects.title")}{" "}
                    <span className="italic font-semibold text-[#DDA15E] rtl:not-italic">
                      {t("featuredProjects.titleAccent")}
                    </span>
                  </h2>
                </EditorialHeadingReveal>
              </div>

              <div className="flex flex-col items-start md:items-end gap-2.5 max-w-md md:text-end">
                <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                  {t("featuredProjects.subtitle")}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/work"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#E9B97E] hover:text-white transition-colors group"
                  >
                    <span className="border-b border-[#DDA15E]/40 group-hover:border-white pb-0.5">
                      {t("featuredProjects.viewAll")} ({projects.length})
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
                  </Link>

                  <span className="text-white/15" aria-hidden="true">
                    ·
                  </span>

                  <button
                    type="button"
                    onClick={handleSkipToNextSection}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10171D] hover:bg-[#152129] border border-white/12 hover:border-[#DDA15E]/45 font-mono text-[11px] font-semibold text-gray-300 hover:text-[#E9B97E] transition-colors cursor-pointer"
                  >
                    <span>{t("featuredProjects.skipSection")}</span>
                    <ArrowDown className="w-3 h-3 text-[#DDA15E]" />
                  </button>
                </div>
              </div>
            </div>

            {/* ARCHITECTURAL FOLDER-TAB DECK */}
            <VisualStageReveal delay={0.1} showSheen={false}>
            <div className="relative pt-14 sm:pt-16">
              {/* Backmost Ghost Folder Layer (Peek #2 — 32px unoccluded touch strip) */}
              {total > 2 && (
                <button
                  type="button"
                  onClick={() => selectProjectAt((activeIndex + 2) % total, 1)}
                  aria-label={`Open ${getShortTitle(nextTwo)}`}
                  className="group absolute top-0 left-1/2 -translate-x-1/2 w-[90%] sm:w-[91%] h-16 rounded-t-2xl bg-[#0A1015] border border-b-0 border-white/[0.08] hover:border-[#DDA15E]/40 px-5 pt-2 flex items-start justify-start cursor-pointer z-0 overflow-hidden transition-colors"
                >
                  <AnimatePresence mode="wait" initial={false} custom={motionCustom}>
                    <m.span
                      key={nextTwo.id}
                      custom={motionCustom}
                      variants={ghostLabelVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: prefersReducedMotion ? 0.1 : 0.2, ease: LUXURY_EASE }}
                      className="inline-flex items-center gap-2 font-mono text-[10.5px] text-gray-300 group-hover:text-white truncate"
                    >
                      <span dir="ltr" className="text-[#DDA15E] font-bold">
                        0{((activeIndex + 2) % total) + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{getShortTitle(nextTwo)}</span>
                    </m.span>
                  </AnimatePresence>
                </button>
              )}

              {/* Middle Ghost Folder Layer (Peek #1 — 32px unoccluded touch strip) */}
              {total > 1 && (
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={`Open ${getShortTitle(nextOne)}`}
                  className="group absolute top-7 sm:top-8 left-1/2 -translate-x-1/2 w-[95%] sm:w-[95.5%] h-14 rounded-t-2xl bg-[#0E151B] border border-b-0 border-[#DDA15E]/25 hover:border-[#DDA15E]/55 px-5 pt-2 flex items-start justify-start cursor-pointer z-[5] overflow-hidden transition-colors"
                >
                  <AnimatePresence mode="wait" initial={false} custom={motionCustom}>
                    <m.span
                      key={nextOne.id}
                      custom={motionCustom}
                      variants={ghostLabelVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: prefersReducedMotion ? 0.1 : 0.2, ease: LUXURY_EASE }}
                      className="inline-flex items-center gap-2 font-mono text-[10.5px] text-gray-200 group-hover:text-white truncate"
                    >
                      <span dir="ltr" className="text-[#DDA15E] font-bold">
                        0{((activeIndex + 1) % total) + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{getShortTitle(nextOne)}</span>
                    </m.span>
                  </AnimatePresence>
                </button>
              )}

              {/* Active Front Folder Card */}
              <AnimatePresence mode="wait" initial={false} custom={{ dir: direction, reduced: prefersReducedMotion }}>
                <FolderProjectCard
                  key={current.id}
                  project={current}
                  index={activeIndex}
                  isAr={isAr}
                  direction={direction}
                  mediaParallaxY={mediaParallaxY}
                  labels={cardLabels}
                  onQuickView={setActiveProject}
                />
              </AnimatePresence>
            </div>
            </VisualStageReveal>

            {/* Bottom Stepper, Scroll Progress Cue & Skip Action */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              {useRunway ? (
                <div className="hidden lg:flex items-center gap-3 font-mono text-[10.5px] text-[#98A8B3]">
                  <div
                    dir="ltr"
                    className="inline-flex items-center gap-1 tabular-nums text-[#E9B97E] font-bold"
                  >
                    <span className="relative inline-flex h-4 overflow-hidden align-middle">
                      <AnimatePresence mode="wait" initial={false} custom={motionCustom}>
                        <m.span
                          key={activeIndex}
                          custom={motionCustom}
                          variants={counterRollVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{
                            duration: prefersReducedMotion ? 0.12 : 0.22,
                            ease: LUXURY_EASE,
                          }}
                          className="inline-block"
                        >
                          0{activeIndex + 1}
                        </m.span>
                      </AnimatePresence>
                    </span>
                    <span className="text-gray-400">/</span>
                    <span className="text-gray-300">0{total}</span>
                  </div>
                  <div className="flex items-center gap-1 w-24" aria-hidden="true">
                    {selectedProjects.map((proj, idx) => (
                      <SegmentFill
                        key={proj.id}
                        progress={scrollYProgress}
                        start={idx / total}
                        end={(idx + 1) / total}
                      />
                    ))}
                  </div>
                  <span>{t("featuredProjects.scrollHint")}</span>
                </div>
              ) : (
                <div className="hidden lg:block" aria-hidden="true" />
              )}

              <div className="flex items-center gap-2.5 sm:gap-3 mx-auto lg:mx-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="min-w-[44px] min-h-[44px] lg:min-w-[38px] lg:min-h-[38px] inline-flex items-center justify-center rounded-full bg-[#10171D] border border-white/10 hover:border-[#DDA15E]/55 text-gray-300 hover:text-[#E9B97E] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                </button>

                <div
                  className="flex items-center gap-0.5"
                  role="tablist"
                  aria-label="Select featured project"
                >
                  {selectedProjects.map((proj, idx) => {
                    const isSelected = idx === activeIndex;
                    return (
                      <button
                        key={proj.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-label={getShortTitle(proj)}
                        onClick={() => selectProjectAt(idx)}
                        className="min-w-[32px] min-h-[32px] sm:min-w-[28px] sm:min-h-[28px] inline-flex items-center justify-center p-1 cursor-pointer group"
                      >
                        <span
                          className={`block h-1.5 rounded-full transition-transform duration-300 ${
                            isSelected
                              ? "w-7 bg-[#DDA15E]"
                              : "w-1.5 bg-white/25 group-hover:bg-white/55"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project"
                  className="min-w-[44px] min-h-[44px] lg:min-w-[38px] lg:min-h-[38px] inline-flex items-center justify-center rounded-full bg-[#10171D] border border-white/10 hover:border-[#DDA15E]/55 text-gray-300 hover:text-[#E9B97E] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleSkipToNextSection}
                className="inline-flex items-center gap-1.5 min-h-[44px] lg:min-h-[36px] px-3.5 py-1.5 rounded-full bg-[#10171D]/90 hover:bg-[#152129] border border-white/10 hover:border-[#DDA15E]/50 font-mono text-[10.5px] font-semibold text-gray-300 hover:text-[#E9B97E] transition-colors cursor-pointer mx-auto sm:mx-0"
              >
                <span>{t("featuredProjects.skipSection")}</span>
                <ArrowDown className="w-3 h-3 text-[#DDA15E]" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <ProjectQuickModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
};
