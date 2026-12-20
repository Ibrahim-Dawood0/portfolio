"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowUpRight,
  Globe,
  HeartHandshake,
  Monitor,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { Github } from "@/components/icons/SocialIcons";
import { ProjectModel, projects } from "@/data/portfolioData";
import { ProjectCaseStudy } from "@/data/projectCaseStudies";
import { ProjectVisualStage } from "@/components/shared/ProjectVisualStage";
import {
  EditorialHeadingReveal,
  EditorialRuleReveal,
  EditorialStaggerGroup,
  EditorialStaggerItem,
  VisualStageReveal,
} from "@/components/motion/SectionChoreography";
import { NoorakPhoneMockup } from "@/features/home/sections/noorak-mockups/NoorakPhoneMockup";
import { NoorakDesktopMockup } from "@/features/home/sections/noorak-mockups/NoorakDesktopMockup";
import { useTranslation } from "@/context/LanguageContext";
import { useViewport } from "@/core/responsive/useViewport";
import { HeroLayer, PageHeroShell } from "@/components/shared/PageHero";

interface CaseHeroShowcaseProps {
  currentIndex: number;
  project: ProjectModel;
  caseStudy?: ProjectCaseStudy;
}

const PLATFORM_LABELS: Record<"mobile" | "desktop" | "web", { en: string; ar: string }> = {
  mobile: { en: "Mobile", ar: "موبايل" },
  desktop: { en: "Desktop", ar: "سطح مكتب" },
  web: { en: "Web", ar: "ويب" },
};

type NoorakSurfaceTab = "desktop" | "mobile" | "web";

/**
 * Editorial Project Hero (`#case-hero`):
 * Presents localized title, value proposition, KPI proof bar, isolated conversion CTA,
 * and an interactive multi-surface product showcase (Mobile · Desktop · Web for Noorak).
 */
