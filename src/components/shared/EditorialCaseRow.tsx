"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Eye, Layers } from "lucide-react";
import { Github } from "@/components/icons/SocialIcons";
import { ProjectModel } from "@/data/portfolioData";
import { useTranslation } from "@/context/LanguageContext";

interface EditorialCaseRowProps {
  project: ProjectModel;
  index: number;
  onQuickView: (project: ProjectModel) => void;
}

/**
 * Full-width alternating editorial case study row replacing traditional grid cards.
 * Alternates narrative/visual placement on odd rows for dynamic visual rhythm.
 */
export const EditorialCaseRow = ({
  project,
  index,
  onQuickView,
}: EditorialCaseRowProps) => {
  const { t } = useTranslation();
  const isReversed = index % 2 === 1;
  const mediaSrc = project.mockupUrl || project.imageUrl;
  const displayIndex = index + 1 < 10 ? `0${index + 1}` : `${index + 1}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="group py-10 sm:py-14 border-t border-white/10 first:border-t-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
    >
      {/* Narrative Side (7 cols) */}
      <div
        className={`lg:col-span-7 space-y-5 ${
          isReversed ? "lg:order-2" : "lg:order-1"
        }`}
      >
        {/* Top Editorial Index + Role & Status */}
        <div className="flex flex-wrap items-baseline gap-3">
          <span className="font-display text-4xl sm:text-5xl font-bold text-[#DDA15E]/85 leading-none tabular-nums">
            {displayIndex}
          </span>
          <span className="text-white/20">/</span>
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#DDA15E]">
            {project.category}
          </span>
          {project.roleBadge && (
            <>
              <span className="text-white/20">·</span>
              <span className="font-mono text-xs text-gray-300">
                {project.roleBadge}
              </span>
            </>
          )}
          {project.statusBadge && (
            <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 font-mono text-[10px] text-gray-300">
              {project.statusBadge}
            </span>
          )}
        </div>

        {/* Title & Outcome Summary */}
        <div className="space-y-2.5">
          <Link href={`/project/${project.id}`} className="inline-block">
            <h3 className="font-display text-2xl sm:text-4xl font-bold text-white group-hover:text-[#DDA15E] transition-colors leading-tight">
              {project.name}
            </h3>
          </Link>
          <p className="text-sm sm:text-base text-gray-300 font-light leading-relaxed max-w-2xl">
            {project.heroDescription}
          </p>
        </div>

        {/* Top 2 Concrete Features */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
          {project.features.slice(0, 2).map((feat, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-xs sm:text-sm text-gray-300 font-light"
            >
              <CheckCircle2 className="w-4 h-4 text-[#DDA15E] shrink-0 mt-0.5" />
              <span className="leading-snug">{feat}</span>
            </li>
          ))}
        </ul>

        {/* Clean Inline Mono Stack Line (No Cluttered Pill Soup) */}
        <p className="font-mono text-xs text-gray-400 pt-1">
          {project.skillsUsed.slice(0, 5).join("  ·  ")}
        </p>

        {/* Action Bar */}
        <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
          <Link
            href={`/project/${project.id}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#DDA15E] hover:bg-[#E9B97E] text-black font-mono text-xs font-bold transition-all shadow-lg shadow-[#DDA15E]/20 group/btn"
          >
            <span>{t("projects.exploreCaseStudy")}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 rtl:group-hover/btn:-translate-x-0.5" />
          </Link>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-white/15 hover:border-[#DDA15E] text-white font-mono text-xs font-semibold transition-colors"
            >
              <span>{t("services.openLiveLink")}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#DDA15E]" />
            </a>
          )}

          <button
            type="button"
            onClick={() => onQuickView(project)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#10171D] border border-white/10 hover:border-white/30 text-gray-200 hover:text-white font-mono text-xs transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-[#DDA15E]" />
            <span>Quick Specs</span>
          </button>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} GitHub`}
            className="p-2.5 rounded-full bg-[#10171D] border border-white/10 hover:border-[#DDA15E] text-gray-300 hover:text-[#DDA15E] transition-colors"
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
          className="block rounded-3xl overflow-hidden border border-white/10 group-hover:border-[#DDA15E]/50 bg-[#10171D] transition-all duration-500 shadow-2xl"
        >
          {mediaSrc ? (
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#090D10]">
              <Image
                src={mediaSrc}
                alt={project.name}
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#10171D]/60 via-transparent to-transparent" />
            </div>
          ) : (
            <div className="p-6 sm:p-7 bg-[radial-gradient(ellipse_at_top_right,rgba(221, 161, 94,0.16),transparent_60%),#10171D] space-y-4">
              <div className="flex items-center justify-between font-mono text-[10px] text-gray-400">
                <span className="text-[#DDA15E] font-bold uppercase tracking-widest">
                  System Architecture Flow
                </span>
                <span>{project.category}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.architectureFlow.map((node, i) => (
                  <div
                    key={node}
                    className="p-3 rounded-2xl bg-[#090D10] border border-white/10 group-hover:border-[#DDA15E]/25 transition-colors flex items-center gap-2.5"
                  >
                    <span className="px-2 py-0.5 rounded-lg bg-[#DDA15E]/15 text-[#DDA15E] font-mono text-[10px] font-bold shrink-0">
                      0{i + 1}
                    </span>
                    <span className="font-mono text-xs text-gray-200 font-medium flex items-center gap-1.5 truncate">
                      <Layers className="w-3 h-3 text-[#DDA15E] shrink-0" />
                      <span className="truncate">{node}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Link>
      </div>
    </motion.article>
  );
};
