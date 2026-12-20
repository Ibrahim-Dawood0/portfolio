"use client";

import React from "react";
import Link from "next/link";
import { m } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Globe,
  Layers,
  Monitor,
  Smartphone,
} from "lucide-react";
import {
  SolutionChapterData,
  SolutionKind,
  SolutionStagePreview,
} from "./SolutionStagePreview";
import { LUXURY_EASE } from "@/components/motion/SectionChoreography";

const CHAPTER_ICONS: Record<SolutionKind, React.ElementType> = {
  mobile: Smartphone,
  desktop: Monitor,
  web: Globe,
  ecosystem: Layers,
};

interface SolutionEditorialChapterProps {
  chapter: SolutionChapterData;
  direction?: 1 | -1;
  labels: {
    beat1Label: string;
    beat2Label: string;
    beat3Label: string;
    viewCaseLink: string;
    openLiveLink: string;
    discussSolution: string;
  };
}

/**
 * Light, Scannable Non-Alternating Editorial Solution Stage:
 * Minimalist copy footprint calibrated for ~3-second executive scanning:
 * compact header + bounded interactive mockup + concise 1-line benefits & proof CTA.
 */
export const SolutionEditorialChapter = ({
  chapter,
  direction = 1,
  labels,
}: SolutionEditorialChapterProps) => {
  const Icon = CHAPTER_ICONS[chapter.id];
  const topDeliverables = chapter.techGroups.flatMap((g) => g.items).slice(0, 3);

  return (
    <m.article
      key={chapter.id}
      id={chapter.anchorId}
      initial={{ opacity: 0, y: direction * 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: direction * -6 }}
      transition={{ duration: 0.22, ease: LUXURY_EASE }}
      className="space-y-3.5 min-[2000px]:space-y-4"
    >
      {/* Top Solution Bar: Step + Badge + Sharp 1px Architectural Meta Tags */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5">
          <span
            dir="ltr"
            className="font-display text-2xl sm:text-[1.75rem] font-bold leading-none text-transparent bg-clip-text bg-gradient-to-b from-[#DDA15E] via-[#DDA15E]/55 to-white/15 select-none tabular-nums"
          >
            {chapter.step}
          </span>

          <span aria-hidden="true" className="h-4 w-px bg-white/15" />

          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#DDA15E] font-semibold uppercase rtl:normal-case tracking-wider rtl:tracking-normal">
            <Icon className="w-3.5 h-3.5 shrink-0" />
            <span>{chapter.badge}</span>
          </div>
        </div>

        <div
          dir="ltr"
          className="hidden sm:flex flex-wrap items-center divide-x divide-white/10 border border-white/[0.08] bg-[#090D10]/75"
        >
          {topDeliverables.map((item) => (
            <span
              key={item}
              className="px-2.5 py-1 font-mono text-[10px] text-gray-300"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Solution Headline & Tight 1-Line Promise */}
      <div className="space-y-1">
        <h3 className="font-display text-xl sm:text-2xl xl:text-[1.55rem] min-[2000px]:text-[1.9rem] font-bold text-white leading-[1.16] rtl:leading-[1.28] tracking-tight text-balance">
          {chapter.title}
        </h3>
        <p className="text-xs sm:text-[13px] text-gray-300 font-light leading-relaxed max-w-xl">
          {chapter.promise}
        </p>
      </div>

      {/* Bounded Interactive Hardware Stage */}
      <SolutionStagePreview id={chapter.id} />

      {/* Compact 2-Col Hairline Breakdown: 3 Short Advantages (7 cols) | Live Examples & CTA (5 cols) */}
      <div className="pt-3 border-t border-white/[0.08] grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
        <div className="md:col-span-7 space-y-1.5">
          <span className="block font-mono text-[10px] font-bold text-[#DDA15E] uppercase rtl:normal-case tracking-[0.14em] rtl:tracking-normal">
            {labels.beat2Label}
          </span>

          <div className="space-y-1.5">
            {chapter.standards.map((std) => (
              <div key={std.num} className="flex items-baseline gap-2">
                <span
                  dir="ltr"
                  className="font-mono text-[10px] font-bold text-[#DDA15E] shrink-0 tabular-nums"
                >
                  {std.num}
                </span>
                <p className="text-xs leading-snug text-gray-300 font-light">
                  <span className="font-semibold text-white">{std.title}</span>
                  <span className="text-white/25 mx-1.5">—</span>
                  <span>{std.desc}</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-5 md:border-s md:border-white/[0.08] md:ps-5 space-y-2">
          <span className="block font-mono text-[10px] font-bold text-[#DDA15E] uppercase rtl:normal-case tracking-[0.14em] rtl:tracking-normal">
            {labels.beat3Label}
          </span>

          <div className="space-y-1">
            {chapter.proofs.map((proof) => (
              <div
                key={`${chapter.id}-${proof.projectId}-${proof.name}`}
                className="flex flex-wrap items-center justify-between gap-2"
              >
                <Link
                  href={`/project/${proof.projectId}`}
                  className="text-xs font-semibold text-white hover:text-[#E9B97E] transition-colors truncate"
                >
                  {proof.name}
                </Link>

                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href={`/project/${proof.projectId}`}
                    className="inline-flex items-center gap-0.5 py-1.5 sm:py-0.5 font-mono text-[10.5px] font-semibold text-[#DDA15E] hover:text-[#E9B97E] transition-colors"
                  >
                    <span>{labels.viewCaseLink}</span>
                    <ArrowUpRight className="w-3 h-3 rtl:-scale-x-100" />
                  </Link>

                  {proof.liveUrl && (
                    <a
                      href={proof.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 py-1.5 sm:py-0.5 font-mono text-[10.5px] text-gray-300 hover:text-white transition-colors"
                    >
                      <span>{labels.openLiveLink}</span>
                      <ExternalLink className="w-2.5 h-2.5 text-[#2A6F7D] rtl:-scale-x-100" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-1">
            <Link
              href={`/contact?scope=${chapter.contactScope}`}
              className="relative overflow-hidden inline-flex items-center gap-2 min-h-[44px] md:min-h-[38px] px-4 py-1.5 rounded-full bg-[#10171D] hover:bg-[#DDA15E] border border-[#DDA15E]/45 hover:border-[#DDA15E] text-[#E9B97E] hover:text-[#090D10] font-mono text-[11px] font-bold transition-colors group"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -start-10 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent translate-x-[-140%] group-hover:translate-x-[420%] rtl:translate-x-[140%] rtl:group-hover:translate-x-[-420%] transition-transform duration-700 ease-out"
              />
              <span className="relative z-10">{labels.discussSolution}</span>
              <ArrowUpRight className="relative z-10 w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </m.article>
  );
};
