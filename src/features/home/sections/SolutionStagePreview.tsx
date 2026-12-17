"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Smartphone,
  Monitor,
  Globe,
  Server,
  Sparkles,
  Zap,
  Database,
  ShieldCheck,
  Lock,
} from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";
import { NoorakPhoneMockup } from "./noorak-mockups/NoorakPhoneMockup";
import { NoorakDesktopMockup } from "./noorak-mockups/NoorakDesktopMockup";

export type SolutionKind = "mobile" | "desktop" | "web" | "backend" | "ai";

export interface SolutionItem {
  id: SolutionKind;
  step: string;
  title: string;
  subtitle: string;
  stat: string;
  description: string;
  deliverables: string[];
  tags: string[];
  exampleTitle: string;
  exampleDesc: string;
  exampleHref: string;
  liveUrl?: string;
}

interface SolutionStagePreviewProps {
  items: SolutionItem[];
  activeIndex: number;
  onSelectStep: (index: number) => void;
}

/** Visual device or system schematic tailored to each solution chapter. */
function SolutionVisualFrame({ id }: { id: SolutionKind }) {
  if (id === "mobile") {
    return <NoorakPhoneMockup />;
  }

  if (id === "desktop") {
    return <NoorakDesktopMockup />;
  }

  if (id === "web") {
    return (
      <div className="w-full rounded-2xl bg-[#070E0C] border border-[#D8B467]/40 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.8)]">
        {/* Browser Chrome Header */}
        <div
          dir="ltr"
          className="px-3.5 py-2 bg-[#0B1512] border-b border-white/10 flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#E58A2B]" />
          </div>

          <a
            href="https://noorak.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#15171E] border border-white/10 hover:border-[#E58A2B]/60 text-[10px] font-mono text-gray-200 hover:text-[#E58A2B] transition-colors truncate"
          >
            <Lock className="w-2.5 h-2.5 text-emerald-400 shrink-0" />
            <span className="truncate">https://noorak.vercel.app/</span>
            <ArrowUpRight className="w-3 h-3 text-[#E58A2B] shrink-0" />
          </a>

          <span className="px-2 py-0.5 rounded-full bg-[#E58A2B]/15 text-[#E58A2B] font-mono text-[9px] font-bold shrink-0">
            Next.js 16
          </span>
        </div>

        {/* Live Portal Screenshot Viewport */}
        <a
          href="https://noorak.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="block relative aspect-[16/10] w-full overflow-hidden group"
          aria-label="Visit Noorak Live Website https://noorak.vercel.app/"
        >
          <Image
            src="/assets/projectImages/noorak-web.jpg"
            alt="Noorak Web Portal — https://noorak.vercel.app/"
            fill
            sizes="(max-width: 1024px) 100vw, 480px"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070E0C]/70 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
        </a>
      </div>
    );
  }

  if (id === "backend") {
    return (
      <div className="w-full rounded-2xl bg-[#0B0C0E] border border-white/15 p-4 shadow-2xl space-y-3 font-mono text-[11px]">
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span className="flex items-center gap-1.5 text-[#E58A2B] font-bold">
            <Server className="w-3.5 h-3.5" />
            <span>Multi-Tenant API Mesh</span>
          </span>
          <span className="text-emerald-400">JWT + RBAC</span>
        </div>
        <div className="space-y-2">
          {[
            { layer: "API Contracts", tech: "ASP.NET Core & NestJS" },
            { layer: "Live Events", tech: "SignalR / Supabase Realtime" },
            { layer: "Storage", tech: "PostgreSQL & SQL Server" },
          ].map((row) => (
            <div
              key={row.layer}
              className="p-2.5 rounded-xl bg-[#15171E] border border-white/10 flex items-center justify-between"
            >
              <span className="text-gray-400 text-[10px]">{row.layer}</span>
              <span className="text-white font-bold flex items-center gap-1.5">
                <Database className="w-3 h-3 text-[#E58A2B]" />
                {row.tech}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full rounded-2xl bg-[#0B0C0E] border border-white/15 p-4 shadow-2xl space-y-3 font-mono text-[11px]">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-[#E58A2B] font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Hybrid RAG + 60 FPS</span>
        </span>
        <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[10px] font-bold">
          SSE Stream
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="p-3 rounded-xl bg-[#15171E] border border-white/10 space-y-1">
          <span className="text-[9px] text-gray-400 block">RETRIEVAL</span>
          <span className="text-white font-bold block">ChromaDB + BM25</span>
          <span className="text-[10px] text-[#E58A2B]">Page Citations</span>
        </div>
        <div className="p-3 rounded-xl bg-[#15171E] border border-[#E58A2B]/30 space-y-1">
          <span className="text-[9px] text-gray-400 block">FLUTTER PROFILER</span>
          <span className="text-white font-bold flex items-center gap-1">
            <Zap className="w-3 h-3 text-[#E58A2B]" />
            <span>60 FPS Lock</span>
          </span>
          <span className="text-[10px] text-emerald-400">-50% Split APK</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Sticky visual stage paired with scroll-tracked solution chapters on desktop.
 */
export const SolutionStagePreview = ({
  items,
  activeIndex,
  onSelectStep,
}: SolutionStagePreviewProps) => {
  const { t } = useTranslation();
  const active = items[activeIndex];

  const iconMap: Record<SolutionKind, React.ElementType> = {
    mobile: Smartphone,
    desktop: Monitor,
    web: Globe,
    backend: Server,
    ai: ShieldCheck,
  };
  const ActiveIcon = iconMap[active.id];

  return (
    <div className="rounded-3xl bg-[#15171E] border border-white/10 p-6 shadow-2xl space-y-6">
      {/* Step Navigation Pills */}
      <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold">
          {t("services.stageLabel")}
        </span>
        <div className="flex items-center gap-1.5">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectStep(idx)}
              aria-label={`Jump to ${item.title}`}
              className={`px-2.5 py-1 rounded-full font-mono text-[10px] font-bold transition-all cursor-pointer ${
                idx === activeIndex
                  ? "bg-[#E58A2B] text-black shadow-md shadow-[#E58A2B]/25"
                  : "bg-white/5 text-gray-400 hover:text-white"
              }`}
            >
              {item.step}
            </button>
          ))}
        </div>
      </div>

      {/* Morphing Preview Frame + Real Example */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22 }}
          className="space-y-5"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-[#E58A2B]/15 text-[#E58A2B]">
                <ActiveIcon className="w-4 h-4" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#E58A2B] font-bold">
                  {active.step} · {active.stat}
                </p>
                <h3 className="font-display text-lg font-bold text-white leading-tight">
                  {active.title}
                </h3>
              </div>
            </div>
          </div>

          <SolutionVisualFrame id={active.id} />

          {/* Real Example Spotlight Card */}
          <div className="p-4 rounded-2xl bg-[#0B0C0E] border border-[#E58A2B]/30 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#E58A2B] font-bold">
                {t("services.exampleLabel")}
              </span>
              <span className="font-display text-sm font-bold text-white">
                {active.exampleTitle}
              </span>
            </div>
            <p className="text-xs text-gray-300 font-light leading-relaxed">
              {active.exampleDesc}
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-3 font-mono text-xs">
              <Link
                href={active.exampleHref}
                className="inline-flex items-center gap-1 font-bold text-[#E58A2B] hover:underline"
              >
                <span>{t("services.viewCaseLink")}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              {active.liveUrl && (
                <a
                  href={active.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-gray-300 hover:text-white"
                >
                  <span>{t("services.openLiveLink")}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#E58A2B]" />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
