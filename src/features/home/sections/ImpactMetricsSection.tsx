"use client";

import React from "react";
import { useTranslation } from "@/context/LanguageContext";

/** 8-point starburst divider matching the portfolio warm-gold visual accent. */
function StarburstDivider() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="w-4 h-4 sm:w-5 sm:h-5 text-[#E58A2B] shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    >
      <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
    </svg>
  );
}

/**
 * Full-bleed horizontal capability marquee bridging the Hero and Solutions sections.
 */
export const ImpactMetricsSection = () => {
  const { t } = useTranslation();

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
          <span className="px-6 sm:px-9 font-display text-sm sm:text-base md:text-lg font-bold tracking-wide text-gray-100 whitespace-nowrap">
            {label}
          </span>
          <StarburstDivider />
        </div>
      ))}
    </div>
  );

  return (
    <section
      id="impact"
      aria-label={t("marquee.ariaLabel")}
      className="marquee-wrapper relative w-full bg-[#15171E]/95 border-t border-white/10 border-b-2 border-b-[#E58A2B] py-4 sm:py-5 overflow-hidden select-none"
    >
      <div className="marquee-mask w-full overflow-hidden dir-ltr" dir="ltr">
        <div className="marquee-track">
          {renderTrack("main")}
          {renderTrack("dup")}
        </div>
      </div>
    </section>
  );
};
