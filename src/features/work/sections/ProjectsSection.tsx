"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Search,
  X,
  Rows3,
  List,
  Code,
  ArrowUpRight,
  Eye,
} from "lucide-react";
import { Github } from "@/components/icons/SocialIcons";
import { projects, ProjectModel } from "@/data/portfolioData";
import { EditorialCaseRow } from "@/components/shared/EditorialCaseRow";
import { ProjectQuickModal } from "@/components/shared/ProjectQuickModal";
import { useTranslation } from "@/context/LanguageContext";

/**
 * Full Case Studies showcase on /work with category filtering, search,
 * Editorial Showcase view, and compact Executive Index view.
 */
export const ProjectsSection = () => {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [viewMode, setViewMode] = useState<"editorial" | "index">("editorial");
  const [activeProject, setActiveProject] = useState<ProjectModel | null>(null);

  const categories = [
    { key: "All", label: t("projects.all") },
    { key: "Mobile", label: t("projects.mobile") },
    { key: "Desktop", label: t("projects.desktop") },
    { key: "Other", label: t("projects.other") },
  ];

  const getCategoryCount = (categoryKey: string) => {
    if (categoryKey === "All") return projects.length;
    return projects.filter((p) => p.category === categoryKey).length;
  };

  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      selectedCategory === "All" || project.category === selectedCategory;

    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      project.name.toLowerCase().includes(query) ||
      project.heroDescription.toLowerCase().includes(query) ||
      project.skillsUsed.some((s) => s.toLowerCase().includes(query)) ||
      project.techMobile.some((tech) => tech.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });

  return (
    <section
      id="projects"
      className="py-16 md:py-24 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto border-b border-white/[0.06]"
    >
      {/* Work Page Header */}
      <div className="space-y-4 mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E58A2B]/10 border border-[#E58A2B]/20 text-[#E58A2B] font-mono text-xs font-semibold uppercase tracking-[0.2em]">
          <span>{t("projects.badge")}</span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-[1.08]">
          {t("projects.title")} <br className="hidden sm:block" />
          <span className="text-gray-400 font-normal">
            {t("projects.subtitle")}
          </span>
        </h1>

        <p className="max-w-2xl text-gray-300 text-sm sm:text-base font-light leading-relaxed">
          {t("featuredProjects.subtitle")}
        </p>

        {/* Live Search, Category Filter & View Toggle */}
        <div className="pt-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-t border-white/10">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const count = getCategoryCount(cat.key);
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold transition-all duration-300 cursor-pointer ${
                    selectedCategory === cat.key
                      ? "bg-[#E58A2B] text-black shadow-lg shadow-[#E58A2B]/20 font-bold"
                      : "bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 hover:border-[#E58A2B]/40"
                  }`}
                >
                  {cat.label} <span className="opacity-75 text-[10px]">({count})</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1 md:w-64">
              <Search className="w-4 h-4 text-gray-400 absolute start-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search stack, tech, or title..."
                className="w-full ps-10 pe-8 py-2 rounded-full bg-[#15171E] border border-white/10 focus:border-[#E58A2B] text-xs font-mono text-white focus:outline-none placeholder:text-gray-500 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute end-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center p-1 rounded-full bg-[#15171E] border border-white/10 shrink-0">
              <button
                type="button"
                onClick={() => setViewMode("editorial")}
                aria-label="Editorial Showcase View"
                className={`p-2 rounded-full transition-colors cursor-pointer ${
                  viewMode === "editorial"
                    ? "bg-[#E58A2B] text-black"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Rows3 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("index")}
                aria-label="Compact Index View"
                className={`p-2 rounded-full transition-colors cursor-pointer ${
                  viewMode === "index"
                    ? "bg-[#E58A2B] text-black"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Empty Search Fallback */}
      {filteredProjects.length === 0 && (
        <div className="py-20 text-center space-y-3 bg-[#15171E] rounded-2xl border border-white/10">
          <Code className="w-12 h-12 text-[#E58A2B] mx-auto opacity-80" />
          <h3 className="font-display text-xl font-bold text-white">No projects found</h3>
          <p className="text-gray-400 text-sm font-mono">
            No case studies match &quot;{searchQuery}&quot;. Try resetting your filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All");
            }}
            className="mt-2 px-5 py-2 rounded-full bg-white/10 hover:bg-[#E58A2B] hover:text-black font-mono text-xs text-gray-300 font-bold transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Editorial Full-Width Case Rows */}
      {viewMode === "editorial" && filteredProjects.length > 0 && (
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
      )}

      {/* Compact Executive Index Ledger */}
      {viewMode === "index" && filteredProjects.length > 0 && (
        <div className="divide-y divide-white/10 border-t border-b border-white/10">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.04 }}
              className="group py-5 px-2 sm:px-4 hover:bg-white/[0.02] transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex items-start sm:items-center gap-5">
                <span className="font-display text-2xl font-bold text-[#E58A2B] shrink-0 tabular-nums">
                  0{idx + 1}
                </span>

                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link href={`/project/${project.id}`}>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-white group-hover:text-[#E58A2B] transition-colors">
                        {project.name}
                      </h3>
                    </Link>
                    <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 font-mono text-[10px] text-[#E58A2B]">
                      {project.category}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 font-mono">
                    {project.skillsUsed.join(" · ")}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#15171E] border border-white/10 hover:border-[#E58A2B]/50 text-xs font-mono text-gray-300 hover:text-white transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-[#E58A2B]" />
                  <span>Specs</span>
                </button>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full border border-white/10 hover:border-[#E58A2B] text-xs font-mono text-gray-300 hover:text-white transition-colors"
                  >
                    <span>Live</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#E58A2B]" />
                  </a>
                )}

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Repo"
                  className="p-2 rounded-full bg-[#15171E] border border-white/10 hover:border-[#E58A2B] text-gray-300 hover:text-[#E58A2B] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                </a>

                <Link
                  href={`/project/${project.id}`}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[#E58A2B] hover:bg-[#F5A642] text-black text-xs font-mono font-bold transition-colors"
                >
                  <span>{t("projects.exploreCaseStudy")}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <ProjectQuickModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
};
