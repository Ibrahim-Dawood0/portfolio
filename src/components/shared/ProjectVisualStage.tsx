"use client";

import React from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Database,
  FileCheck2,
  Globe,
  Layers,
  Lock,
  Monitor,
  Receipt,
  ShieldCheck,
  Smartphone,
  Sparkles,
  WifiOff,
} from "lucide-react";
import { ProjectModel } from "@/data/portfolioData";

interface ProjectVisualStageProps {
  project: ProjectModel;
  displayName: string;
  displayStatus?: string;
  isAr: boolean;
  variant: "spotlight" | "card";
}

/**
 * Tailored Visual Stage for /work Project Cards:
 * Renders real product imagery where available (`Noorak`) and bespoke miniature UI mockups
 * for code-first systems (`Mot7km`, `StudySync`, `Client Portfolio CMS`) so every card feels
 * like an authentic shipped product instead of generic placeholder boxes.
 */
export const ProjectVisualStage = ({
  project,
  displayName,
  displayStatus,
  isAr,
  variant,
}: ProjectVisualStageProps) => {
  const mediaSrc = project.mockupUrl || project.imageUrl;
  const stageSizing = mediaSrc
    ? variant === "spotlight"
      ? "aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[300px]"
      : "aspect-[16/10]"
    : variant === "spotlight"
      ? "min-h-[265px] sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[300px]"
      : "min-h-[265px] sm:aspect-[16/10]";

  // 1. Live Screenshot Stage (Noorak & any image-backed project)
  if (mediaSrc) {
    return (
      <div className={`relative w-full overflow-hidden bg-[#070B0E] ${stageSizing}`}>
        <Image
          src={mediaSrc}
          alt={displayName}
          fill
          sizes={
            variant === "spotlight"
              ? "(max-width: 1024px) 100vw, 44vw"
              : "(max-width: 1024px) 100vw, 48vw"
          }
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090D10]/85 via-[#090D10]/15 to-transparent"
        />

        {/* Crisp Bottom Surface Telemetry */}
        <div className="absolute inset-x-3.5 bottom-3 flex flex-wrap items-center justify-between gap-2">
          {displayStatus && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#090D10]/88 border border-white/15 backdrop-blur-md font-mono text-[10px] text-[#E9B97E]">
              <Sparkles className="w-3 h-3 text-[#DDA15E] shrink-0" />
              <span className="truncate max-w-[230px]">{displayStatus}</span>
            </span>
          )}
          <span
            dir="ltr"
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#090D10]/85 border border-[#2A6F7D]/45 font-mono text-[10px] text-emerald-400 font-semibold"
          >
            <span>159 Tests · FTS5</span>
          </span>
        </div>
      </div>
    );
  }

  // 2. Mot7km — Offline Desktop POS & Multi-Branch Sync Stage
  if (project.id === "mot7km") {
    return (
      <div
        className={`relative w-full overflow-hidden bg-[radial-gradient(ellipse_at_top_right,rgba(221,161,94,0.13),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(42,111,125,0.18),transparent_60%),#070B0E] p-4 sm:p-5 flex flex-col justify-between ${stageSizing}`}
      >
        {/* Top Window Chrome */}
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/[0.08]">
          <div dir="ltr" className="inline-flex items-center gap-2 font-mono text-[10px] text-gray-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="font-bold text-white">MOT7KM · POS &amp; BRANCH HUB</span>
          </div>
          <span
            dir="ltr"
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 font-mono text-[9.5px] text-emerald-400 font-bold"
          >
            <WifiOff className="w-2.5 h-2.5" />
            <span>OFFLINE SAFE</span>
          </span>
        </div>

        {/* Center Mini POS + Live Sync Topology */}
        <div className="my-auto py-3 grid grid-cols-1 sm:grid-cols-12 gap-2.5">
          <div className="sm:col-span-7 rounded-xl bg-[#0D1419]/95 border border-white/[0.08] p-3 space-y-2 font-mono">
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-[#DDA15E] font-bold flex items-center gap-1">
                <Receipt className="w-3 h-3" />
                <span>{isAr ? "طاولة #04 · فاتورة #418" : "Table #04 · Ticket #418"}</span>
              </span>
              <span dir="ltr" className="text-emerald-400 text-[9.5px]">
                ~25ms
              </span>
            </div>
            <div className="space-y-1 text-[10px] text-gray-300">
              <div className="flex justify-between">
                <span className="truncate">{isAr ? "وجبة برجر ×2" : "Signature Burger ×2"}</span>
                <span dir="ltr" className="text-white tabular-nums">340</span>
              </div>
              <div className="flex justify-between">
                <span className="truncate">{isAr ? "بيتزا مارجريتا ×1" : "Margherita Pizza ×1"}</span>
                <span dir="ltr" className="text-white tabular-nums">220</span>
              </div>
            </div>
            <div className="pt-1.5 border-t border-white/[0.06] flex items-center justify-between text-[10px]">
              <span className="text-gray-400">{isAr ? "المطبخ + السحابة" : "Kitchen + Cloud"}</span>
              <span dir="ltr" className="text-[#E9B97E] font-bold">
                SYNCED
              </span>
            </div>
          </div>

          <div className="sm:col-span-5 grid grid-cols-2 sm:flex sm:flex-col justify-between gap-2 font-mono">
            <div className="rounded-xl bg-[#0D1419]/95 border border-[#2A6F7D]/45 p-2.5 space-y-0.5">
              <div className="flex items-center justify-between text-[9.5px] text-gray-400">
                <span>RBAC</span>
                <ShieldCheck className="w-3 h-3 text-[#DDA15E]" />
              </div>
              <div className="text-xs font-bold text-white">4-Tier Roles</div>
              <div className="text-[9.5px] text-[#98C1C9] truncate">
                Owner · Cashier
              </div>
            </div>

            <div className="rounded-xl bg-[#0D1419]/95 border border-white/[0.08] p-2.5 space-y-0.5">
              <div className="flex items-center justify-between text-[9.5px] text-gray-400">
                <span>SYNC</span>
                <Monitor className="w-3 h-3 text-emerald-400" />
              </div>
              <div className="text-xs font-bold text-[#DDA15E]">SignalR Live</div>
              <div className="text-[9.5px] text-gray-400 truncate">Multi-Branch</div>
            </div>
          </div>
        </div>

        {/* Bottom Status Strip */}
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.06] font-mono text-[10px]">
          <span className="text-[#E9B97E] truncate">{displayStatus}</span>
          <span dir="ltr" className="text-gray-400 shrink-0">
            Flutter POS · .NET · NestJS
          </span>
        </div>
      </div>
    );
  }

  // 3. StudySync — Bilingual Hybrid RAG & Bylaw Engine Stage
  if (project.id === "studysync") {
    return (
      <div
        className={`relative w-full overflow-hidden bg-[radial-gradient(ellipse_at_top_left,rgba(42,111,125,0.2),transparent_58%),radial-gradient(ellipse_at_bottom_right,rgba(221,161,94,0.14),transparent_58%),#070B0E] p-4 sm:p-5 flex flex-col justify-between ${stageSizing}`}
      >
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/[0.08]">
          <div dir="ltr" className="inline-flex items-center gap-1.5 font-mono text-[10px] text-white font-bold">
            <Smartphone className="w-3 h-3 text-[#DDA15E]" />
            <span>STUDYSYNC · HYBRID RAG + FLUTTER</span>
          </div>
          <span
            dir="ltr"
            className="px-2 py-0.5 rounded-full bg-[#10171D] border border-[#DDA15E]/35 font-mono text-[9.5px] text-[#E9B97E]"
          >
            ONNX + BM25
          </span>
        </div>

        <div className="my-auto py-3 space-y-2.5">
          <div className="rounded-xl bg-[#0D1419]/95 border border-white/[0.08] p-3 space-y-1.5">
            <div className="flex items-center justify-between gap-2 font-mono text-[9.5px]">
              <span className="text-[#DDA15E] font-semibold">
                {isAr ? "إجابة موثّقة من المحاضرة" : "Grounded Lecture Citation"}
              </span>
              <span
                dir="ltr"
                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-bold"
              >
                <FileCheck2 className="w-2.5 h-2.5" />
                <span>Page 18</span>
              </span>
            </div>
            <p className="text-[11px] text-gray-200 font-light leading-snug line-clamp-2">
              {isAr
                ? "تم التحقق من تعارض المواعيد واللائحة محلياً مع استرجاع نص المحاضرة فوراً عبر SSE."
                : "Deterministic bylaw check verified 0 clashes while streaming exact lecture citations via SSE."}
            </p>
          </div>

          <div dir="ltr" className="grid grid-cols-3 gap-1.5 sm:gap-2 font-mono text-[9.5px]">
            <div className="px-2.5 py-2 rounded-lg bg-[#0D1419]/90 border border-white/[0.07] text-center">
              <span className="block text-[#DDA15E] font-bold">3 Roles</span>
              <span className="text-gray-400">Student·Admin</span>
            </div>
            <div className="px-2.5 py-2 rounded-lg bg-[#0D1419]/90 border border-white/[0.07] text-center">
              <span className="block text-emerald-400 font-bold">0 Clashes</span>
              <span className="text-gray-400">Bylaw Guard</span>
            </div>
            <div className="px-2.5 py-2 rounded-lg bg-[#0D1419]/90 border border-white/[0.07] text-center">
              <span className="block text-white font-bold">3-Branch</span>
              <span className="text-gray-400">CI/CD APK</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.06] font-mono text-[10px]">
          <span className="text-[#E9B97E] truncate">{displayStatus}</span>
          <span dir="ltr" className="text-gray-400 shrink-0">
            Flutter · Python RAG
          </span>
        </div>
      </div>
    );
  }

  // 4. Client Portfolio & Supabase Admin CMS Stage
  if (project.id === "client-portfolio-admin") {
    return (
      <div
        className={`relative w-full overflow-hidden bg-[radial-gradient(ellipse_at_top_right,rgba(42,111,125,0.22),transparent_58%),radial-gradient(ellipse_at_bottom_left,rgba(221,161,94,0.14),transparent_58%),#070B0E] p-4 sm:p-5 flex flex-col justify-between ${stageSizing}`}
      >
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/[0.08]">
          <div dir="ltr" className="inline-flex items-center gap-2 font-mono text-[10px] text-gray-300">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#FF5F56]/70" />
              <span className="w-2 h-2 rounded-full bg-[#FFBD2E]/70" />
              <span className="w-2 h-2 rounded-full bg-[#27C93F]/70" />
            </span>
            <span className="font-bold text-white">OWNER CMS · /admin</span>
          </div>
          <span
            dir="ltr"
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#10171D] border border-emerald-500/35 font-mono text-[9.5px] text-emerald-400 font-bold"
          >
            <Lock className="w-2.5 h-2.5" />
            <span>Supabase RLS</span>
          </span>
        </div>

        <div className="my-auto py-3 space-y-2 font-mono">
          {[
            {
              label: isAr ? "معرض الأعمال والمشاريع" : "Featured Case Studies",
              badge: "PUBLISHED",
              accent: true,
            },
            {
              label: isAr ? "مكتبة الصور والوسائط" : "Supabase Storage Assets",
              badge: "SYNCED",
              accent: false,
            },
            {
              label: isAr ? "إعدادات SEO والنبذة" : "Public SEO & Bio Controls",
              badge: "LIVE",
              accent: false,
            },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#0D1419]/95 border border-white/[0.08]"
            >
              <span className="inline-flex items-center gap-2 text-[10.5px] text-gray-200 truncate">
                <CheckCircle2
                  className={`w-3.5 h-3.5 shrink-0 ${
                    row.accent ? "text-[#DDA15E]" : "text-emerald-400"
                  }`}
                />
                <span className="truncate">{row.label}</span>
              </span>
              <span
                dir="ltr"
                className={`text-[9px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                  row.accent
                    ? "bg-[#DDA15E]/15 text-[#DDA15E]"
                    : "bg-emerald-500/10 text-emerald-400"
                }`}
              >
                {row.badge}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.06] font-mono text-[10px]">
          <span className="text-[#E9B97E] truncate">{displayStatus}</span>
          <span dir="ltr" className="inline-flex items-center gap-1 text-gray-400 shrink-0">
            <Globe className="w-3 h-3 text-[#2A6F7D]" />
            <span>Next.js 16 · Supabase</span>
          </span>
        </div>
      </div>
    );
  }

  // 5. Crisp Connected Architectural Schematic Fallback (for filtered archive items)
  return (
    <div
      className={`relative w-full overflow-hidden bg-[radial-gradient(ellipse_at_top_right,rgba(221,161,94,0.12),transparent_58%),radial-gradient(ellipse_at_bottom_left,rgba(42,111,125,0.16),transparent_60%),#070B0E] p-4 sm:p-5 flex flex-col justify-between ${stageSizing}`}
    >
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/[0.08]">
        <span dir="ltr" className="inline-flex items-center gap-1.5 font-mono text-[10px] text-gray-300">
          <Database className="w-3 h-3 text-[#DDA15E]" />
          <span className="font-bold text-white uppercase">{project.id}</span>
        </span>
        {displayStatus && (
          <span className="font-mono text-[10px] text-[#DDA15E] truncate">
            {displayStatus}
          </span>
        )}
      </div>

      <div dir="ltr" className="my-auto py-3 grid grid-cols-2 gap-2">
        {project.architectureFlow.slice(0, 4).map((node, i) => (
          <div
            key={node}
            className="px-3 py-2.5 rounded-xl bg-[#0D1419]/95 border border-white/[0.08] flex items-center gap-2"
          >
            <span className="px-1.5 py-0.5 rounded bg-[#DDA15E]/15 text-[#DDA15E] font-mono text-[9.5px] font-bold shrink-0">
              0{i + 1}
            </span>
            <span className="font-mono text-[10.5px] text-gray-200 flex items-center gap-1 truncate">
              <Layers className="w-3 h-3 text-[#2A6F7D] shrink-0" />
              <span className="truncate">{node}</span>
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.06] font-mono text-[10px] text-gray-400">
        <span>{isAr ? "معمارية النظام" : "System Blueprint"}</span>
        <span dir="ltr">{project.platforms?.join(" · ") || project.category}</span>
      </div>
    </div>
  );
};
