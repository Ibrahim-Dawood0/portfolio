"use client";

import React, { useRef } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ExperienceItem } from "@/data/portfolioData";
import { useCmsData } from "@/context/CmsDataContext";
import { calculateRoleDuration, calculateTotalExperienceYears } from "@/utils/dateUtils";
import {
  EditorialHeadingReveal,
  EditorialRuleReveal,
} from "@/components/motion/SectionChoreography";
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
      ? "hidden lg:block absolute right-0 top-10 translate-x-full rtl:right-auto rtl:left-0 rtl:-translate-x-full w-12 h-px bg-[#DDA15E]/35 group-hover:bg-[#DDA15E]/80 transition-colors"
      : "hidden lg:block absolute left-0 top-10 -translate-x-full rtl:left-auto rtl:right-0 rtl:translate-x-full w-12 h-px bg-[#DDA15E]/35 group-hover:bg-[#DDA15E]/80 transition-colors";

  return (
    <div className="group relative p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#10171D]/90 border border-white/10 hover:border-[#DDA15E]/45 transition-colors duration-300 shadow-2xl space-y-5">
      <div className={connectorClasses} aria-hidden="true" />

      {/* Meta & Role Header */}
      <div className="space-y-3 border-b border-white/[0.08] pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#090D10]/85 border border-white/10 text-gray-300 font-mono text-xs">
              <Calendar className="w-3.5 h-3.5 text-[#DDA15E]" />
              <span>{dateLabel}</span>
            </span>

            {roleDuration && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#090D10]/85 border border-[#DDA15E]/25 text-[#E9B97E] font-mono text-xs font-semibold">
                <Clock className="w-3 h-3 text-[#DDA15E]" />
                <span>{roleDuration}</span>
              </span>
            )}
          </div>

          {isCurrent && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-[10px] font-bold uppercase rtl:normal-case tracking-wider rtl:tracking-normal">
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
              </span>
              <span>{presentLabel}</span>
            </span>
          )}
        </div>

        <div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#DDA15E] transition-colors leading-snug">
            {title}
          </h3>
          <div className="flex items-center gap-2 font-mono text-xs text-[#DDA15E] font-semibold mt-1.5">
            <Building2 className="w-3.5 h-3.5 shrink-0 text-[#2A6F7D]" />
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

/**
 * Lifted Slate Tonal Career Timeline showcasing alternating leadership milestones
 * along a scroll-driven Champagne Gold progress spine.
 */
export const ExperienceSection = () => {
  const { t, locale } = useTranslation();
  const { career } = useCmsData();
  const experiences = career.experiences;
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });
  const beamScaleY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [0, 1]
  );

  const totalExperienceText = calculateTotalExperienceYears(experiences, locale);

  return (
    <section
      id="experience"
      className="relative w-full bg-[#0C1319]/75 border-y border-white/[0.06]"
    >
      <div className="section-spacing shell-container">
        {/* Editorial Section Header */}
        <div className="space-y-3.5 mb-14 sm:mb-18 text-center max-w-3xl mx-auto">
          <EditorialRuleReveal withRule={false} className="justify-center">
            <span className="w-7 h-px bg-gradient-to-r from-transparent to-[#DDA15E]/70" aria-hidden="true" />
            <span>
              {t("experience.eyebrow")} · {totalExperienceText}
            </span>
            <span className="w-7 h-px bg-gradient-to-l from-transparent to-[#DDA15E]/70" aria-hidden="true" />
          </EditorialRuleReveal>

          <EditorialHeadingReveal>
            <h2 className="font-display text-3xl sm:text-5xl md:text-[3.1rem] font-bold text-white tracking-tight leading-[1.08] rtl:leading-[1.2] text-balance">
              {t("experience.title")}{" "}
              <span className="italic font-semibold text-[#DDA15E] rtl:not-italic block sm:inline">
                {t("experience.subtitle")}
              </span>
            </h2>
          </EditorialHeadingReveal>
        </div>

        {/* Alternating Centered Timeline with Scroll-Driven Progress Beam */}
        <div ref={timelineRef} className="relative">
          {/* Desktop Spine Track + Active Beam */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-1/2 top-4 bottom-4 -translate-x-1/2 w-0.5 bg-white/10 overflow-hidden"
          >
            <m.div
              style={{ scaleY: beamScaleY }}
              className="w-full h-full origin-top bg-gradient-to-b from-[#DDA15E] via-[#E9B97E] to-[#2A6F7D]"
            />
          </div>

          {/* Mobile & Tablet Spine Track (Logical start-4 works in both LTR & RTL) + Active Beam */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute start-4 top-4 bottom-4 w-0.5 bg-white/10 overflow-hidden"
          >
            <m.div
              style={{ scaleY: beamScaleY }}
              className="w-full h-full origin-top bg-gradient-to-b from-[#DDA15E] via-[#E9B97E] to-[#2A6F7D]"
            />
          </div>

          <div className="space-y-10 lg:space-y-14">
            {experiences.map((exp, idx) => {
              const isCurrent = exp.date.toLowerCase().includes("present");
              const isStartCol = idx % 2 === 0;

              return (
                <m.div
                  key={exp.title + idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.24), ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex flex-col lg:flex-row items-stretch"
                >
                  {/* Desktop Center Diamond/Circle Node */}
                  <div
                    aria-hidden="true"
                    className={`hidden lg:flex absolute left-1/2 -translate-x-1/2 top-8 w-7 h-7 rounded-full border items-center justify-center z-20 ${
                      isCurrent
                        ? "bg-[#10171D] border-[#DDA15E] shadow-[0_0_20px_rgba(221,161,94,0.4)]"
                        : "bg-[#10171D] border-white/25"
                    }`}
                  >
                    {isCurrent ? (
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                      </span>
                    ) : (
                      <span className="w-2 h-2 rounded-full bg-[#DDA15E]/70" />
                    )}
                  </div>

                  {/* Mobile & Tablet Node (Logical start-[5px]) */}
                  <div
                    aria-hidden="true"
                    className={`lg:hidden absolute start-[5px] top-6 w-6 h-6 rounded-full border flex items-center justify-center z-20 ${
                      isCurrent
                        ? "bg-[#10171D] border-[#DDA15E] shadow-[0_0_16px_rgba(221,161,94,0.35)]"
                        : "bg-[#10171D] border-white/25"
                    }`}
                  >
                    {isCurrent ? (
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                      </span>
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DDA15E]/70" />
                    )}
                  </div>

                  {/* Start Column */}
                  <div className="w-full lg:w-1/2 ps-12 lg:ps-0 lg:pe-12">
                    {isStartCol ? (
                      <ExperienceCard
                        exp={exp}
                        locale={locale}
                        presentLabel={t("experience.presentRole")}
                        isCurrent={isCurrent}
                        connectorSide="start-col"
                      />
                    ) : (
                      <div className="hidden lg:block h-full" />
                    )}
                  </div>

                  {/* End Column */}
                  <div className="w-full lg:w-1/2 ps-12 lg:ps-12 lg:pe-0 mt-0">
                    {!isStartCol ? (
                      <ExperienceCard
                        exp={exp}
                        locale={locale}
                        presentLabel={t("experience.presentRole")}
                        isCurrent={isCurrent}
                        connectorSide="end-col"
                      />
                    ) : (
                      <div className="hidden lg:block h-full" />
                    )}
                  </div>
                </m.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
