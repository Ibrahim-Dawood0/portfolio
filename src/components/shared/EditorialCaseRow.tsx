"use client";

import React from "react";
import Link from "next/link";
import { m } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Eye } from "lucide-react";
import { Github } from "@/components/icons/SocialIcons";
import { ProjectLayoutWeight, ProjectModel } from "@/data/portfolioData";
import { ProjectVisualStage } from "@/components/shared/ProjectVisualStage";
import { useTranslation } from "@/context/LanguageContext";
import { LUXURY_EASE } from "@/components/motion/SectionChoreography";

interface EditorialCaseRowProps {
  project: ProjectModel;
  index: number;
  variant?: ProjectLayoutWeight;
  onQuickView: (project: ProjectModel) => void;
}

const PLATFORM_LABELS: Record<"mobile" | "desktop" | "web", { en: string; ar: string }> = {
  mobile: { en: "Mobile", ar: "موبايل" },
  desktop: { en: "Desktop", ar: "سطح مكتب" },
  web: { en: "Web", ar: "ويب" },
};

/**
 * Hybrid Depth-Driven Architectural Case Card for `/work`:
 * - `spotlight` (`lg:col-span-12`): Fixed horizontal flagship card (Visual Stage Start + Narrative End)
 *   reserved for deep multi-platform ecosystems (`Noorak`, `Mot7km`).
 * - `card` (`lg:col-span-6`): Balanced vertical studio card paired 2-up on desktop (`StudySync`, `CMS`).
 * Full bilingual AR/EN support with zero English-only feature blocks in RTL mode.
 */
