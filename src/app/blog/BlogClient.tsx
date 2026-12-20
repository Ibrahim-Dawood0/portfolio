"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { m, AnimatePresence } from "framer-motion";
import {
  Clock,
  ArrowUpRight,
  Search,
  X,
  BookOpen,
  Code,
  Cpu,
  Layers,
  Sparkles,
  Compass,
  TrendingUp,
} from "lucide-react";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { Navbar } from "@/components/shared/Navbar";
import { RightSectionNav } from "@/components/shared/RightSectionNav";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Footer } from "@/components/shared/Footer";
import { SectionTransitionBridge } from "@/components/motion/SectionTransitionBridge";
import {
  EditorialHeadingReveal,
  EditorialRuleReveal,
  VisualStageReveal,
} from "@/components/motion/SectionChoreography";
import { ArticleBodyRenderer } from "@/features/insight-detail/components/ArticleBodyRenderer";
import {
  ArticleCategory,
  ArticleModel,
  ARTICLE_TRACKS,
} from "@/data/insightsData";
import { useTranslation } from "@/context/LanguageContext";
import { HeroLayer, PageHeroShell } from "@/components/shared/PageHero";
import { useCmsData } from "@/context/CmsDataContext";

const TRACK_ICONS: Record<ArticleCategory, React.ElementType> = {
  "Software Engineering": Layers,
  "Built Projects": Cpu,
  "Applied AI": Sparkles,
  "Learning Log": Compass,
  "Client ROI": TrendingUp,
};

