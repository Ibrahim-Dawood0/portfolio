"use server";

import { revalidatePath } from "next/cache";
import {
  certifications as staticCertifications,
  experiences as staticExperiences,
  projects as staticProjects,
  skillCategories as staticSkillCategories,
} from "@/data/portfolioData";
import { articles as staticArticles } from "@/data/insightsData";
import { projectCaseStudies as staticCaseStudies } from "@/data/projectCaseStudies";
import { requireAdminOwner } from "@/lib/supabase/auth-guard";
import {
  getStaticEnrichedRecommendations,
  getStaticProfileFallback,
} from "@/lib/cms/repository";
import { revalidateEntirePortfolioCache } from "@/lib/cms/revalidation";
import {
  getAdminArticlesList,
  getAdminLeads,
  getAdminProjectsList,
  getAdminVaultState,
} from "@/lib/cms/admin-queries";

export interface SeedResult {
  ok: boolean;
  message: string;
  counts?: {
    projects: number;
    caseStudies: number;
    articles: number;
    careerEntries: number;
  };
}

export async function seedStaticPortfolioToSupabaseAction(): Promise<SeedResult> {
  const { supabase } = await requireAdminOwner();

  const staticProfile = getStaticProfileFallback();
  const enrichedReviews = getStaticEnrichedRecommendations();

  // 1. Seed singleton profile_settings
  const { error: profErr } = await supabase.from("profile_settings").upsert(
    {
      id: 1,
      personal_info: staticProfile.personalInfo,
      is_available: true,
      availability_text_en: staticProfile.availabilityTextEn,
      availability_text_ar: staticProfile.availabilityTextAr,
      cv_url: staticProfile.cvUrl,
    },
    { onConflict: "id" }
  );

  if (profErr) {
    return {
      ok: false,
      message: `Failed to seed profile_settings: ${profErr.message}. Ensure 001_admin_cms_schema.sql has been executed in Supabase SQL Editor.`,
    };
  }

  // 2. Seed projects
  const projectRows = staticProjects.map((proj, idx) => ({
    id: proj.id,
    sort_order: idx,
    is_featured: Boolean(proj.isFeatured),
    is_published: true,
    category: proj.category,
    layout_weight: proj.layoutWeight ?? "card",
    platforms: proj.platforms ?? ["mobile"],
    payload: proj,
  }));

  const { error: projErr } = await supabase
    .from("projects")
    .upsert(projectRows, { onConflict: "id" });

  if (projErr) {
    return {
      ok: false,
      message: `Failed to seed projects: ${projErr.message}`,
    };
  }

  // 3. Seed deep-dive project_case_studies
  const caseRows = Object.entries(staticCaseStudies).map(([projectId, cs]) => ({
    project_id: projectId,
    is_published: true,
    payload: cs,
  }));

  if (caseRows.length > 0) {
    const { error: csErr } = await supabase
      .from("project_case_studies")
      .upsert(caseRows, { onConflict: "project_id" });

    if (csErr) {
      return {
        ok: false,
        message: `Failed to seed case studies: ${csErr.message}`,
      };
    }
  }

  // 4. Seed articles
  const articleRows = staticArticles.map((art, idx) => ({
    id: art.id,
    slug: art.slug,
    category: art.category,
    sort_order: idx,
    is_published: true,
    title_en: art.title,
    title_ar: art.titleAr,
    excerpt_en: art.excerpt,
    excerpt_ar: art.excerptAr,
    content_en: art.content,
    content_ar: art.contentAr,
    code_snippet: art.codeSnippet,
    tags: art.tags,
    date_en: art.date,
    date_ar: art.dateAr,
    read_time_en: art.readTime,
    read_time_ar: art.readTimeAr,
  }));

  const { error: artErr } = await supabase
    .from("articles")
    .upsert(articleRows, { onConflict: "id" });

  if (artErr) {
    return {
      ok: false,
      message: `Failed to seed articles: ${artErr.message}`,
    };
  }

  // 5. Seed career_entries (experiences, skill categories, certificates, recommendations)
  const careerRows = [
    ...staticExperiences.map((exp, idx) => ({
      id: `exp-${idx + 1}`,
      kind: "experience" as const,
      sort_order: idx,
      is_published: true,
      payload: exp,
    })),
    ...staticSkillCategories.map((cat, idx) => ({
      id: `skill-cat-${idx + 1}`,
      kind: "skill_category" as const,
      sort_order: idx,
      is_published: true,
      payload: cat,
    })),
    ...staticCertifications.map((cert, idx) => ({
      id: cert.id,
      kind: "certificate" as const,
      sort_order: idx,
      is_published: true,
      payload: cert,
    })),
    ...enrichedReviews.map((rec, idx) => ({
      id: rec.id,
      kind: "recommendation" as const,
      sort_order: idx,
      is_published: true,
      payload: rec,
    })),
  ];

  const { error: careerErr } = await supabase
    .from("career_entries")
    .upsert(careerRows, { onConflict: "id" });

  if (careerErr) {
    return {
      ok: false,
      message: `Failed to seed career_entries: ${careerErr.message}`,
    };
  }

  revalidateEntirePortfolioCache();
  revalidatePath("/admin");
  revalidatePath("/admin/settings");

  return {
    ok: true,
    message: "All static portfolio records idempotently seeded into Supabase!",
    counts: {
      projects: projectRows.length,
      caseStudies: caseRows.length,
      articles: articleRows.length,
      careerEntries: careerRows.length,
    },
  };
}

export async function exportCmsSnapshotJsonAction(): Promise<{
  ok: boolean;
  json?: string;
  error?: string;
}> {
  const { supabase, email } = await requireAdminOwner();

  const [projects, articles, vault, leads] = await Promise.all([
    getAdminProjectsList(supabase),
    getAdminArticlesList(supabase),
    getAdminVaultState(supabase),
    getAdminLeads(supabase),
  ]);

  const snapshot = {
    exportedAt: new Date().toISOString(),
    exportedBy: email,
    profile: vault.profile,
    projects: projects.records,
    articles: articles.records,
    experiences: vault.experiences,
    skillCategories: vault.skillCategories,
    certifications: vault.certifications,
    recommendations: vault.recommendations,
    leads: leads.leads,
  };

  return {
    ok: true,
    json: JSON.stringify(snapshot, null, 2),
  };
}