export const EditorialCaseRow = ({
  project,
  index,
  variant = "card",
  onQuickView,
}: EditorialCaseRowProps) => {
  const { t, locale } = useTranslation();
  const isAr = locale === "ar";
  const isSpotlight = variant === "spotlight";
  const displayIndex = index + 1 < 10 ? `0${index + 1}` : `${index + 1}`;

  const displayName = isAr && project.nameAr ? project.nameAr : project.name;
  const displayDesc =
    isAr && project.heroDescriptionAr
      ? project.heroDescriptionAr
      : project.heroDescription;
  const displayTimeline =
    isAr && project.timelineAr ? project.timelineAr : project.timeline;
  const displayRole =
    isAr && project.roleBadgeAr ? project.roleBadgeAr : project.roleBadge;
  const displayStatus =
    isAr && project.statusBadgeAr ? project.statusBadgeAr : project.statusBadge;
  const displayHighlights =
    (isAr && project.highlightsAr?.length
      ? project.highlightsAr
      : project.highlights?.length
        ? project.highlights
        : project.features
    ).slice(0, isSpotlight ? 3 : 2);

  const platforms = project.platforms ?? [];
  const visibleSkills = project.skillsUsed.slice(0, isSpotlight ? 4 : 3);

  return (
    <m.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.42, ease: LUXURY_EASE }}
      className={`group relative rounded-3xl bg-[#10171D]/85 border border-white/[0.09] hover:border-[#DDA15E]/45 transition-colors duration-300 shadow-[0_18px_48px_rgba(0,0,0,0.45)] overflow-hidden ${
        isSpotlight
          ? "md:col-span-2 lg:col-span-12 grid grid-cols-1 lg:grid-cols-12"
          : "md:col-span-1 lg:col-span-6 flex flex-col h-full"
      }`}
    >
      {/* Subtle Architectural Hover Sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(ellipse_at_top_right,rgba(221,161,94,0.08),transparent_55%)] rtl:bg-[radial-gradient(ellipse_at_top_left,rgba(221,161,94,0.08),transparent_55%)]"
      />

      {/* VISUAL STAGE (Fixed Start on Spotlight, Top on Studio Card — Zero Left/Right Flipping) */}
      <Link
        href={`/project/${project.id}`}
        aria-label={displayName}
        className={`relative block overflow-hidden ${
          isSpotlight
            ? "lg:col-span-5 border-b lg:border-b-0 lg:border-e border-white/[0.08]"
            : "border-b border-white/[0.08]"
        }`}
      >
        <ProjectVisualStage
          project={project}
          displayName={displayName}
          displayStatus={displayStatus}
          isAr={isAr}
          variant={variant}
        />

        {/* Subtle Architectural Index Tag Anchored on Visual Corner */}
        <span
          dir="ltr"
          className="absolute top-3.5 start-3.5 px-2.5 py-0.5 rounded-full bg-[#090D10]/85 border border-white/15 backdrop-blur-md font-mono text-[11px] font-bold text-[#DDA15E] tabular-nums"
        >
          {displayIndex}
        </span>
      </Link>

      {/* EDITORIAL BODY */}
      <div
        className={`relative z-10 flex flex-col justify-between gap-4 ${
          isSpotlight
            ? "lg:col-span-7 p-6 sm:p-7 xl:p-8"
            : "p-5 sm:p-6 flex-1"
        }`}
      >
        <div className="space-y-3.5">
          {/* Clean Single Metadata Row: Platforms · Role · Timeline */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <div className="flex flex-wrap items-center gap-1.5">
              {platforms.map((platform) => (
                <span
                  key={platform}
                  className="px-2.5 py-0.5 rounded-full bg-[#090D10]/85 border border-[#2A6F7D]/45 font-mono text-[10px] font-semibold text-[#98C1C9]"
                >
                  {isAr ? PLATFORM_LABELS[platform].ar : PLATFORM_LABELS[platform].en}
                </span>
              ))}

              {displayRole && (
                <span className="font-mono text-[11px] text-[#E9B97E]/90 ps-1">
                  {displayRole}
                </span>
              )}
            </div>

            {displayTimeline && (
              <span className="font-mono text-[10.5px] text-gray-400">
                {displayTimeline}
              </span>
            )}
          </div>

          {/* Headline & Concise Outcome Summary */}
          <div className="space-y-1.5">
            <Link href={`/project/${project.id}`} className="inline-block">
              <h3
                className={`font-display font-bold text-white group-hover:text-[#DDA15E] transition-colors leading-tight ${
                  isSpotlight
                    ? "text-2xl sm:text-[1.7rem] xl:text-[1.95rem]"
                    : "text-xl sm:text-[1.35rem]"
                }`}
              >
                {displayName}
              </h3>
            </Link>
            <p
              className={`text-gray-300 font-light leading-relaxed ${
                isSpotlight
                  ? "text-sm sm:text-[14.5px] max-w-2xl"
                  : "text-xs sm:text-[13.5px] line-clamp-2"
              }`}
            >
              {displayDesc}
            </p>
          </div>

          {/* Clean Localized Impact Highlights (Zero Box-in-Box Clutter) */}
          <ul className="space-y-1.5 pt-0.5">
            {displayHighlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs text-gray-200/95 font-light leading-snug"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#DDA15E] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Dock: Stack Pills + Focused Action Controls */}
        <div className="pt-4 border-t border-white/[0.08] space-y-3.5">
          <div dir="ltr" className="flex flex-wrap items-center gap-1.5">
            {visibleSkills.map((skill) => (
              <span
                key={skill}
                className="px-2.5 py-0.5 rounded-md bg-[#090D10]/85 border border-white/[0.08] font-mono text-[10.5px] text-gray-300"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={`/project/${project.id}`}
                className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-4 py-1.5 rounded-full bg-[#090D10] border border-[#DDA15E]/55 hover:bg-[#DDA15E] text-[#E9B97E] hover:text-[#090D10] font-mono text-xs font-bold transition-colors group/btn"
              >
                <span>{t("projects.exploreCaseStudy")}</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover/btn:-translate-x-0.5" />
              </Link>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 min-h-[44px] sm:min-h-[38px] px-3.5 py-1.5 rounded-full border border-white/12 hover:border-[#DDA15E]/50 text-gray-200 hover:text-[#DDA15E] font-mono text-xs font-medium transition-colors"
                >
                  <span>{t("services.openLiveLink")}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#DDA15E] rtl:-scale-x-100" />
                </a>
              )}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => onQuickView(project)}
                aria-label={`${displayName} — ${t("projects.quickSpecs")}`}
                title={t("projects.quickSpecs")}
                className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-full bg-[#090D10]/80 border border-white/10 hover:border-white/25 text-gray-300 hover:text-white font-mono text-[11px] transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-[#DDA15E]" />
                <span className={isSpotlight ? "inline" : "hidden sm:inline"}>
                  {t("projects.specsShort")}
                </span>
              </button>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} GitHub`}
                title="GitHub"
                className="inline-flex items-center justify-center w-11 h-11 sm:w-9 sm:h-9 rounded-full bg-[#090D10]/80 border border-white/10 hover:border-[#DDA15E]/50 text-gray-300 hover:text-[#DDA15E] transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </m.article>
  );
};
