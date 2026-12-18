"use client";

import React, { useState } from "react";
import { m } from "framer-motion";
import {
  CheckCircle2,
  Cpu,
  Database,
  ExternalLink,
  FolderTree,
  Globe,
  Layers,
  Server,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { ProjectModel } from "@/data/portfolioData";
import { ProjectCaseStudy } from "@/data/projectCaseStudies";
import {
  EditorialHeadingReveal,
  EditorialRuleReveal,
  EditorialStaggerGroup,
  EditorialStaggerItem,
  LUXURY_EASE,
  SectionStageEntrance,
} from "@/components/motion/SectionChoreography";
import { SectionTransitionBridge } from "@/components/motion/SectionTransitionBridge";
import { useTranslation } from "@/context/LanguageContext";

interface CaseTechnicalDeepDiveProps {
  project: ProjectModel;
  caseStudy?: ProjectCaseStudy;
}

type TechTabId = "engines" | "architecture" | "web" | "qa";

/**
 * Act 2 (`#case-engineering` & `#case-challenges`):
 * Deep Technical Blueprint for Senior Engineers & Tech Leads — organized into 4 focused tabs
 * (Native Engines · Clean Arch & Storage · Web Endpoints · QA/Privacy/Credits) plus ADR decisions.
 */
export const CaseTechnicalDeepDive = ({
  project,
  caseStudy,
}: CaseTechnicalDeepDiveProps) => {
  const { t, locale } = useTranslation();
  const isAr = locale === "ar";
  const [activeTab, setActiveTab] = useState<TechTabId>("engines");

  const tabs: { id: TechTabId; label: string; icon: React.ElementType }[] = [
    {
      id: "engines",
      label: isAr ? "المحركات الأصلية (Kotlin / Swift / C++)" : "Native OS Engines",
      icon: Cpu,
    },
    {
      id: "architecture",
      label: isAr ? "المعمارية وقواعد Drift" : "Architecture & Storage",
      icon: FolderTree,
    },
    {
      id: "web",
      label: isAr ? "بوابة الويب والـ Endpoints" : "Web Portal & APIs",
      icon: Globe,
    },
    {
      id: "qa",
      label: isAr ? "الاختبارات، الخصوصية، والمصادر" : "QA, Privacy & Credits",
      icon: ShieldCheck,
    },
  ];

  return (
    <>
      <section
        id="case-engineering"
        className="relative bg-[#0C1319]/75 border-y border-white/[0.06]"
      >
        <div className="section-spacing shell-container space-y-8">
          {/* Technical Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-white/[0.08]">
            <div className="space-y-2.5 max-w-3xl">
              <EditorialRuleReveal withRule={false}>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2A6F7D]/15 border border-[#2A6F7D]/40 text-[#98C1C9] font-mono text-[11px] font-semibold uppercase rtl:normal-case tracking-[0.18em] rtl:tracking-normal">
                  <span className="text-[#DDA15E]">{"// 02"}</span>
                  <span className="text-white/20">|</span>
                  <span>{t("projectDetail.techEyebrow")}</span>
                </span>
              </EditorialRuleReveal>

              <EditorialHeadingReveal>
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight leading-tight text-balance">
                  {t("projectDetail.techTitle")}{" "}
                  <span className="italic font-semibold text-[#DDA15E] rtl:not-italic">
                    {t("projectDetail.techTitleAccent")}
                  </span>
                </h2>
              </EditorialHeadingReveal>
            </div>

            <p className="text-xs sm:text-sm text-gray-300 font-light max-w-md">
              {t("projectDetail.techSubtitle")}
            </p>
          </div>

          {/* Rich 4-Tab Blueprint for Flagship Deep Case Studies (e.g., Noorak) */}
          {caseStudy ? (
            <SectionStageEntrance delay={0.05} className="space-y-6">
              {/* Tab Dock */}
              <div
                className="flex flex-wrap items-center gap-2"
                role="tablist"
                aria-label={t("projectDetail.techTitle")}
              >
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full font-mono text-xs font-semibold transition-colors cursor-pointer border z-10 ${
                        isActive
                          ? "border-[#DDA15E]/60 text-white"
                          : "border-white/10 text-gray-300 hover:border-white/25 hover:text-white bg-[#090D10]/50"
                      }`}
                    >
                      {isActive && (
                        <m.span
                          layoutId="caseTechTabPill"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-[#152129] -z-10"
                        />
                      )}
                      <Icon className={`w-3.5 h-3.5 ${isActive ? "text-[#DDA15E]" : "text-gray-400"}`} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* TAB 1: Native OS Engines */}
              {activeTab === "engines" && (
                <m.div
                  key="tab-engines"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, ease: LUXURY_EASE }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
                >
                  {caseStudy.nativeEngines.map((engine) => (
                    <div
                      key={engine.platform}
                      className="p-6 rounded-3xl bg-[#10171D]/90 border border-white/[0.09] flex flex-col justify-between gap-5"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <h3 dir="ltr" className="font-display text-xl font-bold text-white">
                            {engine.platform}
                          </h3>
                          <span
                            dir="ltr"
                            className="px-2.5 py-0.5 rounded-full bg-[#090D10] border border-[#DDA15E]/35 font-mono text-[10px] text-[#E9B97E] font-semibold"
                          >
                            {engine.badge}
                          </span>
                        </div>

                        <p dir="ltr" className="font-mono text-[11px] text-[#98C1C9]">
                          {engine.stack}
                        </p>

                        <p className="text-xs sm:text-[13px] text-gray-300 font-light leading-relaxed">
                          {isAr ? engine.summaryAr : engine.summary}
                        </p>
                      </div>

                      <ul className="space-y-2 pt-4 border-t border-white/[0.08]">
                        {(isAr ? engine.bulletsAr : engine.bullets).map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2 text-xs text-gray-200 font-light leading-snug"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#DDA15E] shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </m.div>
              )}

              {/* TAB 2: Architecture Tree & Dual Drift Storage */}
              {activeTab === "architecture" && (
                <m.div
                  key="tab-arch"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, ease: LUXURY_EASE }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                >
                  <div className="lg:col-span-7 rounded-3xl bg-[#070B0E] border border-white/10 overflow-hidden">
                    <div
                      dir="ltr"
                      className="px-4 py-2.5 bg-[#0F161C] border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-gray-400"
                    >
                      <span className="text-white font-semibold">lib/ · Clean Architecture Tree</span>
                      <span className="text-[#DDA15E]">
                        <span>16 Isolated Features</span>
                        <span className="md:hidden text-gray-400 ms-2">· Swipe →</span>
                      </span>
                    </div>
                    <pre
                      dir="ltr"
                      className="p-4 sm:p-5 overflow-x-auto font-mono text-[11px] sm:text-xs text-gray-200 leading-relaxed"
                    >
                      <code>{caseStudy.architectureTree}</code>
                    </pre>
                  </div>

                  <div className="lg:col-span-5 space-y-3">
                    {caseStudy.architecturePillars.map((pillar) => (
                      <div
                        key={pillar.label}
                        className="p-4 rounded-2xl bg-[#10171D]/90 border border-white/[0.08] space-y-1"
                      >
                        <h3 className="font-mono text-xs font-bold text-[#DDA15E]">
                          {isAr ? pillar.labelAr : pillar.label}
                        </h3>
                        <p className="text-xs text-gray-300 font-light leading-relaxed">
                          {isAr ? pillar.detailAr : pillar.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </m.div>
              )}

              {/* TAB 3: Official Web Portal & API Endpoints */}
              {activeTab === "web" && (
                <m.div
                  key="tab-web"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, ease: LUXURY_EASE }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6"
                >
                  <div className="lg:col-span-7 rounded-3xl bg-[#10171D]/90 border border-white/[0.09] p-5 sm:p-6 space-y-4">
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/[0.08]">
                      <h3 className="font-display text-lg font-bold text-white">
                        {isAr ? "نقاط النهاية وملفات الاكتشاف (API & GEO)" : "Endpoints & Discovery Files"}
                      </h3>
                      <span dir="ltr" className="font-mono text-[10.5px] text-emerald-400">
                        Next.js 16.4.6 · Supabase
                      </span>
                    </div>

                    <div className="divide-y divide-white/[0.07]">
                      {caseStudy.webEndpoints.map((ep) => (
                        <div key={ep.route} className="py-3.5 first:pt-0 last:pb-0 space-y-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <code
                              dir="ltr"
                              className="px-2.5 py-0.5 rounded-md bg-[#090D10] border border-[#DDA15E]/30 font-mono text-xs text-[#E9B97E] font-bold"
                            >
                              {ep.route}
                            </code>
                            <span className="font-mono text-[11px] text-[#98C1C9] font-semibold">
                              {isAr ? ep.roleAr : ep.role}
                            </span>
                          </div>
                          <p className="text-xs text-gray-300 font-light leading-relaxed">
                            {isAr ? ep.notesAr : ep.notes}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 rounded-3xl bg-[#10171D]/90 border border-white/[0.09] p-5 sm:p-6 space-y-4">
                    <h3 className="font-display text-lg font-bold text-white pb-3 border-b border-white/[0.08]">
                      {isAr ? "خريطة صفحات البوابة (`AR` / `EN`)" : "Bilingual Public & Admin Routes"}
                    </h3>
                    <div className="space-y-3">
                      {caseStudy.webRoutesSummary.map((item) => (
                        <div
                          key={item.route}
                          className="p-3.5 rounded-2xl bg-[#090D10]/80 border border-white/[0.07] space-y-1"
                        >
                          <code dir="ltr" className="block font-mono text-xs text-[#DDA15E] font-bold">
                            {item.route}
                          </code>
                          <p className="text-xs text-gray-300 font-light leading-snug">
                            {isAr ? item.descAr : item.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </m.div>
              )}

              {/* TAB 4: QA, Privacy, Security & Credits */}
              {activeTab === "qa" && (
                <m.div
                  key="tab-qa"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, ease: LUXURY_EASE }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {caseStudy.qaHighlights.map((qa) => (
                      <div
                        key={qa.label}
                        className="p-5 rounded-2xl bg-[#10171D]/90 border border-white/[0.09] space-y-2"
                      >
                        <div dir="ltr" className="font-display text-3xl font-bold text-[#DDA15E]">
                          {qa.metric}
                        </div>
                        <h3 className="text-sm font-bold text-white">
                          {isAr ? qa.labelAr : qa.label}
                        </h3>
                        <p className="text-xs text-gray-300 font-light leading-relaxed">
                          {isAr ? qa.descAr : qa.desc}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    <div className="lg:col-span-7 p-5 sm:p-6 rounded-3xl bg-[#10171D]/90 border border-white/[0.09] space-y-3">
                      <h3 className="font-mono text-xs font-bold uppercase rtl:normal-case tracking-wider rtl:tracking-normal text-[#DDA15E]">
                        {isAr ? "الخصوصية، الصلاحيات، وتجهيز النشر" : "Privacy, Permissions & Release Hygiene"}
                      </h3>
                      <div className="divide-y divide-white/[0.07]">
                        {caseStudy.privacyFacts.map((fact) => (
                          <div
                            key={fact.label}
                            className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-xs"
                          >
                            <span className="font-mono text-gray-400 shrink-0">
                              {isAr ? fact.labelAr : fact.label}
                            </span>
                            <span className="text-gray-200 sm:text-end font-light">
                              {isAr ? fact.valueAr : fact.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-5 p-5 sm:p-6 rounded-3xl bg-[#10171D]/90 border border-white/[0.09] space-y-3">
                      <h3 className="font-mono text-xs font-bold uppercase rtl:normal-case tracking-wider rtl:tracking-normal text-[#DDA15E]">
                        {isAr ? "المصادر الصوتية والشرعية الموثقة" : "Verified Audio & Sharia Sources"}
                      </h3>
                      <div className="space-y-2.5">
                        {caseStudy.credits.map((c) => (
                          <div
                            key={c.title}
                            className="p-3 rounded-xl bg-[#090D10]/80 border border-white/[0.07] space-y-1"
                          >
                            <div className="text-xs font-semibold text-white">
                              {isAr ? c.titleAr : c.title}
                            </div>
                            {c.url ? (
                              <a
                                href={c.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 py-2 sm:py-0.5 font-mono text-[11px] text-[#98C1C9] hover:text-[#DDA15E] transition-colors"
                              >
                                <span dir="ltr">{c.source}</span>
                                <ExternalLink className="w-3 h-3 rtl:-scale-x-100 shrink-0" />
                              </a>
                            ) : (
                              <div dir="ltr" className="font-mono text-[11px] text-gray-400">
                                {c.source}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </m.div>
              )}
            </SectionStageEntrance>
          ) : (
            /* Clean Technical Blueprint Fallback for Standard Projects */
            <SectionStageEntrance delay={0.05} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {project.architectureFlow.map((node, i) => (
                  <div
                    key={node}
                    className="p-4 rounded-2xl bg-[#10171D] border border-white/[0.08] flex items-center gap-3"
                  >
                    <span
                      dir="ltr"
                      className="px-2 py-0.5 rounded-md bg-[#DDA15E]/15 text-[#DDA15E] font-mono text-xs font-bold"
                    >
                      0{i + 1}
                    </span>
                    <span dir="ltr" className="font-mono text-xs text-white font-semibold flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-[#2A6F7D] shrink-0" />
                      <span>{node}</span>
                    </span>
                  </div>
                ))}
              </div>
            </SectionStageEntrance>
          )}

          {/* Unified Technology Stack Ledger */}
          <EditorialStaggerGroup className="pt-4 grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
            <EditorialStaggerItem index={0}>
            <div className="h-full p-5 rounded-2xl bg-[#10171D]/85 border border-white/[0.08] space-y-3">
              <div className="flex items-center gap-2 text-[#DDA15E] font-bold">
                <Smartphone className="w-4 h-4" />
                <span>{t("projectDetail.mobileStack")}</span>
              </div>
              <div dir="ltr" className="flex flex-wrap gap-1.5">
                {project.techMobile.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-[#090D10] border border-white/10 text-gray-200 text-[11px]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            </EditorialStaggerItem>

            <EditorialStaggerItem index={1}>
            <div className="h-full p-5 rounded-2xl bg-[#10171D]/85 border border-white/[0.08] space-y-3">
              <div className="flex items-center gap-2 text-[#DDA15E] font-bold">
                <Server className="w-4 h-4" />
                <span>{t("projectDetail.backendStack")}</span>
              </div>
              <div dir="ltr" className="flex flex-wrap gap-1.5">
                {project.techBackend.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-[#090D10] border border-white/10 text-gray-200 text-[11px]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            </EditorialStaggerItem>

            <EditorialStaggerItem index={2}>
            <div className="h-full p-5 rounded-2xl bg-[#10171D]/85 border border-white/[0.08] space-y-3">
              <div className="flex items-center gap-2 text-[#DDA15E] font-bold">
                <Database className="w-4 h-4" />
                <span>{t("projectDetail.databaseStack")}</span>
              </div>
              <div dir="ltr" className="flex flex-wrap gap-1.5">
                {project.techTools.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-[#090D10] border border-white/10 text-gray-200 text-[11px]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            </EditorialStaggerItem>
          </EditorialStaggerGroup>
        </div>
      </section>

      <SectionTransitionBridge />

      {/* Architecture Decision Records & Resolved Engineering Challenges */}
      <section id="case-challenges" className="relative section-spacing">
        <div className="shell-container space-y-8">
          <div className="space-y-2 max-w-3xl">
            <EditorialRuleReveal withRule={false} className="tracking-[0.2em]">
              <span>
                {"// 03 · "}
                {t("projectDetail.challengesLabel")}
              </span>
            </EditorialRuleReveal>
            <EditorialHeadingReveal>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
                {t("projectDetail.challengesTitle")}
              </h2>
            </EditorialHeadingReveal>
          </div>

          {caseStudy?.adrChallenges ? (
            <EditorialStaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {caseStudy.adrChallenges.map((adr, idx) => (
                <EditorialStaggerItem key={adr.num} index={idx}>
                <article
                  className="h-full p-6 rounded-3xl bg-[#10171D]/85 border border-white/[0.09] hover:border-[#DDA15E]/40 transition-colors flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <span
                      dir="ltr"
                      className="inline-block px-2.5 py-0.5 rounded-full bg-[#DDA15E]/15 border border-[#DDA15E]/35 font-mono text-[10.5px] font-bold text-[#E9B97E]"
                    >
                      {adr.num}
                    </span>
                    <h3 className="font-display text-lg font-bold text-white leading-snug">
                      {isAr ? adr.titleAr : adr.title}
                    </h3>
                    <div className="space-y-2 text-xs text-gray-300 font-light leading-relaxed">
                      <p>
                        <strong className="text-amber-300 font-mono">
                          {t("projectDetail.challengePrefix")}{" "}
                        </strong>
                        {isAr ? adr.problemAr : adr.problem}
                      </p>
                      <p>
                        <strong className="text-[#98C1C9] font-mono">
                          {t("projectDetail.solutionPrefix")}{" "}
                        </strong>
                        {isAr ? adr.decisionAr : adr.decision}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3.5 border-t border-white/[0.08] text-xs font-medium text-emerald-300/95">
                    {isAr ? adr.impactAr : adr.impact}
                  </div>
                </article>
                </EditorialStaggerItem>
              ))}
            </EditorialStaggerGroup>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {project.challenges.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-3xl bg-[#10171D]/85 border border-white/[0.09] space-y-2.5"
                >
                  <p className="text-amber-300 font-mono text-xs font-bold">
                    {t("projectDetail.challengePrefix")} {item.challenge}
                  </p>
                  <p className="text-gray-300 text-xs sm:text-sm font-light leading-relaxed">
                    {t("projectDetail.solutionPrefix")} {item.solution}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};
