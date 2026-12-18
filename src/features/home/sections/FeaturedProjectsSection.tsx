"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects, ProjectModel } from "@/data/portfolioData";
import { EditorialCaseRow } from "@/components/shared/EditorialCaseRow";
import { ProjectQuickModal } from "@/components/shared/ProjectQuickModal";
import { useTranslation } from "@/context/LanguageContext";
import {
  EditorialHeadingReveal,
  SectionDepthReveal,
} from "@/components/motion/SectionChoreography";

/**
 * Editorial showcase of flagship projects on Home, replacing traditional card grids
 * with alternating asymmetric case study rows.
 */
export const FeaturedProjectsSection = () => {
  const { t } = useTranslation();
  const [activeProject, setActiveProject] = useState<ProjectModel | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: t("projects.all") },
    { id: "mobile", label: t("projects.mobile") },
    { id: "desktop", label: t("projects.desktop") },
  ];

  const filteredProjects = projects
    .filter((p) => {
      if (selectedCategory === "all") return p.isFeatured;
      if (selectedCategory === "mobile")
        return p.category.toLowerCase().includes("mobile") || p.techMobile.length > 0;
      if (selectedCategory === "desktop")
        return (
          p.category.toLowerCase().includes("desktop") ||
          p.category.toLowerCase().includes("other")
        );
      return p.isFeatured;
    })
    .slice(0, 3);

  return (
    <section
      id="projects"
      className="section-spacing shell-container"
    >
      <SectionDepthReveal>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
        <div className="max-w-3xl space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DDA15E]/10 border border-[#DDA15E]/20 text-[#DDA15E] text-xs font-mono font-semibold">
            <span className="text-[#94A3B8] font-mono font-bold">{"// 02"}</span>
            <span className="text-white/20">|</span>
            <span className="uppercase tracking-wider">{t("featuredProjects.badge")}</span>
          </div>
          <EditorialHeadingReveal>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight text-balance">
              {t("featuredProjects.title")}
            </h2>
          </EditorialHeadingReveal>
          <p className="text-gray-300 text-sm sm:text-base font-light leading-relaxed">
            {t("featuredProjects.subtitle")}
          </p>
        </div>

        <Link
          href="/work"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 hover:border-[#DDA15E] bg-[#10171D] text-gray-300 hover:text-[#DDA15E] font-mono text-xs font-semibold transition-all self-start md:self-auto shrink-0"
        >
          <span>
            {t("featuredProjects.viewAll")} ({projects.length})
          </span>
          <ArrowUpRight className="w-4 h-4 text-[#DDA15E] rtl:rotate-180" />
        </Link>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-white/10">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-1.5 rounded-full font-mono text-xs font-bold transition-all border cursor-pointer ${
                isSelected
                  ? "bg-[#DDA15E] text-black border-[#DDA15E] shadow-md shadow-[#DDA15E]/20"
                  : "bg-white/5 text-gray-300 border-white/10 hover:border-white/25"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Asymmetric Editorial Case Rows */}
      <div>
        {filteredProjects.map((project, idx) => (
          <EditorialCaseRow
            key={project.id}
            project={project}
            index={idx}
            onQuickView={setActiveProject}
          />
        ))}
      </div>
      </SectionDepthReveal>

      <ProjectQuickModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
};
