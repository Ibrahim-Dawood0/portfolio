"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  m,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";
import { useStickyRunwayEnabled } from "@/core/responsive/useViewport";
import { SolutionChapterData } from "@/features/home/sections/SolutionStagePreview";
import { SolutionEditorialChapter } from "@/features/home/sections/SolutionEditorialChapter";
import {
  EditorialHeadingReveal,
  EditorialRuleReveal,
  LUXURY_EASE,
  SectionStageEntrance,
  VisualStageReveal,
} from "@/components/motion/SectionChoreography";

/**
 * Scroll-Driven Fixed-Stage 4-Step Product Ladder (`#capabilities`):
 * `01` Mobile Apps -> `02` Desktop & POS -> `03` Web & Dashboards -> `04` Connected Ecosystem.
 * - Desktop (`lg+`): Pinned Start column holds Section Header, 4-step Index Rail, Prev/Next,
 *   and Projects CTA; End column renders each chapter in one stationary focal frame.
 * - Mobile / Tablet (`< lg`): Clean vertical expandable accordion across all 4 solutions.
 */
export const ServicesCapabilitiesSection = () => {
  const { t, locale } = useTranslation();
  const isAr = locale === "ar";
  const useRunway = useStickyRunwayEnabled();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isRtl = isAr;
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number>(0);
  const scrollTrackRef = useRef<HTMLDivElement | null>(null);

  const chapters: SolutionChapterData[] = [
    {
      id: "mobile",
      anchorId: "solution-01",
      contactScope: "mobile",
      step: "01",
      tabLabel: t("services.s1Tab"),
      badge: t("services.s1Badge"),
      title: t("services.s1Title"),
      promise: t("services.s1Promise"),
      techIntro: t("services.s1TechIntro"),
      techGroups: [
        {
          label: isAr ? "المنصات" : "Platforms",
          items: ["Flutter", "iOS & Android", isAr ? "يعمل بدون نت" : "Offline-First"],
        },
      ],
      standards: [
        { num: "01", title: t("services.s1W1Title"), desc: t("services.s1W1Desc") },
        { num: "02", title: t("services.s1W2Title"), desc: t("services.s1W2Desc") },
        { num: "03", title: t("services.s1W3Title"), desc: t("services.s1W3Desc") },
      ],
      proofs: [
        {
          projectId: "noorak",
          name: t("services.s1P1Name"),
          note: t("services.s1P1Note"),
          liveUrl: "https://noorak.vercel.app/",
        },
        {
          projectId: "studysync",
          name: t("services.s1P2Name"),
          note: t("services.s1P2Note"),
        },
      ],
    },
    {
      id: "desktop",
      anchorId: "solution-02",
      contactScope: "desktop",
      step: "02",
      tabLabel: t("services.s2Tab"),
      badge: t("services.s2Badge"),
      title: t("services.s2Title"),
      promise: t("services.s2Promise"),
      techIntro: t("services.s2TechIntro"),
      techGroups: [
        {
          label: isAr ? "الأنظمة" : "Systems",
          items: ["Windows & macOS", "SQLite Offline", isAr ? "دعم الطابعات" : "Receipt & POS"],
        },
      ],
      standards: [
        { num: "01", title: t("services.s2W1Title"), desc: t("services.s2W1Desc") },
        { num: "02", title: t("services.s2W2Title"), desc: t("services.s2W2Desc") },
        { num: "03", title: t("services.s2W3Title"), desc: t("services.s2W3Desc") },
      ],
      proofs: [
        {
          projectId: "mot7km",
          name: t("services.s2P1Name"),
          note: t("services.s2P1Note"),
        },
        {
          projectId: "noorak",
          name: t("services.s2P2Name"),
          note: t("services.s2P2Note"),
        },
      ],
    },
    {
      id: "web",
      anchorId: "solution-03",
      contactScope: "backend",
      step: "03",
      tabLabel: t("services.s3Tab"),
      badge: t("services.s3Badge"),
      title: t("services.s3Title"),
      promise: t("services.s3Promise"),
      techIntro: t("services.s3TechIntro"),
      techGroups: [
        {
          label: isAr ? "الويب" : "Web & CMS",
          items: ["Next.js 16", "Supabase CMS", "Google SEO"],
        },
      ],
      standards: [
        { num: "01", title: t("services.s3W1Title"), desc: t("services.s3W1Desc") },
        { num: "02", title: t("services.s3W2Title"), desc: t("services.s3W2Desc") },
        { num: "03", title: t("services.s3W3Title"), desc: t("services.s3W3Desc") },
      ],
      proofs: [
        {
          projectId: "noorak",
          name: t("services.s3P1Name"),
          note: t("services.s3P1Note"),
          liveUrl: "https://noorak.vercel.app/",
        },
        {
          projectId: "client-portfolio-admin",
          name: t("services.s3P2Name"),
          note: t("services.s3P2Note"),
        },
      ],
    },
    {
      id: "ecosystem",
      anchorId: "solution-04",
      contactScope: "backend",
      step: "04",
      tabLabel: t("services.s4Tab"),
      badge: t("services.s4Badge"),
      title: t("services.s4Title"),
      promise: t("services.s4Promise"),
      techIntro: t("services.s4TechIntro"),
      techGroups: [
        {
          label: isAr ? "التكامل" : "Connected Stack",
          items: [".NET / NestJS", "SignalR Live", isAr ? "صلاحيات الفروع" : "Branch RBAC"],
        },
      ],
      standards: [
        { num: "01", title: t("services.s4W1Title"), desc: t("services.s4W1Desc") },
        { num: "02", title: t("services.s4W2Title"), desc: t("services.s4W2Desc") },
        { num: "03", title: t("services.s4W3Title"), desc: t("services.s4W3Desc") },
      ],
      proofs: [
        {
          projectId: "mot7km",
          name: t("services.s4P1Name"),
          note: t("services.s4P1Note"),
        },
        {
          projectId: "donors-management",
          name: t("services.s4P2Name"),
          note: t("services.s4P2Note"),
        },
      ],
    },
  ];

  const total = chapters.length;
  const activeChapter = chapters[activeIndex] ?? chapters[0];

  const { scrollYProgress } = useScroll({
    target: scrollTrackRef,
    offset: ["start start", "end end"],
  });

  const progressScale = useTransform(scrollYProgress, [0, 1], [0.08, 1]);
  const watermarkX = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion || !useRunway ? [0, 0] : isRtl ? [-36, 36] : [36, -36]
  );
  const haloRotate = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion || !useRunway ? [0, 0] : [-10, 14]
  );

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!useRunway) return;
    const nextIdx =
      latest < 0.25 ? 0 : latest < 0.52 ? 1 : latest < 0.78 ? 2 : 3;
    if (nextIdx !== activeIndex) {
      setDirection(nextIdx > activeIndex ? 1 : -1);
      setActiveIndex(nextIdx);
    }
  });

  const selectChapterAt = (idx: number) => {
    if (idx !== activeIndex) {
      setDirection(idx > activeIndex ? 1 : -1);
      setActiveIndex(idx);
    }
    const track = scrollTrackRef.current;
    if (useRunway && track) {
      const rect = track.getBoundingClientRect();
      const trackTop = rect.top + window.scrollY;
      const scrollable = track.offsetHeight - window.innerHeight;
      if (scrollable > 0) {
        const snapRatios = [0.1, 0.38, 0.65, 0.9];
        const targetRatio = snapRatios[idx] ?? 0;
        window.scrollTo({
          top: trackTop + targetRatio * scrollable,
          behavior: "smooth",
        });
      }
    }
  };

  const handlePrev = () => {
    selectChapterAt((activeIndex - 1 + total) % total);
  };

  const handleNext = () => {
    selectChapterAt((activeIndex + 1) % total);
  };

  const handleSkipToProjects = () => {
    const target = document.getElementById("projects");
    if (target) {
      const y = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const sharedLabels = {
    beat1Label: t("services.beat1Label"),
    beat2Label: t("services.beat2Label"),
    beat3Label: t("services.beat3Label"),
    viewCaseLink: t("services.viewCaseLink"),
    openLiveLink: t("services.openLiveLink"),
    discussSolution: t("services.discussSolution"),
  };

  const prevLabel = isAr ? "الحل السابق" : "Previous solution";
  const nextLabel = isAr ? "الحل التالي" : "Next solution";

  return (
    <section
      id="capabilities"
      className="relative bg-[#0C1319]/75 border-y border-white/[0.06]"
    >
      {/* Desktop Sticky 4/8 Runway gated by height, pointer, and reduced-motion */}
      <div
        ref={scrollTrackRef}
        className={`relative py-14 sm:py-16 ${
          useRunway ? "lg:py-0 lg:h-[235vh]" : "lg:py-20"
        }`}
      >
        <div
          className={
            useRunway
              ? "lg:sticky lg:top-20 lg:min-h-[calc(100svh-5rem)] lg:py-6 flex flex-col justify-center overflow-hidden"
              : "relative flex flex-col justify-center overflow-hidden"
          }
        >
          {/* Ambient 3D Studio Backdrop: Orbital Dial, Dynamic Gold/Petrol Key-Light & Drifting Watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
          >
            <m.div
              style={{ rotate: haloRotate }}
              className="hidden lg:block absolute -end-24 top-1/2 -translate-y-1/2 w-[560px] xl:w-[680px] aspect-square rounded-full border border-white/[0.03]"
            >
              <div className="w-[82%] h-[82%] m-[9%] rounded-full border border-dashed border-[#DDA15E]/[0.06]" />
            </m.div>

            <div
              className="hidden lg:block absolute end-[8%] top-1/2 -translate-y-1/2 w-[540px] h-[440px] rounded-full transition-opacity duration-500"
              style={{
                background:
                  activeIndex % 2 === 0
                    ? "radial-gradient(ellipse closest-side at 50% 50%, rgba(42,111,125,0.22) 0%, rgba(221,161,94,0.10) 52%, transparent 100%)"
                    : "radial-gradient(ellipse closest-side at 50% 50%, rgba(221,161,94,0.18) 0%, rgba(42,111,125,0.12) 52%, transparent 100%)",
              }}
            />

            <m.span
              style={{ x: watermarkX }}
              className="hidden xl:block absolute top-10 end-8 font-display font-bold uppercase rtl:normal-case tracking-[0.08em] rtl:tracking-normal text-[clamp(4.5rem,7vw,7.5rem)] leading-none text-white/[0.025] [-webkit-text-stroke:1px_rgba(221,161,94,0.09)]"
            >
              {t("pageHero.homeWatermarkSolutions")}
            </m.span>
          </div>

          <div className="shell-container relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 xl:gap-10 items-start lg:items-center">
              {/* START COLUMN (4 cols): Fixed Section Header, 4-Step Index & Stepper */}
              <div className="lg:col-span-4 space-y-4">
                <div className="space-y-2.5">
                  <EditorialRuleReveal>
                    <span className="text-[#98A8B3] font-bold">{"// 01"}</span>
                    <span className="text-white/20">|</span>
                    <span>{t("services.badge")}</span>
                  </EditorialRuleReveal>

                  <EditorialHeadingReveal>
                    <h2 className="font-display text-2xl sm:text-3xl xl:text-[2.1rem] min-[2000px]:text-4xl font-bold text-white tracking-tight leading-[1.12] rtl:leading-[1.26] text-balance">
                      {t("services.title")}{" "}
                      <span className="italic font-semibold text-[#DDA15E] rtl:not-italic">
                        {t("services.titleAccent")}
                      </span>
                    </h2>
                  </EditorialHeadingReveal>

                  <p className="text-xs sm:text-[13px] text-gray-300 font-light leading-relaxed max-w-sm">
                    {t("services.subtitle")}
                  </p>
                </div>

                {/* Desktop Architectural 4-Solution Ladder Rail */}
                <SectionStageEntrance delay={0.08}>
                <div
                  className="hidden lg:block border-y border-white/[0.08] divide-y divide-white/[0.06]"
                  role="tablist"
                  aria-label={isAr ? "قائمة الحلول" : "Solutions list"}
                >
                  {chapters.map((ch, idx) => {
                    const isSelected = idx === activeIndex;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => selectChapterAt(idx)}
                        className={`relative w-full py-2.5 px-2.5 flex items-center justify-between gap-3 text-start transition-colors cursor-pointer group ${
                          isSelected ? "bg-white/[0.03]" : "hover:bg-white/[0.02]"
                        }`}
                      >
                        {isSelected && (
                          <m.span
                            layoutId="activeSolutionRail"
                            transition={{ type: "spring", stiffness: 320, damping: 30 }}
                            className="absolute inset-y-2 start-0 w-[2.5px] rounded-full bg-[#DDA15E]"
                          />
                        )}

                        <div className="flex items-center gap-3 min-w-0 ps-1.5">
                          <span
                            dir="ltr"
                            className={`font-mono text-xs font-bold tabular-nums transition-colors ${
                              isSelected ? "text-[#DDA15E]" : "text-[#98A8B3]"
                            }`}
                          >
                            {ch.step}
                          </span>
                          <div className="min-w-0">
                            <span
                              className={`block text-xs xl:text-[13px] font-semibold truncate transition-colors ${
                                isSelected
                                  ? "text-white"
                                  : "text-gray-300 group-hover:text-white"
                              }`}
                            >
                              {ch.tabLabel}
                            </span>
                            <span className="block text-[10.5px] text-gray-400 truncate font-light">
                              {ch.badge}
                            </span>
                          </div>
                        </div>

                        <ChevronRight
                          className={`w-3.5 h-3.5 shrink-0 transition-transform rtl:rotate-180 ${
                            isSelected
                              ? "text-[#DDA15E] translate-x-0.5 rtl:-translate-x-0.5"
                              : "text-gray-500 group-hover:text-gray-300"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
                </SectionStageEntrance>

                {/* Controls Row: Prev / 01 / 04 / Next + See Real Projects Jump */}
                <div className="hidden lg:flex flex-wrap items-center justify-between gap-3 pt-0.5">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label={prevLabel}
                      className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center p-1.5 rounded-full bg-[#090D10] border border-white/10 hover:border-[#DDA15E]/50 text-gray-300 hover:text-[#E9B97E] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                    </button>
                    <span
                      dir="ltr"
                      className="font-mono text-xs text-[#98A8B3] px-1.5 tabular-nums"
                    >
                      {activeChapter.step} / 0{total}
                    </span>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label={nextLabel}
                      className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center p-1.5 rounded-full bg-[#090D10] border border-white/10 hover:border-[#DDA15E]/50 text-gray-300 hover:text-[#E9B97E] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleSkipToProjects}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-[38px] rounded-full border border-white/10 hover:border-[#DDA15E]/45 bg-[#090D10] text-gray-300 hover:text-[#E9B97E] font-mono text-[11px] font-semibold transition-colors cursor-pointer"
                  >
                    <span>{t("services.exploreCaseStudies")}</span>
                    <ArrowDown className="w-3.5 h-3.5 text-[#DDA15E]" />
                  </button>
                </div>

                {/* Desktop Thin Scroll Reading Progress (shown only while scroll runway is active) */}
                {useRunway && (
                  <div className="hidden lg:flex items-center gap-2.5 font-mono text-[10.5px] text-[#98A8B3]">
                    <div className="w-20 h-[2px] rounded-full bg-white/10 overflow-hidden">
                      <m.div
                        style={{ scaleX: progressScale }}
                        className="h-full w-full origin-left rtl:origin-right bg-gradient-to-r from-[#2A6F7D] to-[#DDA15E]"
                      />
                    </div>
                    <span>
                      {isAr ? "مرّر للتبديل بين الحلول" : "Scroll to step through solutions"}
                    </span>
                  </div>
                )}
              </div>

              {/* END COLUMN (8 cols): Consistent Non-Alternating Active Stage (Desktop lg+) */}
              <div className="hidden lg:block lg:col-span-8 lg:border-s lg:border-white/[0.08] lg:ps-8 xl:ps-10">
                <VisualStageReveal delay={0.1}>
                  <AnimatePresence mode="wait">
                    <SolutionEditorialChapter
                      key={activeChapter.id}
                      chapter={activeChapter}
                      direction={direction}
                      labels={sharedLabels}
                    />
                  </AnimatePresence>
                </VisualStageReveal>
              </div>
            </div>

            {/* MOBILE & TABLET (< lg): Vertical Expandable 4-Solution Accordion */}
            <div className="lg:hidden mt-6 space-y-3">
              {chapters.map((ch, idx) => {
                const isOpen = mobileOpenIndex === idx;
                return (
                  <div
                    key={ch.id}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? "border-[#DDA15E]/45 bg-[#0A1015]/90"
                        : "border-white/[0.08] bg-[#0A1015]/50"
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
                          className={`font-mono text-xs font-bold tabular-nums ${
                            isOpen ? "text-[#DDA15E]" : "text-[#98A8B3]"
                          }`}
                        >
                          {ch.step}
                        </span>
                        <div className="min-w-0">
                          <span className="block text-sm font-semibold text-white truncate">
                            {ch.tabLabel}
                          </span>
                          <span className="block text-[11px] text-gray-400 truncate">
                            {ch.badge}
                          </span>
                        </div>
                      </div>

                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-[#DDA15E] transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <m.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.2, ease: LUXURY_EASE }}
                          className="px-4 pb-5 pt-2 border-t border-white/[0.06]"
                        >
                          <SolutionEditorialChapter
                            chapter={ch}
                            labels={sharedLabels}
                          />
                        </m.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <div className="pt-2 flex justify-center">
                <button
                  type="button"
                  onClick={handleSkipToProjects}
                  className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-full border border-white/10 hover:border-[#DDA15E]/45 bg-[#090D10] text-gray-300 hover:text-[#E9B97E] font-mono text-xs font-semibold transition-colors cursor-pointer"
                >
                  <span>{t("services.exploreCaseStudies")}</span>
                  <ArrowDown className="w-3.5 h-3.5 text-[#DDA15E]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
