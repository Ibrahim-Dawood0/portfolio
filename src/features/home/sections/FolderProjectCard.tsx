"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { m, MotionValue, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  ExternalLink,
  Eye,
  Globe,
  Monitor,
  Smartphone,
} from "lucide-react";
import { PlatformDiscipline, ProjectModel } from "@/data/portfolioData";
import { ProjectVisualStage } from "@/components/shared/ProjectVisualStage";
import { LUXURY_EASE } from "@/components/motion/SectionChoreography";

const PLATFORM_META: Record<
  PlatformDiscipline,
  { icon: React.ElementType; label: string; labelAr: string }
> = {
  mobile: { icon: Smartphone, label: "Mobile", labelAr: "موبايل" },
  desktop: { icon: Monitor, label: "Desktop", labelAr: "سطح مكتب" },
  web: { icon: Globe, label: "Web", labelAr: "ويب" },
};

const folderDeckVariants = {
  enter: (custom: { dir: number; reduced: boolean }) =>
    custom.reduced
      ? { opacity: 0 }
      : {
          opacity: 0,
          y: custom.dir >= 0 ? 44 : -36,
          scale: 0.965,
        },
  center: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
  exit: (custom: { dir: number; reduced: boolean }) =>
    custom.reduced
      ? { opacity: 0 }
      : {
          opacity: 0,
          y: custom.dir >= 0 ? -26 : 34,
          scale: 0.96,
        },
};

function interiorMotionProps(slot: number, reduced: boolean) {
  if (reduced) {
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: { duration: 0.14 },
    };
  }
  return {
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 0.34,
      delay: 0.045 * slot + 0.03,
      ease: LUXURY_EASE,
    },
  };
}

