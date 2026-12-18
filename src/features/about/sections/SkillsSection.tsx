"use client";

import React, { useState } from "react";
import Link from "next/link";
import { m, AnimatePresence } from "framer-motion";
import { skillCategories } from "@/data/portfolioData";
import { EditorialHeadingReveal } from "@/components/motion/SectionChoreography";
import {
  Smartphone,
  ShieldCheck,
  Server,
  Database,
  Palette,
  Wrench,
  Code,
  Cpu,
  GitBranch,
  Terminal,
  Flame,
  Cloud,
  HardDrive,
  ArrowUpRight,
} from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";

interface ToolItem {
  key: string;
  name: string;
  category: string;
  group: "ide" | "profiling" | "cloud" | "design" | "api";
  icon: React.ElementType;
}

const DOMAIN_ICONS: Record<string, React.ElementType> = {
  Smartphone,
  ShieldCheck,
  Server,
  Database,
  Palette,
  Wrench,
};

/**
 * Redesigned Capabilities & Tooling Showcase (#skills):
 * - Replaces legacy 2x2 Bento card boxes with an Asymmetric 5/7 Architectural Domain Stage
 *   (interactive hairline rail + focused specification viewport).
 * - Replaces stacked tool boxes below with an animated underline tabbar & seamless 1px ledger grid.
 */
