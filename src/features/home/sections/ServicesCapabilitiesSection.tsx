"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  Smartphone,
  Monitor,
  Globe,
  Server,
  Sparkles,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";
import {
  SolutionItem,
  SolutionStagePreview,
} from "@/features/home/sections/SolutionStagePreview";

interface SolutionChapterProps {
  item: SolutionItem;
  index: number;
  isActive: boolean;
  onBecomeActive: (index: number) => void;
  setChapterRef: (index: number, el: HTMLElement | null) => void;
}

/** Individual scroll-tracked solution chapter displaying deliverables and a real example. */
function SolutionChapter({
  item,
  index,
  isActive,
  onBecomeActive,
  setChapterRef,
}: SolutionChapterProps) {
  const { t } = useTranslation();
  const localRef = useRef<HTMLElement | null>(null);
  const inView = useInView(localRef, { margin: "-38% 0px -42% 0px" });

  useEffect(() => {
    if (inView) {
      onBecomeActive(index);
    }
  }, [inView, index, onBecomeActive]);

  const icons = {
    mobile: Smartphone,
    desktop: Monitor,
    web: Globe,
    backend: Server,
    ai: Sparkles,
  };
  const Icon = icons[item.id];

  return (
    <motion.article
      ref={(el) => {
        localRef.current = el;
        setChapterRef(index, el);
      }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.4 }}
      onClick={() => onBecomeActive(index)}
      className={`last:md:col-span-2 last:lg:col-span-1 rounded-3xl p-6 sm:p-8 border transition-all duration-300 space-y-5 cursor-pointer ${
        isActive
          ? "bg-[#10171D] border-[#DDA15E]/60 shadow-2xl shadow-[#DDA15E]/10"
          : "bg-[#10171D]/55 border-white/10 hover:border-white/25"
      }`}
    >
      {/* Chapter Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div
            className={`p-3 rounded-2xl transition-colors shrink-0 ${
              isActive
                ? "bg-[#DDA15E] text-black"
                : "bg-[#DDA15E]/10 text-[#DDA15E]"
            }`}
          >
            <Icon className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 font-mono text-[11px]">
              <span className="text-[#DDA15E] font-bold">{item.step}</span>
              <span className="text-white/20">·</span>
              <span className="text-gray-400 uppercase tracking-wider">
                {item.subtitle}
              </span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
              {item.title}
            </h3>
          </div>
        </div>

        <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-[10px] font-bold text-[#DDA15E] uppercase tracking-wider">
          {item.stat}
        </span>
      </div>

      {/* Chapter Description */}
      <p className="text-sm sm:text-base text-gray-300 font-light leading-relaxed">
        {item.description}
      </p>

      {/* What You Get Checklist */}
      <div className="space-y-2 pt-1">
        <span className="font-mono text-[11px] font-bold text-[#DDA15E] uppercase tracking-wider block">
          {t("services.keyDeliverables")}
        </span>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {item.deliverables.map((del, dIdx) => (
            <li
              key={dIdx}
              className="flex items-start gap-2 text-xs sm:text-sm text-gray-300 font-light"
            >
              <CheckCircle2 className="w-4 h-4 text-[#DDA15E] shrink-0 mt-0.5" />
              <span className="leading-snug">{del}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Inline Real Example Bar (Visible on Mobile/Tablet + Quick Context on Desktop) */}
      <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-full bg-[#090D10] border border-white/10 font-mono text-[10px] text-gray-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {item.liveUrl && (
            <a
              href={item.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-gray-300 hover:text-white"
            >
              <span>{t("services.openLiveLink")}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#DDA15E]" />
            </a>
          )}
          <Link
            href={item.exampleHref}
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#DDA15E] hover:underline"
          >
            <span>
              {t("services.exampleLabel")}: {item.exampleTitle}
            </span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

/**
 * Scroll-linked Solutions section pairing a sticky interactive stage on desktop
 * with 5 cross-platform engineering chapters (Mobile, Desktop, Web/LP, Backend, AI).
 */
export const ServicesCapabilitiesSection = () => {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);
  const chapterRefs = useRef<Array<HTMLElement | null>>([]);

  const solutions: SolutionItem[] = [
    {
      id: "mobile",
      step: "01",
      title: t("services.mobileTitle"),
      subtitle: t("services.mobileSubtitle"),
      stat: t("services.mobileStat"),
      description: t("services.mobileDesc"),
      deliverables: [
        t("services.mobileD1"),
        t("services.mobileD2"),
        t("services.mobileD3"),
        t("services.mobileD4"),
      ],
      tags: ["Flutter & Dart", "BLoC / Cubit", "Drift SQLite", "CI/CD"],
      exampleTitle: t("services.mobileExampleTitle"),
      exampleDesc: t("services.mobileExampleDesc"),
      exampleHref: "/project/noorak",
      liveUrl: "https://noorak.vercel.app/",
    },
    {
      id: "desktop",
      step: "02",
      title: t("services.desktopTitle"),
      subtitle: t("services.desktopSubtitle"),
      stat: t("services.desktopStat"),
      description: t("services.desktopDesc"),
      deliverables: [
        t("services.desktopD1"),
        t("services.desktopD2"),
        t("services.desktopD3"),
        t("services.desktopD4"),
      ],
      tags: ["Flutter Desktop", "Offline POS", "Win32 Island", "PDF / Excel"],
      exampleTitle: t("services.desktopExampleTitle"),
      exampleDesc: t("services.desktopExampleDesc"),
      exampleHref: "/project/noorak",
      liveUrl: "https://noorak.vercel.app/",
    },
    {
      id: "web",
      step: "03",
      title: t("services.webTitle"),
      subtitle: t("services.webSubtitle"),
      stat: t("services.webStat"),
      description: t("services.webDesc"),
      deliverables: [
        t("services.webD1"),
        t("services.webD2"),
        t("services.webD3"),
        t("services.webD4"),
      ],
      tags: ["Next.js 16", "TypeScript", "SEO & GEO", "RTL / LTR"],
      exampleTitle: t("services.webExampleTitle"),
      exampleDesc: t("services.webExampleDesc"),
      exampleHref: "/project/noorak",
      liveUrl: "https://noorak.vercel.app/",
    },
    {
      id: "backend",
      step: "04",
      title: t("services.backendTitle"),
      subtitle: t("services.backendSubtitle"),
      stat: t("services.backendStat"),
      description: t("services.backendDesc"),
      deliverables: [
        t("services.backendD1"),
        t("services.backendD2"),
        t("services.backendD3"),
        t("services.backendD4"),
      ],
      tags: ["ASP.NET Core", "NestJS", "PostgreSQL", "SignalR"],
      exampleTitle: t("services.backendExampleTitle"),
      exampleDesc: t("services.backendExampleDesc"),
      exampleHref: "/project/mot7km",
    },
    {
      id: "ai",
      step: "05",
      title: t("services.aiTitle"),
      subtitle: t("services.aiSubtitle"),
      stat: t("services.aiStat"),
      description: t("services.aiDesc"),
      deliverables: [
        t("services.aiD1"),
        t("services.aiD2"),
        t("services.aiD3"),
        t("services.aiD4"),
      ],
      tags: ["Python RAG", "ChromaDB ONNX", "BM25", "60 FPS Isolates"],
      exampleTitle: t("services.aiExampleTitle"),
      exampleDesc: t("services.aiExampleDesc"),
      exampleHref: "/project/studysync",
    },
  ];

  const handleSelectStep = (idx: number) => {
    setActiveIndex(idx);
    const el = chapterRefs.current[idx];
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section
      id="capabilities"
      className="section-spacing shell-container border-b border-white/[0.06]"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-14">
        <div className="max-w-3xl space-y-2.5 sm:space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DDA15E]/10 border border-[#DDA15E]/20 text-[#DDA15E] text-xs font-mono font-semibold uppercase tracking-[0.2em]">
            <span className="text-[#94A3B8] font-mono font-bold">{"// 01"}</span>
            <span className="text-white/20">|</span>
            <span>{t("services.badge")}</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            {t("services.title")}
          </h2>

          <p className="text-gray-300 text-sm sm:text-base md:text-lg font-light leading-relaxed">
            {t("services.subtitle")}
          </p>
        </div>

        <Link
          href="/work"
          className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full border border-white/10 hover:border-[#DDA15E] bg-[#10171D] text-gray-300 hover:text-[#DDA15E] font-mono text-xs font-semibold transition-all duration-300 self-start md:self-auto shrink-0"
        >
          <span>{t("services.exploreCaseStudies")}</span>
        </Link>
      </div>

      {/* Adaptive Mobile & Tablet Mockup Stage (visible on SM & MD so phone/iPad visitors see interactive previews!) */}
      <div className="lg:hidden mb-8 space-y-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {solutions.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`min-h-[40px] px-3.5 py-2 rounded-full font-mono text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeIndex === idx
                  ? "bg-[#DDA15E] text-[#090D10] font-bold"
                  : "bg-[#10171D] border border-white/10 text-gray-300 hover:text-white"
              }`}
            >
              {item.step} · {item.stat}
            </button>
          ))}
        </div>

        <SolutionStagePreview
          items={solutions}
          activeIndex={activeIndex}
          onSelectStep={setActiveIndex}
        />
      </div>

      {/* Scroll-Linked 2-Column Stage (Sticky Left + Stacked Right Chapters on LG/XL/XXL) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
          <SolutionStagePreview
            items={solutions}
            activeIndex={activeIndex}
            onSelectStep={handleSelectStep}
          />
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-5 sm:gap-6 lg:space-y-2">
          {solutions.map((item, idx) => (
            <SolutionChapter
              key={item.id}
              item={item}
              index={idx}
              isActive={activeIndex === idx}
              onBecomeActive={setActiveIndex}
              setChapterRef={(i, el) => {
                chapterRefs.current[i] = el;
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
