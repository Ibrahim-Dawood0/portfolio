"use client";

import React, { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Edit3,
  Plus,
  Sparkles,
  Star,
} from "lucide-react";
import type { AdminProjectRecord } from "@/lib/cms/types";
import { StatusBadge, StudioPageHeader } from "@/features/admin/ui/StudioPrimitives";
import {
  reorderProjectAction,
  toggleProjectFlagAction,
} from "./actions";

interface ProjectsLedgerStageProps {
  records: AdminProjectRecord[];
  fromFallback: boolean;
}

export function ProjectsLedgerStage({
  records,
  fromFallback,
}: ProjectsLedgerStageProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [toast, setToast] = useState<string | null>(null);

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const handleToggle = (
    id: string,
    field: "is_published" | "is_featured",
    nextVal: boolean
  ) => {
    startTransition(async () => {
      const res = await toggleProjectFlagAction(id, field, nextVal);
      if (!res.ok) {
        flash(res.error ?? "Update failed");
      } else {
        router.refresh();
        flash(
          field === "is_featured"
            ? `Home Deck Featured flag updated for ${id}.`
            : `Visibility updated for ${id}.`
        );
      }
    });
  };

  const handleMove = (id: string, dir: "up" | "down") => {
    startTransition(async () => {
      const res = await reorderProjectAction(id, dir);
      if (!res.ok) {
        flash(res.error ?? "Reorder failed");
      } else {
        router.refresh();
      }
    });
  };

  return (
    <div className="space-y-7">
      <StudioPageHeader
        trackNumber="03"
        eyebrow="PROJECTS & TWO-ACT CASE STUDIES"
        title="Case Studies"
        accent="Archive & Deck."
        subtitle="Control Home Featured Deck slots (01–04), /work spotlight weights, bilingual EN/AR narratives, screenshots, and ADR deep-dives."
        actions={
          <Link
            href="/admin/projects/new"
            className="min-h-[42px] px-5 py-2 bg-[#DDA15E] hover:bg-[#E9B97E] text-[#090D10] font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors shadow-lg shadow-[#DDA15E]/15"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Project / Case Study</span>
          </Link>
        }
      />

      {fromFallback && (
        <div className="p-4 border border-[#DDA15E]/40 bg-[#10171D] flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs text-gray-200">
            Showing unseeded static projects from{" "}
            <span className="text-[#E9B97E]">src/data/portfolioData.ts</span>.
            Seed them to Supabase for 1-click reordering and toggles, or open any
            project and click Save.
          </p>
          <Link
            href="/admin/settings"
            className="px-3.5 py-1.5 bg-[#090D10] border border-[#DDA15E] font-mono text-xs text-[#E9B97E] hover:bg-[#DDA15E] hover:text-[#090D10] inline-flex items-center gap-1.5 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>1-Click Seed</span>
          </Link>
        </div>
      )}

      {toast && (
        <div className="px-4 py-2.5 bg-[#10171D] border border-[#DDA15E]/40 font-mono text-xs text-[#E9B97E]">
          ✦ {toast}
        </div>
      )}

      {/* Architectural Projects Ledger */}
      <div className="border border-white/[0.08] bg-[#10171D]/80 divide-y divide-white/[0.07]">
        <div className="hidden lg:grid lg:grid-cols-12 gap-4 px-5 py-3 bg-[#0B1116] font-mono text-[10.5px] uppercase tracking-[0.15em] text-[#98A8B3]">
          <div className="col-span-1">Order</div>
          <div className="col-span-5">Project (EN / AR)</div>
          <div className="col-span-2">Platforms & Weight</div>
          <div className="col-span-2">Deck & Status</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>

        {records.map((rec, idx) => (
          <div
            key={rec.id}
            className="p-4 sm:px-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center hover:bg-[#152129]/60 transition-colors"
          >
            {/* Order & Move Controls */}
            <div className="lg:col-span-1 flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-[#DDA15E] tabular-nums w-6">
                0{idx + 1}
              </span>
              <div className="inline-flex flex-col border border-white/10 bg-[#090D10]">
                <button
                  type="button"
                  disabled={isPending || idx === 0}
                  onClick={() => handleMove(rec.id, "up")}
                  aria-label="Move project up"
                  className="p-1 text-gray-400 hover:text-white disabled:opacity-25 cursor-pointer"
                >
                  <ArrowUp className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  disabled={isPending || idx === records.length - 1}
                  onClick={() => handleMove(rec.id, "down")}
                  aria-label="Move project down"
                  className="p-1 text-gray-400 hover:text-white disabled:opacity-25 border-t border-white/10 cursor-pointer"
                >
                  <ArrowDown className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Bilingual Title & Summary */}
            <div className="lg:col-span-5 space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/admin/projects/${rec.id}`}
                  className="font-display text-lg font-bold text-white hover:text-[#E9B97E] transition-colors truncate"
                >
                  {rec.project.name}
                </Link>
                {rec.caseStudy && (
                  <StatusBadge tone="teal" label="2-Act Case Study" />
                )}
              </div>
              {rec.project.nameAr && (
                <div
                  dir="rtl"
                  className="text-xs text-[#DDA15E]/90 font-medium text-left"
                >
                  {rec.project.nameAr}
                </div>
              )}
              <p className="text-xs text-gray-400 line-clamp-1">
                {rec.project.heroDescription}
              </p>
            </div>

            {/* Platforms & Weight */}
            <div className="lg:col-span-2 space-y-1.5 font-mono text-[10.5px]">
              <div className="flex flex-wrap gap-1">
                {(rec.project.platforms ?? ["mobile"]).map((pl) => (
                  <span
                    key={pl}
                    className="px-2 py-0.5 bg-[#090D10] border border-white/10 text-gray-300 uppercase"
                  >
                    {pl}
                  </span>
                ))}
              </div>
              <div className="text-[#98A8B3] uppercase">
                {rec.project.layoutWeight === "spotlight"
                  ? "★ Spotlight (12-Col)"
                  : "Studio Card (6-Col)"}
              </div>
            </div>

            {/* Interactive Featured & Published Toggles */}
            <div className="lg:col-span-2 flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={isPending}
                onClick={() =>
                  handleToggle(rec.id, "is_featured", !rec.isFeatured)
                }
                title="Toggle Home Featured Deck inclusion"
                className={`px-2.5 py-1 border font-mono text-[10px] font-bold uppercase inline-flex items-center gap-1 transition-colors cursor-pointer ${
                  rec.isFeatured
                    ? "border-[#DDA15E]/60 bg-[#DDA15E]/15 text-[#E9B97E]"
                    : "border-white/10 bg-[#090D10] text-gray-500 hover:text-gray-300"
                }`}
              >
                <Star
                  className={`w-3 h-3 ${
                    rec.isFeatured ? "fill-[#DDA15E] text-[#DDA15E]" : ""
                  }`}
                />
                <span>Home Deck</span>
              </button>

              <button
                type="button"
                disabled={isPending}
                onClick={() =>
                  handleToggle(rec.id, "is_published", !rec.isPublished)
                }
                className={`px-2.5 py-1 border font-mono text-[10px] font-bold uppercase transition-colors cursor-pointer ${
                  rec.isPublished
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                    : "border-amber-500/40 bg-amber-500/10 text-amber-300"
                }`}
              >
                {rec.isPublished ? "Published" : "Draft"}
              </button>
            </div>

            {/* Edit & Live Route Links */}
            <div className="lg:col-span-2 flex items-center lg:justify-end gap-2">
              <Link
                href={`/admin/projects/${rec.id}`}
                className="min-h-[36px] px-3 py-1.5 bg-[#090D10] hover:bg-[#152129] border border-[#DDA15E]/40 hover:border-[#DDA15E] font-mono text-xs text-[#E9B97E] inline-flex items-center gap-1.5 transition-colors"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Studio</span>
              </Link>
              <a
                href={`/project/${rec.id}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View live project ${rec.project.name}`}
                className="min-h-[36px] px-2.5 py-1.5 bg-[#090D10] border border-white/10 hover:border-white/30 text-gray-300 hover:text-white inline-flex items-center justify-center transition-colors"
              >
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