export const SkillsSection = () => {
  const { t, locale } = useTranslation();
  const isAr = locale === "ar";
  const [activeDomainIdx, setActiveDomainIdx] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<string>("all");

  const rawTools: ToolItem[] = [
    { key: "tool1", name: t("toolsSetup.items.tool1.name"), category: t("toolsSetup.items.tool1.category"), group: "ide", icon: Code },
    { key: "tool2", name: t("toolsSetup.items.tool2.name"), category: t("toolsSetup.items.tool2.category"), group: "profiling", icon: Cpu },
    { key: "tool3", name: t("toolsSetup.items.tool3.name"), category: t("toolsSetup.items.tool3.category"), group: "profiling", icon: ShieldCheck },
    { key: "tool4", name: t("toolsSetup.items.tool4.name"), category: t("toolsSetup.items.tool4.category"), group: "ide", icon: GitBranch },
    { key: "tool5", name: t("toolsSetup.items.tool5.name"), category: t("toolsSetup.items.tool5.category"), group: "cloud", icon: Server },
    { key: "tool6", name: t("toolsSetup.items.tool6.name"), category: t("toolsSetup.items.tool6.category"), group: "cloud", icon: Flame },
    { key: "tool7", name: t("toolsSetup.items.tool7.name"), category: t("toolsSetup.items.tool7.category"), group: "cloud", icon: Cloud },
    { key: "tool8", name: t("toolsSetup.items.tool8.name"), category: t("toolsSetup.items.tool8.category"), group: "api", icon: Database },
    { key: "tool9", name: t("toolsSetup.items.tool9.name"), category: t("toolsSetup.items.tool9.category"), group: "api", icon: Database },
    { key: "tool10", name: t("toolsSetup.items.tool10.name"), category: t("toolsSetup.items.tool10.category"), group: "api", icon: HardDrive },
    { key: "tool11", name: t("toolsSetup.items.tool11.name"), category: t("toolsSetup.items.tool11.category"), group: "design", icon: Palette },
    { key: "tool12", name: t("toolsSetup.items.tool12.name"), category: t("toolsSetup.items.tool12.category"), group: "api", icon: Terminal },
  ];

  const categories = [
    { id: "all", label: t("toolsSetup.allTab") },
    { id: "ide", label: t("toolsSetup.ideTab") },
    { id: "profiling", label: t("toolsSetup.profilingTab") },
    { id: "cloud", label: t("toolsSetup.cloudTab") },
    { id: "design", label: t("toolsSetup.designTab") },
    { id: "api", label: t("toolsSetup.apiTab") },
  ];

  const filteredTools =
    activeTab === "all"
      ? rawTools
      : rawTools.filter((tool) => tool.group === activeTab);

  const activeCategory = skillCategories[activeDomainIdx] ?? skillCategories[0];
  const ActiveDomainIcon = DOMAIN_ICONS[activeCategory.iconName] ?? Smartphone;
  const activeDomainTitle =
    isAr && activeCategory.titleAr ? activeCategory.titleAr : activeCategory.title;
  const activeDomainSummary =
    isAr && activeCategory.summaryAr ? activeCategory.summaryAr : activeCategory.summary;

  return (
    <section
      id="skills"
      className="relative section-spacing shell-container space-y-16 sm:space-y-20"
    >
      {/* Part 1: Header + Asymmetric Interactive Capability Stage (5 / 7 Split) */}
      <div className="space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/[0.08]">
          <div className="space-y-3.5 max-w-3xl">
            <div className="inline-flex items-center gap-3 text-[11px] font-mono uppercase rtl:normal-case tracking-[0.22em] rtl:tracking-normal text-[#DDA15E]">
              <span className="w-7 h-px bg-gradient-to-r rtl:bg-gradient-to-l from-[#DDA15E]/70 to-transparent" aria-hidden="true" />
              <span>{t("skills.eyebrow")}</span>
            </div>

            <EditorialHeadingReveal>
              <h2 className="font-display text-3xl sm:text-5xl md:text-[3.1rem] font-bold text-white tracking-tight leading-[1.08] rtl:leading-[1.2] text-balance">
                {t("skills.title")}{" "}
                <span className="italic font-semibold text-[#DDA15E] rtl:not-italic block sm:inline">
                  {t("skills.titleAccent")}
                </span>
              </h2>
            </EditorialHeadingReveal>

            <p className="max-w-2xl text-gray-300 text-sm sm:text-base font-light leading-relaxed">
              {t("skills.subtitle")}
            </p>
          </div>

          <Link
            href="/work"
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-[#10171D] border border-white/10 hover:border-[#DDA15E]/50 text-xs font-mono font-semibold text-[#DDA15E] hover:text-[#E9B97E] transition-colors shrink-0 self-start lg:self-auto"
          >
            <span>{t("skills.exploreAppliedWork")}</span>
            <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
          </Link>
        </div>

        {/* 12-Col Asymmetric Domain Selector Rail + Focused Specification Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Mobile & Tablet Horizontal Domain Pills (immediate above-the-fold feedback!) */}
          <div
            role="tablist"
            aria-label={t("skills.selectDomainHint")}
            className="lg:hidden flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          >
            {skillCategories.map((cat, idx) => {
              const title = isAr && cat.titleAr ? cat.titleAr : cat.title;
              const isSelected = activeDomainIdx === idx;
              return (
                <button
                  key={`mob-${cat.title}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveDomainIdx(idx)}
                  className={`shrink-0 inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full border font-mono text-xs font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#10171D] border-[#DDA15E]/60 text-[#E9B97E]"
                      : "bg-[#0C1319]/70 border-white/10 text-gray-300 hover:border-white/25"
                  }`}
                >
                  <span dir="ltr" className={isSelected ? "text-[#DDA15E]" : "text-gray-500"}>
                    0{idx + 1}
                  </span>
                  <span className="whitespace-nowrap">{title}</span>
                </button>
              );
            })}
          </div>

          {/* Desktop Start Rail (5 cols): Frameless Hairline Selector List */}
          <div
            role="tablist"
            aria-label={t("skills.selectDomainHint")}
            className="hidden lg:block lg:col-span-5 divide-y divide-white/[0.08] border-y border-white/[0.08]"
          >
            {skillCategories.map((cat, idx) => {
              const Icon = DOMAIN_ICONS[cat.iconName] ?? Smartphone;
              const title = isAr && cat.titleAr ? cat.titleAr : cat.title;
              const isSelected = activeDomainIdx === idx;
              const numLabel = `0${idx + 1}`;

              return (
                <button
                  key={cat.title}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveDomainIdx(idx)}
                  className={`relative w-full text-start py-5 px-3 sm:px-4 flex items-center justify-between gap-4 transition-colors cursor-pointer group ${
                    isSelected
                      ? "bg-[#0C1319]/90"
                      : "hover:bg-[#0C1319]/40"
                  }`}
                >
                  {/* Animated Active Edge Indicator */}
                  {isSelected && (
                    <m.span
                      layoutId="activeSkillRail"
                      transition={{ stiffness: 280, damping: 28, type: "spring" }}
                      className="absolute inset-y-2 start-0 w-[3px] rounded-full bg-[#DDA15E]"
                      aria-hidden="true"
                    />
                  )}

                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      dir="ltr"
                      className={`font-display text-2xl sm:text-3xl font-bold tabular-nums transition-colors ${
                        isSelected
                          ? "text-[#DDA15E]"
                          : "text-gray-600 group-hover:text-gray-400"
                      }`}
                    >
                      {numLabel}
                    </span>

                    <div className="min-w-0 space-y-0.5">
                      <h3
                        className={`font-display text-base sm:text-lg font-bold transition-colors leading-snug ${
                          isSelected
                            ? "text-white"
                            : "text-gray-300 group-hover:text-white"
                        }`}
                      >
                        {title}
                      </h3>
                      <p dir="ltr" className="font-mono text-[11px] text-gray-500 rtl:text-end truncate">
                        {cat.skills.slice(0, 3).join(" · ")}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`p-2 rounded-lg border transition-colors shrink-0 ${
                      isSelected
                        ? "bg-[#10171D] border-[#DDA15E]/45 text-[#DDA15E]"
                        : "bg-transparent border-white/[0.06] text-gray-500 group-hover:text-gray-300"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* End Stage (7 cols): Focused Domain Blueprint Viewport */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl sm:rounded-3xl bg-[#0C1319]/90 border border-white/10 overflow-hidden shadow-2xl">
              {/* Studio Chrome Header */}
              <div className="flex items-center justify-between gap-2 px-5 py-3.5 bg-[#10171D] border-b border-white/[0.08] font-mono text-[11px]">
                <div className="flex items-center gap-2 text-gray-400">
                  <span className="w-2 h-2 rounded-full bg-[#DDA15E] shrink-0" />
                  <span className="text-gray-200 font-semibold">
                    {isAr
                      ? `المجال 0${activeDomainIdx + 1} / 0${skillCategories.length}`
                      : `DOMAIN 0${activeDomainIdx + 1} / 0${skillCategories.length}`}
                  </span>
                </div>
                <span className="text-[#98C1C9] font-medium shrink-0">
                  {isAr
                    ? `${activeCategory.skills.length} وحدات أساسية`
                    : `${activeCategory.skills.length} CORE MODULES`}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <m.div
                  key={activeCategory.title}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="p-5 sm:p-8 space-y-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-2xl bg-[#10171D] border border-[#2A6F7D]/45 text-[#DDA15E] shrink-0">
                      <ActiveDomainIcon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                        {activeDomainTitle}
                      </h3>
                      {activeDomainSummary && (
                        <p className="text-sm text-gray-300 font-light leading-relaxed">
                          {activeDomainSummary}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Clean Hairline Specification Matrix (Zero Rounded Pill Soup) */}
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase rtl:normal-case tracking-widest rtl:tracking-normal text-[#DDA15E]/90">
                      <span>{t("skills.domainSpecsLabel")}</span>
                      <span className="text-gray-500">
                        {isAr ? "إنتاجي · موثّق" : "PROD · VERIFIED"}
                      </span>
                    </div>

                    <div
                      dir="ltr"
                      className="grid grid-cols-1 sm:grid-cols-2 border-t border-s border-white/[0.08] rounded-xl overflow-hidden"
                    >
                      {activeCategory.skills.map((skill, sIdx) => (
                        <div
                          key={skill}
                          className="flex items-center justify-between gap-3 px-4 py-3.5 border-e border-b border-white/[0.08] bg-[#090D10]/70 hover:bg-[#10171D]/85 transition-colors"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="font-mono text-[10px] text-[#DDA15E]/70 tabular-nums shrink-0">
                              {sIdx + 1 < 10 ? `0${sIdx + 1}` : sIdx + 1}
                            </span>
                            <span className="font-mono text-xs text-gray-100 font-medium truncate">
                              {skill}
                            </span>
                          </div>
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#2A6F7D] shrink-0"
                            aria-hidden="true"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Part 2: Seamless Hairline Tooling Ledger (Zero Outer Box Container) */}
      <div className="space-y-6 pt-4">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-1.5">
            <span className="font-mono text-[11px] font-bold uppercase rtl:normal-case tracking-[0.2em] rtl:tracking-normal text-[#DDA15E]">
              {t("toolsSetup.badge")}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {t("toolsSetup.title")}
            </h3>
          </div>

          {/* Underline Filter Tabs */}
          <div
            role="tablist"
            aria-label={t("toolsSetup.badge")}
            className="flex items-center gap-5 sm:gap-6 overflow-x-auto border-b border-white/10 no-scrollbar"
          >
            {categories.map((cat) => {
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(cat.id)}
                  className={`relative py-2.5 min-h-[44px] flex items-center font-mono text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? "text-[#DDA15E]"
                      : "text-gray-400 hover:text-gray-200"
                  }`}
                >
                  <span>{cat.label}</span>
                  {isActive && (
                    <m.span
                      layoutId="activeToolUnderline"
                      transition={{ stiffness: 300, damping: 30, type: "spring" }}
                      className="absolute bottom-0 inset-x-0 h-[2px] bg-[#DDA15E]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 1px Architectural Hairline Grid */}
        <m.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-s border-white/[0.08] rounded-2xl overflow-hidden bg-[#090D10]/55"
        >
          <AnimatePresence mode="popLayout">
            {filteredTools.map((tItem, tIdx) => {
              const Icon = tItem.icon;
              return (
                <m.div
                  key={tItem.key}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="p-4 sm:p-5 border-e border-b border-white/[0.08] hover:bg-[#10171D]/80 transition-colors flex items-center justify-between gap-3.5 group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="p-2 rounded-lg bg-[#10171D] border border-white/10 text-[#DDA15E] group-hover:border-[#DDA15E]/45 transition-colors shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h4 dir="ltr" className="font-display text-sm font-bold text-white truncate rtl:text-end">
                        {tItem.name}
                      </h4>
                      <p className="text-[11px] font-mono text-gray-400 truncate mt-0.5">
                        {tItem.category}
                      </p>
                    </div>
                  </div>
                  <span
                    dir="ltr"
                    className="font-mono text-[10px] text-gray-600 group-hover:text-[#DDA15E]/80 transition-colors tabular-nums shrink-0"
                  >
                    {tIdx + 1 < 10 ? `0${tIdx + 1}` : tIdx + 1}
                  </span>
                </m.div>
              );
            })}
          </AnimatePresence>
        </m.div>
      </div>
    </section>
  );
};
