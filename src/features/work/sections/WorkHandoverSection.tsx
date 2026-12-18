"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Layers, Monitor, Smartphone } from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";
import { HANDOVER_DELIVERABLES } from "@/data/systemDesignData";
import {
  EditorialHeadingReveal,
  EditorialRuleReveal,
  EditorialStaggerGroup,
  EditorialStaggerItem,
  SectionDepthReveal,
  VisualStageReveal,
} from "@/components/motion/SectionChoreography";

export const WorkHandoverSection = () => {
  const { t, locale } = useTranslation();
  const isAr = locale === "ar";

  const scopeLaunchers = [
    {
      scope: "mobile",
      icon: Smartphone,
      label: t("workAtelier.scopeMobile"),
      hint: t("workAtelier.scopeMobileHint"),
    },
    {
      scope: "desktop",
      icon: Monitor,
      label: t("workAtelier.scopeDesktop"),
      hint: t("workAtelier.scopeDesktopHint"),
    },
    {
      scope: "backend",
      icon: Layers,
      label: t("workAtelier.scopeBackend"),
      hint: t("workAtelier.scopeBackendHint"),
    },
  ];

  return (
    <section
      id="handover"
      className="relative py-20 sm:py-24 overflow-hidden"
    >
      <SectionDepthReveal className="shell-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Start Column (7 Cols): What Clients & Teams Actually Receive */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <EditorialRuleReveal className="mb-3">
                <span>{t("workAtelier.handoverEyebrow")}</span>
              </EditorialRuleReveal>
              <EditorialHeadingReveal>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F3F5F6] tracking-tight leading-tight">
                  {t("workAtelier.handoverTitle")}{" "}
                  <span className="italic rtl:not-italic text-[#DDA15E]">
                    {t("workAtelier.handoverTitleAccent")}
                  </span>
                </h2>
              </EditorialHeadingReveal>
              <p className="mt-3 text-sm sm:text-base text-[#94A3B8] leading-relaxed max-w-xl">
                {t("workAtelier.handoverSubtitle")}
              </p>
            </div>

            <EditorialStaggerGroup className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
              {HANDOVER_DELIVERABLES.map((item, idx) => (
                <EditorialStaggerItem
                  key={item.id}
                  index={idx}
                  className="py-4 sm:py-5"
                >
                  <div className="flex items-start gap-4">
                    <span
                      dir="ltr"
                      className="font-mono text-xs font-bold text-[#DDA15E] mt-1 shrink-0"
                    >
                      {item.index}
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-sm sm:text-base font-semibold text-[#F3F5F6]">
                        {isAr ? item.titleAr : item.titleEn}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                        {isAr ? item.descAr : item.descEn}
                      </p>
                    </div>
                  </div>
                </EditorialStaggerItem>
              ))}
            </EditorialStaggerGroup>
          </div>

          {/* End Column (5 Cols): Build Scope Launcher & Single Isolated Primary CTA */}
          <VisualStageReveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-2xl border border-[#DDA15E]/25 bg-gradient-to-b from-[#10171D] to-[#0C1319] p-6 sm:p-7 space-y-5">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase rtl:normal-case tracking-[0.2em] rtl:tracking-normal text-[#6CC3D4]">
                <span className="w-2 h-2 rounded-full bg-[#3D95A6]" />
                {t("workAtelier.ctaBadge")}
              </span>
              <h3 className="font-display text-2xl font-bold text-[#F3F5F6] leading-snug">
                {t("workAtelier.ctaTitle")}
              </h3>
              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                {t("workAtelier.ctaDesc")}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-2.5">
              {scopeLaunchers.map((launcher) => {
                const Icon = launcher.icon;
                return (
                  <Link
                    key={launcher.scope}
                    href={`/contact?scope=${launcher.scope}`}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] hover:border-[#DDA15E]/40 hover:bg-white/[0.04] px-4 py-3.5 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg border border-white/10 bg-[#090D10] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#DDA15E]" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <span className="block text-sm font-semibold text-[#F3F5F6] group-hover:text-[#E9B97E] transition-colors">
                          {launcher.label}
                        </span>
                        <span className="block text-xs text-[#94A3B8] truncate">
                          {launcher.hint}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#94A3B8] group-hover:text-[#DDA15E] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </div>

            {/* Single Isolated Champagne Gold Primary CTA (Von Restorff Rule) */}
            <div className="pt-2">
              <Link
                href="/contact"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#DDA15E] hover:bg-[#E9B97E] text-[#090D10] font-semibold text-sm px-6 py-3 transition-colors shadow-[0_10px_28px_-10px_rgba(221,161,94,0.55)]"
              >
                <span>{t("workAtelier.primaryCta")}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 rtl:-scale-x-100" aria-hidden="true" />
              </Link>
            </div>
          </div>
          </VisualStageReveal>
        </div>
      </SectionDepthReveal>
    </section>
  );
};
