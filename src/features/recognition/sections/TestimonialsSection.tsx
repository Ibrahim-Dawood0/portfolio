"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import { recommendations } from "@/data/portfolioData";
import { Linkedin } from "@/components/icons/SocialIcons";
import { useTranslation } from "@/context/LanguageContext";
import { en } from "@/i18n/locales/en";
import { ar } from "@/i18n/locales/ar";

/**
 * Editorial Endorsement Stage pairing a selectable peer-author rail
 * with an un-truncated quote stage, endorsed highlights, and LinkedIn verification.
 */
export const TestimonialsSection = () => {
  const { locale, t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);

  const current = recommendations[activeIndex];
  const dict = locale === "ar" ? ar : en;
  const itemCopy =
    dict.testimonials.items[current.id as keyof typeof dict.testimonials.items];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + recommendations.length) % recommendations.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % recommendations.length);
  };

  return (
    <section
      id="testimonials"
      className="py-14 sm:py-20 md:py-24 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto border-b border-white/[0.06]"
    >
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-14">
        <div className="max-w-3xl space-y-2.5 sm:space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E58A2B]/10 border border-[#E58A2B]/20 text-[#E58A2B] font-mono text-xs font-semibold uppercase tracking-[0.2em]">
            <span className="text-[#94A3B8] font-mono font-bold">{"// 04"}</span>
            <span className="text-white/20">|</span>
            <span>{t("testimonials.badge")}</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            {t("testimonials.title")}
          </h2>

          <p className="text-gray-300 text-sm sm:text-base md:text-lg font-light leading-relaxed">
            {t("testimonials.subtitle")}
          </p>
        </div>

        {/* Prev / Next Controls */}
        <div className="flex items-center gap-2 self-start md:self-auto shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous recommendation"
            className="p-2.5 rounded-full bg-[#15171E] border border-white/10 hover:border-[#E58A2B] text-gray-300 hover:text-[#E58A2B] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
          </button>
          <span className="font-mono text-xs text-gray-400 px-2 tabular-nums">
            0{activeIndex + 1} / 0{recommendations.length}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next recommendation"
            className="p-2.5 rounded-full bg-[#15171E] border border-white/10 hover:border-[#E58A2B] text-gray-300 hover:text-[#E58A2B] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 rtl:rotate-180" />
          </button>
        </div>
      </div>

      {/* Editorial Split Stage: 4-Col Author Rail + 8-Col Full Quote Spotlight */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Author Selector Rail */}
        <div className="lg:col-span-4 space-y-2.5">
          {recommendations.map((rec, idx) => {
            const isSelected = idx === activeIndex;
            const recHeadline = t(`testimonials.items.${rec.id}.headline`);

            return (
              <button
                key={rec.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`w-full text-start p-4 rounded-2xl border transition-all duration-300 flex items-center gap-3.5 cursor-pointer ${
                  isSelected
                    ? "bg-[#15171E] border-[#E58A2B] shadow-xl shadow-[#E58A2B]/10"
                    : "bg-[#15171E]/45 border-white/10 hover:border-white/25"
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center font-mono text-xs font-bold shrink-0 transition-colors ${
                    isSelected
                      ? "bg-[#E58A2B] text-black"
                      : "bg-[#0B0C0E] border border-white/10 text-[#E58A2B]"
                  }`}
                >
                  {rec.avatarInitials || "LI"}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={`font-display text-base font-bold truncate ${
                        isSelected ? "text-white" : "text-gray-200"
                      }`}
                    >
                      {rec.name}
                    </h3>
                    <span className="font-mono text-[10px] text-gray-400 shrink-0">
                      {rec.date}
                    </span>
                  </div>
                  <p className="font-mono text-[11px] text-gray-400 truncate mt-0.5">
                    {recHeadline}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Un-truncated Quote Spotlight */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.article
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24 }}
              className="rounded-3xl bg-[#15171E] border border-white/10 p-6 sm:p-10 shadow-2xl space-y-6"
            >
              {/* Quote Header Meta */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="font-display text-5xl leading-none text-[#E58A2B] select-none"
                  >
                    “
                  </span>
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                      {current.name}
                    </h3>
                    <p className="font-mono text-xs text-[#E58A2B]">
                      {itemCopy.relationship}
                    </p>
                  </div>
                </div>

                <a
                  href={
                    current.linkedinUrl ||
                    "https://www.linkedin.com/in/ibrahim-nasser-mobile/details/recommendations/"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-sky-400/10 border border-sky-400/30 hover:border-sky-400 text-sky-300 font-mono text-[11px] font-bold transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 fill-current" />
                  <span>{t("testimonials.linkedinVerified")}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </a>
              </div>

              {/* Full Recommendation Quote */}
              <blockquote className="text-gray-200 text-sm sm:text-base md:text-lg font-light leading-relaxed">
                {itemCopy.text}
              </blockquote>

              {/* Endorsed Key Strengths */}
              {itemCopy.highlights && itemCopy.highlights.length > 0 && (
                <div className="pt-4 border-t border-white/10 space-y-2.5">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-gray-400 block">
                    {t("testimonials.keyStrengths")}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {itemCopy.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B0C0E] border border-white/10 font-mono text-xs text-gray-200"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#E58A2B] shrink-0" />
                        <span>{hl}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
