"use client";

import React, { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  ArrowDown,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Globe,
  Monitor,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { ProjectModel } from "@/data/portfolioData";
import { ProjectCaseStudy, StoryChapter } from "@/data/projectCaseStudies";
import {
  EditorialHeadingReveal,
  EditorialRuleReveal,
  LUXURY_EASE,
  VisualStageReveal,
} from "@/components/motion/SectionChoreography";
import { useTranslation } from "@/context/LanguageContext";

interface CaseStoryStepperProps {
  project: ProjectModel;
  caseStudy?: ProjectCaseStudy;
}

function buildFallbackStory(project: ProjectModel): StoryChapter[] {
  const highlights =
    project.highlights && project.highlights.length > 0
      ? project.highlights
      : project.features.slice(0, 3);
  const highlightsAr =
    project.highlightsAr && project.highlightsAr.length > 0
      ? project.highlightsAr
      : highlights;

  return [
    {
      step: "01",
      id: "purpose",
      tag: "Product Vision",
      tagAr: "فكرة المنتج والهدف",
      title: project.name,
      titleAr: project.nameAr || project.name,
      summary: project.heroDescription,
      summaryAr: project.heroDescriptionAr || project.heroDescription,
      points: project.descriptionPoints.slice(0, 3).map((pt, idx) => ({
        title: `Objective 0${idx + 1}`,
        titleAr: `الهدف 0${idx + 1}`,
        detail: pt,
        detailAr: pt,
      })),
    },
    {
      step: "02",
      id: "outcomes",
      tag: "Key Capabilities",
      tagAr: "أبرز القدرات العملية",
      title: "Core Product Workflows & Outcomes",
      titleAr: "مسارات الاستخدام وأبرز المخرجات",
      summary:
        "Focused on practical speed, clear UX hierarchy, and resilient everyday reliability.",
      summaryAr:
        "تصميم يركّز على السرعة العملية ووضوح تجربة المستخدم والاستقرار اليومي.",
      points: highlights.slice(0, 3).map((item, idx) => ({
        title: item,
        titleAr: highlightsAr[idx] || item,
        detail: project.features[idx] || item,
        detailAr: highlightsAr[idx] || item,
      })),
    },
  ];
}

function ChapterVisualAccent({
  kind,
  isAr,
}: {
  kind?: StoryChapter["visualKind"];
  isAr: boolean;
}) {
  if (!kind) return null;

  if (kind === "problem-pillars") {
    const items = isAr
      ? [
          { icon: ShieldCheck, title: "بلا إعلانات أو تتبع", sub: "بياناتك محلية 100%" },
          { icon: Compass, title: "أذان لا يتوقف", sub: "محرك أصلي Kotlin / Swift" },
          { icon: Monitor, title: "حضور هادئ للكمبيوتر", sub: "جزيرة Direct2D لا تخطف التركيز" },
        ]
      : [
          { icon: ShieldCheck, title: "Zero Ads & Trackers", sub: "100% Local Worship Data" },
          { icon: Compass, title: "Unstoppable Adhan", sub: "Native Kotlin / Swift Engines" },
          { icon: Monitor, title: "Calm Desktop Presence", sub: "Focus-Free Direct2D Island" },
        ];

    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="p-3.5 rounded-2xl bg-[#090D10]/90 border border-white/[0.08] space-y-1.5"
            >
              <Icon className="w-4 h-4 text-[#DDA15E]" />
              <div className="text-xs font-semibold text-white">{item.title}</div>
              <div className="font-mono text-[10.5px] text-gray-400">{item.sub}</div>
            </div>
          );
        })}
      </div>
    );
  }

  if (kind === "noorak-mobile") {
    const pills = isAr
      ? [
          "بطاقة البؤرة الجوية المتكيفة بالزمن",
          "إشعار «صلّيت ✓ / ذكّرني» (5–120 د)",
          "المصحف العثماني + الوِرد اليومي",
          "16,674 حديثاً ببحث FTS5 فوري",
          "تقويم هجري (±4 أيام) + رمضان والعيد",
          "بوصلة القبلة + خريطة المساجد OSM",
        ]
      : [
          "Time-Aware Atmospheric Hero Card",
          "Post-Adhan Check-In (Prayed ✓ / Snooze)",
          "114-Surah Uthmani Mushaf & Daily Wird",
          "16,674 Hadiths via Drift FTS5 Search",
          "Hijri Calendar (±4d) · Ramadan & Eid",
          "Live Qibla Compass & OSM Mosque Finder",
        ];

    return (
      <div className="p-4 rounded-2xl bg-[#090D10]/90 border border-white/[0.08] space-y-2.5">
        <div className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-[#DDA15E] font-semibold">
          <Smartphone className="w-3.5 h-3.5" />
          <span>{isAr ? "رحلة اليوم الواحد داخل التطبيق" : "All-In-One Daily Companion Flow"}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {pills.map((pill) => (
            <div
              key={pill}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#10171D]/90 border border-white/[0.06] text-xs text-gray-200"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>{pill}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === "noorak-desktop") {
    const modes = isAr
      ? [
          { num: "01", name: "Always Open Deck", desc: "مفتوحة للقراءة الحرة بضغطة طيّ ▴/▾ بدون خطف التركيز" },
          { num: "02", name: "Slim Countdown Pill", desc: "الصلاة القادمة + 12h + عداد HH:MM:SS وفتح تلقائي للأذكار" },
          { num: "03", name: "Mini Rub el-Hizb Orb", desc: "أيقونة ربع الحزب ۞ تتوهج كـ Equalizer أثناء الأذان" },
        ]
      : [
          { num: "01", name: "Always Open Deck", desc: "Hands-free reading deck with 1-click collapse & zero focus steal" },
          { num: "02", name: "Slim Countdown Pill", desc: "Next prayer + 12h + tnum HH:MM:SS + auto-expand for Azkar" },
          { num: "03", name: "Mini Rub el-Hizb Orb", desc: "Compact ۞ emblem pulsing as an equalizer during live audio" },
        ];

    return (
      <div className="p-4 rounded-2xl bg-[#090D10]/90 border border-[#2A6F7D]/35 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px]">
          <span className="inline-flex items-center gap-1.5 text-[#E9B97E] font-bold">
            <Monitor className="w-3.5 h-3.5 text-[#DDA15E]" />
            <span>Noorak Sanctuary Deck v3 · Win32 / Direct2D</span>
          </span>
          <span dir="ltr" className="text-emerald-400 font-semibold">
            Ctrl+Alt+N · Ctrl+Alt+S
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {modes.map((mode) => (
            <div
              key={mode.num}
              className="p-3 rounded-xl bg-[#10171D] border border-white/[0.08] space-y-1"
            >
              <span dir="ltr" className="font-mono text-[10px] font-bold text-[#DDA15E]">
                {mode.num}
              </span>
              <div dir="ltr" className="font-mono text-xs font-bold text-white">
                {mode.name}
              </div>
              <p className="text-[11px] text-gray-300 font-light leading-snug">{mode.desc}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // noorak-web
  const webBadges = isAr
    ? [
        { k: "Windows", v: "إصدار v0.1.0-beta.1 + QR للهاتف" },
        { k: "Android", v: "توجيه فوري لأخف ABI APK + SHA-256" },
        { k: "SEO / GEO", v: "llms.txt + JSON-LD + Cairo OpenGraph" },
      ]
    : [
        { k: "Windows", v: "Auto-surfaces v0.1.0-beta.1 + Android QR" },
        { k: "Android", v: "Instant CPU ABI APK route + SHA-256 hash" },
        { k: "SEO / GEO", v: "llms.txt (25 links) + JSON-LD + Cairo OG" },
      ];

  return (
    <div className="p-4 rounded-2xl bg-[#090D10]/90 border border-white/[0.08] space-y-2.5">
      <div className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-[#DDA15E] font-bold">
        <Globe className="w-3.5 h-3.5" />
        <span dir="ltr">noorak.vercel.app · Next.js 16.4.6 + Supabase</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {webBadges.map((b) => (
          <div key={b.k} className="p-3 rounded-xl bg-[#10171D] border border-white/[0.07] space-y-1">
            <span dir="ltr" className="font-mono text-[11px] font-bold text-[#E9B97E] block">
              {b.k}
            </span>
            <p className="text-[11px] text-gray-300 font-light leading-snug">{b.v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Act 1 (`#case-story`): Engaging, Step-by-Step Product Story BEFORE Technical Deep-Dive.
 * Uses a stationary 4/8 Start Rail + Active Story Frame on desktop and an Accordion on mobile.
 */
export const CaseStoryStepper = ({ project, caseStudy }: CaseStoryStepperProps) => {
  const { t, locale } = useTranslation();
  const isAr = locale === "ar";
  const chapters = caseStudy?.storyChapters ?? buildFallbackStory(project);
  const [activeIdx, setActiveIdx] = useState(0);
  const [mobileOpenIdx, setMobileOpenIdx] = useState(0);

  const active = chapters[activeIdx] ?? chapters[0];
  const total = chapters.length;

  const jumpToTech = () => {
    const el = document.getElementById("case-engineering");
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section id="case-story" className="relative section-spacing">
      <div className="shell-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
          {/* START COLUMN (4 cols): Stationary Narrative Rail */}
          <div className="lg:col-span-4 lg:sticky lg:top-20 lg:max-h-[calc(100svh-6rem)] lg:overflow-y-auto no-scrollbar space-y-5">
            <div className="space-y-2.5">
              <EditorialRuleReveal withRule={false}>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DDA15E]/10 border border-[#DDA15E]/25 text-[#DDA15E] font-mono text-[11px] font-semibold uppercase rtl:normal-case tracking-[0.18em] rtl:tracking-normal">
                  <span className="text-[#98A8B3]">{"// 01"}</span>
                  <span className="text-white/20">|</span>
                  <span>{t("projectDetail.storyEyebrow")}</span>
                </span>
              </EditorialRuleReveal>

              <EditorialHeadingReveal>
                <h2 className="font-display text-2xl sm:text-3xl xl:text-[2.1rem] font-bold text-white tracking-tight leading-[1.14] rtl:leading-[1.26] text-balance">
                  {t("projectDetail.storyTitle")}{" "}
                  <span className="italic font-semibold text-[#DDA15E] rtl:not-italic">
                    {t("projectDetail.storyTitleAccent")}
                  </span>
                </h2>
              </EditorialHeadingReveal>

              <p className="text-xs sm:text-[13.5px] text-gray-300 font-light leading-relaxed">
                {t("projectDetail.storySubtitle")}
              </p>
            </div>

            {/* Desktop Clickable Stepper Index */}
            <div
              className="hidden lg:block border-y border-white/[0.08] divide-y divide-white/[0.06]"
              role="tablist"
              aria-label={t("projectDetail.storyTitle")}
            >
              {chapters.map((ch, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIdx(idx)}
                    className={`relative w-full py-3 px-3 flex items-center justify-between gap-3 text-start transition-colors cursor-pointer group ${
                      isSelected ? "bg-white/[0.035]" : "hover:bg-white/[0.02]"
                    }`}
                  >
                    {isSelected && (
                      <m.span
                        layoutId="caseStoryRail"
                        transition={{ type: "spring", stiffness: 320, damping: 30 }}
                        className="absolute inset-y-2 start-0 w-[2.5px] rounded-full bg-[#DDA15E]"
                      />
                    )}
                    <div className="flex items-center gap-3 min-w-0 ps-1.5">
                      <span
                        dir="ltr"
                        className={`font-mono text-xs font-bold tabular-nums ${
                          isSelected ? "text-[#DDA15E]" : "text-[#98A8B3]"
                        }`}
                      >
                        {ch.step}
                      </span>
                      <div className="min-w-0">
                        <span
                          className={`block text-xs xl:text-[13px] font-semibold truncate ${
                            isSelected ? "text-white" : "text-gray-300 group-hover:text-white"
                          }`}
                        >
                          {isAr ? ch.tagAr : ch.tag}
                        </span>
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-3.5 h-3.5 shrink-0 rtl:rotate-180 ${
                        isSelected ? "text-[#DDA15E]" : "text-gray-500"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Prev / Next + Skip Directly to Technical Blueprint */}
            <div className="hidden lg:flex flex-wrap items-center justify-between gap-2.5 pt-1">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveIdx((activeIdx - 1 + total) % total)}
                  aria-label={isAr ? "الخطوة السابقة" : "Previous step"}
                  className="min-w-[44px] min-h-[44px] xl:min-w-[36px] xl:min-h-[36px] inline-flex items-center justify-center rounded-full bg-[#10171D] border border-white/10 hover:border-[#DDA15E]/50 text-gray-300 hover:text-[#E9B97E] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                </button>
                <span dir="ltr" className="font-mono text-xs text-[#98A8B3] px-1.5 tabular-nums">
                  {active.step} / 0{total}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIdx((activeIdx + 1) % total)}
                  aria-label={isAr ? "الخطوة التالية" : "Next step"}
                  className="min-w-[44px] min-h-[44px] xl:min-w-[36px] xl:min-h-[36px] inline-flex items-center justify-center rounded-full bg-[#10171D] border border-white/10 hover:border-[#DDA15E]/50 text-gray-300 hover:text-[#E9B97E] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              </div>

              <button
                type="button"
                onClick={jumpToTech}
                className="inline-flex items-center gap-1.5 min-h-[44px] xl:min-h-[36px] px-3.5 py-1.5 rounded-full bg-[#10171D] border border-white/10 hover:border-[#DDA15E]/45 text-gray-300 hover:text-[#E9B97E] font-mono text-[11px] font-semibold transition-colors cursor-pointer"
              >
                <span>{t("projectDetail.jumpToTech")}</span>
                <ArrowDown className="w-3.5 h-3.5 text-[#DDA15E]" />
              </button>
            </div>
          </div>

          {/* END COLUMN (8 cols): Active Story Step Stage (Desktop lg+) */}
          <div className="hidden lg:block lg:col-span-8">
            <VisualStageReveal delay={0.08}>
            <AnimatePresence mode="wait">
              <m.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: LUXURY_EASE }}
                className="p-6 xl:p-8 rounded-3xl bg-[#10171D]/85 border border-white/[0.09] shadow-2xl space-y-6"
              >
                <div className="space-y-2 border-b border-white/[0.08] pb-5">
                  <div className="flex items-center gap-2.5 font-mono text-xs text-[#DDA15E]">
                    <span dir="ltr" className="font-display text-2xl font-bold leading-none">
                      {active.step}
                    </span>
                    <span className="h-4 w-px bg-white/15" aria-hidden="true" />
                    <span className="uppercase rtl:normal-case tracking-wider rtl:tracking-normal font-semibold">
                      {isAr ? active.tagAr : active.tag}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl xl:text-[1.85rem] font-bold text-white leading-tight text-balance">
                    {isAr ? active.titleAr : active.title}
                  </h3>
                  <p className="text-sm text-gray-300 font-light leading-relaxed max-w-2xl">
                    {isAr ? active.summaryAr : active.summary}
                  </p>
                </div>

                {/* Tailored Visual Accent */}
                <ChapterVisualAccent kind={active.visualKind} isAr={isAr} />

                {/* 3 Structured Story Highlights */}
                <div className="space-y-3">
                  {active.points.map((pt, idx) => (
                    <div
                      key={pt.title}
                      className="p-4 rounded-2xl bg-[#090D10]/75 border border-white/[0.07] flex items-start gap-3"
                    >
                      <span
                        dir="ltr"
                        className="px-2 py-0.5 rounded-md bg-[#DDA15E]/15 text-[#DDA15E] font-mono text-[10.5px] font-bold shrink-0 mt-0.5 tabular-nums"
                      >
                        0{idx + 1}
                      </span>
                      <div className="space-y-1">
                        <h4 className="text-sm font-semibold text-white">
                          {isAr ? pt.titleAr : pt.title}
                        </h4>
                        <p className="text-xs sm:text-[13px] text-gray-300 font-light leading-relaxed">
                          {isAr ? pt.detailAr : pt.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {active.callout && (
                  <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <span className="text-[#98A8B3]">
                      {isAr ? active.callout.labelAr : active.callout.label}
                    </span>
                    <span className="text-[#E9B97E] font-semibold">
                      {isAr ? active.callout.valueAr : active.callout.value}
                    </span>
                  </div>
                )}
              </m.div>
            </AnimatePresence>
            </VisualStageReveal>
          </div>

          {/* MOBILE & TABLET (< lg): Vertical Expandable Accordion */}
          <div className="lg:hidden space-y-3">
            {chapters.map((ch, idx) => {
              const isOpen = mobileOpenIdx === idx;
              return (
                <div
                  key={ch.id}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? "border-[#DDA15E]/45 bg-[#10171D]/90"
                      : "border-white/[0.08] bg-[#10171D]/50"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setMobileOpenIdx(isOpen ? -1 : idx)}
                    className="w-full min-h-[54px] px-4 py-3.5 flex items-center justify-between gap-3 text-start cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        dir="ltr"
                        className={`font-mono text-xs font-bold tabular-nums ${
                          isOpen ? "text-[#DDA15E]" : "text-[#98A8B3]"
                        }`}
                      >
                        {ch.step}
                      </span>
                      <span className="text-sm font-semibold text-white truncate">
                        {isAr ? ch.tagAr : ch.tag}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#DDA15E] shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-5 pt-2 border-t border-white/[0.07] space-y-4">
                      <div className="space-y-1.5">
                        <h3 className="font-display text-lg font-bold text-white">
                          {isAr ? ch.titleAr : ch.title}
                        </h3>
                        <p className="text-xs text-gray-300 font-light leading-relaxed">
                          {isAr ? ch.summaryAr : ch.summary}
                        </p>
                      </div>

                      <ChapterVisualAccent kind={ch.visualKind} isAr={isAr} />

                      <div className="space-y-2.5">
                        {ch.points.map((pt, pIdx) => (
                          <div
                            key={pt.title}
                            className="p-3 rounded-xl bg-[#090D10]/80 border border-white/[0.06] space-y-1"
                          >
                            <div className="text-xs font-semibold text-white">
                              <span dir="ltr" className="text-[#DDA15E] font-mono me-1.5">
                                0{pIdx + 1}
                              </span>
                              {isAr ? pt.titleAr : pt.title}
                            </div>
                            <p className="text-xs text-gray-300 font-light leading-relaxed">
                              {isAr ? pt.detailAr : pt.detail}
                            </p>
                          </div>
                        ))}
                      </div>

                      {ch.callout && (
                        <div className="pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                          <span className="text-[#98A8B3]">
                            {isAr ? ch.callout.labelAr : ch.callout.label}
                          </span>
                          <span className="text-[#E9B97E] font-semibold">
                            {isAr ? ch.callout.valueAr : ch.callout.value}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-2 flex justify-center">
              <button
                type="button"
                onClick={jumpToTech}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-full bg-[#10171D] border border-white/12 hover:border-[#DDA15E]/50 text-gray-200 hover:text-[#E9B97E] font-mono text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>{t("projectDetail.jumpToTech")}</span>
                <ArrowDown className="w-3.5 h-3.5 text-[#DDA15E]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
