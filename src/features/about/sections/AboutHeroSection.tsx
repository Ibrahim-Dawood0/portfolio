"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import { HeroLayer, PageHeroShell } from "@/components/shared/PageHero";
import { BrandLogo } from "@/components/icons/BrandLogo";
import {
  EditorialHeadingReveal,
  EditorialRuleReveal,
} from "@/components/motion/SectionChoreography";
import { useTranslation } from "@/context/LanguageContext";
import { useCmsData } from "@/context/CmsDataContext";

/**
 * /about Full-Viewport Hero: arch-framed studio portrait with a rotating ID seal beside an
 * oversized manifesto and three plain-language working principles.
 */
export const AboutHeroSection = () => {
  const { t, locale } = useTranslation();
  const { profile } = useCmsData();
  const personalInfo = profile.personalInfo;
  const isAr = locale === "ar";

  const creeds = [
    { title: t("pageHero.aboutCreed1Title"), desc: t("pageHero.aboutCreed1Desc") },
    { title: t("pageHero.aboutCreed2Title"), desc: t("pageHero.aboutCreed2Desc") },
    { title: t("pageHero.aboutCreed3Title"), desc: t("pageHero.aboutCreed3Desc") },
  ];

  return (
    <PageHeroShell id="about-hero" cueTarget="about">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <HeroLayer kind="header" className="lg:col-span-7 space-y-6 order-2 lg:order-1">
          <EditorialRuleReveal immediate>
            <span>{t("about.eyebrow")}</span>
          </EditorialRuleReveal>

          <EditorialHeadingReveal immediate>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] 2xl:text-7xl font-bold text-white tracking-tight leading-[1.05] rtl:leading-[1.2] text-balance">
              {t("about.title")}{" "}
              <span className="italic font-semibold text-[#DDA15E] rtl:not-italic block sm:inline">
                {t("about.titleAccent")}
              </span>
            </h1>
          </EditorialHeadingReveal>

          <p className="max-w-2xl text-gray-300 text-sm sm:text-base 2xl:text-lg font-light leading-relaxed">
            {t("about.bio")}
          </p>

          <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08] max-w-2xl">
            {creeds.map((creed, idx) => (
              <li key={creed.title} className="py-3 flex items-baseline gap-4">
                <span dir="ltr" className="font-mono text-xs font-bold text-[#DDA15E] shrink-0">
                  0{idx + 1}
                </span>
                <p className="text-sm text-gray-300 font-light leading-snug">
                  <span className="font-semibold text-white">{creed.title}</span>
                  {" — "}
                  {creed.desc}
                </p>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#DDA15E] hover:bg-[#E9B97E] text-[#090D10] font-bold text-xs sm:text-sm transition-colors shadow-lg shadow-[#DDA15E]/20"
            >
              <span>{t("about.bookCall")}</span>
              <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
            </Link>
            <a
              href={personalInfo.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#10171D] hover:bg-[#152129] border border-white/10 hover:border-[#DDA15E]/45 text-gray-200 hover:text-white font-mono text-xs font-semibold transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#DDA15E]" />
              <span>{t("about.resumeCta")}</span>
            </a>
          </div>
        </HeroLayer>

        <HeroLayer kind="stage" className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
          <div className="relative w-full max-w-[290px] sm:max-w-[340px] lg:max-w-[390px]">
            <div className="relative w-full aspect-[4/5] rounded-t-full rounded-b-3xl overflow-hidden border border-[#DDA15E]/30 bg-[#0C1319] shadow-[0_24px_70px_rgba(0,0,0,0.82)]">
              <Image
                src="/assets/images/me1.jpeg"
                alt={personalInfo.name}
                fill
                priority
                sizes="(max-width: 1024px) 340px, 390px"
                className="object-cover object-[50%_14%] brightness-[0.92] contrast-[1.05]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#090D10] via-[#090D10]/85 to-transparent pointer-events-none"
              />
              <div className="absolute bottom-5 inset-x-5 space-y-1.5 z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#090D10]/85 border border-white/15 backdrop-blur-md text-[11px] font-mono text-[#E9B97E] font-medium">
                  <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                    <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                  </span>
                  <span>{t("about.portraitPill")}</span>
                </div>
                <p className="font-display text-xl font-bold text-white leading-snug">
                  {isAr ? "إبراهيم داود" : "Ibrahim Dawood"}
                </p>
                <p className="text-xs text-gray-300 font-mono">
                  {isAr ? "الإسماعيلية، مصر (EET)" : personalInfo.location}
                </p>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="absolute -top-3 -end-2 sm:-end-5 w-[76px] h-[76px] rounded-full bg-[#090D10]/90 border border-[#DDA15E]/35 flex items-center justify-center"
            >
              <span className="absolute inset-1.5 rounded-full border border-dashed border-[#DDA15E]/40 animate-[spin_32s_linear_infinite] motion-reduce:animate-none" />
              <BrandLogo size={22} variant="mark" />
            </div>
          </div>
        </HeroLayer>
      </div>
    </PageHeroShell>
  );
};
