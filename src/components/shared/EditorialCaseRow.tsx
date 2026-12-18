"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Eye, Layers, Sparkles } from "lucide-react";
import { Github } from "@/components/icons/SocialIcons";
import { ProjectModel } from "@/data/portfolioData";
import { useTranslation } from "@/context/LanguageContext";

interface EditorialCaseRowProps {
  project: ProjectModel;
  index: number;
  onQuickView: (project: ProjectModel) => void;
}

const PLATFORM_BADGES: Record<"mobile" | "desktop" | "web", string> = {
  mobile: "Mobile",
  desktop: "Desktop",
  web: "Web",
};

/**
 * Full-width alternating editorial case study row tailored for Work archive pages.
 * Renders localized bilingual metadata, outcome highlights, and frameless visual stages.
 */
export const EditorialCaseRow = ({
  project,
  index,
  onQuickView,
}: EditorialCaseRowProps) => {
  const { t, locale } = useTranslation();
  const isAr = locale === "ar";
  const isReversed = index % 2 === 1;
  const mediaSrc = project.mockupUrl || project.imageUrl;
  const displayIndex = index + 1 < 10 ? `0${index + 1}` : `${index + 1}`;

  const displayName = isAr && project.nameAr ? project.nameAr : project.name;
  const displayDesc =
    isAr && project.heroDescriptionAr
      ? project.heroDescriptionAr
      : project.heroDescription;
  const displayTimeline =
    isAr && project.timelineAr ? project.timelineAr : project.timeline;
  const platforms = project.platforms ?? [];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="group py-9 sm:py-12 border-t border-white/[0.08] first:border-t-0 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center"
    >
      {/* Narrative Side (7 cols) */}
      <div
        className={`lg:col-span-7 space-y-4 ${
          isReversed ? "lg:order-2" : "lg:order-1"
        }`}
      >
        {/* Top Editorial Index + Role, Timeline & Platform Tags */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <span
            dir="ltr"
            className="font-display text-3xl sm:text-4xl font-bold text-[#DDA15E]/85 leading-none tabular-nums"
          >
            {displayIndex}
          </span>
          <span className="text-white/20" aria-hidden="true">
            /
          </span>

          {platforms.length > 0 ? (
            <div dir="ltr" className="inline-flex items-center gap-1.5">
              {platforms.map((platform) => (
                <span
                  key={platform}
                  className="px-2.5 py-0.5 rounded-full bg-[#10171D] border border-[#2A6F7D]/45 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#98C1C9]"
                >
                  {PLATFORM_BADGES[platform]}
                </span>
              ))}
            </div>
          ) : (
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#DDA15E]">
              {project.category}
            </span>
          )}

          {project.roleBadge && (
            <>
              <span className="text-white/20 hidden sm:inline" aria-hidden="true">
                ·
              </span>
              <span dir="ltr" className="font-mono text-[11px] text-gray-300">
                {project.roleBadge}
              </span>
            </>
          )}

          {displayTimeline && (
            <span className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10 font-mono text-[10px] text-gray-400">
              {displayTimeline}
            </span>
          )}
        </div>

        {/* Title & Outcome Summary */}
        <div className="space-y-2">
          <Link href={`/project/${project.id}`} className="inline-block">
            <h3 className="font-display text-2xl sm:text-3xl xl:text-[2.1rem] font-bold text-white group-hover:text-[#DDA15E] transition-colors leading-tight">
              {displayName}
            </h3>
          </Link>
          <p className="text-sm sm:text-[15px] text-gray-300 font-light leading-relaxed max-w-2xl">
            {displayDesc}
          </p>
        </div>

        {/* Top 2 Concrete Features */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
          {project.features.slice(0, 2).map((feat, i) => (
            <li
              key={i}
              dir="ltr"
              className="flex items-start gap-2 text-xs text-gray-300 font-light bg-[#0C1319]/65 px-3 py-2.5 rounded-xl border border-white/[0.06]"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#DDA15E] shrink-0 mt-0.5" />
              <span className="leading-snug">{feat}</span>
            </li>
          ))}
        </ul>

        {/* Clean Inline Mono Stack Line */}
        <div dir="ltr" className="flex flex-wrap items-center gap-1.5 pt-0.5">
          {project.skillsUsed.slice(0, 5).map((skill) => (
            <span
              key={skill}
              className="px-2.5 py-1 rounded-md bg-[#10171D] border border-white/[0.08] font-mono text-[11px] text-gray-300"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Action Bar (Obsidian Gold-Border Pill to Keep Hero CTA Visually Isolated) */}
        <div className="pt-2 flex flex-wrap items-center gap-2.5 sm:gap-3">
          <Link
            href={`/project/${project.id}`}
            className="inline-flex items-center gap-2 min-h-[40px] px-5 py-2 rounded-full bg-[#10171D] border border-[#DDA15E]/55 hover:bg-[#DDA15E] text-[#E9B97E] hover:text-[#090D10] font-mono text-xs font-bold transition-all group/btn"
          >
            <span>{t("projects.exploreCaseStudy")}</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover/btn:-translate-x-0.5" />
          </Link>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full border border-white/15 hover:border-[#DDA15E]/50 text-gray-200 hover:text-[#DDA15E] font-mono text-xs font-medium transition-colors"
            >
              <span>{t("services.openLiveLink")}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#DDA15E] rtl:-scale-x-100" />
            </a>
          )}

          <button
            type="button"
            onClick={() => onQuickView(project)}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-[#10171D]/70 border border-white/10 hover:border-white/25 text-gray-300 hover:text-white font-mono text-xs transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-[#DDA15E]" />
            <span>{t("projects.quickSpecs")}</span>
          </button>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} GitHub`}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#10171D] border border-white/10 hover:border-[#DDA15E]/50 text-gray-300 hover:text-[#DDA15E] transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Visual Stage Side (5 cols) */}
      <div
        className={`lg:col-span-5 ${
          isReversed ? "lg:order-1" : "lg:order-2"
        }`}
      >
        <Link
          href={`/project/${project.id}`}
          className="block rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 group-hover:border-[#DDA15E]/45 bg-[#0C1319] transition-all duration-500 shadow-2xl"
        >
          {mediaSrc ? (
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#090D10]">
              <Image
                src={mediaSrc}
                alt={displayName}
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090D10]/70 via-transparent to-transparent" />
              {project.statusBadge && (
                <div
                  dir="ltr"
                  className="absolute bottom-3 start-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#090D10]/85 border border-white/15 backdrop-blur-md font-mono text-[10px] text-[#E9B97E]"
                >
                  <Sparkles className="w-3 h-3 text-[#DDA15E]" />
                  <span>{project.statusBadge}</span>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-[radial-gradient(ellipse_at_top_right,rgba(221,161,94,0.12),transparent_58%),radial-gradient(ellipse_at_bottom_left,rgba(42,111,125,0.14),transparent_60%),#0C1319]">
              {/* Mock Window Titlebar */}
              <div
                dir="ltr"
                className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.07] bg-[#10171D]/85"
              >
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-white/20" />
                  <span className="w-2 h-2 rounded-full bg-white/15" />
                  <span className="w-2 h-2 rounded-full bg-[#DDA15E]/60" />
                  <span className="ms-2 font-mono text-[10px] text-gray-400">
                    {project.id}
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#DDA15E]">
                  {project.statusBadge || project.category}
                </span>
              </div>

              {/* Architectural Blueprint Nodes */}
              <div className="p-5 sm:p-6 space-y-3">
                <div className="flex items-center justify-between font-mono text-[10px] text-gray-400">
                  <span className="text-[#E9B97E] font-semibold uppercase tracking-widest rtl:tracking-normal rtl:normal-case">
                    {t("projects.systemArchFlow")}
                  </span>
                  <span dir="ltr">{project.category}</span>
                </div>

                <div dir="ltr" className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.architectureFlow.map((node, i) => (
                    <div
                      key={node}
                      className="p-3 rounded-xl bg-[#090D10]/90 border border-white/[0.08] group-hover:border-[#DDA15E]/25 transition-colors flex items-center gap-2.5"
                    >
                      <span className="px-2 py-0.5 rounded-md bg-[#DDA15E]/15 text-[#DDA15E] font-mono text-[10px] font-bold shrink-0">
                        0{i + 1}
                      </span>
                      <span className="font-mono text-[11px] text-gray-200 font-medium flex items-center gap-1.5 truncate">
                        <Layers className="w-3 h-3 text-[#2A6F7D] shrink-0" />
                        <span className="truncate">{node}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </Link>
      </div>
    </motion.article>
  );
};
