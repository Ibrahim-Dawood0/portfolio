"use server";

import { revalidatePath } from "next/cache";
import type {
  ChallengeSolution,
  PlatformDiscipline,
  ProjectLayoutWeight,
  ProjectModel,
} from "@/data/portfolioData";
import {
  projectCaseStudies as staticCaseStudies,
  type AdrChallenge,
  type CaseMetric,
  type ProjectCaseStudy,
  type StoryChapter,
} from "@/data/projectCaseStudies";
import { requireAdminOwner } from "@/lib/supabase/auth-guard";
import { revalidateProjectsCache } from "@/lib/cms/revalidation";

export interface ProjectEditorActionState {
  status: "idle" | "saved" | "error";
  message?: string;
  savedId?: string;
}

function parseLines(raw: FormDataEntryValue | null): string[] {
  return String(raw ?? "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function parseJsonArray<T>(raw: FormDataEntryValue | null, fallback: T[] = []): T[] {
  const str = String(raw ?? "").trim();
  if (!str) return fallback;
  try {
    const parsed = JSON.parse(str);
    return Array.isArray(parsed) ? (parsed as T[]) : fallback;
  } catch {
    return fallback;
  }
}

export async function saveProjectAndCaseStudyAction(
  _prev: ProjectEditorActionState,
  formData: FormData
): Promise<ProjectEditorActionState> {
  const { supabase } = await requireAdminOwner();

  const rawId = String(formData.get("id") ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");

  const name = String(formData.get("name") ?? "").trim();
  const heroDescription = String(formData.get("heroDescription") ?? "").trim();

  if (!rawId || !name || !heroDescription) {
    return {
      status: "error",
      message: "Project slug ID, English Title, and English Summary are required.",
    };
  }

  const categoryRaw = String(formData.get("category") ?? "Mobile");
  const category: ProjectModel["category"] =
    categoryRaw === "Desktop" || categoryRaw === "Other"
      ? categoryRaw
      : "Mobile";

  const weightRaw = String(formData.get("layoutWeight") ?? "card");
  const layoutWeight: ProjectLayoutWeight =
    weightRaw === "spotlight" ? "spotlight" : "card";

  const selectedPlatforms = formData
    .getAll("platforms")
    .map((p) => String(p))
    .filter((p): p is PlatformDiscipline =>
      p === "mobile" || p === "desktop" || p === "web"
    );
  const platforms: PlatformDiscipline[] =
    selectedPlatforms.length > 0 ? selectedPlatforms : ["mobile"];

  const isFeatured = formData.get("isFeatured") === "on";
  const isPublished = formData.get("isPublished") === "on";
  const sortOrder = Number(formData.get("sortOrder") ?? 0) || 0;

  const projectPayload: ProjectModel = {
    id: rawId,
    name,
    nameAr: String(formData.get("nameAr") ?? "").trim() || undefined,
    category,
    platforms,
    layoutWeight,
    timeline: String(formData.get("timeline") ?? "").trim() || undefined,
    timelineAr: String(formData.get("timelineAr") ?? "").trim() || undefined,
    isFeatured,
    roleBadge: String(formData.get("roleBadge") ?? "").trim() || undefined,
    roleBadgeAr: String(formData.get("roleBadgeAr") ?? "").trim() || undefined,
    statusBadge: String(formData.get("statusBadge") ?? "").trim() || undefined,
    statusBadgeAr:
      String(formData.get("statusBadgeAr") ?? "").trim() || undefined,
    highlights: parseLines(formData.get("highlights")),
    highlightsAr: parseLines(formData.get("highlightsAr")),
    heroDescription,
    heroDescriptionAr:
      String(formData.get("heroDescriptionAr") ?? "").trim() || undefined,
    githubUrl: String(formData.get("githubUrl") ?? "").trim(),
    liveUrl: String(formData.get("liveUrl") ?? "").trim() || undefined,
    imageUrl: String(formData.get("imageUrl") ?? "").trim() || undefined,
    mockupUrl: String(formData.get("mockupUrl") ?? "").trim() || undefined,
    videoUrl: String(formData.get("videoUrl") ?? "").trim() || undefined,
    skillsUsed: parseJsonArray<string>(formData.get("skillsUsed")),
    descriptionPoints: parseLines(formData.get("descriptionPoints")),
    features: parseLines(formData.get("features")),
    techMobile: parseJsonArray<string>(formData.get("techMobile")),
    techBackend: parseJsonArray<string>(formData.get("techBackend")),
    techTools: parseJsonArray<string>(formData.get("techTools")),
    architectureFlow: parseLines(formData.get("architectureFlow")),
    challenges: parseJsonArray<ChallengeSolution>(
      formData.get("challengesJson")
    ),
  };

  const { error: projErr } = await supabase.from("projects").upsert(
    {
      id: rawId,
      sort_order: sortOrder,
      is_featured: isFeatured,
      is_published: isPublished,
      category,
      layout_weight: layoutWeight,
      platforms,
      payload: projectPayload,
    },
    { onConflict: "id" }
  );

  if (projErr) {
    return {
      status: "error",
      message: projErr.message,
    };
  }

  // Optional Rich Case Study Upsert
  const enableCaseStudy = formData.get("enableCaseStudy") === "on";
  if (enableCaseStudy) {
    const { data: existingCsRow } = await supabase
      .from("project_case_studies")
      .select("payload")
      .eq("project_id", rawId)
      .maybeSingle();

    const baseCs: Partial<ProjectCaseStudy> =
      (existingCsRow?.payload as Partial<ProjectCaseStudy> | undefined) ??
      staticCaseStudies[rawId] ??
      {};

    const metrics = parseJsonArray<CaseMetric>(
      formData.get("caseMetricsJson"),
      baseCs.metrics ?? []
    );
    const storyChapters = parseJsonArray<StoryChapter>(
      formData.get("caseChaptersJson"),
      baseCs.storyChapters ?? []
    );
    const adrChallenges = parseJsonArray<AdrChallenge>(
      formData.get("caseAdrJson"),
      baseCs.adrChallenges ?? []
    );

    const casePayload: ProjectCaseStudy = {
      projectId: rawId,
      eyebrow:
        String(formData.get("caseEyebrow") ?? "").trim() ||
        baseCs.eyebrow ||
        "PRODUCTION CASE STUDY",
      eyebrowAr:
        String(formData.get("caseEyebrowAr") ?? "").trim() ||
        baseCs.eyebrowAr ||
        "دراسة حالة إنتاجية",
      verse: baseCs.verse,
      verseRef: baseCs.verseRef,
      waqfNote: baseCs.waqfNote,
      metrics,
      storyChapters,
      nativeEngines: baseCs.nativeEngines ?? [],
      architectureTree:
        String(formData.get("caseArchTree") ?? "").trim() ||
        baseCs.architectureTree ||
        "",
      architecturePillars: baseCs.architecturePillars ?? [],
      webEndpoints: baseCs.webEndpoints ?? [],
      webRoutesSummary: baseCs.webRoutesSummary ?? [],
      qaHighlights: baseCs.qaHighlights ?? [],
      privacyFacts: baseCs.privacyFacts ?? [],
      credits: baseCs.credits ?? [],
      adrChallenges,
    };

    const { error: csErr } = await supabase.from("project_case_studies").upsert(
      {
        project_id: rawId,
        is_published: isPublished,
        payload: casePayload,
      },
      { onConflict: "project_id" }
    );

    if (csErr) {
      return {
        status: "error",
        message: `Project saved, but Case Study failed: ${csErr.message}`,
      };
    }
  }

  revalidateProjectsCache(rawId);
  revalidatePath("/admin/projects");
  revalidatePath(`/admin/projects/${rawId}`);

  return {
    status: "saved",
    savedId: rawId,
    message: "Project & Case Study saved and live cache revalidated.",
  };
}

export async function toggleProjectFlagAction(
  projectId: string,
  field: "is_published" | "is_featured",
  value: boolean
): Promise<{ ok: boolean; error?: string }> {
  const { supabase } = await requireAdminOwner();

  const { data: row, error: fetchErr } = await supabase
    .from("projects")
    .select("payload")
    .eq("id", projectId)
    .maybeSingle();

  if (fetchErr || !row) {
    return {
      ok: false,
      error:
        fetchErr?.message ??
        "Project is not seeded in Supabase yet. Run 1-Click Seed in Sync & Security first.",
    };
  }

  const nextPayload =
    field === "is_featured"
      ? { ...(row.payload as Record<string, unknown>), isFeatured: value }
      : row.payload;

  const { error } = await supabase
    .from("projects")
    .update({ [field]: value, payload: nextPayload })
    .eq("id", projectId);

  if (error) return { ok: false, error: error.message };

  if (field === "is_published") {
    await supabase
      .from("project_case_studies")
      .update({ is_published: value })
      .eq("project_id", projectId);
  }

  revalidateProjectsCache(projectId);
  revalidatePath("/admin/projects");
  return { ok: true };
}

export async function reorderProjectAction(
  projectId: string,
  direction: "up" | "down"
): Promise<{ ok: boolean; error?: string }> {
  const { supabase } = await requireAdminOwner();

  const { data, error } = await supabase
    .from("projects")
    .select("id, sort_order")
    .order("sort_order", { ascending: true });

  if (error || !data || data.length < 2) {
    return {
      ok: false,
      error:
        error?.message ??
        "Seed projects to Supabase first before reordering.",
    };
  }

  const idx = data.findIndex((r) => r.id === projectId);
  if (idx === -1) return { ok: false, error: "Project not found." };

  const swapIdx = direction === "up" ? idx - 1 : idx + 1;
  if (swapIdx < 0 || swapIdx >= data.length) return { ok: true };

  const reordered = [...data];
  const temp = reordered[idx];
  reordered[idx] = reordered[swapIdx];
  reordered[swapIdx] = temp;

  await Promise.all(
    reordered.map((item, order) =>
      supabase.from("projects").update({ sort_order: order }).eq("id", item.id)
    )
  );

  revalidateProjectsCache(projectId);
  revalidatePath("/admin/projects");
  return { ok: true };
}

export async function deleteProjectAction(
  projectId: string
): Promise<{ ok: boolean; error?: string }> {
  const { supabase } = await requireAdminOwner();
  const { error } = await supabase
    .from("projects")
    .delete()
    .eq("id", projectId);

  if (error) return { ok: false, error: error.message };

  revalidateProjectsCache(projectId);
  revalidatePath("/admin/projects");
  return { ok: true };
}
