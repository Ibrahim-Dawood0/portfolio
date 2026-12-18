"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolioData";
import {
  GraduationCap,
  MapPin,
  Download,
  Globe2,
  ShieldCheck,
  Zap,
  Code,
  ArrowUpRight,
  Briefcase,
} from "lucide-react";
import { Github, Linkedin, Whatsapp } from "@/components/icons/SocialIcons";
import { useTranslation } from "@/context/LanguageContext";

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

  const whatsappUrl = `https://wa.me/${personalInfo.phone.replace(/[^0-9]/g, "")}`;

  return (
    <section
      id="about"
      className="py-14 sm:py-20 md:py-24 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto border-b border-white/[0.06]"
    >
      {/* Editorial Section Header */}
      <div className="space-y-5 mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DDA15E]/10 border border-[#DDA15E]/25 text-[#DDA15E] font-mono text-xs font-semibold uppercase tracking-[0.18em]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#DDA15E]" aria-hidden="true" />
          <span>{t("about.badge")}</span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-[1.08] rtl:leading-[1.22]">
          {t("about.title")}{" "}
          <span className="italic font-semibold text-[#DDA15E] rtl:not-italic block sm:inline">
            {t("about.titleAccent")}
          </span>
        </h1>

        <p className="max-w-3xl text-gray-300 text-base sm:text-lg font-light leading-relaxed">
          {t("about.bio")}
        </p>
      </div>

      {/* Main 12-Col Editorial Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Start Column (5 cols): Studio Arch Portrait + Action Dock */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-5 space-y-5"
        >
          <div className="relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-none mx-auto aspect-[4/5] rounded-t-full rounded-b-3xl overflow-hidden border border-[#DDA15E]/30 bg-[#10171D] shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
            <Image
              src="/assets/images/me1.jpeg"
              alt={personalInfo.name}
              fill
              priority
              sizes="(max-width: 1024px) 380px, 40vw"
              className="object-cover object-[50%_14%] contrast-[1.03]"
            />

            {/* Seamless Studio Vignette & Bottom Fade */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 35%, transparent 50%, rgba(9, 13, 16,0.58) 100%)",
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#090D10] via-[#090D10]/80 to-transparent pointer-events-none"
            />

            {/* Floating Identity Footer */}
            <div className="absolute bottom-5 inset-x-5 sm:bottom-6 sm:inset-x-6 space-y-2 z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#090D10]/85 border border-white/15 backdrop-blur-md text-[11px] font-mono text-[#DDA15E] font-semibold">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DDA15E] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#DDA15E]" />
                </span>
                <span>{t("about.portraitPill")}</span>
              </div>

              <h2 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                {locale === "ar" ? "إبراهيم ناصر إبراهيم" : personalInfo.name}
              </h2>
              <p className="text-xs text-gray-300 font-mono">
                {locale === "ar" ? "الإسماعيلية، مصر (UTC+3)" : personalInfo.location}
              </p>
            </div>
          </div>

          {/* Direct Action & Social Dock */}
          <div className="p-3.5 rounded-2xl bg-[#10171D] border border-white/10 flex flex-wrap items-center justify-between gap-2.5 font-mono text-xs">
            <Link
              href="/contact"
              className="flex-1 min-w-[140px] py-2.5 px-4 rounded-xl bg-[#DDA15E] hover:bg-[#E9B97E] text-black font-bold transition-colors inline-flex items-center justify-center gap-1.5"
            >
              <span>{t("about.bookCall")}</span>
              <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
            </Link>

            <a
              href={personalInfo.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 hover:text-white font-semibold transition-colors inline-flex items-center justify-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5 text-[#DDA15E]" />
              <span>{t("about.resumeCta")}</span>
            </a>

            <div className="flex items-center gap-1.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-[#DDA15E] hover:border-[#DDA15E]/40 transition-colors"
                aria-label="WhatsApp"
              >
                <Whatsapp className="w-4 h-4 text-[#DDA15E]" />
              </a>
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-[#DDA15E] hover:border-[#DDA15E]/40 transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-[#DDA15E] hover:border-[#DDA15E]/40 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* End Column (7 cols): Client Value, Academic Proof & Engineering Pillars */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Editorial Technical Focus + Quick Facts */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#10171D] border border-white/10 space-y-6">
            <p className="text-gray-200 text-sm sm:text-base font-light leading-relaxed">
              {t("about.summaryDetails")}
            </p>

            {/* 3 Concise Facts Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-white/10 font-mono text-xs">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-[#DDA15E]">
                  <Briefcase className="w-3.5 h-3.5" />
                  <span className="text-[10px] uppercase tracking-wider text-gray-400">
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
                  <span className="text-[10px] uppercase tracking-wider text-gray-400">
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
                  <span className="text-[10px] uppercase tracking-wider text-gray-400">
                    {t("about.languagesLabel")}
                  </span>
                </div>
                <p className="font-semibold text-white leading-snug">
                  {t("about.languagesValue")}
                </p>
              </div>
            </div>

            {/* Single-Sourced Academic Credential Bar */}
            <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start sm:items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#DDA15E]/10 text-[#DDA15E] shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-display text-sm sm:text-base font-bold text-white">
                    {t("about.degreeValue")}
                  </p>
                  <p className="text-xs text-gray-400 font-mono">
                    {t("about.university")} · {t("about.yearValue")}
                  </p>
                </div>
              </div>

              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#DDA15E] hover:text-[#E9B97E] transition-colors shrink-0"
              >
                <span>{t("about.viewWork")}</span>
                <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
              </Link>
            </div>
          </div>

          {/* Core Engineering Pillars (Clean Architectural List, No Tilt Fatigue) */}
          <div className="p-6 sm:p-7 rounded-3xl bg-[#10171D] border border-white/10 space-y-5">
            <p className="font-mono text-xs font-bold text-[#DDA15E] uppercase tracking-[0.18em]">
              {t("about.pillarsTitle")}
            </p>

            <div className="divide-y divide-white/[0.08]">
              {engineeringValues.map((val) => {
                const Icon = val.icon;
                return (
                  <div
                    key={val.num}
                    className="py-4 first:pt-0 last:pb-0 flex items-start gap-4"
                  >
                    <div className="p-2.5 rounded-xl bg-[#DDA15E]/10 border border-[#DDA15E]/20 text-[#DDA15E] shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-[11px] font-bold text-[#DDA15E]">
                          {val.num}
                        </span>
                        <h3 className="font-display text-base font-bold text-white">
                          {val.title}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
