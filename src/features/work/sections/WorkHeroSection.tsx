"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Globe,
  Monitor,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import {
  HeroLayer,
  PageHeroShell,
  usePageHeroParallax,
} from "@/components/shared/PageHero";
import { BrandLogo } from "@/components/icons/BrandLogo";
import { ProjectVisualStage } from "@/components/shared/ProjectVisualStage";
import {
  EditorialHeadingReveal,
  EditorialRuleReveal,
  LUXURY_EASE,
} from "@/components/motion/SectionChoreography";
import { ProjectModel, projects as staticProjects } from "@/data/portfolioData";
import { useTranslation } from "@/context/LanguageContext";
import { useCmsData } from "@/context/CmsDataContext";

interface DomainSpec {
  id: string;
  num: string;
  projectId: string;
  icon: React.ElementType;
  title: string;
  sub: string;
}

/**
 * Splits the Giant Background Curtain (`z-10`) behind an interactive Hardware/System Stage (`z-20`)
 * synchronized live with the sharp `1px` Domain Ledger (`z-30`) + multi-plane GPU Scroll Parallax.
 */
function WorkLayeredStage({ isAr }: { isAr: boolean }) {
  const { t } = useTranslation();
  const { projects } = useCmsData();
  const { progress, reduced } = usePageHeroParallax();

  const [activeIdx, setActiveIdx] = useState(0);
  const [stageGlow, setStageGlow] = useState(false);

  const curtainStartX = useTransform(
    progress,
    [0, 1],
    reduced ? [0, 0] : isAr ? [0, 56] : [0, -56]
  );
  const curtainEndX = useTransform(
    progress,
    [0, 1],
    reduced ? [0, 0] : isAr ? [0, -56] : [0, 56]
  );
  const stageY = useTransform(progress, [0, 1], reduced ? [0, 0] : [0, 24]);
  const stageScale = useTransform(progress, [0, 1], reduced ? [1, 1] : [1, 0.97]);
  const stageOpacity = useTransform(progress, [0, 0.92], reduced ? [1, 1] : [1, 0.38]);

  const domainSpecs: DomainSpec[] = useMemo(
    () => [
      {
        id: "mobile",
        num: "01",
        projectId: "noorak",
        icon: Smartphone,
        title: t("pageHero.workDomain1Title"),
        sub: t("pageHero.workDomain1Sub"),
      },
      {
        id: "desktop",
        num: "02",
        projectId: "mot7km",
        icon: Monitor,
        title: t("pageHero.workDomain2Title"),
        sub: t("pageHero.workDomain2Sub"),
      },
      {
        id: "web",
        num: "03",
        projectId: "client-portfolio-admin",
        icon: Globe,
        title: t("pageHero.workDomain3Title"),
        sub: t("pageHero.workDomain3Sub"),
      },
      {
        id: "quality",
        num: "04",
        projectId: "studysync",
        icon: ShieldCheck,
        title: t("pageHero.workDomain4Title"),
        sub: t("pageHero.workDomain4Sub"),
      },
    ],
    [t]
  );

  const catalog = projects.length > 0 ? projects : staticProjects;
  const activeDomain = domainSpecs[activeIdx] ?? domainSpecs[0];
  const activeProject: ProjectModel =
    catalog.find((p) => p.id === activeDomain.projectId) ??
    catalog[activeIdx % catalog.length] ??
    staticProjects[0];

  const activeName =
    isAr && activeProject.nameAr ? activeProject.nameAr : activeProject.name;
  const activeShortName = activeName.split("—")[0].split("(")[0].trim();
  const activeStatus =
    isAr && activeProject.statusBadgeAr
      ? activeProject.statusBadgeAr
      : activeProject.statusBadge;

  const handleScrollToArchive = () => {
    const target = document.getElementById("projects");
    if (target) {
      const y = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* TOP EDITORIAL CROWN (Eyebrow + Monumental H1 painting immediately at opacity: 1) */}
      <HeroLayer
        kind="header"
        className="relative z-10 select-none text-center max-w-4xl mx-auto space-y-2 sm:space-y-3"
      >
        <div className="flex justify-center">
          <EditorialRuleReveal immediate>
            <span>{t("projects.heroEyebrow")}</span>
          </EditorialRuleReveal>
        </div>

        <EditorialHeadingReveal immediate>
          <h1 className="font-display text-3xl sm:text-5xl lg:text-[2.75rem] xl:text-[3.35rem] 2xl:text-[4rem] font-bold text-white tracking-tight leading-[1.05] rtl:leading-[1.2] text-balance">
            {t("projects.title")}{" "}
            <span className="italic font-semibold text-[#DDA15E] rtl:not-italic block sm:inline">
              {t("projects.subtitle")}
            </span>
          </h1>
        </EditorialHeadingReveal>
      </HeroLayer>

      {/* LAYERED 3-PLANE SYSTEM STAGE: Curtain Typo (z-10) -> Interactive Hardware Stage (z-20) -> Sharp Ledger (z-30) */}
      <div className="relative mt-4 sm:mt-6 lg:mt-5 xl:mt-7 lg:pb-10 xl:pb-12 grid grid-cols-1 md:grid-cols-12 items-start lg:items-center gap-6 lg:gap-5">
        {/* Giant Background Typographic Curtain (`z-10`) Passing Behind Live Device Chassis */}
        <div
          aria-hidden="true"
          className="hidden lg:flex pointer-events-none select-none absolute inset-x-0 top-[20%] xl:top-[18%] items-center justify-between z-10"
        >
          <m.span
            style={{ x: curtainStartX }}
            className="hero-role-part-start font-display font-bold uppercase rtl:normal-case tracking-[0.06em] rtl:tracking-normal leading-none text-[clamp(3.2rem,5.5vw,6.2rem)] text-white/[0.045] [-webkit-text-stroke:1px_rgba(255,255,255,0.08)]"
          >
            {t("pageHero.workCurtainStart")}
          </m.span>
          <m.span
            style={{ x: curtainEndX }}
            className="hero-role-part-end font-display font-bold uppercase rtl:normal-case tracking-[0.06em] rtl:tracking-normal leading-none text-[clamp(3.2rem,5.5vw,6.2rem)] text-[#DDA15E]/[0.05] [-webkit-text-stroke:1px_rgba(221,161,94,0.18)]"
          >
            {t("pageHero.workCurtainEnd")}
          </m.span>
        </div>

        {/* START COLUMN (4 cols, z-30): Shipped Telemetry Pill, Pitch, Single Solid Gold CTA & Proof Metrics */}
        <HeroLayer
          kind="header"
          className="order-2 md:col-span-6 lg:order-1 lg:col-span-4 relative z-30 space-y-4 text-center md:text-start"
        >
          <div
            className="hero-rise-stagger inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#10171D]/90 border border-white/10 text-[#E9B97E] font-mono text-[10.5px] sm:text-[11px] 2xl:text-xs font-medium backdrop-blur-md"
            style={{ "--hero-delay": "0.08s" } as React.CSSProperties}
          >
            <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
              <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
            </span>
            <span dir="ltr" className="font-bold text-[#DDA15E]">
              0{catalog.length}
            </span>
            <span>{t("pageHero.workSystemsPill")}</span>
          </div>

          <p
            className="hero-rise-stagger text-[13.5px] sm:text-[15px] 2xl:text-base text-gray-200 font-light leading-relaxed max-w-md mx-auto md:mx-0"
            style={{ "--hero-delay": "0.16s" } as React.CSSProperties}
          >
            {t("projects.heroDesc")}
          </p>

          {/* Von Restorff Primary Solid Champagne Gold CTA + Obsidian Archive Anchor */}
          <div
            className="hero-rise-stagger flex flex-wrap items-center justify-center md:justify-start gap-2.5 pt-0.5"
            style={{ "--hero-delay": "0.24s" } as React.CSSProperties}
          >
            <m.div
              whileHover={reduced ? undefined : { scale: 1.025 }}
              whileTap={reduced ? undefined : { scale: 0.975 }}
              transition={{ duration: 0.22, ease: LUXURY_EASE }}
            >
              <Link
                href="/contact"
                className="relative overflow-hidden inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 2xl:px-6 py-2.5 rounded-full bg-[#DDA15E] hover:bg-[#E9B97E] text-[#090D10] font-bold text-xs sm:text-sm transition-colors shadow-lg shadow-[#DDA15E]/25 group"
              >
                <span
                  aria-hidden="true"
                  className="hero-cta-sheen-auto pointer-events-none absolute inset-y-0 -start-10 w-10 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                />
                <span>{t("projects.startSimilar")}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
              </Link>
            </m.div>

            <button
              type="button"
              onClick={handleScrollToArchive}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-full bg-[#10171D]/85 hover:bg-[#152129] border border-white/15 hover:border-[#DDA15E]/45 text-gray-200 hover:text-white font-mono font-semibold text-xs transition-colors cursor-pointer"
            >
              <span>{t("pageHero.workExploreArchive")}</span>
              <ArrowDown className="w-3.5 h-3.5 text-[#DDA15E]" />
            </button>
          </div>

          <div
            className="hero-rise-stagger pt-1 flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1 font-mono text-[11px] text-[#98A8B3]"
            style={{ "--hero-delay": "0.32s" } as React.CSSProperties}
          >
            <span>{t("projects.proofPlatforms")}</span>
            <span className="text-white/20" aria-hidden="true">
              ·
            </span>
            <span dir="ltr" className="text-[#98C1C9]">
              {t("projects.proofDelivery")}
            </span>
          </div>
        </HeroLayer>

        {/* CENTER COLUMN (5 cols, z-20): Floating Interactive Systems Hardware Stage */}
        <m.div
          style={{ y: stageY, scale: stageScale, opacity: stageOpacity }}
          onPointerEnter={(e) => {
            if (e.pointerType !== "touch") setStageGlow(true);
          }}
          onPointerLeave={() => setStageGlow(false)}
          className="order-1 md:col-span-12 lg:order-2 lg:col-span-5 relative z-20 flex flex-col items-center"
        >
          {/* Petrol Teal & Champagne Gold Backlights Behind Interactive Hardware */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -inset-6 transition-opacity duration-500 ${
              stageGlow ? "opacity-95" : "opacity-50"
            }`}
          >
            <div
              className="w-full h-full rounded-full"
              style={{
                background:
                  activeIdx % 2 === 0
                    ? "radial-gradient(ellipse 68% 60% at 50% 50%, rgba(42,111,125,0.40) 0%, rgba(221,161,94,0.22) 50%, transparent 78%)"
                    : "radial-gradient(ellipse 68% 60% at 50% 50%, rgba(221,161,94,0.34) 0%, rgba(42,111,125,0.24) 50%, transparent 78%)",
              }}
            />
          </div>

          <div className="hero-portrait-rise relative w-full max-w-[540px] rounded-2xl border border-white/15 bg-[#090D10]/95 shadow-[0_28px_80px_rgba(0,0,0,0.88)] overflow-hidden flex flex-col">
            {/* Hardware Chassis Header Bar */}
            <div className="px-3.5 sm:px-4 py-2.5 bg-[#0D1419] border-b border-white/[0.08] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  dir="ltr"
                  className="px-1.5 py-0.5 rounded bg-[#DDA15E]/15 text-[#DDA15E] font-mono text-[10px] font-bold tabular-nums shrink-0"
                >
                  {activeDomain.num}
                </span>
                <span className="font-mono text-[11px] font-semibold text-white truncate">
                  {activeShortName}
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <Link
                  href={`/project/${activeProject.id}`}
                  className="inline-flex items-center gap-1 min-h-[32px] px-3 py-1 rounded-full bg-[#10171D] hover:bg-[#DDA15E] border border-[#DDA15E]/40 text-[#E9B97E] hover:text-[#090D10] font-mono text-[10.5px] font-bold transition-colors shrink-0"
                >
                  <span>{t("pageHero.workStageAction")}</span>
                  <ArrowUpRight className="w-3 h-3 rtl:-scale-x-100" />
                </Link>
              </div>
            </div>

            {/* Locked-Height Stage Viewport (Prevents CLS on Hover/Tab Switch) */}
            <div className="relative h-[268px] sm:h-[305px] xl:h-[330px] 2xl:h-[370px] overflow-hidden">
              <AnimatePresence mode="wait">
                <m.div
                  key={activeProject.id}
                  initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.985 }}
                  transition={{ duration: reduced ? 0.1 : 0.24, ease: LUXURY_EASE }}
                  className="h-full w-full [&>div]:!h-full [&>div]:!min-h-0"
                >
                  <ProjectVisualStage
                    project={activeProject}
                    displayName={activeName}
                    displayStatus={activeStatus}
                    isAr={isAr}
                    variant="spotlight"
                  />
                </m.div>
              </AnimatePresence>
            </div>

            {/* Mobile & Tablet Domain Strip (Dedicated uncrowded touch targets below stage) */}
            <div dir="ltr" className="grid grid-cols-4 lg:hidden border-t border-white/[0.08] bg-[#0D1419] divide-x divide-white/[0.06]">
              {domainSpecs.map((d, idx) => {
                const DIcon = d.icon;
                const selected = idx === activeIdx;
                return (
                  <button
                    key={d.id}
                    type="button"
                    aria-label={d.title}
                    onClick={() => setActiveIdx(idx)}
                    className={`min-h-[42px] inline-flex items-center justify-center gap-1.5 font-mono text-[11px] font-bold transition-colors cursor-pointer ${
                      selected
                        ? "bg-[#DDA15E]/15 text-[#DDA15E]"
                        : "text-gray-400 hover:text-gray-200"
                    }`}
                  >
                    <span>{d.num}</span>
                    <DIcon className="w-3 h-3" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>
        </m.div>

        {/* END COLUMN (3 cols, z-30): Rotating ID Seal + Interactive 1px Sharp Systems Ledger */}
        <HeroLayer
          kind="header"
          className="order-3 md:col-span-6 lg:order-3 lg:col-span-3 relative z-30 space-y-4"
        >
          <div className="hidden lg:flex items-center justify-between border-b border-white/[0.08] pb-3">
            <span className="font-mono text-[10px] uppercase rtl:normal-case tracking-[0.18em] rtl:tracking-normal text-[#DDA15E]">
              {t("pageHero.workLedgerLabel")}
            </span>

            <m.div
              dir="ltr"
              whileHover={reduced ? undefined : { scale: 1.08 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="hero-seal-enter inline-flex items-center justify-center relative w-[64px] h-[64px] shrink-0 cursor-default"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-1 rounded-full border border-dashed border-[#2A6F7D]/45 animate-[spin_42s_linear_infinite_reverse] motion-reduce:animate-none"
              />
              <div className="w-full h-full animate-[spin_28s_linear_infinite] motion-reduce:animate-none">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 100"
                  className="w-full h-full text-[#DDA15E]/85"
                  style={{ direction: "ltr" }}
                >
                  <defs>
                    <path
                      id="workHeroSealPath"
                      d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                    />
                  </defs>
                  <text
                    className="fill-current uppercase"
                    style={{
                      direction: "ltr",
                      unicodeBidi: "bidi-override",
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "8.8px",
                      letterSpacing: "0.18em",
                    }}
                  >
                    <textPath href="#workHeroSealPath" textLength="232">
                      PRODUCTION · SYSTEMS · CRAFT ·
                    </textPath>
                  </text>
                </svg>
              </div>
              <BrandLogo size={16} variant="mark" className="absolute" />
            </m.div>
          </div>

          <div
            role="tablist"
            aria-label={t("pageHero.workLedgerLabel")}
            className="border-y border-white/[0.10] divide-y divide-white/[0.08]"
          >
            {domainSpecs.map((domain, idx) => {
              const Icon = domain.icon;
              const isSelected = activeIdx === idx;
              return (
                <button
                  key={domain.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className={`hero-rise-stagger w-full relative py-3 ps-3.5 pe-2 text-start transition-colors duration-300 cursor-pointer ${
                    isSelected ? "bg-white/[0.04]" : "hover:bg-white/[0.02]"
                  }`}
                  style={{ "--hero-delay": `${0.16 + idx * 0.08}s` } as React.CSSProperties}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-y-2 start-0 w-[2px] transition-colors duration-300 ${
                      isSelected ? "bg-[#DDA15E]" : "bg-[#DDA15E]/25"
                    }`}
                  />
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-baseline gap-2.5 min-w-0">
                      <span
                        dir="ltr"
                        className={`font-mono text-[11px] font-bold tabular-nums shrink-0 ${
                          isSelected ? "text-[#DDA15E]" : "text-gray-400"
                        }`}
                      >
                        {domain.num}
                      </span>
                      <div className="min-w-0 space-y-0.5">
                        <span
                          className={`block font-display text-sm font-bold leading-snug truncate ${
                            isSelected ? "text-white" : "text-gray-200"
                          }`}
                        >
                          {domain.title}
                        </span>
                        <span className="block text-[11px] text-gray-400 font-light leading-snug line-clamp-2">
                          {domain.sub}
                        </span>
                      </div>
                    </div>
                    <Icon
                      className={`w-3.5 h-3.5 shrink-0 mt-1 transition-colors ${
                        isSelected ? "text-[#DDA15E]" : "text-[#98C1C9]/70"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </HeroLayer>
      </div>
    </>
  );
}

/**
 * /work Full-Viewport Layered Systems Hero (`100svh`, Concept 1):
 * - Giant background typographic curtain (`SHIPPED / SYSTEMS`, `z-10`)
 * - Floating Interactive Hardware Stage (`z-20`) switching live between flagship builds
 * - Sharp `1px` Domain Ledger (`01..04`) synced on hover/focus/click (`z-30`)
 */
export const WorkHeroSection = () => {
  const { locale } = useTranslation();
  const isAr = locale === "ar";

  return (
    <PageHeroShell
      id="work-hero"
      cueTarget="projects"
      align="end"
      cuePosition="end"
    >
      <WorkLayeredStage isAr={isAr} />
    </PageHeroShell>
  );
};