function trackSlugId(cat: ArticleCategory): string {
  return `track-${cat.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

/**
 * Editorial Technical Journal on /blog with Sticky Track Spine Scroll Effect:
 * - Top section (#featured): Asymmetric 7/5 Featured Publication Spotlight + live code preview.
 * - Bottom section (#articles on Lifted Slate): Sticky 5-track jump bar + 4/8 vertical
 *   Sticky Track Spines that illuminate active categories dynamically via IntersectionObserver.
 */
export function BlogClient() {
  const { t, locale } = useTranslation();
  const { articles } = useCmsData();
  const isAr = locale === "ar";
  const [activeTrack, setActiveTrack] = useState<ArticleCategory>(ARTICLE_TRACKS[0]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeArticle, setActiveArticle] = useState<ArticleModel | null>(null);
  const pendingJumpRef = useRef<ArticleCategory | null>(null);

  // Escape key dismissal & body scroll lock for reader modal
  useEffect(() => {
    if (!activeArticle) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveArticle(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeArticle]);

  // Async IntersectionObserver tracking active category track while scrolling
  useEffect(() => {
    const trackEls = ARTICLE_TRACKS.map((cat) =>
      document.getElementById(trackSlugId(cat))
    ).filter((el): el is HTMLElement => el !== null);

    if (trackEls.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const catAttr = visible[0].target.getAttribute("data-track") as ArticleCategory | null;
          if (catAttr) {
            setActiveTrack(catAttr);
          }
        }
      },
      {
        rootMargin: "-28% 0px -48% 0px",
        threshold: [0.1, 0.35, 0.65],
      }
    );

    trackEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [searchQuery]);

  const getTrackLabel = (cat: ArticleCategory) => t(`insights.categories.${cat}`);
  const getTrackDescription = (cat: ArticleCategory) =>
    t(`insights.trackDescriptions.${cat}`);

  const filteredArticles = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return articles;

    return articles.filter(
      (art) =>
        art.title.toLowerCase().includes(query) ||
        art.titleAr.toLowerCase().includes(query) ||
        art.excerpt.toLowerCase().includes(query) ||
        art.excerptAr.toLowerCase().includes(query) ||
        art.category.toLowerCase().includes(query) ||
        art.tags.some((tag) => tag.toLowerCase().includes(query))
    );
  }, [articles, searchQuery]);

  const trackGroups = useMemo(() => {
    return ARTICLE_TRACKS.map((cat, idx) => ({
      category: cat,
      indexLabel: `0${idx + 1}`,
      posts: filteredArticles.filter((a) => a.category === cat),
    })).filter((group) => group.posts.length > 0);
  }, [filteredArticles]);

  const handleJumpToTrack = (cat: ArticleCategory) => {
    setActiveTrack(cat);
    if (searchQuery.trim()) {
      pendingJumpRef.current = cat;
      setSearchQuery("");
      return;
    }
    const el = document.getElementById(trackSlugId(cat));
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Flush queued track jump after clearing search restores all track sections
  useEffect(() => {
    const targetCat = pendingJumpRef.current;
    if (!targetCat || searchQuery.trim()) return;
    const el = document.getElementById(trackSlugId(targetCat));
    if (el) {
      pendingJumpRef.current = null;
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [trackGroups, searchQuery]);

  const featuredArticle = articles.find((a) => a.id === "noorak-offline-adhan-fts5") ?? articles[0];

  return (
    <AuroraBackground>
      <CustomCursor />
      <Navbar />
      <RightSectionNav />

      <main>
        {/* Section 1: Journal Opening Hero & Asymmetric Featured Spotlight */}
        <PageHeroShell id="featured" cueTarget="articles" contentClassName="space-y-8 sm:space-y-10">
          <HeroLayer kind="header" className="space-y-4 max-w-4xl">
            <EditorialRuleReveal immediate>
              <span>{t("insights.eyebrow")}</span>
            </EditorialRuleReveal>

            <EditorialHeadingReveal immediate>
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] 2xl:text-6xl font-bold text-white tracking-tight leading-[1.08] rtl:leading-[1.2] text-balance">
                {t("insights.title")}{" "}
                <span className="italic font-semibold text-[#DDA15E] rtl:not-italic block sm:inline">
                  {t("insights.subtitle")}
                </span>
              </h1>
            </EditorialHeadingReveal>

            <p className="max-w-2xl text-gray-300 text-sm sm:text-base 2xl:text-lg font-light leading-relaxed">
              {t("insights.desc")}
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {ARTICLE_TRACKS.map((cat, idx) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleJumpToTrack(cat)}
                  className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-3.5 rounded-full border border-white/10 bg-[#10171D]/80 hover:border-[#DDA15E]/50 text-gray-300 hover:text-[#E9B97E] font-mono text-xs font-semibold transition-colors cursor-pointer"
                >
                  <span dir="ltr" className="text-[10px] text-[#DDA15E]">
                    0{idx + 1}
                  </span>
                  <span>{getTrackLabel(cat)}</span>
                </button>
              ))}
            </div>
          </HeroLayer>

          {featuredArticle && (
            <HeroLayer kind="stage" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Narrative Spotlight (7 cols) */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10171D] border border-[#DDA15E]/45 text-[#DDA15E] font-bold uppercase rtl:normal-case tracking-wider rtl:tracking-normal">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DDA15E]" aria-hidden="true" />
                    <span>{t("insights.featured")}</span>
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#10171D] border border-[#2A6F7D]/45 text-[#98C1C9] font-semibold">
                    {getTrackLabel(featuredArticle.category)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-gray-400">
                    <Clock className="w-3.5 h-3.5 text-[#DDA15E]" />
                    <span>
                      {isAr ? featuredArticle.readTimeAr : featuredArticle.readTime} ·{" "}
                      {isAr ? featuredArticle.dateAr : featuredArticle.date}
                    </span>
                  </span>
                </div>

                <h2 className="font-display text-2xl sm:text-4xl xl:text-[2.45rem] font-bold text-white leading-tight">
                  {isAr ? featuredArticle.titleAr : featuredArticle.title}
                </h2>

                <p className="text-gray-300 text-sm sm:text-base font-light leading-relaxed max-w-2xl">
                  {isAr ? featuredArticle.excerptAr : featuredArticle.excerpt}
                </p>

                <div className="flex flex-wrap gap-2">
                  {featuredArticle.tags.map((tag) => (
                    <span
                      key={tag}
                      dir="ltr"
                      className="rounded-lg border border-white/[0.08] px-3 py-1 font-mono text-[11px] text-gray-300 bg-[#10171D]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(featuredArticle)}
                    className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2.5 rounded-full bg-[#DDA15E] hover:bg-[#E9B97E] text-[#090D10] font-mono text-xs font-bold transition-colors shadow-lg shadow-[#DDA15E]/20 cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{t("insights.readFeatured")}</span>
                  </button>

                  <Link
                    href={`/blog/${featuredArticle.slug}`}
                    className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-full bg-[#10171D] border border-white/15 hover:border-[#DDA15E]/50 text-gray-200 hover:text-[#DDA15E] font-mono text-xs font-semibold transition-colors"
                  >
                    <span>{t("insights.openPage")}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#DDA15E] rtl:-scale-x-100" />
                  </Link>
                </div>
              </div>

              {/* Live Snippet Window (5 cols) */}
              <VisualStageReveal immediate className="lg:col-span-5">
                <div
                  dir="ltr"
                  className="rounded-2xl overflow-hidden bg-[#0C1319] border border-white/10 shadow-2xl"
                >
                  <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#10171D] border-b border-white/[0.08] font-mono text-[11px]">
                    <div className="flex items-center gap-1.5 min-w-0 flex-1">
                      <span className="w-2 h-2 rounded-full bg-white/20 shrink-0" />
                      <span className="w-2 h-2 rounded-full bg-white/15 shrink-0" />
                      <span className="w-2 h-2 rounded-full bg-[#DDA15E]/70 shrink-0" />
                      <span className="ms-2 text-gray-300 font-semibold truncate">
                        {featuredArticle.slug}
                      </span>
                    </div>
                    <span className="text-[#98C1C9] text-[10px] uppercase shrink-0">
                      {featuredArticle.category}
                    </span>
                  </div>
                  <pre className="p-5 font-mono text-[11px] sm:text-xs text-amber-100/90 leading-relaxed overflow-x-auto bg-[#090D10]/70">
                    <code>{featuredArticle.codeSnippet}</code>
                  </pre>
                </div>
              </VisualStageReveal>
            </HeroLayer>
          )}
        </PageHeroShell>

        <SectionTransitionBridge />

        {/* Section 2: Lifted Slate Scroll-Focused Track Chapters */}
        <section
          id="articles"
          className="relative w-full bg-[#0C1319]/75 border-y border-white/[0.06]"
        >
          {/* Archive Toolbar (Non-Sticky Search Keeps Mobile Sticky Bar Compact) */}
          <div className="shell-container pt-6 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/[0.06]">
            <div className="inline-flex items-center gap-3 text-[11px] font-mono uppercase rtl:normal-case tracking-[0.2em] rtl:tracking-normal text-[#DDA15E]">
              <span className="w-6 h-px bg-gradient-to-r rtl:bg-gradient-to-l from-[#DDA15E]/70 to-transparent" aria-hidden="true" />
              <span>{t("insights.articlesEyebrow")}</span>
            </div>

            <div className="relative w-full sm:w-72 shrink-0">
              <Search className="w-3.5 h-3.5 text-gray-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("insights.searchPlaceholder")}
                aria-label={t("insights.searchPlaceholder")}
                className="w-full min-h-[44px] sm:min-h-[38px] ps-9 pe-11 py-1.5 rounded-full bg-[#090D10]/90 border border-white/10 focus:border-[#DDA15E]/65 text-base sm:text-xs font-mono text-white focus:outline-none placeholder:text-gray-500 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label={t("insights.clearSearch")}
                  className="absolute end-1 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-full text-gray-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Sticky Scroll-Synced Single-Row Track Jump Bar */}
          <div className="sticky top-[4.5rem] lg:top-[4.75rem] z-30 bg-[#0C1319]/92 backdrop-blur-md border-b border-white/[0.08]">
            <div className="shell-container py-1.5 lg:py-2 flex items-center gap-4 sm:gap-6 overflow-x-auto no-scrollbar">
              {ARTICLE_TRACKS.map((cat, idx) => {
                const isActive = activeTrack === cat;
                const count = articles.filter((a) => a.category === cat).length;

                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleJumpToTrack(cat)}
                    className={`relative min-h-[44px] lg:min-h-[38px] inline-flex items-center gap-1.5 font-mono text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? "text-[#DDA15E]"
                        : "text-gray-400 hover:text-gray-200"
                    }`}
                  >
                    <span dir="ltr" className="text-[10px] opacity-75 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{getTrackLabel(cat)}</span>
                    <span dir="ltr" className="text-[10px] opacity-60">
                      ({count})
                    </span>
                    {isActive && (
                      <m.span
                        layoutId="activeJournalTrackPill"
                        transition={{ stiffness: 300, damping: 30, type: "spring" }}
                        className="absolute bottom-0 inset-x-0 h-[2px] bg-[#DDA15E]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="shell-container py-10 sm:py-14 space-y-6">
            {trackGroups.length === 0 ? (
              <div className="py-16 px-4 text-center space-y-3 bg-[#10171D]/80 rounded-2xl border border-white/10">
                <Code className="w-10 h-10 text-[#DDA15E] mx-auto opacity-80" />
                <h3 className="font-display text-xl font-bold text-white">
                  {t("insights.noResultsTitle")}
                </h3>
                <p className="text-gray-400 text-sm font-light max-w-md mx-auto">
                  {t("insights.noResultsDesc")}
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="mt-2 min-h-[40px] px-5 py-2 rounded-full bg-[#152129] border border-[#DDA15E]/55 hover:bg-[#DDA15E] text-[#E9B97E] hover:text-[#090D10] font-mono text-xs font-bold transition-colors cursor-pointer"
                >
                  {t("insights.resetFilters")}
                </button>
              </div>
            ) : (
              /* Vertical Track Chapters (Sticky 4-Col Track Spine + 8-Col Articles) */
              <div className="divide-y divide-white/[0.08]">
                {trackGroups.map((group) => {
                  const Icon = TRACK_ICONS[group.category] ?? Layers;
                  const isFocusedTrack = activeTrack === group.category;

                  return (
                    <section
                      key={group.category}
                      id={trackSlugId(group.category)}
                      data-track={group.category}
                      className={`scroll-mt-32 lg:scroll-mt-36 py-12 sm:py-16 first:pt-4 last:pb-4 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start transition-opacity duration-500 ${
                        isFocusedTrack || searchQuery.trim()
                          ? "opacity-100"
                          : "lg:opacity-65 hover:opacity-100"
                      }`}
                    >
                      {/* Sticky Track Spine (4 cols) */}
                      <div className="lg:col-span-4 lg:sticky lg:top-36 space-y-4">
                        <div className="flex items-center gap-3">
                          <span
                            className={`h-px transition-all duration-500 ${
                              isFocusedTrack
                                ? "w-10 bg-[#DDA15E]"
                                : "w-5 bg-white/25"
                            }`}
                            aria-hidden="true"
                          />
                          <span className="font-mono text-[10px] font-bold uppercase rtl:normal-case tracking-[0.2em] rtl:tracking-normal text-[#DDA15E]">
                            {isFocusedTrack ? t("insights.activeTrackPrefix") : getTrackLabel(group.category)}
                          </span>
                        </div>

                        <div className="flex items-center gap-3.5">
                          <span
                            dir="ltr"
                            className={`font-display text-4xl sm:text-5xl font-bold tabular-nums transition-colors duration-300 ${
                              isFocusedTrack ? "text-[#DDA15E]" : "text-gray-600"
                            }`}
                          >
                            {group.indexLabel}
                          </span>

                          <div
                            className={`p-2.5 rounded-xl border transition-colors ${
                              isFocusedTrack
                                ? "bg-[#10171D] border-[#DDA15E]/50 text-[#DDA15E]"
                                : "bg-[#090D10]/70 border-white/10 text-gray-400"
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                            {getTrackLabel(group.category)}
                          </h2>
                          <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed max-w-sm">
                            {getTrackDescription(group.category)}
                          </p>
                        </div>

                        <div className="font-mono text-[11px] text-gray-500 pt-1">
                          <span dir="ltr" className="tabular-nums">0{group.posts.length}</span>{" "}
                          {group.posts.length === 1
                            ? t("insights.publicationSingular")
                            : t("insights.publicationPlural")}
                        </div>
                      </div>

                      {/* Track Publications Feed (8 cols) */}
                      <div className="lg:col-span-8 space-y-5">
                        {group.posts.map((art, pIdx) => {
                          const title = isAr ? art.titleAr : art.title;
                          const excerpt = isAr ? art.excerptAr : art.excerpt;
                          const readTime = isAr ? art.readTimeAr : art.readTime;
                          const date = isAr ? art.dateAr : art.date;

                          return (
                            <m.article
                              key={art.id}
                              initial={{ opacity: 0, y: 18 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true, amount: "some" }}
                              transition={{
                                duration: 0.4,
                                delay: pIdx * 0.06,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className={`group p-5 sm:p-7 rounded-2xl border transition-all duration-300 space-y-4 ${
                                isFocusedTrack
                                  ? "bg-[#090D10]/85 border-white/12 hover:border-[#DDA15E]/50 shadow-xl"
                                  : "bg-[#090D10]/65 border-white/[0.07] hover:border-white/20"
                              }`}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-gray-400">
                                <span dir="ltr" className="text-[#98C1C9] font-semibold truncate max-w-full">
                                  {art.slug}
                                </span>
                                <span className="inline-flex items-center gap-1.5 shrink-0">
                                  <Clock className="w-3.5 h-3.5 text-[#DDA15E]" />
                                  <span>
                                    {readTime} · {date}
                                  </span>
                                </span>
                              </div>

                              <button
                                type="button"
                                onClick={() => setActiveArticle(art)}
                                className="text-start cursor-pointer block"
                              >
                                <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#DDA15E] transition-colors leading-snug">
                                  {title}
                                </h3>
                              </button>

                              <p className="text-sm text-gray-300 font-light leading-relaxed">
                                {excerpt}
                              </p>

                              <div className="pt-3 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
                                <div className="flex flex-wrap gap-1.5">
                                  {art.tags.map((tag) => (
                                    <span
                                      key={tag}
                                      dir="ltr"
                                      className="rounded-md border border-white/[0.08] px-2.5 py-0.5 font-mono text-[10px] text-gray-400 bg-[#10171D]"
                                    >
                                      #{tag}
                                    </span>
                                  ))}
                                </div>

                                <div className="flex items-center gap-2.5">
                                  <button
                                    type="button"
                                    onClick={() => setActiveArticle(art)}
                                    className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-4 py-1.5 rounded-full bg-[#10171D] border border-[#DDA15E]/50 hover:bg-[#DDA15E] text-[#E9B97E] hover:text-[#090D10] font-mono text-xs font-bold transition-colors cursor-pointer"
                                  >
                                    <BookOpen className="w-3.5 h-3.5" />
                                    <span>{t("common.readMore")}</span>
                                  </button>

                                  <Link
                                    href={`/blog/${art.slug}`}
                                    aria-label={t("insights.openPage")}
                                    className="inline-flex items-center justify-center w-11 h-11 sm:w-9 sm:h-9 rounded-full bg-[#10171D] border border-white/10 hover:border-[#DDA15E]/50 text-gray-300 hover:text-[#DDA15E] transition-colors"
                                  >
                                    <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                                  </Link>
                                </div>
                              </div>
                            </m.article>
                          );
                        })}
                      </div>
                    </section>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        <SectionTransitionBridge />
      </main>

      {/* Full Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={isAr ? activeArticle.titleAr : activeArticle.title}
            onClick={() => setActiveArticle(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-black/90 backdrop-blur-md"
          >
            <m.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90dvh] overflow-y-auto bg-[#10171D] border border-[#DDA15E]/40 rounded-3xl text-white shadow-2xl"
            >
              {/* Sticky Reader Header Bar */}
              <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-5 sm:px-10 pt-4 pb-3 bg-[#10171D]/95 backdrop-blur-md border-b border-white/[0.08]">
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs min-w-0">
                  <span className="px-3 py-1 rounded-full bg-[#DDA15E]/15 text-[#DDA15E] font-bold truncate">
                    {getTrackLabel(activeArticle.category)}
                  </span>
                  <span className="text-gray-400 hidden sm:inline">
                    {isAr ? activeArticle.readTimeAr : activeArticle.readTime} ·{" "}
                    {isAr ? activeArticle.dateAr : activeArticle.date}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  aria-label={t("insights.closeReader")}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-[#DDA15E] hover:text-[#090D10] text-gray-300 transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 sm:p-10 pt-6 space-y-6">
                <div className="space-y-3 border-b border-white/10 pb-6">
                  <div className="sm:hidden font-mono text-xs text-gray-400">
                    {isAr ? activeArticle.readTimeAr : activeArticle.readTime} ·{" "}
                    {isAr ? activeArticle.dateAr : activeArticle.date}
                  </div>

                  <h2 className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight rtl:leading-[1.22]">
                    {isAr ? activeArticle.titleAr : activeArticle.title}
                  </h2>

                  <p className="text-gray-300 text-sm sm:text-base font-light leading-relaxed">
                    {isAr ? activeArticle.excerptAr : activeArticle.excerpt}
                  </p>
                </div>

                <ArticleBodyRenderer
                  content={isAr ? activeArticle.contentAr : activeArticle.content}
                />

                <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/blog/${activeArticle.slug}`}
                    className="font-mono text-xs font-bold text-[#DDA15E] hover:text-[#E9B97E] inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0"
                  >
                    <span>{t("insights.openPage")}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => setActiveArticle(null)}
                    className="min-h-[44px] sm:min-h-[40px] px-6 py-2 rounded-full bg-[#152129] border border-white/15 hover:border-[#DDA15E]/60 hover:text-[#DDA15E] font-mono text-xs font-bold transition-colors cursor-pointer"
                  >
                    {t("insights.closeReader")}
                  </button>
                </div>
              </div>
            </m.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </AuroraBackground>
  );
}