/** Clean visual frame: real screenshot when available, or bespoke shipped-UI stage via ProjectVisualStage. */
function FolderVisualFrame({
  project,
  isAr,
  mediaParallaxY,
  reducedMotion,
}: {
  project: ProjectModel;
  isAr: boolean;
  mediaParallaxY?: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const parallaxStyle =
    reducedMotion || !mediaParallaxY ? undefined : { y: mediaParallaxY };

  if (project.imageUrl) {
    return (
      <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/10 bg-[#060A0D] shadow-2xl group/media">
        <m.div
          style={parallaxStyle}
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0.4, scale: 1.06 }}
          animate={reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
          transition={{ duration: reducedMotion ? 0.15 : 0.48, ease: LUXURY_EASE }}
          className="relative w-full h-[calc(100%+24px)] -top-3"
        >
          <Image
            src={project.imageUrl}
            alt={project.name}
            fill
            sizes="(max-width: 1024px) 92vw, 44vw"
            className="object-cover object-top transition-transform duration-700 group-hover/media:scale-[1.03]"
          />
        </m.div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090D10]/55 via-transparent to-transparent"
        />
      </div>
    );
  }

  const displayName = isAr ? project.nameAr ?? project.name : project.name;
  const displayStatus = isAr
    ? project.statusBadgeAr ?? project.statusBadge
    : project.statusBadge;

  return (
    <div className="relative min-h-[250px] sm:aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/12 bg-[#070B0E] shadow-2xl">
      <m.div
        style={parallaxStyle}
        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
        animate={reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
        transition={{ duration: reducedMotion ? 0.15 : 0.42, ease: LUXURY_EASE }}
        className="w-full h-full [&>div]:!h-full [&>div]:!min-h-0"
      >
        <ProjectVisualStage
          project={project}
          displayName={displayName}
          displayStatus={displayStatus}
          isAr={isAr}
          variant="spotlight"
        />
      </m.div>
    </div>
  );
}

interface FolderProjectCardProps {
  project: ProjectModel;
  index: number;
  isAr: boolean;
  direction?: number;
  mediaParallaxY?: MotionValue<number>;
  labels: {
    viewCaseStudy: string;
    quickPreview: string;
    liveSite: string;
  };
  onQuickView: (project: ProjectModel) => void;
}

/**
 * Bespoke Architectural Folder-Tab Card matching `.agents/Design.md`
 * (Stepped timeline tab on top-start edge + crisp 2-column interior).
 */
export const FolderProjectCard = ({
  project,
  index,
  isAr,
  direction = 1,
  mediaParallaxY,
  labels,
  onQuickView,
}: FolderProjectCardProps) => {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const displayName = isAr ? project.nameAr ?? project.name : project.name;
  const displayDesc = isAr
    ? project.heroDescriptionAr ?? project.heroDescription
    : project.heroDescription;
  const displayTimeline = isAr
    ? project.timelineAr ?? project.timeline
    : project.timeline;
  const platforms = project.platforms ?? ["mobile"];
  const motionCustom = { dir: direction, reduced: prefersReducedMotion };

  return (
    <m.div
      key={project.id}
      custom={motionCustom}
      variants={folderDeckVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{
        duration: prefersReducedMotion ? 0.14 : 0.36,
        ease: LUXURY_EASE,
      }}
      className="relative z-10 drop-shadow-[0_26px_65px_rgba(0,0,0,0.88)]"
    >
      {/* Stepped Architectural Folder Tab + Platform Summary Opposite It */}
      <div className="flex items-end justify-between gap-3 pe-4">
        <div className="relative z-20 inline-flex items-center gap-2 px-5 py-2.5 bg-[#121A21] border-t border-s border-e border-[#DDA15E]/35 rounded-ss-2xl rounded-se-[22px] translate-y-[1px] font-mono text-[11px] font-semibold text-[#E9B97E]">
          <Calendar className="w-3.5 h-3.5 text-[#DDA15E] shrink-0" />
          <span>{displayTimeline || "2025 – 2026"}</span>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 pb-2">
          {platforms.map((plat) => {
            const meta = PLATFORM_META[plat];
            const PlatIcon = meta.icon;
            return (
              <span
                key={plat}
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#0D1318]/90 border border-white/10 font-mono text-[10px] text-gray-300"
              >
                <PlatIcon className="w-2.5 h-2.5 text-[#2A6F7D]" />
                <span>{isAr ? meta.labelAr : meta.label}</span>
              </span>
            );
          })}
        </div>
      </div>

      {/* Main Folder Sheet */}
      <article className="relative rounded-2xl rounded-ss-none bg-[#10171D]/95 border border-white/10 p-5 sm:p-6 lg:p-7 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Start Column (6 Cols): Crisp Metadata, Title, 2-Line Summary, Tech & Gold CTA */}
        <div className="md:col-span-6 space-y-4">
          {/* Index Chip + Role + Brand Geometric Mark */}
          <m.div
            {...interiorMotionProps(0, prefersReducedMotion)}
            className="flex items-center justify-between gap-2"
          >
            <div className="inline-flex items-center gap-2.5 font-mono text-xs text-[#98A8B3]">
              <span
                dir="ltr"
                className="px-2.5 py-0.5 rounded-full bg-[#090D10]/80 border border-white/15 font-bold text-[#DDA15E] text-[11px] tabular-nums"
              >
                0{index + 1}
              </span>
              <span className="truncate">{project.roleBadge || project.category}</span>
            </div>

            <span aria-hidden="true" className="text-[#DDA15E]/80 text-sm select-none">
              ✦
            </span>
          </m.div>

          {/* Project Title & 2-Line Outcome Summary */}
          <m.div
            {...interiorMotionProps(1, prefersReducedMotion)}
            className="space-y-2"
          >
            <h3 className="font-display text-2xl sm:text-[1.75rem] xl:text-[2rem] font-bold text-white leading-[1.2] tracking-tight">
              <Link
                href={`/project/${project.id}`}
                className="hover:text-[#E9B97E] transition-colors"
              >
                {displayName}
              </Link>
            </h3>

            <p className="text-xs sm:text-sm 2xl:text-[15px] text-gray-300 font-light leading-relaxed line-clamp-2 max-w-lg">
              {displayDesc}
            </p>
          </m.div>

          {/* Clean Tech Stack Pills (LTR Locked for BiDi Purity) */}
          <m.div
            dir="ltr"
            {...interiorMotionProps(2, prefersReducedMotion)}
            className="flex flex-wrap items-center gap-1.5 pt-0.5"
          >
            {project.skillsUsed.slice(0, 5).map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 rounded-full bg-[#090D10]/65 border border-white/12 font-mono text-[10.5px] text-gray-200"
              >
                {skill}
              </span>
            ))}
          </m.div>

          {/* Primary Gold Capsule CTA + Subtle Secondary Actions */}
          <m.div
            {...interiorMotionProps(3, prefersReducedMotion)}
            className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <Link
              href={`/project/${project.id}`}
              className="relative overflow-hidden inline-flex items-center gap-2.5 min-h-[44px] ps-4 pe-1.5 py-1.5 rounded-full bg-[#DDA15E] hover:bg-[#E9B97E] text-[#090D10] font-mono text-xs font-bold transition-all shadow-lg shadow-[#DDA15E]/20 group"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -start-10 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent translate-x-[-140%] group-hover:translate-x-[420%] rtl:translate-x-[140%] rtl:group-hover:translate-x-[-420%] transition-transform duration-700 ease-out"
              />
              <span className="relative z-10">{labels.viewCaseStudy}</span>
              <span className="relative z-10 w-7 h-7 rounded-full bg-[#090D10] text-[#DDA15E] flex items-center justify-center transition-transform group-hover:scale-105">
                <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
              </span>
            </Link>

            <button
              type="button"
              onClick={() => onQuickView(project)}
              className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 py-2 sm:py-1 font-mono text-[11px] text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-[#2A6F7D]" />
              <span>{labels.quickPreview}</span>
            </button>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 min-h-[44px] sm:min-h-0 py-2 sm:py-1 font-mono text-[11px] text-gray-300 hover:text-[#E9B97E] transition-colors"
              >
                <span>{labels.liveSite}</span>
                <ExternalLink className="w-3 h-3 text-[#DDA15E] rtl:-scale-x-100" />
              </a>
            )}
          </m.div>
        </div>

        {/* End Column (6 Cols): Clean Visual Presentation */}
        <div className="md:col-span-6">
          <FolderVisualFrame
            project={project}
            isAr={isAr}
            mediaParallaxY={mediaParallaxY}
            reducedMotion={prefersReducedMotion}
          />
        </div>
      </article>
    </m.div>
  );
};
