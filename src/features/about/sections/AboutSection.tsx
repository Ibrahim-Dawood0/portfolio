"use client";

import React from "react";
import Link from "next/link";
import { m } from "framer-motion";
import {
  EditorialStaggerGroup,
  EditorialStaggerItem,
} from "@/components/motion/SectionChoreography";
import {
  GraduationCap,
  MapPin,
  Globe2,
  ShieldCheck,
  Zap,
  Code,
  ArrowUpRight,
  Briefcase,
} from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";

/**
 * Narrative dossier on /about beneath the full-viewport `AboutHeroSection`:
 * frameless architectural dividers across bio facts, university proof, and engineering pillars.
 */
export const AboutSection = () => {
  const { t, locale } = useTranslation();

  const engineeringValues = [
    {
      num: "01",
      title: t("about.value1Title"),
      description: t("about.value1Desc"),
      icon: ShieldCheck,
    },
    {
      num: "02",
      title: t("about.value2Title"),
      description: t("about.value2Desc"),
      icon: Zap,
    },
    {
      num: "03",
      title: t("about.value3Title"),
      description: t("about.value3Desc"),
      icon: Code,
    },
  ];

  return (
    <section id="about" className="relative section-spacing shell-container">
      <m.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-5xl mx-auto divide-y divide-white/[0.08]"
      >
        {/* Editorial Technical Focus */}
        <div className="pb-6 space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {t("about.pillarsTitle")}
          </h2>
          <p className="text-gray-200 text-sm sm:text-base 2xl:text-lg font-light leading-relaxed">
            {t("about.summaryDetails")}
          </p>

          {/* 3 Concise Facts Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-white/[0.08] font-mono text-xs">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-[#DDA15E]">
                <Briefcase className="w-3.5 h-3.5" />
                <span className="text-[10px] uppercase rtl:normal-case tracking-wider rtl:tracking-normal text-gray-400">
                  {t("about.availabilityLabel")}
                </span>
              </div>
              <p className="font-semibold text-white leading-snug">
                {t("about.availabilityValue")}
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-[#DDA15E]">
                <MapPin className="w-3.5 h-3.5" />
                <span className="text-[10px] uppercase rtl:normal-case tracking-wider rtl:tracking-normal text-gray-400">
                  {t("about.locationLabel")}
                </span>
              </div>
              <p className="font-semibold text-white leading-snug">
                {locale === "ar" ? "الإسماعيلية، مصر · عن بُعد" : "Ismailia, Egypt · Remote"}
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-[#DDA15E]">
                <Globe2 className="w-3.5 h-3.5" />
                <span className="text-[10px] uppercase rtl:normal-case tracking-wider rtl:tracking-normal text-gray-400">
                  {t("about.languagesLabel")}
                </span>
              </div>
              <p className="font-semibold text-white leading-snug">
                {t("about.languagesValue")}
              </p>
            </div>
          </div>
        </div>

        {/* Single-Sourced Academic Credential Strip */}
        <div className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="p-2.5 rounded-xl bg-[#10171D] border border-[#DDA15E]/30 text-[#DDA15E] shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <p className="font-display text-base sm:text-lg font-bold text-white">
                {t("about.degreeValue")}
              </p>
              <p className="text-xs text-gray-400 font-mono">
                {t("about.university")} · {t("about.yearValue")}
              </p>
            </div>
          </div>

          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-4 py-1.5 rounded-full bg-[#10171D] border border-white/10 hover:border-[#DDA15E]/50 text-xs font-mono font-semibold text-[#DDA15E] hover:text-[#E9B97E] transition-colors shrink-0 self-start sm:self-center"
          >
            <span>{t("about.viewWork")}</span>
            <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
          </Link>
        </div>

        {/* Core Engineering Pillars (Open Editorial Rows, Zero Box Clutter) */}
        <div className="pt-6 space-y-4">
          <EditorialStaggerGroup className="divide-y divide-white/[0.07]">
            {engineeringValues.map((val, idx) => {
              const Icon = val.icon;
              return (
                <EditorialStaggerItem
                  key={val.num}
                  index={idx}
                  className="py-4 first:pt-1 last:pb-0"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-[#10171D] border border-white/10 text-[#DDA15E] shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2.5">
                        <span dir="ltr" className="font-mono text-xs font-bold text-[#DDA15E]">
                          {val.num}
                        </span>
                        <h3 className="font-display text-base sm:text-lg font-bold text-white">
                          {val.title}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  </div>
                </EditorialStaggerItem>
              );
            })}
          </EditorialStaggerGroup>
        </div>
      </m.div>
    </section>
  );
};
