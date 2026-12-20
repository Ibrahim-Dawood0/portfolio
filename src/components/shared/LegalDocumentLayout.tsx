"use client";

import React, { useState } from "react";
import Link from "next/link";
import { m } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { Navbar } from "@/components/shared/Navbar";
import { RightSectionNav } from "@/components/shared/RightSectionNav";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Footer } from "@/components/shared/Footer";
import { SectionTransitionBridge } from "@/components/motion/SectionTransitionBridge";
import {
  EditorialHeadingReveal,
  EditorialStaggerGroup,
  EditorialStaggerItem,
  LUXURY_EASE,
} from "@/components/motion/SectionChoreography";
import { HeroLayer, PageHeroShell } from "@/components/shared/PageHero";
import { personalInfo } from "@/data/portfolioData";
import { useTranslation } from "@/context/LanguageContext";
import type { LegalDocumentData } from "@/data/legalData";

interface LegalDocumentLayoutProps {
  document: LegalDocumentData;
}

export const LegalDocumentLayout = ({ document }: LegalDocumentLayoutProps) => {
  const { t, locale } = useTranslation();
  const isAr = locale === "ar";
  const [copied, setCopied] = useState(false);

  const isPrivacy = document.key === "privacy";
  const siblingHref = isPrivacy ? "/terms" : "/privacy";
  const siblingLabel = isPrivacy
    ? t("footer.termsOfUse")
    : t("footer.privacyPolicy");

  const handleCopyEmail = () => {
    try {
      void navigator.clipboard?.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <AuroraBackground>
      <CustomCursor />
      <Navbar />
      <RightSectionNav />

      <main className="overflow-x-clip">
        {/* Full-Viewport Charter Hero & TL;DR Summary */}
        <PageHeroShell
          id="legal-summary"
          cueTarget="legal-clauses"
          cueLabel={t("pageHero.legalRead")}
        >
          <HeroLayer kind="header" className="space-y-8">
            {/* Top Utility Row: Back Home + Privacy/Terms Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2 min-h-[44px] sm:min-h-0 text-xs font-mono text-[#94A3B8] hover:text-[#E9B97E] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
                <span>{t("legal.backHome")}</span>
              </Link>

              <div
                aria-label={t("legal.docSwitchAria")}
                className="inline-flex items-center gap-1 p-1 rounded-full border border-white/10 bg-[#0C1319]/90"
              >
                <Link
                  href="/privacy"
                  className={`inline-flex items-center min-h-[44px] sm:min-h-[36px] px-3.5 py-1.5 rounded-full font-mono text-xs font-semibold transition-colors ${
                    isPrivacy
                      ? "bg-[#10171D] border border-[#DDA15E]/50 text-[#E9B97E]"
                      : "text-[#94A3B8] hover:text-[#F3F5F6]"
                  }`}
                >
                  {t("footer.privacyPolicy")}
                </Link>
                <Link
                  href="/terms"
                  className={`inline-flex items-center min-h-[44px] sm:min-h-[36px] px-3.5 py-1.5 rounded-full font-mono text-xs font-semibold transition-colors ${
                    !isPrivacy
                      ? "bg-[#10171D] border border-[#DDA15E]/50 text-[#E9B97E]"
                      : "text-[#94A3B8] hover:text-[#F3F5F6]"
                  }`}
                >
                  {t("footer.termsOfUse")}
                </Link>
              </div>
            </div>

            {/* Editorial Title Block */}
            <div className="max-w-3xl space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#DDA15E]/25 bg-[#DDA15E]/[0.06] font-mono text-[11px] font-semibold uppercase rtl:normal-case tracking-[0.18em] rtl:tracking-normal text-[#DDA15E]">
                  {isPrivacy ? (
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{isAr ? document.eyebrowAr : document.eyebrowEn}</span>
                </span>
                <span className="font-mono text-xs text-[#94A3B8]">
                  {isAr ? document.effectiveDateAr : document.effectiveDateEn}
                </span>
              </div>

              <EditorialHeadingReveal immediate>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F3F5F6] tracking-tight leading-[1.08] rtl:leading-[1.22] text-balance">
                  {isAr ? document.titleAr : document.titleEn}{" "}
                  <span className="italic text-[#DDA15E] rtl:not-italic">
                    {isAr ? document.titleAccentAr : document.titleAccentEn}
                  </span>
                </h1>
              </EditorialHeadingReveal>

              <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed max-w-2xl">
                {isAr ? document.subtitleAr : document.subtitleEn}
              </p>
            </div>
          </HeroLayer>

          <HeroLayer kind="stage" className="mt-8">
            {/* 3-Point Plain-Language Summary Strip */}
            <EditorialStaggerGroup className="rounded-2xl border border-white/[0.08] bg-[#0C1319]/85 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-white/[0.07]">
              {document.summary.map((point, idx) => (
                <EditorialStaggerItem key={point.id} index={idx} className="p-5 flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] uppercase rtl:normal-case tracking-[0.18em] rtl:tracking-normal text-[#DDA15E]">
                      {isAr ? point.labelAr : point.labelEn}
                    </span>
                    <span dir="ltr" className="font-mono text-[10px] text-white/30">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[#F3F5F6] leading-snug">
                    {isAr ? point.valueAr : point.valueEn}
                  </p>
                </EditorialStaggerItem>
              ))}
            </EditorialStaggerGroup>
          </HeroLayer>
        </PageHeroShell>

        <SectionTransitionBridge />

        {/* Asymmetric 4/8 Clauses Studio Layout */}
        <section id="legal-clauses" className="py-14 sm:py-20">
          <div className="shell-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Sticky Table of Contents & Contact Sidebar (4 cols) */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto no-scrollbar space-y-5">
              <div className="rounded-2xl border border-white/[0.08] bg-[#0C1319]/90 p-5 space-y-3">
                <span className="block font-mono text-[11px] font-semibold uppercase rtl:normal-case tracking-[0.18em] rtl:tracking-normal text-[#DDA15E]">
                  {t("legal.tocTitle")}
                </span>
                <nav aria-label={t("legal.tocTitle")} className="divide-y divide-white/[0.06]">
                  {document.clauses.map((clause) => (
                    <a
                      key={clause.id}
                      href={`#clause-${clause.id}`}
                      className="min-h-[44px] sm:min-h-0 py-2.5 flex items-start gap-2.5 text-xs sm:text-[13px] text-[#CBD5E1] hover:text-[#E9B97E] transition-colors"
                    >
                      <span
                        dir="ltr"
                        className="font-mono text-[11px] font-bold text-[#DDA15E] shrink-0 mt-0.5"
                      >
                        {clause.index}
                      </span>
                      <span className="leading-snug">
                        {isAr ? clause.titleAr : clause.titleEn}
                      </span>
                    </a>
                  ))}
                </nav>
              </div>

              {/* Direct Legal Contact Card */}
              <div className="rounded-2xl border border-[#DDA15E]/25 bg-[#0C1319]/90 p-5 space-y-3.5">
                <div className="flex items-center gap-2 text-[#DDA15E]">
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-semibold uppercase rtl:normal-case tracking-[0.18em] rtl:tracking-normal">
                    {t("legal.questionsTitle")}
                  </span>
                </div>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  {t("legal.questionsDesc")}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 min-h-[44px] sm:min-h-[38px] px-3.5 py-2 rounded-full border border-white/10 bg-[#090D10] hover:border-[#DDA15E]/45 font-mono text-xs text-[#CBD5E1] hover:text-[#E9B97E] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-[#DDA15E] shrink-0" aria-hidden="true" />
                    )}
                    <span dir={copied ? undefined : "ltr"} className="break-all sm:break-normal">
                      {copied ? t("footer.emailCopied") : personalInfo.email}
                    </span>
                  </button>

                  <Link
                    href={siblingHref}
                    className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-3.5 py-2 rounded-full border border-white/10 bg-white/[0.02] hover:border-[#DDA15E]/45 font-mono text-xs text-[#CBD5E1] hover:text-[#E9B97E] transition-colors"
                  >
                    <span>{siblingLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>

            {/* Clauses Column (8 cols) */}
            <div className="lg:col-span-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {document.clauses.map((clause, idx) => {
                const bullets = isAr ? clause.bulletsAr : clause.bulletsEn;
                const note = isAr ? clause.noteAr : clause.noteEn;

                return (
                  <m.article
                    key={clause.id}
                    id={`clause-${clause.id}`}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.16), ease: LUXURY_EASE }}
                    className="py-7 sm:py-8 scroll-mt-24 space-y-3.5"
                  >
                    <div className="flex items-baseline gap-3">
                      <span
                        dir="ltr"
                        className="font-mono text-xs font-bold text-[#DDA15E] shrink-0"
                      >
                        {clause.index}
                      </span>
                      <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F3F5F6] leading-snug">
                        {isAr ? clause.titleAr : clause.titleEn}
                      </h2>
                    </div>

                    <p className="text-sm sm:text-[15px] text-[#CBD5E1] leading-relaxed sm:ps-7 break-words">
                      {isAr ? clause.bodyAr : clause.bodyEn}
                    </p>

                    {bullets && bullets.length > 0 && (
                      <ul className="space-y-2.5 sm:ps-7 pt-1">
                        {bullets.map((item, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#94A3B8] leading-relaxed break-words"
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-[#3D95A6] shrink-0 mt-2"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {note && (
                      <div className="sm:ms-7 mt-3 rounded-xl border border-white/[0.08] bg-[#0C1319]/80 px-4 py-3 text-xs sm:text-[13px] text-[#E9B97E] leading-relaxed break-words">
                        {note}
                      </div>
                    )}
                  </m.article>
                );
              })}
            </div>
          </div>
        </section>

        <SectionTransitionBridge />
      </main>

      <Footer hideContactCard />
    </AuroraBackground>
  );
};
