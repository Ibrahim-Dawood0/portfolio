"use client";

import React from "react";
import { ArrowDown, Globe, Layers, Server, Sparkles } from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";
import {
  SolutionChapterData,
  SolutionKind,
} from "@/features/home/sections/SolutionStagePreview";
import { SolutionEditorialChapter } from "@/features/home/sections/SolutionEditorialChapter";
import { EditorialHeadingReveal } from "@/components/motion/SectionChoreography";

const NAV_ICONS: Record<SolutionKind, React.ElementType> = {
  apps: Layers,
  web: Globe,
  backend: Server,
  ai: Sparkles,
};

/**
 * Alternating Right ⇄ Left Sticky Editorial Scrollytelling section (`#capabilities`).
 * Each solution pins a frameless Header + Hardware/System Mockup on one side while the
 * opposite side scrolls through 01 Tech Stack -> 02 Engineering Standards -> 03 Live Proof.
 */
export const ServicesCapabilitiesSection = () => {
  const { t, locale } = useTranslation();
  const isAr = locale === "ar";

  const chapters: SolutionChapterData[] = [
    {
      id: "apps",
      anchorId: "solution-01",
      step: "01",
      tabLabel: t("services.s1Tab"),
      badge: t("services.s1Badge"),
      title: t("services.s1Title"),
      promise: t("services.s1Promise"),
      techIntro: t("services.s1TechIntro"),
      techGroups: [
        {
          label: isAr ? "الواجهات والأنظمة" : "UI & OS Targets",
          items: ["Flutter 3.x", "Dart", "iOS", "Android", "Windows & macOS"],
        },
        {
          label: isAr ? "المعمارية والحالة" : "Architecture & State",
          items: ["Clean Architecture", "BLoC / Cubit", "GetIt DI", "Either<Failure, T>"],
        },
        {
          label: isAr ? "التخزين المحلي والإطلاق" : "Offline & CI/CD",
          items: ["Drift SQLite + FTS5", "Dart Isolates", "GitHub Actions CI/CD"],
        },
      ],
      standards: [
        { num: "01", title: t("services.s1W1Title"), desc: t("services.s1W1Desc") },
        { num: "02", title: t("services.s1W2Title"), desc: t("services.s1W2Desc") },
        { num: "03", title: t("services.s1W3Title"), desc: t("services.s1W3Desc") },
      ],
      proofs: [
        {
          projectId: "mot7km",
          name: t("services.s1P1Name"),
          note: t("services.s1P1Note"),
        },
        {
          projectId: "noorak",
          name: t("services.s1P2Name"),
          note: t("services.s1P2Note"),
          liveUrl: "https://noorak.vercel.app/",
        },
      ],
    },
    {
      id: "web",
      anchorId: "solution-02",
      step: "02",
      tabLabel: t("services.s2Tab"),
      badge: t("services.s2Badge"),
      title: t("services.s2Title"),
      promise: t("services.s2Promise"),
      techIntro: t("services.s2TechIntro"),
      techGroups: [
        {
          label: isAr ? "إطار العمل والنواة" : "Framework & Core",
          items: ["Next.js 16 (App Router)", "React 19", "TypeScript"],
        },
        {
          label: isAr ? "التصميم والتجاوب" : "Design & Fluid UI",
          items: ["Tailwind CSS v4", "Framer Motion", "Adaptive SM–2K Tokens"],
        },
        {
          label: isAr ? "تصدّر البحث والبنية" : "Search & Delivery",
          items: ["Static SSG / Edge", "JSON-LD + llms.txt", "Supabase", "RTL / LTR Parity"],
        },
      ],
      standards: [
        { num: "01", title: t("services.s2W1Title"), desc: t("services.s2W1Desc") },
        { num: "02", title: t("services.s2W2Title"), desc: t("services.s2W2Desc") },
        { num: "03", title: t("services.s2W3Title"), desc: t("services.s2W3Desc") },
      ],
      proofs: [
        {
          projectId: "noorak",
          name: t("services.s2P1Name"),
          note: t("services.s2P1Note"),
          liveUrl: "https://noorak.vercel.app/",
        },
        {
          projectId: "mot7km",
          name: t("services.s2P2Name"),
          note: t("services.s2P2Note"),
        },
      ],
    },
    {
      id: "backend",
      anchorId: "solution-03",
      step: "03",
      tabLabel: t("services.s3Tab"),
      badge: t("services.s3Badge"),
      title: t("services.s3Title"),
      promise: t("services.s3Promise"),
      techIntro: t("services.s3TechIntro"),
      techGroups: [
        {
          label: isAr ? "أطر الخدمات الخلفية" : "API Runtimes",
          items: ["ASP.NET Core (C#)", "NestJS (TypeScript)", "OpenAPI / REST"],
        },
        {
          label: isAr ? "المزامنة اللحظية والأمان" : "Real-Time & Security",
          items: ["SignalR WebSockets", "4-Tier RBAC", "JWT Refresh Rotation"],
        },
        {
          label: isAr ? "قواعد البيانات" : "Data Persistence",
          items: ["PostgreSQL (Multi-Tenant)", "SQL Server", "Supabase"],
        },
      ],
      standards: [
        { num: "01", title: t("services.s3W1Title"), desc: t("services.s3W1Desc") },
        { num: "02", title: t("services.s3W2Title"), desc: t("services.s3W2Desc") },
        { num: "03", title: t("services.s3W3Title"), desc: t("services.s3W3Desc") },
      ],
      proofs: [
        {
          projectId: "mot7km",
          name: t("services.s3P1Name"),
          note: t("services.s3P1Note"),
        },
        {
          projectId: "donors-management",
          name: t("services.s3P2Name"),
          note: t("services.s3P2Note"),
        },
      ],
    },
    {
      id: "ai",
      anchorId: "solution-04",
      step: "04",
      tabLabel: t("services.s4Tab"),
      badge: t("services.s4Badge"),
      title: t("services.s4Title"),
      promise: t("services.s4Promise"),
      techIntro: t("services.s4TechIntro"),
      techGroups: [
        {
          label: isAr ? "محرك الاسترجاع الهجين" : "Hybrid Retrieval",
          items: ["Python RAG", "ChromaDB (ONNX)", "BM25 Lexical Search"],
        },
        {
          label: isAr ? "معالجة وتوثيق الملفات" : "Document Grounding",
          items: ["PDF · PPTX · Markdown", "Page Citations", "Auto-Quiz Engine"],
        },
        {
          label: isAr ? "البث والتشغيل" : "Streaming & Runtime",
          items: ["SSE Token Streaming", "CPU-Optimized ONNX", "Bilingual AR / EN"],
        },
      ],
      standards: [
        { num: "01", title: t("services.s4W1Title"), desc: t("services.s4W1Desc") },
        { num: "02", title: t("services.s4W2Title"), desc: t("services.s4W2Desc") },
        { num: "03", title: t("services.s4W3Title"), desc: t("services.s4W3Desc") },
      ],
      proofs: [
        {
          projectId: "studysync",
          name: t("services.s4P1Name"),
          note: t("services.s4P1Note"),
        },
      ],
    },
  ];

  const sharedLabels = {
    beat1Short: t("services.beat1Short"),
    beat2Short: t("services.beat2Short"),
    beat3Short: t("services.beat3Short"),
    beat1Label: t("services.beat1Label"),
    beat2Label: t("services.beat2Label"),
    beat3Label: t("services.beat3Label"),
    viewCaseLink: t("services.viewCaseLink"),
    openLiveLink: t("services.openLiveLink"),
    discussSolution: t("services.discussSolution"),
  };

  const scrollToAnchor = (anchorId: string) => {
    const el = document.getElementById(anchorId);
    if (el) {
      const yOffset = -88;
      const top = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section
      id="capabilities"
      className="relative section-spacing"
    >
      <div className="shell-container">
        {/* Editorial Section Header + Quick 4-Chapter Anchor Rail */}
        <div className="pb-10 sm:pb-12 border-b border-white/[0.08] space-y-7">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3.5 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DDA15E]/10 border border-[#DDA15E]/20 text-[#DDA15E] text-xs font-mono font-semibold uppercase rtl:normal-case tracking-[0.18em] rtl:tracking-normal">
                <span className="text-[#98A8B3] font-mono font-bold">{"// 01"}</span>
                <span className="text-white/20">|</span>
                <span>{t("services.badge")}</span>
              </div>

              <EditorialHeadingReveal>
                <h2 className="font-display text-3xl sm:text-4xl xl:text-5xl font-bold text-white tracking-tight leading-[1.12] rtl:leading-[1.24] text-balance">
                  {t("services.title")}{" "}
                  <span className="italic font-semibold text-[#DDA15E] rtl:not-italic">
                    {t("services.titleAccent")}
                  </span>
                </h2>
              </EditorialHeadingReveal>

              <p className="text-sm sm:text-base 2xl:text-lg text-gray-300 font-light leading-relaxed">
                {t("services.subtitle")}
              </p>
            </div>

            <a
              href="#projects"
              className="self-start lg:self-auto inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-white/10 hover:border-[#DDA15E]/45 bg-[#10171D]/80 text-gray-300 hover:text-[#E9B97E] font-mono text-xs font-semibold transition-colors shrink-0"
            >
              <span>{t("services.exploreCaseStudies")}</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* 4-Chapter Quick Jump Strip */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {chapters.map((ch) => {
              const Icon = NAV_ICONS[ch.id];
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => scrollToAnchor(ch.anchorId)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[38px] rounded-full bg-[#10171D]/70 hover:bg-[#152129] border border-white/10 hover:border-[#DDA15E]/45 font-mono text-xs text-gray-300 hover:text-white whitespace-nowrap shrink-0 transition-all cursor-pointer group"
                >
                  <span
                    dir="ltr"
                    className="text-[11px] font-bold text-[#DDA15E] tabular-nums"
                  >
                    {ch.step}
                  </span>
                  <Icon className="w-3.5 h-3.5 text-[#98A8B3] group-hover:text-[#DDA15E] transition-colors shrink-0" />
                  <span>{ch.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 Alternating Right ⇄ Left Sticky Editorial Chapters */}
        <div>
          {chapters.map((chapter, idx) => (
            <SolutionEditorialChapter
              key={chapter.id}
              chapter={chapter}
              isReversed={idx % 2 === 1}
              labels={sharedLabels}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
