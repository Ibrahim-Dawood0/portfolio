"use client";

import React from "react";
import { useTranslation } from "@/context/LanguageContext";
import { BrandLogo } from "@/components/icons/BrandLogo";
import { SectionStageEntrance } from "@/components/motion/SectionChoreography";

/**
 * Full-bleed horizontal capability marquee bridging the Hero and Solutions sections,
 * separated by the custom frameless ID brand monogram mark.
 */
export const ImpactMetricsSection = () => {
  const { t, locale } = useTranslation();

  const marqueeItems = [
    t("marquee.item1"),
    t("marquee.item2"),
    t("marquee.item3"),
    t("marquee.item4"),
    t("marquee.item5"),
    t("marquee.item6"),
    t("marquee.item7"),
  ];

  const renderTrack = (keyPrefix: string) => (
    <div className="flex items-center shrink-0" aria-hidden={keyPrefix === "dup"}>
      {marqueeItems.map((label, idx) => (
        <div key={`${keyPrefix}-${idx}`} className="flex items-center">
          <span
            dir={locale === "ar" ? "rtl" : "ltr"}
            className="px-6 sm:px-9 font-sans text-xs sm:text-sm md:text-[15px] font-semibold uppercase rtl:normal-case tracking-[0.08em] rtl:tracking-normal text-gray-200 whitespace-nowrap"
          >
            {label}
          </span>
          <BrandLogo
            size={20}
            variant="mark"
            className="shrink-0 opacity-90"
          />
        </div>
      ))}
    </div>
  );

  return (
    <section
      id="impact"
      aria-label={t("marquee.ariaLabel")}
      className="marquee-wrapper relative w-full bg-[#0A1015]/95 border-y border-white/[0.08] py-3.5 sm:py-4 overflow-hidden select-none"
    >
      {/* Top & Bottom Edge-Masked Champagne Horizon Hairlines Anchoring the Hero Crescent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#DDA15E]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#DDA15E]/60 to-transparent"
      />

      <div
        className="marquee-mask w-full overflow-hidden"
        dir={locale === "ar" ? "rtl" : "ltr"}
      >
        <SectionStageEntrance delay={0.02}>
          <div className="marquee-track">
            {renderTrack("main")}
            {renderTrack("dup")}
          </div>
        </SectionStageEntrance>
      </div>
    </section>
  );
};
