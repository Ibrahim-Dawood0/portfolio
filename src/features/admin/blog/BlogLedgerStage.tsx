"use client";

import React, { useState, useTransition } from "react";
import Form from "next/form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Clock,
  Edit3,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";
import { ARTICLE_TRACKS } from "@/data/insightsData";
import type { AdminArticleRecord } from "@/lib/cms/types";
import { StatusBadge, StudioPageHeader } from "@/features/admin/ui/StudioPrimitives";
import { toggleArticlePublishedAction } from "./actions";

interface BlogLedgerStageProps {
  records: AdminArticleRecord[];
  fromFallback: boolean;
  activeTrack: string;
  searchQuery: string;
}

export function BlogLedgerStage({
  records,
  fromFallback,
  activeTrack,
  searchQuery,
}: BlogLedgerStageProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [toast, setToast] = useState<string | null>(null);

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const filtered = records.filter((art) => {
    if (activeTrack !== "All" && art.category !== activeTrack) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      const hay = `${art.title} ${art.titleAr} ${art.excerpt} ${art.tags.join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const handleTogglePublished = (art: AdminArticleRecord) => {
    if (fromFallback) {
      flash("Seed articles to Supabase first via 1-Click Seed.");
      return;
    }
    startTransition(async () => {
      const res = await toggleArticlePublishedAction(
        art.id,
        art.slug,
        !art.isPublished
      );
      if (!res.ok) {
        flash(res.error ?? "Update failed");
      } else {
        router.refresh();
        flash(
          !art.isPublished
            ? `Published "${art.slug}" live.`
            : `Moved "${art.slug}" to drafts.`
        );
      }
    });
  };

  return (
    <div className="space-y-7">
      <StudioPageHeader
        trackNumber="04"
        eyebrow="BILINGUAL ENGINEERING JOURNAL"
        title="Journal"
        accent="Publication Studio."
        subtitle="Manage bilingual EN/AR Markdown articles, executable code snippets, reading estimates, and sitemap syndication across 5 tracks."
        actions={
          <Link
            href="/admin/blog/new"
            className="min-h-[42px] px-5 py-2 bg-[#DDA15E] hover:bg-[#E9B97E] text-[#090D10] font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors shadow-lg shadow-[#DDA15E]/15"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Write New Article</span>
          </Link>
        }
      />

      {fromFallback && (
        <div className="p-4 border border-[#DDA15E]/40 bg-[#10171D] flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs text-gray-200">
            Showing unseeded static articles from{" "}
            <span className="text-[#E9B97E]">src/data/insightsData.ts</span>.
            Run 1-Click Seed in Sync & Security or save any article to persist in
            Supabase.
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

      {/* Track Filters + Next.js 16 <Form> GET Search */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
        <div className="flex flex-wrap items-center gap-1.5">
          {["All", ...ARTICLE_TRACKS].map((track) => {
            const selected = activeTrack === track;
            const href =
              track === "All"
                ? searchQuery
                  ? `/admin/blog?q=${encodeURIComponent(searchQuery)}`
                  : "/admin/blog"
                : `/admin/blog?track=${encodeURIComponent(track)}${
                    searchQuery ? `&q=${encodeURIComponent(searchQuery)}` : ""
                  }`;
            return (
              <Link
                key={track}
                href={href}
                className={`min-h-[34px] px-3 py-1 border font-mono text-[11px] transition-colors ${
                  selected
                    ? "bg-[#10171D] border-[#DDA15E] text-[#E9B97E] font-bold"
                    : "bg-[#090D10] border-white/10 text-gray-400 hover:text-white"
                }`}
              >
                {track}
              </Link>
            );
          })}
        </div>

        <Form action="/admin/blog" className="flex items-center gap-2">
          {activeTrack !== "All" && (
            <input type="hidden" name="track" value={activeTrack} />
          )}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#2A6F7D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              name="q"
              defaultValue={searchQuery}
              placeholder="Search articles, tags..."
              className="h-9 w-64 pl-9 pr-3 bg-[#10171D] border border-white/12 focus:border-[#DDA15E] focus:outline-none font-mono text-xs text-white"
            />
          </div>
          <button
            type="submit"
            className="h-9 px-3.5 bg-[#10171D] border border-white/15 font-mono text-xs text-gray-200 cursor-pointer"
          >
            Search
          </button>
        </Form>
      </div>

      {toast && (
        <div className="px-4 py-2.5 bg-[#10171D] border border-[#DDA15E]/40 font-mono text-xs text-[#E9B97E]">
          ✦ {toast}
        </div>
      )}

      {/* Articles Architectural Ledger */}
      <div className="border border-white/[0.08] bg-[#10171D]/80 divide-y divide-white/[0.07]">
        {filtered.map((art, idx) => (
          <div
            key={art.id}
            className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center hover:bg-[#152129]/60 transition-colors"
          >
            <div className="lg:col-span-6 space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-[#DDA15E] font-bold tabular-nums">
                  0{idx + 1}
                </span>
                <StatusBadge tone="teal" label={art.category} />
                <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-[#98A8B3]">
                  <Clock className="w-3 h-3" />
                  <span>{art.readTime}</span>
                </span>
              </div>

              <Link
                href={`/admin/blog/${art.id}`}
                className="block font-display text-lg font-bold text-white hover:text-[#E9B97E] transition-colors truncate"
              >
                {art.title}
              </Link>

              <div
                dir="rtl"
                className="text-xs text-[#DDA15E]/90 font-medium text-left truncate"
              >
                {art.titleAr}
              </div>
            </div>

            <div className="lg:col-span-3 flex flex-wrap gap-1.5">
              {art.tags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 bg-[#090D10] border border-white/10 font-mono text-[10px] text-gray-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="lg:col-span-3 flex items-center lg:justify-end gap-2">
              <button
                type="button"
                disabled={isPending}
                onClick={() => handleTogglePublished(art)}
                className={`px-2.5 py-1 border font-mono text-[10px] font-bold uppercase cursor-pointer ${
                  art.isPublished
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                    : "border-amber-500/40 bg-amber-500/10 text-amber-300"
                }`}
              >
                {art.isPublished ? "Published" : "Draft"}
              </button>

              <Link
                href={`/admin/blog/${art.id}`}
                className="min-h-[36px] px-3 py-1.5 bg-[#090D10] hover:bg-[#152129] border border-[#DDA15E]/40 hover:border-[#DDA15E] font-mono text-xs text-[#E9B97E] inline-flex items-center gap-1.5"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>IDE</span>
              </Link>

              <a
                href={`/blog/${art.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View live article ${art.title}`}
                className="min-h-[36px] px-2.5 py-1.5 bg-[#090D10] border border-white/10 hover:border-white/30 text-gray-300 hover:text-white inline-flex items-center justify-center"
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
