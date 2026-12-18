"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useInView,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Globe,
  Layers,
  Server,
  Sparkles,
} from "lucide-react";
import {
  SolutionChapterData,
  SolutionKind,
  SolutionStagePreview,
} from "./SolutionStagePreview";
import { EditorialFadeRise } from "@/components/motion/SectionChoreography";

const CHAPTER_ICONS: Record<SolutionKind, React.ElementType> = {
  apps: Layers,
  web: Globe,
  backend: Server,
  ai: Sparkles,
};

interface SolutionEditorialChapterProps {
  chapter: SolutionChapterData;
  isReversed?: boolean;
  labels: {
    beat1Short: string;
    beat2Short: string;
    beat3Short: string;
    beat1Label: string;
    beat2Label: string;
    beat3Label: string;
    viewCaseLink: string;
    openLiveLink: string;
    discussSolution: string;
  };
}

/**
 * Single alternating Right ⇄ Left Editorial Scrollytelling Chapter.
 * Pins the frameless Solution Header + Realistic Hardware Mockup on one side (`lg:sticky lg:top-24`),
 * while the opposite side scrolls through 3 Hairline Engineering Beats linked by a `useScroll` gold spine.
 */
export const SolutionEditorialChapter = ({
  chapter,
  isReversed = false,
  labels,
}: SolutionEditorialChapterProps) => {
  const Icon = CHAPTER_ICONS[chapter.id];

  const storyRef = useRef<HTMLDivElement | null>(null);
  const beat1Ref = useRef<HTMLDivElement | null>(null);
  const beat2Ref = useRef<HTMLDivElement | null>(null);
  const beat3Ref = useRef<HTMLDivElement | null>(null);

  const beat1InView = useInView(beat1Ref, { margin: "-35% 0px -40% 0px" });
  const beat2InView = useInView(beat2Ref, { margin: "-35% 0px -40% 0px" });
  const beat3InView = useInView(beat3Ref, { margin: "-35% 0px -30% 0px" });

  const [scrollBeat, setScrollBeat] = useState<0 | 1 | 2>(0);

  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ["start 75%", "end 62%"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next: 0 | 1 | 2 = latest >= 0.68 ? 2 : latest >= 0.34 ? 1 : 0;
    setScrollBeat((prev) => (prev === next ? prev : next));
  });

  const activeBeat: 0 | 1 | 2 = beat3InView
    ? 2
    : beat2InView
    ? 1
    : beat1InView
    ? 0
    : scrollBeat;

  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    restDelta: 0.001,
  });

  const scrollToBeat = (index: 0 | 1 | 2) => {
    const targetEl =
      index === 0
        ? beat1Ref.current
        : index === 1
        ? beat2Ref.current
        : beat3Ref.current;
    if (targetEl) {
      const yOffset = -110;
      const top =
        targetEl.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const beatPills: { idx: 0 | 1 | 2; label: string }[] = [
    { idx: 0, label: labels.beat1Short },
    { idx: 1, label: labels.beat2Short },
    { idx: 2, label: labels.beat3Short },
  ];

  return (
    <article
      id={chapter.anchorId}
      className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 2xl:gap-20 items-start py-14 sm:py-20 lg:py-24 border-b border-white/[0.07] last:border-b-0"
    >
      {/* STICKY ANCHOR SIDE: Oversized Numeral + Editorial Header + Frameless Hardware Mockup */}
      <div
        className={`lg:col-span-6 lg:sticky lg:top-20 space-y-3 min-[2000px]:space-y-5 order-1 ${
          isReversed ? "lg:order-2" : "lg:order-1"
        }`}
      >
        {/* Top Architectural Chapter Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-3">
            <span
              dir="ltr"
              className="font-display text-3xl sm:text-4xl min-[2000px]:text-[3.2rem] font-bold leading-none text-transparent bg-clip-text bg-gradient-to-b from-[#DDA15E] via-[#DDA15E]/45 to-white/10 select-none tabular-nums"
            >
              {chapter.step}
            </span>

            <span aria-hidden="true" className="h-7 w-px bg-white/10" />

            <div className="space-y-0.5">
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] sm:text-xs text-[#DDA15E] font-semibold uppercase rtl:normal-case tracking-wider rtl:tracking-normal">
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{chapter.badge}</span>
              </div>
              <p className="font-mono text-[10.5px] text-[#98A8B3]">
                {chapter.tabLabel}
              </p>
            </div>
          </div>

          {/* Live 3-Beat Scroll Indicator (Desktop Sticky Feedback) */}
          <div className="hidden sm:inline-flex items-center gap-1 p-0.5 rounded-full bg-[#10171D]/75 border border-white/[0.08]">
            {beatPills.map((bp) => {
              const isCurrent = activeBeat === bp.idx;
              return (
                <button
                  key={bp.idx}
                  type="button"
                  onClick={() => scrollToBeat(bp.idx)}
                  className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] transition-all cursor-pointer ${
                    isCurrent
                      ? "bg-[#090D10] text-[#E9B97E] font-bold border border-[#DDA15E]/45"
                      : "text-gray-400 hover:text-gray-200 border border-transparent"
                  }`}
                >
                  {bp.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Display Headline & Crisp 1-Sentence Client Promise */}
        <div className="space-y-1.5 min-[2000px]:space-y-2.5">
          <h3 className="font-display text-xl sm:text-2xl xl:text-[1.6rem] min-[2000px]:text-[2.2rem] font-bold text-white leading-[1.18] rtl:leading-[1.26] tracking-tight text-balance">
            {chapter.title}
          </h3>
          <p className="text-xs sm:text-[13px] min-[2000px]:text-[15.5px] text-gray-300 font-light leading-relaxed">
            {chapter.promise}
          </p>
        </div>

        {/* Frameless Device / System Mockup */}
        <SolutionStagePreview id={chapter.id} />
      </div>

      {/* OPPOSITE SCROLLING NARRATIVE SIDE: Continuous Spine + 3 Hairline Engineering Beats */}
      <div
        ref={storyRef}
        className={`relative lg:col-span-6 ps-6 sm:ps-9 order-2 ${
          isReversed ? "lg:order-1" : "lg:order-2"
        }`}
      >
        {/* Continuous Scroll-Driven Vertical Spine */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute start-0 top-3 bottom-6 w-[2px] rounded-full bg-white/[0.08] overflow-hidden"
        >
          <motion.div
            style={{ scaleY: spineScaleY }}
            className="h-full w-full origin-top bg-gradient-to-b from-[#DDA15E] via-[#E9B97E] to-[#2A6F7D]"
          />
        </div>

        {/* BEAT 01 — Technologies & Architecture */}
        <div
          ref={beat1Ref}
          className={`relative pb-10 lg:pt-1 lg:pb-12 2xl:pb-14 transition-opacity duration-300 ${
            activeBeat === 0 ? "opacity-100" : "lg:opacity-70 hover:opacity-100"
          }`}
        >
          {/* Spine Diamond Node */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -start-[28px] sm:-start-[40px] top-1.5 lg:top-2.5 h-2.5 w-2.5 rotate-45 border transition-all duration-300 ${
              activeBeat === 0
                ? "bg-[#DDA15E] border-[#E9B97E] shadow-[0_0_12px_rgba(221,161,94,0.75)] scale-110"
                : "bg-[#090D10] border-white/25"
            }`}
          />

          <EditorialFadeRise className="space-y-4">
            <span className="inline-block font-mono text-xs font-bold text-[#DDA15E] uppercase rtl:normal-case tracking-[0.14em] rtl:tracking-normal">
              {labels.beat1Label}
            </span>

            <p className="text-sm sm:text-[15px] 2xl:text-base text-gray-200 font-light leading-relaxed">
              {chapter.techIntro}
            </p>

            {/* Categorized Hairline Architecture Stack Rows (No Card Boxes) */}
            <div className="divide-y divide-white/[0.07] border-y border-white/[0.08]">
              {chapter.techGroups.map((group) => (
                <div
                  key={group.label}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2.5"
                >
                  <span className="font-mono text-xs font-semibold text-[#98A8B3] shrink-0">
                    {group.label}
                  </span>

                  <div
                    dir="ltr"
                    className="flex flex-wrap items-center gap-1.5 sm:justify-end rtl:sm:justify-start"
                  >
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/10 font-mono text-[11px] text-gray-100"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </EditorialFadeRise>
        </div>

        {/* BEAT 02 — Why These Engineering Standards? */}
        <div
          ref={beat2Ref}
          className={`relative py-10 lg:py-12 2xl:py-14 border-t border-white/10 transition-opacity duration-300 ${
            activeBeat === 1 ? "opacity-100" : "lg:opacity-70 hover:opacity-100"
          }`}
        >
          {/* Spine Diamond Node */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -start-[28px] sm:-start-[40px] top-11 lg:top-13 h-2.5 w-2.5 rotate-45 border transition-all duration-300 ${
              activeBeat === 1
                ? "bg-[#DDA15E] border-[#E9B97E] shadow-[0_0_12px_rgba(221,161,94,0.75)] scale-110"
                : "bg-[#090D10] border-white/25"
            }`}
          />

          <EditorialFadeRise delay={0.04} className="space-y-6">
            <span className="inline-block font-mono text-xs font-bold text-[#DDA15E] uppercase rtl:normal-case tracking-[0.14em] rtl:tracking-normal">
              {labels.beat2Label}
            </span>

            <div className="space-y-6">
              {chapter.standards.map((std) => (
                <div key={std.num} className="flex items-start gap-3.5">
                  <span
                    dir="ltr"
                    className="font-mono text-xs font-bold text-[#DDA15E]/90 pt-1 shrink-0 tabular-nums"
                  >
                    {std.num}
                  </span>
                  <div className="space-y-1.5">
                    <h4 className="text-base sm:text-[17px] font-semibold text-white leading-snug">
                      {std.title}
                    </h4>
                    <p className="text-xs sm:text-sm 2xl:text-[15px] text-gray-300 font-light leading-relaxed">
                      {std.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </EditorialFadeRise>
        </div>

        {/* BEAT 03 — Shipped Production Proof */}
        <div
          ref={beat3Ref}
          className={`relative pt-10 pb-4 lg:pt-12 lg:pb-16 2xl:pt-14 2xl:pb-20 border-t border-white/10 transition-opacity duration-300 ${
            activeBeat === 2 ? "opacity-100" : "lg:opacity-70 hover:opacity-100"
          }`}
        >
          {/* Spine Diamond Node */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -start-[28px] sm:-start-[40px] top-11 lg:top-13 h-2.5 w-2.5 rotate-45 border transition-all duration-300 ${
              activeBeat === 2
                ? "bg-[#DDA15E] border-[#E9B97E] shadow-[0_0_12px_rgba(221,161,94,0.75)] scale-110"
                : "bg-[#090D10] border-white/25"
            }`}
          />

          <EditorialFadeRise delay={0.04} className="space-y-5">
            <span className="inline-block font-mono text-xs font-bold text-[#DDA15E] uppercase rtl:normal-case tracking-[0.14em] rtl:tracking-normal">
              {labels.beat3Label}
            </span>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {chapter.proofs.map((proof) => (
                <div
                  key={`${chapter.id}-${proof.projectId}-${proof.name}`}
                  className="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3 group"
                >
                  <div className="space-y-1 max-w-md">
                    <Link
                      href={`/project/${proof.projectId}`}
                      className="inline-flex items-center gap-1.5 text-sm sm:text-base font-bold text-white hover:text-[#E9B97E] transition-colors"
                    >
                      <span>{proof.name}</span>
                    </Link>
                    <p className="text-xs sm:text-[13.5px] text-gray-400 font-light leading-relaxed">
                      {proof.note}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0 pt-0.5">
                    <Link
                      href={`/project/${proof.projectId}`}
                      className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#DDA15E] hover:text-[#E9B97E] transition-colors"
                    >
                      <span>{labels.viewCaseLink}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                    </Link>

                    {proof.liveUrl && (
                      <a
                        href={proof.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-gray-300 hover:text-white transition-colors"
                      >
                        <span>{labels.openLiveLink}</span>
                        <ExternalLink className="w-3 h-3 text-[#2A6F7D]" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Subtle Editorial Conversion Link */}
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#E9B97E] hover:text-white transition-colors group"
              >
                <span className="border-b border-[#DDA15E]/45 group-hover:border-white pb-0.5">
                  {labels.discussSolution}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
              </Link>
            </div>
          </EditorialFadeRise>
        </div>
      </div>
    </article>
  );
};
