"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { m } from "framer-motion";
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
import {
  projects,
  ProjectModel,
  PlatformDiscipline,
} from "@/data/portfolioData";
import { EditorialCaseRow } from "@/components/shared/EditorialCaseRow";
import { ProjectQuickModal } from "@/components/shared/ProjectQuickModal";
import { EditorialHeadingReveal } from "@/components/motion/SectionChoreography";
import { useTranslation } from "@/context/LanguageContext";

type PlatformFilterKey = "All" | PlatformDiscipline;

const PLATFORM_FALLBACK_MATCH: Record<PlatformDiscipline, (p: ProjectModel) => boolean> = {
  mobile: (p) => p.platforms?.includes("mobile") ?? p.category === "Mobile",
  desktop: (p) => p.platforms?.includes("desktop") ?? p.category === "Desktop",
  web: (p) => p.platforms?.includes("web") ?? p.category === "Other",
};

/**
 * Redesigned /work Case Studies Archive matching the Dark Editorial Atelier system:
 * - Adaptive .shell-container framing with Von Restorff isolated primary gold CTA
 * - Platform-discipline filters (Mobile / Desktop / Web & AI) replacing "Other"
 * - Two-tier Editorial View (Flagships + Compact Archive Ledger) plus full Ledger View
 */
export const ProjectsSection = () => {
  const { t, locale } = useTranslation();
  const isAr = locale === "ar";
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformFilterKey>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [viewMode, setViewMode] = useState<"editorial" | "index">("editorial");
  const [activeProject, setActiveProject] = useState<ProjectModel | null>(null);

  const categories: { key: PlatformFilterKey; label: string }[] = [
    { key: "All", label: t("projects.all") },
    { key: "mobile", label: t("projects.mobile") },
    { key: "desktop", label: t("projects.desktop") },
    { key: "web", label: t("projects.other") },
  ];

  const getCategoryCount = (key: PlatformFilterKey) => {
    if (key === "All") return projects.length;
    return projects.filter(PLATFORM_FALLBACK_MATCH[key]).length;
  };

  const filteredProjects = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return projects.filter((project) => {
      const matchesPlatform =
        selectedPlatform === "All" ||
        PLATFORM_FALLBACK_MATCH[selectedPlatform](project);

      if (!matchesPlatform) return false;
      if (!query) return true;

      return (
        project.name.toLowerCase().includes(query) ||
        (project.nameAr && project.nameAr.toLowerCase().includes(query)) ||
        project.heroDescription.toLowerCase().includes(query) ||
        (project.heroDescriptionAr &&
          project.heroDescriptionAr.toLowerCase().includes(query)) ||
        project.skillsUsed.some((s) => s.toLowerCase().includes(query)) ||
        project.techMobile.some((tech) => tech.toLowerCase().includes(query)) ||
        project.techBackend.some((tech) => tech.toLowerCase().includes(query))
      );
    });
  }, [selectedPlatform, searchQuery]);

  const isDefaultUnfiltered =
    selectedPlatform === "All" && searchQuery.trim() === "";

  const flagshipProjects = useMemo(() => {
    const base = isDefaultUnfiltered
      ? filteredProjects.filter((p) => p.isFeatured)
      : filteredProjects;

    // Group Spotlight ecosystems first (`12 cols`), followed by paired Studio cards (`6 cols`)
    return [...base].sort((a, b) => {
      const aWeight = a.layoutWeight === "spotlight" ? 0 : 1;
      const bWeight = b.layoutWeight === "spotlight" ? 0 : 1;
      return aWeight - bWeight;
    });
  }, [filteredProjects, isDefaultUnfiltered]);

  const archiveProjects = isDefaultUnfiltered
    ? filteredProjects.filter((p) => !p.isFeatured)
    : [];

  // Prevent trailing solo 6-col card from leaving an awkward empty half-row on desktop
  const resolvedShowcaseCards = useMemo(() => {
    const cardIndices: number[] = [];
    const items = flagshipProjects.map((project, idx) => {
      const weight: "spotlight" | "card" =
        project.layoutWeight === "spotlight" ? "spotlight" : "card";
      if (weight === "card") cardIndices.push(idx);
      return { project, weight };
    });

    if (cardIndices.length % 2 === 1) {
      const lastCardIdx = cardIndices[cardIndices.length - 1];
      if (lastCardIdx !== undefined) {
        items[lastCardIdx] = { ...items[lastCardIdx], weight: "spotlight" };
      }
    }

    return items;
  }, [flagshipProjects]);

  const renderLedgerRow = (project: ProjectModel, displayNum: string, delayIdx: number) => {
    const title = isAr && project.nameAr ? project.nameAr : project.name;
    const timeline = isAr && project.timelineAr ? project.timelineAr : project.timeline;

    return (
      <m.div
        key={project.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, delay: delayIdx * 0.04 }}
        className="group py-4 sm:py-5 px-2 sm:px-4 hover:bg-[#0C1319]/75 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-4"
      >
        <div className="flex items-start sm:items-center gap-4 sm:gap-5 min-w-0">
          <span
            dir="ltr"
            className="font-display text-2xl font-bold text-[#DDA15E]/85 shrink-0 tabular-nums"
          >
            {displayNum}
          </span>

          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Link href={`/project/${project.id}`}>
                <h3 className="font-display text-lg sm:text-xl font-bold text-white group-hover:text-[#DDA15E] transition-colors">
                  {title}
                </h3>
              </Link>
              <span
                dir="ltr"
                className="px-2 py-0.5 rounded-full bg-[#10171D] border border-[#2A6F7D]/45 font-mono text-[10px] text-[#98C1C9]"
              >
                {project.platforms?.join(" · ") || project.category}
              </span>
              {timeline && (
                <span className="font-mono text-[10px] text-gray-500">
                  {timeline}
                </span>
              )}
            </div>
            <p dir="ltr" className="text-xs text-gray-400 font-mono truncate">
              {project.skillsUsed.join(" · ")}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setActiveProject(project)}
            className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-3.5 py-1.5 rounded-full bg-[#10171D] border border-white/10 hover:border-[#DDA15E]/50 text-xs font-mono text-gray-300 hover:text-white transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-[#DDA15E]" />
            <span>{t("projects.specsShort")}</span>
          </button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 min-h-[44px] sm:min-h-[38px] px-3.5 py-1.5 rounded-full border border-white/10 hover:border-[#DDA15E] text-xs font-mono text-gray-300 hover:text-white transition-colors"
            >
              <span>{t("projects.liveShort")}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#DDA15E] rtl:-scale-x-100" />
            </a>
          )}

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} GitHub`}
            className="inline-flex items-center justify-center w-11 h-11 sm:w-9 sm:h-9 rounded-full bg-[#10171D] border border-white/10 hover:border-[#DDA15E]/50 text-gray-300 hover:text-[#DDA15E] transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
          </a>

          <Link
            href={`/project/${project.id}`}
            className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-4 py-1.5 rounded-full bg-[#10171D] border border-[#DDA15E]/50 hover:bg-[#DDA15E] text-[#E9B97E] hover:text-[#090D10] text-xs font-mono font-bold transition-colors"
          >
            <span>{t("projects.exploreCaseStudy")}</span>
            <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
          </Link>
        </div>
      </m.div>
    );
  };

  return (
    <section
      id="projects"
      className="relative section-spacing shell-container"
    >
      {/* Editorial Atelier Work Hero Header */}
      <div className="space-y-6 pb-8 border-b border-white/[0.08]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-3 text-[11px] font-mono uppercase rtl:normal-case tracking-[0.22em] rtl:tracking-normal text-[#DDA15E]">
              <span className="w-7 h-px bg-gradient-to-r rtl:bg-gradient-to-l from-[#DDA15E]/70 to-transparent" aria-hidden="true" />
              <span>{t("projects.heroEyebrow")}</span>
            </div>

            <EditorialHeadingReveal>
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] 2xl:text-6xl font-bold text-white tracking-tight leading-[1.08] text-balance">
                {t("projects.title")}{" "}
                <span className="block text-[#DDA15E] italic rtl:not-italic font-semibold mt-1">
                  {t("projects.subtitle")}
                </span>
              </h1>
            </EditorialHeadingReveal>

            <p className="max-w-2xl text-gray-300 text-sm sm:text-base 2xl:text-lg font-light leading-relaxed">
              {t("projects.heroDesc")}
            </p>
          </div>

          {/* Right Action & Architectural Proof Summary (Single Solid Gold CTA) */}
          <div className="flex flex-col items-start lg:items-end gap-4 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#DDA15E] hover:bg-[#E9B97E] text-[#090D10] font-bold text-xs sm:text-sm transition-colors shadow-lg shadow-[#DDA15E]/20 group"
            >
              <span>{t("projects.startSimilar")}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
            </Link>

            <div className="flex flex-wrap items-center gap-5 text-xs border-t border-white/[0.08] pt-3">
              <div>
                <span dir="ltr" className="font-mono font-bold text-[#DDA15E] text-sm me-1.5">
                  0{projects.length}
                </span>
                <span className="text-gray-400 font-light">{t("projects.proofSystems")}</span>
              </div>
              <span className="text-white/15" aria-hidden="true">
                |
              </span>
              <div>
                <span className="font-mono font-semibold text-gray-200">{t("projects.proofPlatforms")}</span>
              </div>
              <span className="text-white/15 hidden sm:inline" aria-hidden="true">
                |
              </span>
              <div className="hidden sm:block">
                <span dir="ltr" className="font-mono font-semibold text-[#98C1C9]">{t("projects.proofDelivery")}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Streamlined Platform Filter, Search & View Mode Bar */}
        <div className="pt-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-t border-white/[0.07]">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const count = getCategoryCount(cat.key);
              const isActive = selectedPlatform === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedPlatform(cat.key)}
                  className={`relative inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold transition-colors duration-300 cursor-pointer border z-10 ${
                    isActive
                      ? "border-[#DDA15E]/65 text-[#DDA15E]"
                      : "bg-transparent border-white/10 text-gray-300 hover:bg-[#10171D]/70 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <m.span
                      layoutId="workFilterPill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#10171D] -z-10"
                    />
                  )}
                  <span>{cat.label}</span>
                  <span dir="ltr" className="opacity-70 text-[10px]">
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            <div className="relative flex-1 md:w-64">
              <Search className="w-4 h-4 text-gray-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("projects.searchPlaceholder")}
                className="w-full min-h-[44px] sm:min-h-[38px] ps-10 pe-11 py-1.5 rounded-full bg-[#10171D] border border-white/10 focus:border-[#DDA15E]/60 text-base sm:text-xs font-mono text-white focus:outline-none placeholder:text-gray-500 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label={t("projects.clearSearch")}
                  className="absolute end-1 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-full text-xs text-gray-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center p-1 rounded-full bg-[#10171D] border border-white/10 shrink-0">
              <button
                type="button"
                onClick={() => setViewMode("editorial")}
                aria-label={t("projects.editorialViewLabel")}
                title={t("projects.editorialViewLabel")}
                className={`w-10 h-10 sm:w-9 sm:h-9 inline-flex items-center justify-center rounded-full transition-colors cursor-pointer ${
                  viewMode === "editorial"
                    ? "bg-[#152129] text-[#DDA15E]"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Rows3 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("index")}
                aria-label={t("projects.indexViewLabel")}
                title={t("projects.indexViewLabel")}
                className={`w-10 h-10 sm:w-9 sm:h-9 inline-flex items-center justify-center rounded-full transition-colors cursor-pointer ${
                  viewMode === "index"
                    ? "bg-[#152129] text-[#DDA15E]"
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
        <div className="my-12 py-16 px-4 text-center space-y-3 bg-[#10171D]/80 rounded-2xl border border-white/10">
          <Code className="w-10 h-10 text-[#DDA15E] mx-auto opacity-80" />
          <h3 className="font-display text-xl font-bold text-white">
            {t("projects.noResultsTitle")}
          </h3>
          <p className="text-gray-400 text-sm font-light max-w-md mx-auto">
            {t("projects.noResultsDesc")}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedPlatform("All");
            }}
            className="mt-2 min-h-[40px] px-5 py-2 rounded-full bg-[#152129] border border-[#DDA15E]/50 hover:bg-[#DDA15E] text-[#E9B97E] hover:text-[#090D10] font-mono text-xs font-bold transition-colors cursor-pointer"
          >
            {t("projects.resetFilters")}
          </button>
        </div>
      )}

      {/* Hybrid Depth-Driven Architectural Showcase (Spotlight 12-col + Studio 6-col Pairs) */}
      {viewMode === "editorial" && filteredProjects.length > 0 && (
        <div className="pt-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {resolvedShowcaseCards.map(({ project, weight }, idx) => (
              <EditorialCaseRow
                key={project.id}
                project={project}
                index={idx}
                variant={weight}
                onQuickView={setActiveProject}
              />
            ))}
          </div>

          {archiveProjects.length > 0 && (
            <div className="pt-10 border-t border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-mono text-xs uppercase rtl:normal-case tracking-[0.22em] rtl:tracking-normal text-[#DDA15E] font-semibold">
                  {t("projects.archiveHeading")}
                </h2>
                <span dir="ltr" className="font-mono text-[11px] text-gray-500">
                  0{flagshipProjects.length + 1} – 0{filteredProjects.length}
                </span>
              </div>

              <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {archiveProjects.map((project, idx) =>
                  renderLedgerRow(
                    project,
                    `0${flagshipProjects.length + idx + 1}`,
                    idx
                  )
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Full Compact Ledger View */}
      {viewMode === "index" && filteredProjects.length > 0 && (
        <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
          {filteredProjects.map((project, idx) =>
            renderLedgerRow(project, idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`, idx)
          )}
        </div>
      )}

      <ProjectQuickModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
};
