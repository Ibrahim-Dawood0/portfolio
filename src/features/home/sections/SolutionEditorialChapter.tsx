"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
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
import { LUXURY_EASE } from "@/components/motion/SectionChoreography";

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
    beat1Label: string;
    beat2Label: string;
    beat3Label: string;
    viewCaseLink: string;
    openLiveLink: string;
    discussSolution: string;
  };
}

/**
 * Light, Scannable Alternating Solution View (`isReversed` swaps Mockup side on `02`/`04`).
 * Tightly balanced to fit inside 1080p laptop sticky viewports with generous breathing room.
 */
export const SolutionEditorialChapter = ({
  chapter,
  isReversed = false,
  labels,
}: SolutionEditorialChapterProps) => {
  const Icon = CHAPTER_ICONS[chapter.id];
  const topTech = chapter.techGroups.flatMap((g) => g.items).slice(0, 7);

  return (
    <motion.article
      key={chapter.id}
      id={chapter.anchorId}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: LUXURY_EASE }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-10 items-center pt-4 sm:pt-5"
    >
      {/* MOCKUP & TITLE ANCHOR COLUMN (Alternates Start <-> End per Solution) */}
      <div
        className={`lg:col-span-6 space-y-3 order-1 ${
          isReversed ? "lg:order-2" : "lg:order-1"
        }`}
      >
        <div className="flex items-center gap-2.5">
          <span
            dir="ltr"
            className="font-display text-2xl sm:text-3xl font-bold leading-none text-transparent bg-clip-text bg-gradient-to-b from-[#DDA15E] via-[#DDA15E]/45 to-white/10 select-none tabular-nums"
          >
            {chapter.step}
          </span>

          <span aria-hidden="true" className="h-5 w-px bg-white/10" />

          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#DDA15E] font-semibold uppercase rtl:normal-case tracking-wider rtl:tracking-normal">
            <Icon className="w-3.5 h-3.5 shrink-0" />
            <span>{chapter.badge}</span>
          </div>
        </div>

        <div className="space-y-1">
          <h3 className="font-display text-xl sm:text-2xl xl:text-[1.6rem] min-[2000px]:text-[2rem] font-bold text-white leading-[1.18] rtl:leading-[1.28] tracking-tight text-balance">
            {chapter.title}
          </h3>
          <p className="text-xs sm:text-[13px] text-gray-300 font-light leading-relaxed line-clamp-2 max-w-xl">
            {chapter.promise}
          </p>
        </div>

        <SolutionStagePreview id={chapter.id} />
      </div>

      {/* LIGHT & CONCISE 3-BEAT BREAKDOWN */}
      <div
        className={`lg:col-span-6 ps-5 sm:ps-6 border-s border-[#DDA15E]/30 space-y-4 order-2 ${
          isReversed ? "lg:order-1" : "lg:order-2"
        }`}
      >
        {/* Beat 01 · Core Stack */}
        <div className="space-y-2">
          <span className="block font-mono text-[10.5px] font-bold text-[#DDA15E] uppercase rtl:normal-case tracking-[0.14em] rtl:tracking-normal">
            {labels.beat1Label}
          </span>
          <div
            dir="ltr"
            className="flex flex-wrap items-center gap-1.5 justify-start rtl:justify-end"
          >
            {topTech.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10 font-mono text-[10.5px] text-gray-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Beat 02 · Engineering Standards */}
        <div className="pt-3.5 border-t border-white/[0.08] space-y-2.5">
          <span className="block font-mono text-[10.5px] font-bold text-[#DDA15E] uppercase rtl:normal-case tracking-[0.14em] rtl:tracking-normal">
            {labels.beat2Label}
          </span>

          <div className="space-y-2">
            {chapter.standards.map((std) => (
              <div key={std.num} className="flex items-start gap-2.5">
                <span
                  dir="ltr"
                  className="font-mono text-[10.5px] font-bold text-[#DDA15E] pt-0.5 shrink-0 tabular-nums"
                >
                  {std.num}
                </span>
                <div className="text-xs sm:text-[13px] leading-snug">
                  <span className="font-semibold text-white">{std.title}</span>
                  <span className="text-white/25 mx-1.5">—</span>
                  <span className="text-gray-300 font-light">{std.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Beat 03 · Production Proof & Direct CTA */}
        <div className="pt-3.5 border-t border-white/[0.08] space-y-2.5">
          <span className="block font-mono text-[10.5px] font-bold text-[#DDA15E] uppercase rtl:normal-case tracking-[0.14em] rtl:tracking-normal">
            {labels.beat3Label}
          </span>

          <div className="space-y-1.5">
            {chapter.proofs.map((proof) => (
              <div
                key={`${chapter.id}-${proof.projectId}-${proof.name}`}
                className="flex flex-wrap items-center justify-between gap-2 py-0.5"
              >
                <Link
                  href={`/project/${proof.projectId}`}
                  className="text-xs sm:text-[13px] font-semibold text-white hover:text-[#E9B97E] transition-colors"
                >
                  {proof.name}
                </Link>

                <div className="flex items-center gap-3 shrink-0">
                  <Link
                    href={`/project/${proof.projectId}`}
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#DDA15E] hover:text-[#E9B97E] transition-colors"
                  >
                    <span>{labels.viewCaseLink}</span>
                    <ArrowUpRight className="w-3 h-3 rtl:-scale-x-100" />
                  </Link>

                  {proof.liveUrl && (
                    <a
                      href={proof.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-gray-300 hover:text-white transition-colors"
                    >
                      <span>{labels.openLiveLink}</span>
                      <ExternalLink className="w-3 h-3 text-[#2A6F7D]" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-1">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#E9B97E] hover:text-white transition-colors group"
            >
              <span className="border-b border-[#DDA15E]/45 group-hover:border-white pb-0.5">
                {labels.discussSolution}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
};
