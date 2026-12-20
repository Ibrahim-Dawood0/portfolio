"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { ArticleModel } from "@/data/insightsData";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { Navbar } from "@/components/shared/Navbar";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Footer } from "@/components/shared/Footer";
import { BrandLogo } from "@/components/icons/BrandLogo";
import { ArticleBodyRenderer } from "@/features/insight-detail/components/ArticleBodyRenderer";
import {
  EditorialHeadingReveal,
  SectionStageEntrance,
} from "@/components/motion/SectionChoreography";
import { SectionTransitionBridge } from "@/components/motion/SectionTransitionBridge";
import { HeroLayer, PageHeroShell } from "@/components/shared/PageHero";
import { useTranslation } from "@/context/LanguageContext";

interface InsightDetailClientProps {
  article: ArticleModel;
}

/**
 * Dedicated Article Detail View (/blog/[slug]) rendering localized content blocks,
 * interactive CodeBlock examples, and unified Ibrahim Dawood ID branding.
 */
export const InsightDetailClient = ({ article }: InsightDetailClientProps) => {
  const { t, locale } = useTranslation();
  const isAr = locale === "ar";

  const title = isAr ? article.titleAr : article.title;
  const excerpt = isAr ? article.excerptAr : article.excerpt;
  const date = isAr ? article.dateAr : article.date;
  const readTime = isAr ? article.readTimeAr : article.readTime;
  const categoryLabel = t(`insights.categories.${article.category}`);
  const content = isAr ? article.contentAr : article.content;

  return (
    <AuroraBackground>
      <CustomCursor />
      <Navbar />

      <main>
        <PageHeroShell
          id="article-hero"
          cueTarget="article-body"
          cueLabel={t("pageHero.articleBegin")}
        >
          <HeroLayer kind="header" className="max-w-4xl mx-auto w-full space-y-6 text-center">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 min-h-[44px] sm:min-h-[40px] px-5 py-2 rounded-full bg-[#10171D] border border-white/10 hover:border-[#DDA15E]/50 text-gray-300 hover:text-[#DDA15E] font-mono text-xs font-semibold transition-all group"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 rtl:group-hover:translate-x-1 transition-transform text-[#DDA15E] rtl:rotate-180" />
                <span>{t("insightDetail.backToAll")}</span>
              </Link>

              <span className="px-3.5 py-1 rounded-full bg-[#10171D] border border-[#2A6F7D]/45 text-[#98C1C9] font-mono text-xs font-bold">
                {categoryLabel}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 font-mono text-xs text-gray-400">
              <span className="text-[#DDA15E] font-bold">
                {isAr ? "Ø¥Ø¨Ø±Ø§Ù‡ÙŠÙ… Ø¯Ø§ÙˆØ¯" : "Ibrahim Dawood"}
              </span>
              <span aria-hidden="true">Â·</span>
              <span>{date}</span>
              <span aria-hidden="true">Â·</span>
              <div className="inline-flex items-center gap-1.5 text-[#DDA15E]">
                <Clock className="w-3.5 h-3.5" />
                <span>{readTime}</span>
              </div>
            </div>

            <EditorialHeadingReveal immediate>
              <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.1] rtl:leading-[1.25] text-balance">
                {title}
              </h1>
            </EditorialHeadingReveal>

            <p className="max-w-2xl mx-auto text-gray-300 text-base sm:text-lg font-light leading-relaxed">
              {excerpt}
            </p>

            <div className="flex flex-wrap justify-center gap-2 pt-1">
              {article.tags.map((tTag) => (
                <span
                  key={tTag}
                  dir="ltr"
                  className="rounded-lg border border-white/[0.08] px-3 py-1 font-mono text-xs text-gray-300 bg-[#090D10]/80"
                >
                  #{tTag}
                </span>
              ))}
            </div>
          </HeroLayer>
        </PageHeroShell>

        <section id="article-body" className="section-spacing shell-container">
          <div className="max-w-4xl mx-auto">
          {/* Editorial Article Container */}
          <article className="p-4 sm:p-8 md:p-12 rounded-2xl sm:rounded-3xl bg-[#0C1319]/90 border border-white/10 shadow-2xl space-y-8">
            {/* Real Parsed Article Prose & Code */}
            <SectionStageEntrance delay={0.04}>
              <ArticleBodyRenderer content={content} />
            </SectionStageEntrance>

            {/* Unified Author Meta Footer */}
            <footer className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <BrandLogo size={40} variant="badge" />
                <div>
                  <h4 className="font-display text-base font-bold text-white">
                    {isAr ? "Ø¥Ø¨Ø±Ø§Ù‡ÙŠÙ… Ø¯Ø§ÙˆØ¯" : "Ibrahim Dawood"}
                  </h4>
                  <p className="text-xs font-mono text-gray-400">
                    {t("insightDetail.authorRole")}
                  </p>
                </div>
              </div>

              <Link
                href="/blog"
                className="inline-flex items-center min-h-[44px] sm:min-h-0 text-xs font-mono font-bold text-[#DDA15E] hover:text-[#E9B97E] transition-colors"
              >
                {t("insightDetail.moreArticles")}
              </Link>
            </footer>
          </article>
          </div>
        </section>

        <SectionTransitionBridge />
      </main>

      <Footer />
    </AuroraBackground>
  );
};
