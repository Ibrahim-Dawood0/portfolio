"use client";

import React, { useActionState, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Code,
  Columns2,
  Eye,
  Save,
  Trash2,
  Wand2,
} from "lucide-react";
import { ARTICLE_TRACKS } from "@/data/insightsData";
import type { AdminArticleRecord } from "@/lib/cms/types";
import { ArticleBodyRenderer } from "@/features/insight-detail/components/ArticleBodyRenderer";
import {
  BilingualSplitField,
  StudioPageHeader,
  TechTokenInput,
} from "@/features/admin/ui/StudioPrimitives";
import {
  deleteArticleAction,
  saveArticleAction,
  type ArticleEditorActionState,
} from "./actions";

const INITIAL_ARTICLE_STATE: ArticleEditorActionState = { status: "idle" };

interface BlogEditorWorkbenchProps {
  record: AdminArticleRecord;
  isNew: boolean;
}

export function BlogEditorWorkbench({
  record,
  isNew,
}: BlogEditorWorkbenchProps) {
  const router = useRouter();
  const [state, formAction, isSaving] = useActionState(
    saveArticleAction,
    INITIAL_ARTICLE_STATE
  );
  const [isDeleting, startDelete] = useTransition();

  const [ideMode, setIdeMode] = useState<"split" | "preview-en" | "preview-ar">(
    "split"
  );
  const [slug, setSlug] = useState(record.slug);
  const [titleEn, setTitleEn] = useState(record.title);
  const [titleAr, setTitleAr] = useState(record.titleAr);
  const [contentEn, setContentEn] = useState(record.content);
  const [contentAr, setContentAr] = useState(record.contentAr);

  const generateSlugFromTitle = () => {
    const next = titleEn
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80);
    if (next) setSlug(next);
  };

  const insertSnippet = (lang: "en" | "ar", snippet: string) => {
    if (lang === "en") {
      setContentEn((prev) => `${prev}\n\n${snippet}`.trim());
    } else {
      setContentAr((prev) => `${prev}\n\n${snippet}`.trim());
    }
  };

  const handleDelete = () => {
    if (!window.confirm(`Permanently delete article "${record.title}"?`)) return;
    startDelete(async () => {
      const res = await deleteArticleAction(record.id, record.slug);
      if (res.ok) {
        router.push("/admin/blog");
        router.refresh();
      }
    });
  };

  return (
    <form action={formAction} className="space-y-7">
      <input type="hidden" name="id" value={record.id || slug} />

      <StudioPageHeader
        trackNumber="04"
        eyebrow={isNew ? "NEW JOURNAL PUBLICATION" : `EDITING · ${record.slug}`}
        title={isNew ? "Bilingual" : "Article"}
        accent="Markdown IDE."
        subtitle="Side-by-side EN/AR technical prose, fenced code blocks, and live ArticleBodyRenderer preview."
        actions={
          <>
            <Link
              href="/admin/blog"
              className="min-h-[42px] px-3.5 py-2 bg-[#10171D] border border-white/15 font-mono text-xs text-gray-300 hover:text-white inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#DDA15E]" />
              <span>Journal</span>
            </Link>

            {!isNew && (
              <button
                type="button"
                disabled={isDeleting}
                onClick={handleDelete}
                className="min-h-[42px] px-3 py-2 bg-[#10171D] hover:bg-red-950/40 border border-white/10 hover:border-red-500/40 text-gray-400 hover:text-red-300 inline-flex items-center justify-center cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}

            <button
              type="submit"
              disabled={isSaving}
              className="min-h-[42px] px-5 py-2 bg-[#DDA15E] hover:bg-[#E9B97E] disabled:opacity-50 text-[#090D10] font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors cursor-pointer shadow-lg shadow-[#DDA15E]/15"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isSaving ? "Publishing..." : "Save & Publish"}</span>
            </button>
          </>
        }
      />

      {state.status !== "idle" && state.message && (
        <div
          role="status"
          className={`p-4 border font-mono text-xs flex items-center justify-between gap-3 ${
            state.status === "saved"
              ? "border-emerald-500/40 bg-emerald-950/35 text-emerald-200"
              : "border-red-500/40 bg-red-950/35 text-red-200"
          }`}
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{state.message}</span>
          </div>
          {state.savedSlug && (
            <a
              href={`/blog/${state.savedSlug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#E9B97E] hover:underline"
            >
              <span>Open Live Article</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      )}

      {/* Publication Metadata Strip */}
      <div className="p-5 border border-white/[0.08] bg-[#10171D]/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-end font-mono text-xs">
        <div className="lg:col-span-2 space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-[10.5px] uppercase text-[#98A8B3]">
              URL Slug (/blog/[slug]) *
            </label>
            <button
              type="button"
              onClick={generateSlugFromTitle}
              className="text-[10px] text-[#DDA15E] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <Wand2 className="w-3 h-3" />
              <span>Auto-Slug</span>
            </button>
          </div>
          <input
            type="text"
            name="slug"
            required
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="clean-architecture-flutter"
            className="w-full h-10 px-3 bg-[#090D10] border border-white/15 focus:border-[#DDA15E] focus:outline-none text-white"
          />
        </div>

        <div className="lg:col-span-2 space-y-1.5">
          <label className="block text-[10.5px] uppercase text-[#98A8B3]">
            Journal Track
          </label>
          <select
            name="category"
            defaultValue={record.category}
            className="w-full h-10 px-3 bg-[#090D10] border border-white/15 focus:border-[#DDA15E] focus:outline-none text-white"
          >
            {ARTICLE_TRACKS.map((tr) => (
              <option key={tr} value={tr}>
                {tr}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="block text-[10.5px] uppercase text-[#98A8B3]">
            Sort Order
          </label>
          <input
            type="number"
            name="sortOrder"
            defaultValue={record.sortOrder}
            className="w-full h-10 px-3 bg-[#090D10] border border-white/15 focus:border-[#DDA15E] focus:outline-none text-white tabular-nums"
          />
        </div>

        <div className="pb-2">
          <label className="inline-flex items-center gap-2 cursor-pointer text-gray-200">
            <input
              type="checkbox"
              name="isPublished"
              defaultChecked={record.isPublished}
              className="accent-[#DDA15E]"
            />
            <span>Published Live</span>
          </label>
        </div>
      </div>

      {/* Controlled Bilingual Title Split */}
      <div className="border border-white/[0.08] bg-[#10171D]/75 grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]">
        <div className="p-4 space-y-1.5" dir="ltr">
          <label className="block font-mono text-[10px] uppercase text-[#2A6F7D] font-bold">
            Article Title (English LTR) *
          </label>
          <input
            type="text"
            name="title"
            required
            value={titleEn}
            onChange={(e) => setTitleEn(e.target.value)}
            className="w-full bg-[#090D10] border border-white/12 focus:border-[#DDA15E] focus:outline-none px-3.5 py-2.5 text-sm text-white"
          />
        </div>
        <div className="p-4 space-y-1.5" dir="rtl">
          <label className="block font-mono text-[10px] text-[#DDA15E] font-bold">
            عنوان المقال (العربية RTL)
          </label>
          <input
            type="text"
            name="titleAr"
            value={titleAr}
            onChange={(e) => setTitleAr(e.target.value)}
            className="w-full bg-[#090D10] border border-white/12 focus:border-[#DDA15E] focus:outline-none px-3.5 py-2.5 text-sm text-white"
          />
        </div>
      </div>

      <BilingualSplitField
        label="Article Excerpt / Summary"
        nameEn="excerpt"
        nameAr="excerptAr"
        defaultValueEn={record.excerpt}
        defaultValueAr={record.excerptAr}
        multiline
        rows={2}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <BilingualSplitField
          label="Display Date (Optional — Auto-filled if blank)"
          nameEn="date"
          nameAr="dateAr"
          defaultValueEn={record.date}
          defaultValueAr={record.dateAr}
          placeholderEn="Dec 2026"
          placeholderAr="ديسمبر 2026"
          mono
        />
        <BilingualSplitField
          label="Read Time (Optional — Auto-estimated from word count)"
          nameEn="readTime"
          nameAr="readTimeAr"
          defaultValueEn={record.readTime}
          defaultValueAr={record.readTimeAr}
          placeholderEn="6 min read"
          placeholderAr="6 دقائق للقراءة"
          mono
        />
      </div>

      {/* 3-Mode Bilingual Markdown & Live ArticleBodyRenderer IDE */}
      <div className="border border-white/10 bg-[#10171D]">
        <div className="px-4 py-3 border-b border-white/10 bg-[#0B1116] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 font-mono text-xs">
            {[
              { id: "split" as const, label: "EN ⇄ AR Split Editor", icon: Columns2 },
              { id: "preview-en" as const, label: "EN + Live Preview", icon: Eye },
              { id: "preview-ar" as const, label: "AR + Live Preview", icon: Eye },
            ].map((mBtn) => {
              const Icon = mBtn.icon;
              const active = ideMode === mBtn.id;
              return (
                <button
                  key={mBtn.id}
                  type="button"
                  onClick={() => setIdeMode(mBtn.id)}
                  className={`px-3 py-1.5 border inline-flex items-center gap-1.5 cursor-pointer ${
                    active
                      ? "bg-[#152129] border-[#DDA15E] text-[#E9B97E] font-bold"
                      : "bg-[#090D10] border-white/10 text-gray-400 hover:text-white"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{mBtn.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 font-mono text-[10.5px]">
            <button
              type="button"
              onClick={() => insertSnippet("en", "### Section Heading")}
              className="px-2.5 py-1 bg-[#090D10] border border-white/10 text-gray-300 hover:text-[#DDA15E] cursor-pointer"
            >
              + ### Heading
            </button>
            <button
              type="button"
              onClick={() =>
                insertSnippet(
                  "en",
                  "```dart\n// Clean Architecture snippet\n```"
                )
              }
              className="px-2.5 py-1 bg-[#090D10] border border-white/10 text-gray-300 hover:text-[#DDA15E] cursor-pointer"
            >
              + ```dart Code
            </button>
          </div>
        </div>

        {/* Always keep hidden/mounted textareas synced so form submission never drops either language */}
        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {/* Left Pane */}
          <div
            className={ideMode === "preview-ar" ? "hidden" : "p-4 space-y-2"}
            dir="ltr"
          >
            <div className="font-mono text-[10px] uppercase text-[#2A6F7D] font-bold">
              English Markdown Body (###, **bold**, 1. lists, ```lang) *
            </div>
            <textarea
              name="content"
              required
              rows={18}
              value={contentEn}
              onChange={(e) => setContentEn(e.target.value)}
              className="w-full p-3.5 bg-[#090D10] border border-white/12 focus:border-[#DDA15E] focus:outline-none font-mono text-xs leading-relaxed text-gray-100"
            />
          </div>

          {ideMode === "preview-en" && (
            <div className="p-6 bg-[#090D10]/80 max-h-[540px] overflow-y-auto">
              <div className="font-mono text-[10px] uppercase text-[#DDA15E] mb-4">
                LIVE ENGLISH RENDERER PREVIEW
              </div>
              <ArticleBodyRenderer content={contentEn} />
            </div>
          )}

          {/* Right Pane (Arabic Editor) */}
          <div
            className={ideMode === "preview-en" ? "hidden" : "p-4 space-y-2"}
            dir="rtl"
          >
            <div className="font-mono text-[10px] text-[#DDA15E] font-bold">
              المحتوى بالعربية (يدعم ###، **نص عريض**، القوائم، و ```dart)
            </div>
            <textarea
              name="contentAr"
              rows={18}
              value={contentAr}
              onChange={(e) => setContentAr(e.target.value)}
              className="w-full p-3.5 bg-[#090D10] border border-white/12 focus:border-[#DDA15E] focus:outline-none text-sm leading-[1.85] text-gray-100"
            />
          </div>

          {ideMode === "preview-ar" && (
            <div
              dir="rtl"
              className="p-6 bg-[#090D10]/80 max-h-[540px] overflow-y-auto"
            >
              <div className="font-mono text-[10px] text-[#DDA15E] mb-4">
                معاينة حية للمقال بالعربية
              </div>
              <ArticleBodyRenderer content={contentAr} />
            </div>
          )}
        </div>
      </div>

      {/* Spotlight Code Snippet & Tags */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 space-y-2">
          <label className="font-mono text-[11px] uppercase tracking-[0.14em] text-gray-300 inline-flex items-center gap-1.5">
            <Code className="w-3.5 h-3.5 text-[#DDA15E]" />
            <span>Featured Card Code Snippet (Shown on /blog Spotlight)</span>
          </label>
          <textarea
            name="codeSnippet"
            rows={7}
            defaultValue={record.codeSnippet}
            className="w-full p-3.5 bg-[#090D10] border border-white/15 focus:border-[#DDA15E] focus:outline-none font-mono text-xs text-gray-200"
          />
        </div>

        <div className="lg:col-span-5">
          <TechTokenInput
            label="Article Tags (BiDi-Safe)"
            name="tags"
            defaultTokens={record.tags}
            placeholder="Add tag (e.g. Flutter, SQLite FTS5, RAG)"
          />
        </div>
      </div>
    </form>
  );
}
