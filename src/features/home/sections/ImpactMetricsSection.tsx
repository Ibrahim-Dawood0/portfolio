"use client";

import React from "react";
import { useTranslation } from "@/context/LanguageContext";

/** Architectural hollow diamond with core dot divider in warm gold. */
function DiamondDivider() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#DDA15E] shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    >
      <path d="M12 2.5L21.5 12L12 21.5L2.5 12Z" />
      <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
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
          <DiamondDivider />
        </div>
      ))}
    </div>
  );

  return (
    <section
      id="impact"
      aria-label={t("marquee.ariaLabel")}
      className="marquee-wrapper relative w-full bg-[#10171D]/95 border-t border-white/10 border-b-2 border-b-[#DDA15E] py-4 sm:py-5 overflow-hidden select-none"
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
