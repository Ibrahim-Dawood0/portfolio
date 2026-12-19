"use client";

import React, { useActionState, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Eye,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import type { ChallengeSolution } from "@/data/portfolioData";
import type {
  AdrChallenge,
  CaseMetric,
  StoryChapter,
} from "@/data/projectCaseStudies";
import type { AdminProjectRecord } from "@/lib/cms/types";
import { FolderProjectCard } from "@/features/home/sections/FolderProjectCard";
import {
  BilingualSplitField,
  MediaUploadField,
  StudioPageHeader,
  TechTokenInput,
} from "@/features/admin/ui/StudioPrimitives";
import {
  deleteProjectAction,
  saveProjectAndCaseStudyAction,
  type ProjectEditorActionState,
} from "./actions";

const INITIAL_EDITOR_STATE: ProjectEditorActionState = { status: "idle" };

interface ProjectEditorWorkbenchProps {
  record: AdminProjectRecord;
  isNew: boolean;
}

export function ProjectEditorWorkbench({
  record,
  isNew,
}: ProjectEditorWorkbenchProps) {
  const router = useRouter();
  const [state, formAction, isSaving] = useActionState(
    saveProjectAndCaseStudyAction,
    INITIAL_EDITOR_STATE
  );
  const [isDeleting, startDelete] = useTransition();
  const [activeTab, setActiveTab] = useState<"identity" | "stack" | "casestudy">(
    "identity"
  );
  const [showPreview, setShowPreview] = useState(false);

  const proj = record.project;
  const cs = record.caseStudy;

  const [challenges, setChallenges] = useState<ChallengeSolution[]>(
    proj.challenges.length > 0 ? proj.challenges : []
  );
  const [enableCaseStudy, setEnableCaseStudy] = useState<boolean>(Boolean(cs));
  const [metrics, setMetrics] = useState<CaseMetric[]>(cs?.metrics ?? []);
  const [chapters, setChapters] = useState<StoryChapter[]>(
    cs?.storyChapters ?? []
  );
  const [adrs, setAdrs] = useState<AdrChallenge[]>(cs?.adrChallenges ?? []);

  const handleDelete = () => {
    if (
      !window.confirm(
        `Permanently delete project "${proj.name}" from Supabase?`
      )
    ) {
      return;
    }
    startDelete(async () => {
      const res = await deleteProjectAction(record.id);
      if (res.ok) {
        router.push("/admin/projects");
        router.refresh();
      }
    });
  };

  return (
    <form action={formAction} className="space-y-7">
      <StudioPageHeader
        trackNumber="03"
        eyebrow={isNew ? "NEW CASE STUDY WORKBENCH" : `EDITING · ${record.id}`}
        title={isNew ? "Compose" : proj.name.split("—")[0].trim()}
        accent={isNew ? "Case Study." : "Workbench."}
        subtitle="Side-by-side EN/AR metadata, Supabase Storage assets, BiDi-locked stack tokens, and Two-Act Case Study chapters."
        actions={
          <>
            <Link
              href="/admin/projects"
              className="min-h-[42px] px-3.5 py-2 bg-[#10171D] border border-white/15 font-mono text-xs text-gray-300 hover:text-white inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#DDA15E]" />
              <span>Ledger</span>
            </Link>

            <button
              type="button"
              onClick={() => setShowPreview((p) => !p)}
              className="min-h-[42px] px-3.5 py-2 bg-[#10171D] border border-[#2A6F7D] font-mono text-xs text-[#8ECAE6] hover:text-white inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{showPreview ? "Hide Card Preview" : "Deck Preview"}</span>
            </button>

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

      {/* Action Status Feedback */}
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
          {state.savedId && (
            <a
              href={`/project/${state.savedId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#E9B97E] hover:underline"
            >
              <span>Inspect Live Route</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      )}

      {/* Live FolderProjectCard Preview Drawer */}
      {showPreview && (
        <div className="p-6 border border-[#DDA15E]/35 bg-[#0B1116] space-y-3">
          <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#DDA15E]">
            LIVE HOME FOLDER DECK PREVIEW
          </div>
          <FolderProjectCard
            project={proj}
            index={record.sortOrder}
            isAr={false}
            labels={{
              viewCaseStudy: "Explore Case Study",
              quickPreview: "Quick Spec",
              liveSite: "Live Site",
            }}
            onQuickView={() => {}}
          />
        </div>
      )}

      {/* Top Publication & Placement Bar */}
      <div className="p-5 border border-white/[0.08] bg-[#10171D]/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-end font-mono text-xs">
        <div className="lg:col-span-2 space-y-1.5">
          <label className="block text-[10.5px] uppercase text-[#98A8B3]">
            URL Slug ID (/project/[id]) *
          </label>
          <input
            type="text"
            name="id"
            required
            defaultValue={record.id}
            readOnly={!isNew && Boolean(record.id)}
            placeholder="e.g. noorak or fintech-pos"
            className="w-full h-10 px-3 bg-[#090D10] border border-white/15 focus:border-[#DDA15E] focus:outline-none text-white read-only:opacity-75"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-[10.5px] uppercase text-[#98A8B3]">
            Primary Category
          </label>
          <select
            name="category"
            defaultValue={proj.category}
            className="w-full h-10 px-3 bg-[#090D10] border border-white/15 focus:border-[#DDA15E] focus:outline-none text-white"
          >
            <option value="Mobile">Mobile</option>
            <option value="Desktop">Desktop</option>
            <option value="Other">Other (Web / AI)</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="block text-[10.5px] uppercase text-[#98A8B3]">
            /work Card Weight
          </label>
          <select
            name="layoutWeight"
            defaultValue={proj.layoutWeight ?? "card"}
            className="w-full h-10 px-3 bg-[#090D10] border border-white/15 focus:border-[#DDA15E] focus:outline-none text-white"
          >
            <option value="spotlight">Spotlight (Full 12-Col)</option>
            <option value="card">Studio Card (6-Col)</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="block text-[10.5px] uppercase text-[#98A8B3]">
            Deck Sort Order
          </label>
          <input
            type="number"
            name="sortOrder"
            defaultValue={record.sortOrder}
            className="w-full h-10 px-3 bg-[#090D10] border border-white/15 focus:border-[#DDA15E] focus:outline-none text-white tabular-nums"
          />
        </div>

        <div className="flex flex-col gap-2 pb-1">
          <label className="inline-flex items-center gap-2 cursor-pointer text-gray-200">
            <input
              type="checkbox"
              name="isPublished"
              defaultChecked={record.isPublished}
              className="accent-[#DDA15E]"
            />
            <span>Published Live</span>
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer text-[#E9B97E]">
            <input
              type="checkbox"
              name="isFeatured"
              defaultChecked={record.isFeatured}
              className="accent-[#DDA15E]"
            />
            <span>Featured on Home</span>
          </label>
        </div>
      </div>

      {/* Workbench Tab Switcher (Keeps all inputs mounted via hidden class so form submits every tab cleanly!) */}
      <div className="flex flex-wrap border-b border-white/10 font-mono text-xs">
        {[
          { id: "identity" as const, label: "01 · Identity, Media & Bilingual Copy" },
          { id: "stack" as const, label: "02 · Tech Stack, Features & Challenges" },
          { id: "casestudy" as const, label: "03 · Two-Act Story & ADR Deep-Dive" },
        ].map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3 border-b-2 transition-colors cursor-pointer ${
                active
                  ? "border-b-[#DDA15E] text-[#E9B97E] bg-[#10171D] font-bold"
                  : "border-b-transparent text-gray-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 01: IDENTITY, MEDIA & BILINGUAL NARRATIVE */}
      <div className={activeTab === "identity" ? "space-y-6" : "hidden"}>
        <div className="p-4 border border-white/[0.08] bg-[#10171D]/70 space-y-2">
          <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-gray-300">
            Target Platforms
          </span>
          <div className="flex flex-wrap gap-5 font-mono text-xs text-gray-200">
            {(["mobile", "desktop", "web"] as const).map((plat) => (
              <label
                key={plat}
                className="inline-flex items-center gap-2 cursor-pointer uppercase"
              >
                <input
                  type="checkbox"
                  name="platforms"
                  value={plat}
                  defaultChecked={(proj.platforms ?? ["mobile"]).includes(plat)}
                  className="accent-[#DDA15E]"
                />
                <span>{plat}</span>
              </label>
            ))}
          </div>
        </div>

        <BilingualSplitField
          label="Project Display Title"
          nameEn="name"
          nameAr="nameAr"
          defaultValueEn={proj.name}
          defaultValueAr={proj.nameAr ?? ""}
          requiredEn
          placeholderEn="Noorak — Offline-First Islamic Companion"
          placeholderAr="نُورَك — رفيقك الإسلامي اليومي بلا إنترنت"
        />

        <BilingualSplitField
          label="Hero Outcome Summary (2-Line Elevator Pitch)"
          nameEn="heroDescription"
          nameAr="heroDescriptionAr"
          defaultValueEn={proj.heroDescription}
          defaultValueAr={proj.heroDescriptionAr ?? ""}
          multiline
          rows={3}
          requiredEn
        />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
          <BilingualSplitField
            label="Timeline Label"
            nameEn="timeline"
            nameAr="timelineAr"
            defaultValueEn={proj.timeline ?? ""}
            defaultValueAr={proj.timelineAr ?? ""}
            placeholderEn="Nov 2026 – Present"
            placeholderAr="نوفمبر 2026 – الآن"
            mono
          />
          <BilingualSplitField
            label="Role Badge"
            nameEn="roleBadge"
            nameAr="roleBadgeAr"
            defaultValueEn={proj.roleBadge ?? ""}
            defaultValueAr={proj.roleBadgeAr ?? ""}
            placeholderEn="Creator & Lead Engineer"
            placeholderAr="المؤسس ومهندس المنظومة"
            mono
          />
          <BilingualSplitField
            label="Status Badge"
            nameEn="statusBadge"
            nameAr="statusBadgeAr"
            defaultValueEn={proj.statusBadge ?? ""}
            defaultValueAr={proj.statusBadgeAr ?? ""}
            placeholderEn="Production v1.1"
            placeholderAr="إنتاج فعلي v1.1"
            mono
          />
        </div>

        <BilingualSplitField
          label="Card Highlights (1 Bullet Per Line)"
          nameEn="highlights"
          nameAr="highlightsAr"
          defaultValueEn={(proj.highlights ?? []).join("\n")}
          defaultValueAr={(proj.highlightsAr ?? []).join("\n")}
          multiline
          rows={4}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <MediaUploadField
            label="Cover / Showcase Image (Supabase Storage or /assets/...)"
            name="imageUrl"
            defaultValue={proj.imageUrl ?? ""}
            bucket="portfolio-media"
            folder={`projects/${record.id || "general"}`}
          />

          <div className="p-4 bg-[#10171D]/80 border border-white/10 space-y-3 font-mono text-xs">
            <div className="space-y-1">
              <label className="block text-[10.5px] uppercase text-gray-300">
                GitHub Repository URL
              </label>
              <input
                type="text"
                name="githubUrl"
                defaultValue={proj.githubUrl}
                placeholder="https://github.com/Ibrahim-Nasser0/..."
                className="w-full h-10 px-3 bg-[#090D10] border border-white/15 focus:border-[#DDA15E] focus:outline-none text-white"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-[10.5px] uppercase text-gray-300">
                Live Deployment / Portal URL
              </label>
              <input
                type="text"
                name="liveUrl"
                defaultValue={proj.liveUrl ?? ""}
                placeholder="https://..."
                className="w-full h-10 px-3 bg-[#090D10] border border-white/15 focus:border-[#DDA15E] focus:outline-none text-white"
              />
            </div>

            <input
              type="hidden"
              name="mockupUrl"
              defaultValue={proj.mockupUrl ?? ""}
            />
            <input
              type="hidden"
              name="videoUrl"
              defaultValue={proj.videoUrl ?? ""}
            />
          </div>
        </div>
      </div>

      {/* TAB 02: TECH STACK, ARCHITECTURE FLOW & CHALLENGES */}
      <div className={activeTab === "stack" ? "space-y-6" : "hidden"}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <TechTokenInput
            label="Headline Skills Used (Shown on Folder Deck)"
            name="skillsUsed"
            defaultTokens={proj.skillsUsed}
          />
          <TechTokenInput
            label="Mobile / Client Stack"
            name="techMobile"
            defaultTokens={proj.techMobile}
          />
          <TechTokenInput
            label="Backend / Native Engine Stack"
            name="techBackend"
            defaultTokens={proj.techBackend}
          />
          <TechTokenInput
            label="Tooling, Testing & Infrastructure"
            name="techTools"
            defaultTokens={proj.techTools}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="space-y-1.5">
            <label className="block font-mono text-[11px] uppercase text-gray-300">
              Description Points (1 per line)
            </label>
            <textarea
              name="descriptionPoints"
              rows={5}
              defaultValue={proj.descriptionPoints.join("\n")}
              className="w-full p-3 bg-[#090D10] border border-white/15 focus:border-[#DDA15E] focus:outline-none text-xs text-white"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block font-mono text-[11px] uppercase text-gray-300">
              Key Product Features (1 per line)
            </label>
            <textarea
              name="features"
              rows={5}
              defaultValue={proj.features.join("\n")}
              className="w-full p-3 bg-[#090D10] border border-white/15 focus:border-[#DDA15E] focus:outline-none text-xs text-white"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block font-mono text-[11px] uppercase text-gray-300">
              Architecture Layer Flow (1 per line)
            </label>
            <textarea
              name="architectureFlow"
              rows={5}
              defaultValue={proj.architectureFlow.join("\n")}
              className="w-full p-3 bg-[#090D10] border border-white/15 focus:border-[#DDA15E] focus:outline-none font-mono text-xs text-white"
            />
          </div>
        </div>

        {/* Interactive Challenge -> Solution Pairs Builder */}
        <div className="border border-white/[0.08] bg-[#10171D]/75 p-5 space-y-4">
          <input
            type="hidden"
            name="challengesJson"
            value={JSON.stringify(challenges)}
          />
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white font-bold">
              ENGINEERING CHALLENGES & SOLUTIONS ({challenges.length})
            </span>
            <button
              type="button"
              onClick={() =>
                setChallenges((prev) => [
                  ...prev,
                  { challenge: "", solution: "" },
                ])
              }
              className="px-3 py-1 bg-[#090D10] border border-[#DDA15E]/45 font-mono text-xs text-[#E9B97E] inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>Add Pair</span>
            </button>
          </div>

          {challenges.map((ch, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3.5 bg-[#090D10] border border-white/10 items-start"
            >
              <div className="lg:col-span-5 space-y-1">
                <span className="font-mono text-[10px] text-amber-300 uppercase">
                  Challenge 0{idx + 1}
                </span>
                <textarea
                  rows={2}
                  value={ch.challenge}
                  onChange={(e) => {
                    const val = e.target.value;
                    setChallenges((prev) =>
                      prev.map((item, i) =>
                        i === idx ? { ...item, challenge: val } : item
                      )
                    );
                  }}
                  className="w-full p-2.5 bg-[#10171D] border border-white/10 text-xs text-white focus:border-[#DDA15E] focus:outline-none"
                />
              </div>
              <div className="lg:col-span-6 space-y-1">
                <span className="font-mono text-[10px] text-emerald-300 uppercase">
                  Architectural Solution
                </span>
                <textarea
                  rows={2}
                  value={ch.solution}
                  onChange={(e) => {
                    const val = e.target.value;
                    setChallenges((prev) =>
                      prev.map((item, i) =>
                        i === idx ? { ...item, solution: val } : item
                      )
                    );
                  }}
                  className="w-full p-2.5 bg-[#10171D] border border-white/10 text-xs text-white focus:border-[#DDA15E] focus:outline-none"
                />
              </div>
              <div className="lg:col-span-1 flex justify-end pt-5">
                <button
                  type="button"
                  onClick={() =>
                    setChallenges((prev) => prev.filter((_, i) => i !== idx))
                  }
                  className="p-2 text-gray-400 hover:text-red-300 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* TAB 03: TWO-ACT CASE STUDY & ADR DEEP-DIVE */}
      <div className={activeTab === "casestudy" ? "space-y-6" : "hidden"}>
        <div className="p-4 border border-[#DDA15E]/35 bg-[#10171D] flex items-center justify-between">
          <div>
            <div className="font-mono text-xs font-bold text-[#E9B97E]">
              ENABLE RICH TWO-ACT CASE STUDY (/project/{record.id || "slug"})
            </div>
            <p className="text-xs text-gray-400 mt-0.5">
              Powers Act 0 KPI Strip, Act 1 Story Stepper Chapters, and Act 2
              ADR Architecture Decisions.
            </p>
          </div>
          <input
            type="checkbox"
            name="enableCaseStudy"
            checked={enableCaseStudy}
            onChange={(e) => setEnableCaseStudy(e.target.checked)}
            className="w-4 h-4 accent-[#DDA15E]"
          />
        </div>

        <input
          type="hidden"
          name="caseMetricsJson"
          value={JSON.stringify(metrics)}
        />
        <input
          type="hidden"
          name="caseChaptersJson"
          value={JSON.stringify(chapters)}
        />
        <input type="hidden" name="caseAdrJson" value={JSON.stringify(adrs)} />

        <BilingualSplitField
          label="Case Study Top Eyebrow"
          nameEn="caseEyebrow"
          nameAr="caseEyebrowAr"
          defaultValueEn={cs?.eyebrow ?? ""}
          defaultValueAr={cs?.eyebrowAr ?? ""}
          mono
        />

        <div className="space-y-1.5">
          <label className="block font-mono text-[11px] uppercase text-gray-300">
            Clean Architecture Directory Tree (ASCII / Mono)
          </label>
          <textarea
            name="caseArchTree"
            rows={5}
            defaultValue={cs?.architectureTree ?? ""}
            className="w-full p-3.5 bg-[#090D10] border border-white/15 focus:border-[#DDA15E] focus:outline-none font-mono text-xs text-gray-200"
          />
        </div>

        {/* KPI Metrics Builder */}
        <div className="border border-white/[0.08] bg-[#10171D]/75 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase text-white font-bold">
              HERO KPI METRICS ({metrics.length})
            </span>
            <button
              type="button"
              onClick={() =>
                setMetrics((prev) => [
                  ...prev,
                  {
                    value: "99.9%",
                    label: "Metric Label",
                    labelAr: "عنوان المؤشر",
                    sub: "Detail",
                    subAr: "تفاصيل",
                  },
                ])
              }
              className="px-3 py-1 bg-[#090D10] border border-[#DDA15E]/45 font-mono text-xs text-[#E9B97E] inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>Add Metric</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {metrics.map((mItem, idx) => (
              <div
                key={idx}
                className="p-3.5 bg-[#090D10] border border-white/10 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={mItem.value}
                    onChange={(e) => {
                      const v = e.target.value;
                      setMetrics((p) =>
                        p.map((it, i) => (i === idx ? { ...it, value: v } : it))
                      );
                    }}
                    placeholder="Value (e.g. 60 FPS)"
                    className="h-8 px-2.5 bg-[#10171D] border border-white/15 font-mono text-xs font-bold text-[#DDA15E]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setMetrics((p) => p.filter((_, i) => i !== idx))
                    }
                    className="text-gray-400 hover:text-red-300 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={mItem.label}
                    onChange={(e) => {
                      const v = e.target.value;
                      setMetrics((p) =>
                        p.map((it, i) => (i === idx ? { ...it, label: v } : it))
                      );
                    }}
                    placeholder="Label EN"
                    className="h-8 px-2 bg-[#10171D] border border-white/10 text-xs text-white"
                  />
                  <input
                    type="text"
                    dir="rtl"
                    value={mItem.labelAr}
                    onChange={(e) => {
                      const v = e.target.value;
                      setMetrics((p) =>
                        p.map((it, i) =>
                          i === idx ? { ...it, labelAr: v } : it
                        )
                      );
                    }}
                    placeholder="العنوان بالعربية"
                    className="h-8 px-2 bg-[#10171D] border border-white/10 text-xs text-white"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Story Chapters Builder */}
        <div className="border border-white/[0.08] bg-[#10171D]/75 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase text-white font-bold">
              STORY STEPPER CHAPTERS ({chapters.length})
            </span>
            <button
              type="button"
              onClick={() =>
                setChapters((prev) => [
                  ...prev,
                  {
                    step: `0${prev.length + 1}`,
                    id: `chapter-${prev.length + 1}`,
                    tag: "PRODUCT CHAPTER",
                    tagAr: "فصل المنتج",
                    title: "Chapter Headline",
                    titleAr: "عنوان الفصل",
                    summary: "Clear product outcome before technical jargon.",
                    summaryAr: "ملخص واضح لقيمة المنتج قبل التفاصيل التقنية.",
                    points: [],
                  },
                ])
              }
              className="px-3 py-1 bg-[#090D10] border border-[#DDA15E]/45 font-mono text-xs text-[#E9B97E] inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>Add Story Chapter</span>
            </button>
          </div>

          {chapters.map((ch, idx) => (
            <div
              key={ch.id || idx}
              className="p-4 bg-[#090D10] border border-white/10 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#DDA15E] font-bold">
                  CHAPTER {ch.step}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setChapters((p) => p.filter((_, i) => i !== idx))
                  }
                  className="text-gray-400 hover:text-red-300 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={ch.title}
                  onChange={(e) => {
                    const v = e.target.value;
                    setChapters((p) =>
                      p.map((it, i) => (i === idx ? { ...it, title: v } : it))
                    );
                  }}
                  placeholder="Chapter Title (EN)"
                  className="h-9 px-3 bg-[#10171D] border border-white/10 text-xs text-white"
                />
                <input
                  type="text"
                  dir="rtl"
                  value={ch.titleAr}
                  onChange={(e) => {
                    const v = e.target.value;
                    setChapters((p) =>
                      p.map((it, i) => (i === idx ? { ...it, titleAr: v } : it))
                    );
                  }}
                  placeholder="عنوان الفصل (AR)"
                  className="h-9 px-3 bg-[#10171D] border border-white/10 text-xs text-white"
                />
                <textarea
                  rows={2}
                  value={ch.summary}
                  onChange={(e) => {
                    const v = e.target.value;
                    setChapters((p) =>
                      p.map((it, i) => (i === idx ? { ...it, summary: v } : it))
                    );
                  }}
                  placeholder="Chapter Summary Narrative (EN)"
                  className="p-2.5 bg-[#10171D] border border-white/10 text-xs text-white"
                />
                <textarea
                  rows={2}
                  dir="rtl"
                  value={ch.summaryAr}
                  onChange={(e) => {
                    const v = e.target.value;
                    setChapters((p) =>
                      p.map((it, i) =>
                        i === idx ? { ...it, summaryAr: v } : it
                      )
                    );
                  }}
                  placeholder="ملخص الفصل (AR)"
                  className="p-2.5 bg-[#10171D] border border-white/10 text-xs text-white"
                />
              </div>
            </div>
          ))}
        </div>

        {/* ADR Challenges Builder */}
        <div className="border border-white/[0.08] bg-[#10171D]/75 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase text-white font-bold">
              ARCHITECTURAL DECISION RECORDS — ADR ({adrs.length})
            </span>
            <button
              type="button"
              onClick={() =>
                setAdrs((prev) => [
                  ...prev,
                  {
                    num: `ADR-0${prev.length + 1}`,
                    title: "Decision Title",
                    titleAr: "عنوان القرار المعماري",
                    problem: "Bottleneck / constraint",
                    problemAr: "المشكلة الهندسية",
                    decision: "Chosen engineering architecture",
                    decisionAr: "الحل المعماري المختار",
                    impact: "Measurable production payoff",
                    impactAr: "الأثر الإنتاجي الفعلي",
                  },
                ])
              }
              className="px-3 py-1 bg-[#090D10] border border-[#DDA15E]/45 font-mono text-xs text-[#E9B97E] inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>Add ADR</span>
            </button>
          </div>

          {adrs.map((adr, idx) => (
            <div
              key={idx}
              className="p-4 bg-[#090D10] border border-white/10 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#DDA15E] font-bold">
                  {adr.num}
                </span>
                <button
                  type="button"
                  onClick={() => setAdrs((p) => p.filter((_, i) => i !== idx))}
                  className="text-gray-400 hover:text-red-300 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
                <input
                  type="text"
                  value={adr.title}
                  onChange={(e) => {
                    const v = e.target.value;
                    setAdrs((p) =>
                      p.map((it, i) => (i === idx ? { ...it, title: v } : it))
                    );
                  }}
                  placeholder="ADR Title EN"
                  className="h-9 px-3 bg-[#10171D] border border-white/10 text-xs text-white"
                />
                <input
                  type="text"
                  dir="rtl"
                  value={adr.titleAr}
                  onChange={(e) => {
                    const v = e.target.value;
                    setAdrs((p) =>
                      p.map((it, i) => (i === idx ? { ...it, titleAr: v } : it))
                    );
                  }}
                  placeholder="عنوان القرار AR"
                  className="h-9 px-3 bg-[#10171D] border border-white/10 text-xs text-white"
                />
                <textarea
                  rows={2}
                  value={adr.decision}
                  onChange={(e) => {
                    const v = e.target.value;
                    setAdrs((p) =>
                      p.map((it, i) =>
                        i === idx ? { ...it, decision: v } : it
                      )
                    );
                  }}
                  placeholder="Decision EN"
                  className="p-2.5 bg-[#10171D] border border-white/10 text-xs text-white"
                />
                <textarea
                  rows={2}
                  dir="rtl"
                  value={adr.decisionAr}
                  onChange={(e) => {
                    const v = e.target.value;
                    setAdrs((p) =>
                      p.map((it, i) =>
                        i === idx ? { ...it, decisionAr: v } : it
                      )
                    );
                  }}
                  placeholder="القرار المعماري AR"
                  className="p-2.5 bg-[#10171D] border border-white/10 text-xs text-white"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
