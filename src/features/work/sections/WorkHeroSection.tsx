"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Globe, Monitor, ShieldCheck, Smartphone } from "lucide-react";
import { HeroLayer, PageHeroShell } from "@/components/shared/PageHero";
import {
  EditorialHeadingReveal,
  EditorialRuleReveal,
} from "@/components/motion/SectionChoreography";
import { useTranslation } from "@/context/LanguageContext";

/**
 * /work Full-Viewport Hero: centered monumental title above a connected 4-domain ledger
 * (Mobile · Desktop · Web · Quality) that previews what the case-study archive proves.
 */
export const WorkHeroSection = () => {
  const { t } = useTranslation();

  const domains = [
    { icon: Smartphone, title: t("pageHero.workDomain1Title"), sub: t("pageHero.workDomain1Sub") },
    { icon: Monitor, title: t("pageHero.workDomain2Title"), sub: t("pageHero.workDomain2Sub") },
    { icon: Globe, title: t("pageHero.workDomain3Title"), sub: t("pageHero.workDomain3Sub") },
    { icon: ShieldCheck, title: t("pageHero.workDomain4Title"), sub: t("pageHero.workDomain4Sub") },
  ];

  return (
    <PageHeroShell id="work-hero" cueTarget="projects">
      <HeroLayer kind="header" className="max-w-4xl mx-auto text-center space-y-5">
        <div className="flex justify-center">
          <EditorialRuleReveal immediate>
            <span>{t("projects.heroEyebrow")}</span>
          </EditorialRuleReveal>
        </div>

        <EditorialHeadingReveal immediate>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl 2xl:text-[5.25rem] font-bold text-white tracking-tight leading-[1.05] rtl:leading-[1.2] text-balance">
            {t("projects.title")}{" "}
            <span className="block text-[#DDA15E] italic rtl:not-italic font-semibold mt-1">
              {t("projects.subtitle")}
            </span>
          </h1>
        </EditorialHeadingReveal>

        <p className="max-w-2xl mx-auto text-gray-300 text-sm sm:text-base 2xl:text-lg font-light leading-relaxed">
          {t("projects.heroDesc")}
        </p>

        <div className="pt-1 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#DDA15E] hover:bg-[#E9B97E] text-[#090D10] font-bold text-xs sm:text-sm transition-colors shadow-lg shadow-[#DDA15E]/20 group"
          >
            <span>{t("projects.startSimilar")}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
          </Link>
        </div>
      </HeroLayer>

      <HeroLayer
        kind="stage"
        className="mt-10 sm:mt-12 max-w-5xl mx-auto w-full grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.07] rounded-2xl overflow-hidden border border-white/[0.08]"
      >
        {domains.map((domain, idx) => {
          const Icon = domain.icon;
          return (
            <div
              key={domain.title}
              className="bg-[#0C1319]/90 hover:bg-[#10171D] transition-colors p-4 sm:p-5 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span dir="ltr" className="font-mono text-[11px] font-bold text-[#DDA15E]">
                  0{idx + 1}
                </span>
                <Icon className="w-4 h-4 text-[#98C1C9]" aria-hidden="true" />
              </div>
              <h2 className="font-display text-sm sm:text-base font-bold text-white leading-snug">
                {domain.title}
              </h2>
              <p className="text-[11.5px] sm:text-xs text-gray-400 font-light leading-relaxed">
                {domain.sub}
              </p>
            </div>
          );
        })}
      </HeroLayer>
    </PageHeroShell>
  );
};