export const CaseHeroShowcase = ({
  currentIndex,
  project,
  caseStudy,
}: CaseHeroShowcaseProps) => {
  const { t, locale } = useTranslation();
  const isAr = locale === "ar";
  const { isMobile, isHydrated } = useViewport();
  const [tabOverride, setTabOverride] = useState<NoorakSurfaceTab | null>(null);
  const surfaceTab: NoorakSurfaceTab =
    tabOverride ?? (isHydrated && isMobile ? "mobile" : "desktop");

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
  const platforms = project.platforms ?? [];

  const contactScope = platforms.includes("desktop")
    ? "desktop"
    : platforms.includes("mobile")
      ? "mobile"
      : "backend";

  const metrics = caseStudy?.metrics ?? [
    {
      value: platforms.length > 0 ? `${platforms.length}` : "1",
      label: "Target Platforms",
      labelAr: "المنصات المستهدفة",
      sub: platforms.join(" · ") || project.category,
      subAr: platforms.join(" · ") || project.category,
    },
    {
      value: `${project.features.length}+`,
      label: "Core Capabilities",
      labelAr: "القدرات الأساسية",
      sub: "Production Verified",
      subAr: "مختبرة للإنتاج",
    },
    {
      value: "60 FPS",
      label: "Performance Budget",
      labelAr: "أداء الواجهات",
      sub: "Clean Architecture",
      subAr: "معمارية نظيفة",
    },
    {
      value: displayTimeline ?? "Active",
      label: "Delivery Timeline",
      labelAr: "الجدول الزمني",
      sub: displayRole ?? project.category,
      subAr: displayRole ?? project.category,
    },
  ];

  const isNoorak = project.id === "noorak";

  return (
    <>
      <PageHeroShell id="case-hero" cueTarget="case-showcase" cueLabel={t("pageHero.projectExplore")} contentClassName="space-y-8 sm:space-y-10">
        <HeroLayer kind="header" className="space-y-8 sm:space-y-10">
        {/* Top Breadcrumb & Index Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/[0.08]">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 min-h-[44px] sm:min-h-[40px] px-4 py-1.5 rounded-full bg-[#10171D] border border-white/10 hover:border-[#DDA15E]/55 text-gray-300 hover:text-[#E9B97E] font-mono text-xs font-semibold transition-colors group"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#DDA15E] transition-transform group-hover:-translate-x-0.5 rtl:rotate-180 rtl:group-hover:translate-x-0.5" />
            <span>{t("projectDetail.backToAll")}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            {platforms.map((p) => (
              <span
                key={p}
                className="px-2.5 py-0.5 rounded-full bg-[#10171D] border border-[#2A6F7D]/45 text-[#98C1C9] text-[10.5px] font-semibold"
              >
                {isAr ? PLATFORM_LABELS[p].ar : PLATFORM_LABELS[p].en}
              </span>
            ))}
            {displayTimeline && (
              <span className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-gray-300 text-[10.5px]">
                {displayTimeline}
              </span>
            )}
            <span dir="ltr" className="text-[#DDA15E] font-bold ps-1 tabular-nums">
              0{currentIndex + 1} / 0{projects.length}
            </span>
          </div>
        </div>

        {/* Hero Narrative & Action Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <div className="lg:col-span-8 space-y-4">
            <EditorialRuleReveal immediate withRule={false}>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DDA15E]/10 border border-[#DDA15E]/25 text-[#DDA15E] font-mono text-[11px] font-semibold uppercase rtl:normal-case tracking-[0.18em] rtl:tracking-normal">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {caseStudy
                    ? isAr
                      ? caseStudy.eyebrowAr
                      : caseStudy.eyebrow
                    : t("projectDetail.productionBadge")}
                </span>
              </span>
            </EditorialRuleReveal>

            <EditorialHeadingReveal immediate>
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] 2xl:text-6xl font-bold text-white tracking-tight leading-[1.08] rtl:leading-[1.22] text-balance">
                {displayName}
              </h1>
            </EditorialHeadingReveal>

            <p className="text-sm sm:text-base lg:text-lg text-gray-300 font-light leading-relaxed max-w-3xl">
              {displayDesc}
            </p>

            {caseStudy?.verse && (
              <div className="pt-1 flex flex-wrap items-center gap-2.5 text-xs sm:text-sm text-[#E9B97E]/90">
                <span lang="ar" dir="rtl" className="font-display font-medium">
                  {caseStudy.verse}
                </span>
                {caseStudy.verseRef && (
                  <span className="font-mono text-[11px] text-gray-400">
                    — {caseStudy.verseRef}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Action Dock (Single Solid Champagne Gold CTA per Von Restorff Rule) */}
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-3">
            <div className="flex flex-wrap items-center gap-2.5 lg:justify-end">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#DDA15E] hover:bg-[#E9B97E] text-[#090D10] font-bold text-xs sm:text-sm transition-colors shadow-lg shadow-[#DDA15E]/20 group"
                >
                  <span>{t("projectDetail.liveWebsite")}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
                </a>
              )}

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full font-mono font-bold text-xs transition-colors ${
                  project.liveUrl
                    ? "bg-[#10171D] border border-white/15 hover:border-[#DDA15E]/55 text-gray-200 hover:text-white"
                    : "bg-[#DDA15E] hover:bg-[#E9B97E] text-[#090D10] shadow-lg shadow-[#DDA15E]/20"
                }`}
              >
                <Github className="w-4 h-4" />
                <span>{t("projectDetail.exploreSource")}</span>
              </a>
            </div>

            <Link
              href={`/contact?scope=${contactScope}`}
              className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 py-1.5 sm:py-0.5 font-mono text-xs text-[#E9B97E] hover:text-white transition-colors group"
            >
              <span className="border-b border-[#DDA15E]/40 group-hover:border-white pb-0.5">
                {t("projectDetail.buildSimilar")}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
            </Link>
          </div>
        </div>
        </HeroLayer>

        {/* 4-Pillar Proof KPI Strip */}
        <HeroLayer kind="stage">
        <EditorialStaggerGroup className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {metrics.map((metric, mIdx) => (
            <EditorialStaggerItem key={metric.label} index={mIdx}>
              <div className="h-full p-4 sm:p-5 rounded-2xl bg-[#10171D]/85 border border-white/[0.08] space-y-1">
                <div
                  dir="ltr"
                  className="font-display text-xl sm:text-2xl font-bold text-[#DDA15E] tabular-nums"
                >
                  {metric.value}
                </div>
                <div className="text-xs sm:text-[13px] font-semibold text-white">
                  {isAr ? metric.labelAr : metric.label}
                </div>
                {(metric.sub || metric.subAr) && (
                  <div className="font-mono text-[10.5px] text-gray-400">
                    {isAr ? metric.subAr || metric.sub : metric.sub}
                  </div>
                )}
              </div>
            </EditorialStaggerItem>
          ))}
        </EditorialStaggerGroup>
        </HeroLayer>
      </PageHeroShell>

      <section id="case-showcase" className="relative pb-12 sm:pb-16">
      <div className="shell-container space-y-10">
        {/* Multi-Surface Interactive Product Showcase (Noorak Live Switcher OR Tailored Project Stage) */}
        {isNoorak ? (
          <VisualStageReveal immediate>
          <div className="rounded-3xl bg-[#10171D]/80 border border-white/10 overflow-hidden shadow-2xl">
            <div className="px-4 sm:px-6 py-3.5 bg-[#0C1319] border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono text-xs text-gray-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                <span>{t("projectDetail.interactiveShowcase")}</span>
              </div>

              <div
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl sm:rounded-full w-full sm:w-auto bg-[#090D10] border border-white/10"
                role="tablist"
                aria-label={t("projectDetail.interactiveShowcase")}
              >
                {(
                  [
                    {
                      id: "desktop" as const,
                      label: isAr ? "Windows سطح المكتب (Beta)" : "Windows Desktop (Beta)",
                      icon: Monitor,
                    },
                    {
                      id: "mobile" as const,
                      label: isAr ? "الموبايل (Android / iOS)" : "Mobile (Android / iOS)",
                      icon: Smartphone,
                    },
                    {
                      id: "web" as const,
                      label: isAr ? "البوابة الرسمية (Web)" : "Official Web Portal",
                      icon: Globe,
                    },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  const active = surfaceTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setTabOverride(tab.id)}
                      className={`inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3.5 py-1.5 rounded-xl sm:rounded-full font-mono text-[11px] transition-colors cursor-pointer ${
                        active
                          ? "bg-[#152129] text-white font-bold border border-[#DDA15E]/55"
                          : "text-gray-400 hover:text-gray-200 border border-transparent"
                      }`}
                    >
                      <Icon className={`w-3.5 h-3.5 ${active ? "text-[#DDA15E]" : ""}`} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-4 sm:p-8 bg-[radial-gradient(ellipse_at_top_right,rgba(221,161,94,0.09),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(42,111,125,0.14),transparent_60%),#070B0E]">
              {surfaceTab === "desktop" && (
                <div className="space-y-2">
                  <p className="md:hidden font-mono text-[10.5px] text-[#98A8B3] text-center">
                    {isAr
                      ? "اسحب أفقياً لاستعراض واجهة سطح المكتب كاملة ←"
                      : "Swipe horizontally to inspect the full desktop UI →"}
                  </p>
                  <div className="overflow-x-auto no-scrollbar pb-2">
                    <div className="min-w-[680px] max-w-4xl mx-auto">
                      <NoorakDesktopMockup />
                    </div>
                  </div>
                </div>
              )}

              {surfaceTab === "mobile" && (
                <div className="flex flex-col md:flex-row items-center justify-center gap-8 py-2">
                  <div className="w-[270px] sm:w-[295px] shrink-0">
                    <NoorakPhoneMockup />
                  </div>
                  <div className="max-w-sm space-y-3 text-start">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10171D] border border-[#DDA15E]/35 font-mono text-[10.5px] text-[#E9B97E]">
                      Android v1.1.0 · iOS Native
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                      {isAr
                        ? "مواقيت دقيقة، متابعة صلاة فورية، ومصحف وأذكار بلا نت"
                        : "Autonomous Prayer Alarms, Check-Ins & Complete Offline Library"}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                      {isAr
                        ? "تجربة مريحة للعين تتكيف مع وقت الصلاة وتعمل عبر الموبايل والتابلت بدون إعلانات أو استنزاف للبطارية."
                        : "Time-aware atmospheric cards adapting across phones and tablets with zero ads and native OS lockscreen reliability."}
                    </p>
                  </div>
                </div>
              )}

              {surfaceTab === "web" && (
                <div className="relative aspect-[16/9] max-w-4xl mx-auto rounded-2xl overflow-hidden border border-white/10">
                  <Image
                    src="/assets/projectImages/noorak-web.jpg"
                    alt="Noorak Official Bilingual Web Portal (noorak.vercel.app)"
                    fill
                    sizes="(max-width: 1024px) 100vw, 900px"
                    className="object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B0E]/85 via-transparent to-transparent"
                  />
                  <a
                    href="https://noorak.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-4 start-4 inline-flex items-center gap-2 min-h-[44px] sm:min-h-[38px] px-4 py-1.5 rounded-full bg-[#090D10]/90 hover:bg-[#DDA15E] border border-[#DDA15E]/50 text-[#E9B97E] hover:text-[#090D10] font-mono text-xs font-bold transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>noorak.vercel.app</span>
                    <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                  </a>
                </div>
              )}
            </div>

            {caseStudy?.waqfNote && (
              <div className="px-5 py-3 bg-[#0A1116] border-t border-white/[0.07] flex items-center justify-center gap-2 text-xs text-gray-300 font-light">
                <HeartHandshake className="w-4 h-4 text-[#DDA15E] shrink-0" />
                <span>{isAr ? caseStudy.waqfNote.ar : caseStudy.waqfNote.en}</span>
              </div>
            )}
          </div>
          </VisualStageReveal>
        ) : (
          <VisualStageReveal
            immediate
            className="max-w-5xl mx-auto rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
          >
            <ProjectVisualStage
              project={project}
              displayName={displayName}
              displayStatus={displayStatus}
              isAr={isAr}
              variant="spotlight"
            />
          </VisualStageReveal>
        )}
      </div>
      </section>
    </>
  );
};
