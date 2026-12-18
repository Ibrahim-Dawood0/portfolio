"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";
import { useViewport } from "@/core/responsive/useViewport";
import { SolutionChapterData } from "@/features/home/sections/SolutionStagePreview";
import { SolutionEditorialChapter } from "@/features/home/sections/SolutionEditorialChapter";
import { EditorialHeadingReveal } from "@/components/motion/SectionChoreography";

/**
 * Scroll-Driven Alternating Solutions Showcase (`#capabilities`):
 * - Zero tabbar clutter: Desktop (`lg+`) pins 1 crisp viewport (`lg:h-[250vh]`) and flips
 *   between all 4 architectural chapters (`01` -> `02` -> `03` -> `04`) on scroll,
 *   alternating Start ⇄ End automatically (`01`/`03` vs `02`/`04`).
 * - Includes clean Prev/Next + minimal dot indicators + direct Jump CTA (`#projects`).
 */
export const ServicesCapabilitiesSection = () => {
  const { t, locale } = useTranslation();
  const isAr = locale === "ar";
  const { width, isHydrated } = useViewport();
  const isDesktop = isHydrated && width >= 1024;
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollTrackRef = useRef<HTMLDivElement | null>(null);

  const chapters: SolutionChapterData[] = [
    {
      id: "apps",
      anchorId: "solution-01",
      step: "01",
      tabLabel: t("services.s1Tab"),
      badge: t("services.s1Badge"),
      title: t("services.s1Title"),
      promise: t("services.s1Promise"),
      techIntro: t("services.s1TechIntro"),
      techGroups: [
        {
          label: isAr ? "الواجهات والأنظمة" : "UI & OS Targets",
          items: ["Flutter", "iOS", "Android", "Windows & macOS"],
        },
        {
          label: isAr ? "المزايا الأساسية" : "Core Features",
          items: isAr
            ? ["عمل بدون إنترنت", "تصميم عربي/إنجليزي", "تحديثات سريعة"]
            : ["Offline-First", "Arabic RTL / LTR", "Fast Updates"],
        },
      ],
      standards: [
        { num: "01", title: t("services.s1W1Title"), desc: t("services.s1W1Desc") },
        { num: "02", title: t("services.s1W2Title"), desc: t("services.s1W2Desc") },
        { num: "03", title: t("services.s1W3Title"), desc: t("services.s1W3Desc") },
      ],
      proofs: [
        {
          projectId: "mot7km",
          name: t("services.s1P1Name"),
          note: t("services.s1P1Note"),
        },
        {
          projectId: "noorak",
          name: t("services.s1P2Name"),
          note: t("services.s1P2Note"),
          liveUrl: "https://noorak.vercel.app/",
        },
      ],
    },
    {
      id: "web",
      anchorId: "solution-02",
      step: "02",
      tabLabel: t("services.s2Tab"),
      badge: t("services.s2Badge"),
      title: t("services.s2Title"),
      promise: t("services.s2Promise"),
      techIntro: t("services.s2TechIntro"),
      techGroups: [
        {
          label: isAr ? "التقنيات والمنصة" : "Platform & Stack",
          items: ["Next.js", "Supabase", "SEO & Google Speed"],
        },
        {
          label: isAr ? "التجربة والتحويل" : "UX & Admin",
          items: isAr
            ? ["لوحة تحكم سهلة", "عربي وإنجليزي RTL/LTR"]
            : ["Owner Admin Panel", "Bilingual AR / EN"],
        },
      ],
      standards: [
        { num: "01", title: t("services.s2W1Title"), desc: t("services.s2W1Desc") },
        { num: "02", title: t("services.s2W2Title"), desc: t("services.s2W2Desc") },
        { num: "03", title: t("services.s2W3Title"), desc: t("services.s2W3Desc") },
      ],
      proofs: [
        {
          projectId: "noorak",
          name: t("services.s2P1Name"),
          note: t("services.s2P1Note"),
          liveUrl: "https://noorak.vercel.app/",
        },
        {
          projectId: "client-portfolio-admin",
          name: isAr
            ? "بورتفوليو شخصي + لوحة تحكم Supabase"
            : "Personal Portfolio & Supabase Admin CMS",
          note: "",
        },
      ],
    },
    {
      id: "backend",
      anchorId: "solution-03",
      step: "03",
      tabLabel: t("services.s3Tab"),
      badge: t("services.s3Badge"),
      title: t("services.s3Title"),
      promise: t("services.s3Promise"),
      techIntro: t("services.s3TechIntro"),
      techGroups: [
        {
          label: isAr ? "الخوادم وقواعد البيانات" : "Cloud & Data",
          items: [".NET Core", "NestJS", "PostgreSQL", "Supabase"],
        },
        {
          label: isAr ? "الربط والأمان" : "Sync & Security",
          items: isAr
            ? ["مزامنة لحظية SignalR", "صلاحيات الفروع RBAC"]
            : ["Real-Time Sync", "Branch Permissions"],
        },
      ],
      standards: [
        { num: "01", title: t("services.s3W1Title"), desc: t("services.s3W1Desc") },
        { num: "02", title: t("services.s3W2Title"), desc: t("services.s3W2Desc") },
        { num: "03", title: t("services.s3W3Title"), desc: t("services.s3W3Desc") },
      ],
      proofs: [
        {
          projectId: "mot7km",
          name: t("services.s3P1Name"),
          note: t("services.s3P1Note"),
        },
        {
          projectId: "donors-management",
          name: t("services.s3P2Name"),
          note: t("services.s3P2Note"),
        },
      ],
    },
    {
      id: "ai",
      anchorId: "solution-04",
      step: "04",
      tabLabel: t("services.s4Tab"),
      badge: t("services.s4Badge"),
      title: t("services.s4Title"),
      promise: t("services.s4Promise"),
      techIntro: t("services.s4TechIntro"),
      techGroups: [
        {
          label: isAr ? "قدرات المساعد الذكي" : "Smart Capabilities",
          items: ["Python AI", "PDF & Docs Search", "Page Citations"],
        },
        {
          label: isAr ? "تجربة المستخدم" : "Experience",
          items: isAr
            ? ["ردود فورية", "عربي وإنجليزي", "سيرفر اقتصادي"]
            : ["Instant Streaming", "Bilingual AR / EN", "Low Server Cost"],
        },
      ],
      standards: [
        { num: "01", title: t("services.s4W1Title"), desc: t("services.s4W1Desc") },
        { num: "02", title: t("services.s4W2Title"), desc: t("services.s4W2Desc") },
        { num: "03", title: t("services.s4W3Title"), desc: t("services.s4W3Desc") },
      ],
      proofs: [
        {
          projectId: "studysync",
          name: t("services.s4P1Name"),
          note: t("services.s4P1Note"),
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

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!isDesktop) return;
    const nextIdx = Math.min(total - 1, Math.max(0, Math.floor(latest * total)));
    if (nextIdx !== activeIndex) {
      setActiveIndex(nextIdx);
    }
  });

  const selectChapterAt = (idx: number) => {
    setActiveIndex(idx);
    const track = scrollTrackRef.current;
    if (isDesktop && track) {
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

  return (
    <section
      id="capabilities"
      className="relative bg-[#0C1319]/75 border-y border-white/[0.06]"
    >
      {/* Desktop Sticky Scroll Runway flipping 01 -> 04 smoothly without clipping */}
      <div
        ref={scrollTrackRef}
        className="relative py-10 sm:py-12 lg:py-0 lg:h-[215vh]"
      >
        <div className="lg:sticky lg:top-14 lg:h-[calc(100svh-3.5rem)] lg:py-4 flex flex-col justify-center">
          <div className="shell-container">
            {/* Minimalist Editorial Section Header (Zero Tabbar Clutter) */}
            <div className="pb-3.5 sm:pb-4 border-b border-white/[0.08] flex flex-col lg:flex-row lg:items-end justify-between gap-3">
              <div className="space-y-1.5 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DDA15E]/10 border border-[#DDA15E]/20 text-[#DDA15E] text-[11px] font-mono font-semibold uppercase rtl:normal-case tracking-[0.18em] rtl:tracking-normal">
                  <span className="text-[#98A8B3] font-mono font-bold">{"// 01"}</span>
                  <span className="text-white/20">|</span>
                  <span>{t("services.badge")}</span>
                </div>

                <EditorialHeadingReveal>
                  <h2 className="font-display text-2xl sm:text-3xl xl:text-[2.2rem] min-[2000px]:text-5xl font-bold text-white tracking-tight leading-[1.12] rtl:leading-[1.24] text-balance">
                    {t("services.title")}{" "}
                    <span className="italic font-semibold text-[#DDA15E] rtl:not-italic">
                      {t("services.titleAccent")}
                    </span>
                  </h2>
                </EditorialHeadingReveal>
              </div>

              <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto shrink-0">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous solution"
                    className="p-2 rounded-full bg-[#090D10] border border-white/10 hover:border-[#DDA15E]/50 text-gray-300 hover:text-[#E9B97E] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                  </button>
                  <span
                    dir="ltr"
                    className="font-mono text-xs text-[#98A8B3] px-1 tabular-nums"
                  >
                    {activeChapter.step} / 0{total}
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next solution"
                    className="p-2 rounded-full bg-[#090D10] border border-white/10 hover:border-[#DDA15E]/50 text-gray-300 hover:text-[#E9B97E] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleSkipToProjects}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/10 hover:border-[#DDA15E]/45 bg-[#090D10] text-gray-300 hover:text-[#E9B97E] font-mono text-xs font-semibold transition-colors cursor-pointer"
                >
                  <span>{t("services.exploreCaseStudies")}</span>
                  <ArrowDown className="w-3.5 h-3.5 text-[#DDA15E]" />
                </button>
              </div>
            </div>

            {/* Single Crisp Alternating Solution View (`isReversed` swaps Mockup side on 02 / 04) */}
            <AnimatePresence mode="wait">
              <SolutionEditorialChapter
                key={activeChapter.id}
                chapter={activeChapter}
                isReversed={activeIndex % 2 === 1}
                labels={sharedLabels}
              />
            </AnimatePresence>

            {/* Bottom Scroll Progress Hairline & Minimal Dots */}
            <div className="mt-4 pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4">
              <div className="hidden lg:flex items-center gap-2.5 font-mono text-[10.5px] text-[#98A8B3]">
                <div className="w-16 h-[2px] rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    style={{ scaleX: progressScale }}
                    className="h-full w-full origin-left rtl:origin-right bg-gradient-to-r from-[#2A6F7D] to-[#DDA15E]"
                  />
                </div>
                <span>
                  {isAr ? "مرّر للتبديل بين الحلول" : "Scroll to flip solutions"}
                </span>
              </div>

              <div
                className="flex items-center gap-0.5 mx-auto lg:mx-0"
                role="tablist"
                aria-label="Solution slides"
              >
                {chapters.map((ch, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-label={ch.title}
                      onClick={() => selectChapterAt(idx)}
                      className="min-w-[24px] min-h-[24px] inline-flex items-center justify-center p-1 cursor-pointer group"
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

              <span className="font-mono text-[11px] text-[#E9B97E] hidden sm:inline">
                {activeChapter.step} · {activeChapter.tabLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
