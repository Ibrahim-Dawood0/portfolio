"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { experiences, ExperienceItem } from "@/data/portfolioData";
import { calculateRoleDuration, calculateTotalExperienceYears } from "@/utils/dateUtils";
import { Calendar, Building2, Clock } from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";

interface ExperienceCardProps {
  exp: ExperienceItem;
  locale: "en" | "ar";
  presentLabel: string;
  isCurrent: boolean;
  connectorSide: "start-col" | "end-col";
}

/** Single responsibility card for a career timeline milestone with RTL-safe spine connector. */
function ExperienceCard({
  exp,
  locale,
  presentLabel,
  isCurrent,
  connectorSide,
}: ExperienceCardProps) {
  const title = locale === "ar" && exp.titleAr ? exp.titleAr : exp.title;
  const company = locale === "ar" && exp.companyAr ? exp.companyAr : exp.company;
  const dateLabel = locale === "ar" && exp.dateAr ? exp.dateAr : exp.date;
  const points =
    locale === "ar" && exp.descriptionPointsAr
      ? exp.descriptionPointsAr
      : exp.descriptionPoints;
  const roleDuration = calculateRoleDuration(exp.startDate, exp.endDate, locale);

  const connectorClasses =
    connectorSide === "start-col"
      ? "hidden md:block absolute right-0 top-10 translate-x-full rtl:right-auto rtl:left-0 rtl:-translate-x-full w-12 h-0.5 bg-[#DDA15E]/40 group-hover:bg-[#DDA15E] transition-colors"
      : "hidden md:block absolute left-0 top-10 -translate-x-full rtl:left-auto rtl:right-0 rtl:translate-x-full w-12 h-0.5 bg-[#DDA15E]/40 group-hover:bg-[#DDA15E] transition-colors";

  return (
    <div className="group relative p-6 sm:p-8 rounded-3xl bg-[#10171D] border border-white/10 hover:border-[#DDA15E]/50 transition-colors duration-300 shadow-2xl space-y-5">
      <div className={connectorClasses} aria-hidden="true" />

      {/* Meta & Role Header */}
      <div className="space-y-3 border-b border-white/[0.08] pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-gray-300 font-mono text-xs">
              <Calendar className="w-3.5 h-3.5 text-[#DDA15E]" />
              <span>{dateLabel}</span>
            </span>

            {roleDuration && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#DDA15E]/10 border border-[#DDA15E]/25 text-[#DDA15E] font-mono text-xs font-bold">
                <Clock className="w-3 h-3 text-[#DDA15E]" />
                <span>{roleDuration}</span>
              </span>
            )}
          </div>

          {isCurrent && (
            <span className="px-3 py-0.5 rounded-full bg-[#DDA15E] text-black font-mono text-[10px] font-bold uppercase tracking-wider">
              {presentLabel}
            </span>
          )}
        </div>

        <div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#DDA15E] transition-colors leading-snug">
            {title}
          </h3>
          <div className="flex items-center gap-2 font-mono text-xs text-[#DDA15E] font-semibold mt-1.5">
            <Building2 className="w-3.5 h-3.5 shrink-0" />
            <span>{company}</span>
          </div>
        </div>
      </div>

      {/* Editorial Bullet Points */}
      <ul className="space-y-2.5">
        {points.map((pt, pIdx) => (
          <li
            key={pIdx}
            className="flex items-start gap-2.5 text-start text-gray-300 text-xs sm:text-sm font-light leading-relaxed"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#DDA15E] shrink-0 mt-2" aria-hidden="true" />
            <span>{pt}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export const ExperienceSection = () => {
  const { t, locale } = useTranslation();
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });
  const beamHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const totalExperienceText = calculateTotalExperienceYears(experiences, locale);

  return (
    <section
      id="experience"
      className="py-20 md:py-28 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto border-b border-white/[0.06]"
    >
      {/* Editorial Section Header */}
      <div className="space-y-4 mb-16 sm:mb-20 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DDA15E]/10 border border-[#DDA15E]/25 text-[#DDA15E] font-mono text-xs font-semibold uppercase tracking-[0.18em]">
          <span>
            {totalExperienceText} · {t("experience.badge")}
          </span>
        </div>

        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-[1.08] rtl:leading-[1.22]">
          {t("experience.title")}{" "}
          <span className="italic font-semibold text-[#DDA15E] rtl:not-italic block sm:inline">
            {t("experience.subtitle")}
          </span>
        </h2>
      </div>

      {/* Alternating Centered Timeline with Scroll-Driven Progress Beam */}
      <div ref={timelineRef} className="relative">
        {/* Desktop Spine Track + Active Beam */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute left-1/2 top-4 bottom-4 -translate-x-1/2 w-0.5 bg-white/10 overflow-hidden"
        >
          <motion.div
            style={{ height: beamHeight }}
            className="w-full bg-gradient-to-b from-[#DDA15E] via-[#E9B97E] to-[#DDA15E]"
          />
        </div>

        {/* Mobile Spine Track (Logical start-4 works in both LTR & RTL) + Active Beam */}
        <div
          aria-hidden="true"
          className="md:hidden absolute start-4 top-4 bottom-4 w-0.5 bg-white/10 overflow-hidden"
        >
          <motion.div
            style={{ height: beamHeight }}
            className="w-full bg-gradient-to-b from-[#DDA15E] via-[#E9B97E] to-[#DDA15E]"
          />
        </div>

        <div className="space-y-12 md:space-y-16">
          {experiences.map((exp, idx) => {
            const isCurrent = exp.date.toLowerCase().includes("present");
            const isStartCol = idx % 2 === 0;

            return (
              <motion.div
                key={exp.title + idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.24) }}
                className="relative flex flex-col md:flex-row items-stretch"
              >
                {/* Desktop Center Node */}
                <div
                  aria-hidden="true"
                  className={`hidden md:flex absolute left-1/2 -translate-x-1/2 top-8 w-7 h-7 rounded-full border-2 items-center justify-center z-20 ${
                    isCurrent
                      ? "bg-[#DDA15E] border-[#DDA15E] text-black shadow-lg shadow-[#DDA15E]/50"
                      : "bg-[#10171D] border-white/30 text-gray-300"
                  }`}
                >
                  {isCurrent ? (
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-75" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-black" />
                    </span>
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-gray-400" />
                  )}
                </div>

                {/* Mobile Node (Logical start-[5px]) */}
                <div
                  aria-hidden="true"
                  className={`md:hidden absolute start-[5px] top-6 w-6 h-6 rounded-full border-2 flex items-center justify-center z-20 ${
                    isCurrent
                      ? "bg-[#DDA15E] border-[#DDA15E] text-black shadow-lg shadow-[#DDA15E]/50"
                      : "bg-[#10171D] border-white/30 text-gray-300"
                  }`}
                >
                  {isCurrent ? (
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-black" />
                    </span>
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-400" />
                  )}
                </div>

                {/* Start Column */}
                <div className="w-full md:w-1/2 ps-12 md:ps-0 md:pe-12">
                  {isStartCol ? (
                    <ExperienceCard
                      exp={exp}
                      locale={locale}
                      presentLabel={t("experience.presentRole")}
                      isCurrent={isCurrent}
                      connectorSide="start-col"
                    />
                  ) : (
                    <div className="hidden md:block h-full" />
                  )}
                </div>

                {/* End Column */}
                <div className="w-full md:w-1/2 ps-12 md:ps-12 md:pe-0 mt-0">
                  {!isStartCol ? (
                    <ExperienceCard
                      exp={exp}
                      locale={locale}
                      presentLabel={t("experience.presentRole")}
                      isCurrent={isCurrent}
                      connectorSide="end-col"
                    />
                  ) : (
                    <div className="hidden md:block h-full" />
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
