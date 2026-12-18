"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skillCategories } from "@/data/portfolioData";
import {
  Smartphone,
  ShieldCheck,
  Server,
  Database,
  Palette,
  Wrench,
  CheckCircle2,
  Code,
  Cpu,
  GitBranch,
  Terminal,
  Flame,
  Cloud,
  HardDrive,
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

export const SkillsSection = () => {
  const { t, locale } = useTranslation();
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

  return (
    <section
      id="skills"
      className="py-20 md:py-28 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto border-b border-white/[0.06] space-y-14"
    >
      {/* Editorial Header */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DDA15E]/10 border border-[#DDA15E]/25 text-[#DDA15E] font-mono text-xs font-semibold uppercase tracking-[0.18em]">
          <span>{t("skills.badge")}</span>
        </div>

        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-[1.08] rtl:leading-[1.22]">
          {t("skills.title")}{" "}
          <span className="italic font-semibold text-[#DDA15E] rtl:not-italic block sm:inline">
            {t("skills.titleAccent")}
          </span>
        </h2>

        <p className="max-w-3xl text-gray-300 text-base font-light leading-relaxed">
          {t("skills.subtitle")}
        </p>
      </div>

      {/* Balanced 2x2 Architectural Capability Domains (Zero Orphan Slots) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories.map((cat, idx) => {
          const Icon = DOMAIN_ICONS[cat.iconName] ?? Smartphone;
          const domainTitle = locale === "ar" && cat.titleAr ? cat.titleAr : cat.title;
          const domainSummary = locale === "ar" && cat.summaryAr ? cat.summaryAr : cat.summary;

          return (
            <motion.article
              key={cat.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group p-6 sm:p-8 rounded-3xl bg-[#10171D] border border-white/10 hover:border-[#DDA15E]/45 transition-colors duration-300 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-[#DDA15E]/10 border border-[#DDA15E]/20 text-[#DDA15E]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs text-[#DDA15E] font-bold">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#DDA15E] transition-colors leading-snug">
                  {domainTitle}
                </h3>

                {domainSummary && (
                  <p className="text-xs sm:text-sm text-gray-400 font-light leading-relaxed">
                    {domainSummary}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.08]">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-mono text-gray-200 hover:border-[#DDA15E]/40 hover:text-[#DDA15E] transition-colors inline-flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3 h-3 text-[#DDA15E] shrink-0" />
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Integrated Filterable Daily Tooling Ecosystem */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#10171D]/60 border border-white/10 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#DDA15E]">
              {t("toolsSetup.badge")}
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
              {t("toolsSetup.title")}
            </h3>
          </div>

          <div
            role="tablist"
            aria-label={t("toolsSetup.badge")}
            className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
          >
            {categories.map((cat) => {
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full font-mono text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? "bg-[#DDA15E] text-black font-bold"
                      : "bg-[#090D10] border border-white/10 text-gray-400 hover:text-white hover:border-white/25"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          <AnimatePresence mode="popLayout">
            {filteredTools.map((tItem) => {
              const Icon = tItem.icon;
              return (
                <motion.div
                  key={tItem.key}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22 }}
                  className="p-4 rounded-2xl bg-[#090D10]/80 border border-white/[0.08] hover:border-[#DDA15E]/40 transition-colors flex items-center gap-3.5 group"
                >
                  <div className="p-2.5 rounded-xl bg-[#DDA15E]/10 border border-[#DDA15E]/20 text-[#DDA15E] group-hover:bg-[#DDA15E] group-hover:text-black transition-colors shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-display text-sm font-bold text-white truncate">
                      {tItem.name}
                    </h4>
                    <p className="text-[11px] font-mono text-gray-400 truncate">
                      {tItem.category}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
