import { unstable_cache } from "next/cache";
import {
  certifications as staticCertifications,
  experiences as staticExperiences,
  personalInfo as staticPersonalInfo,
  projects as staticProjects,
  recommendations as staticRecommendations,
  skillCategories as staticSkillCategories,
  type CertificateModel,
  type ExperienceItem,
  type ProjectModel,
  type RecommendationModel,
  type SkillCategoryModel,
} from "@/data/portfolioData";
import {
  ARTICLE_TRACKS,
  articles as staticArticles,
  type ArticleCategory,
  type ArticleModel,
} from "@/data/insightsData";
import {
  projectCaseStudies as staticCaseStudies,
  type ProjectCaseStudy,
} from "@/data/projectCaseStudies";
import { en } from "@/i18n/locales/en";
import { ar } from "@/i18n/locales/ar";
import { getSupabasePublicClient } from "@/lib/supabase/public";
import {
  CMS_CACHE_TAGS,
  type CareerVaultBundle,
  type CmsPortfolioSnapshot,
  type PersonalInfoRecord,
  type ProfileSettingsBundle,
} from "./types";

function safeCached<TArgs extends unknown[], TResult>(
  fn: (...args: TArgs) => Promise<TResult>,
  keyParts: string[],
  tags: string[],
  revalidate = 3600
): (...args: TArgs) => Promise<TResult> {
  const cached = unstable_cache(fn, keyParts, { tags, revalidate });
  return async (...args: TArgs) => {
    try {
      return await cached(...args);
    } catch {
      return await fn(...args);
    }
  };
}

export function getStaticEnrichedRecommendations(): RecommendationModel[] {
  return staticRecommendations.map((rec) => {
    const enItem =
      en.testimonials.items[rec.id as keyof typeof en.testimonials.items];
    const arItem =
      ar.testimonials.items[rec.id as keyof typeof ar.testimonials.items];
    return {
      ...rec,
      pullQuote: rec.pullQuote ?? enItem?.pullQuote,
      pullQuoteAr: rec.pullQuoteAr ?? arItem?.pullQuote,
      text: rec.text ?? enItem?.text,
      textAr: rec.textAr ?? arItem?.text,
      highlights: rec.highlights ?? (enItem?.highlights ? [...enItem.highlights] : undefined),
      highlightsAr:
        rec.highlightsAr ?? (arItem?.highlights ? [...arItem.highlights] : undefined),
      dossierMetric: rec.dossierMetric ?? enItem?.dossierMetric,
      dossierMetricLabel: rec.dossierMetricLabel ?? enItem?.dossierMetricLabel,
      dossierMetricLabelAr:
        rec.dossierMetricLabelAr ?? arItem?.dossierMetricLabel,
      relationship: rec.relationship ?? enItem?.relationship,
      relationshipAr: rec.relationshipAr ?? arItem?.relationship,
      headline: rec.headline ?? enItem?.headline,
      headlineAr: rec.headlineAr ?? arItem?.headline,
    };
  });
}

export function getStaticProfileFallback(): ProfileSettingsBundle {
  return {
    personalInfo: { ...staticPersonalInfo },
    isAvailable: true,
    availabilityTextEn: en.hero.statusBadge,
    availabilityTextAr: ar.hero.statusBadge,
    cvUrl: staticPersonalInfo.cvUrl,
    source: "static",
  };
}

export function getStaticCareerFallback(): CareerVaultBundle {
  return {
    experiences: staticExperiences,
    skillCategories: staticSkillCategories,
    certifications: staticCertifications,
    recommendations: getStaticEnrichedRecommendations(),
    source: "static",
  };
}

async function fetchProfileSettingsUncached(): Promise<ProfileSettingsBundle> {
  const client = getSupabasePublicClient();
  if (!client) return getStaticProfileFallback();

  try {
    const { data, error } = await client
      .from("profile_settings")
      .select("*")
      .eq("id", 1)
      .maybeSingle();

    if (error || !data) return getStaticProfileFallback();

    const rawInfo =
      typeof data.personal_info === "object" && data.personal_info !== null
        ? (data.personal_info as Partial<PersonalInfoRecord>)
        : {};

    const cvUrl =
      typeof data.cv_url === "string" && data.cv_url.trim().length > 0
        ? data.cv_url.trim()
        : staticPersonalInfo.cvUrl;

    return {
      personalInfo: {
        ...staticPersonalInfo,
        ...rawInfo,
        cvUrl,
      },
      isAvailable:
        typeof data.is_available === "boolean" ? data.is_available : true,
      availabilityTextEn:
        typeof data.availability_text_en === "string" &&
        data.availability_text_en.trim()
          ? data.availability_text_en
          : en.hero.statusBadge,
      availabilityTextAr:
        typeof data.availability_text_ar === "string" &&
        data.availability_text_ar.trim()
          ? data.availability_text_ar
          : ar.hero.statusBadge,
      cvUrl,
      updatedAt: data.updated_at ?? undefined,
      source: "supabase",
    };
  } catch {
    return getStaticProfileFallback();
  }
}

async function fetchPublishedProjectsUncached(): Promise<ProjectModel[]> {
  const client = getSupabasePublicClient();
  if (!client) return staticProjects;

  try {
    const { data, error } = await client
      .from("projects")
      .select("id, sort_order, is_featured, is_published, category, layout_weight, platforms, payload")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return staticProjects;
    }

    return data.map((row) => {
      const payload = (row.payload ?? {}) as Partial<ProjectModel>;
      const fallback = staticProjects.find((p) => p.id === row.id);
      return {
        id: row.id,
        name: payload.name ?? fallback?.name ?? row.id,
        nameAr: payload.nameAr ?? fallback?.nameAr,
        category:
          (row.category as ProjectModel["category"]) ??
          payload.category ??
          fallback?.category ??
          "Mobile",
        platforms:
          (Array.isArray(row.platforms)
            ? (row.platforms as ProjectModel["platforms"])
            : payload.platforms) ??
          fallback?.platforms ??
          ["mobile"],
        layoutWeight:
          (row.layout_weight as ProjectModel["layoutWeight"]) ??
          payload.layoutWeight ??
          fallback?.layoutWeight ??
          "card",
        timeline: payload.timeline ?? fallback?.timeline,
        timelineAr: payload.timelineAr ?? fallback?.timelineAr,
        isFeatured:
          typeof row.is_featured === "boolean"
            ? row.is_featured
            : Boolean(payload.isFeatured ?? fallback?.isFeatured),
        roleBadge: payload.roleBadge ?? fallback?.roleBadge,
        roleBadgeAr: payload.roleBadgeAr ?? fallback?.roleBadgeAr,
        statusBadge: payload.statusBadge ?? fallback?.statusBadge,
        statusBadgeAr: payload.statusBadgeAr ?? fallback?.statusBadgeAr,
        highlights: payload.highlights ?? fallback?.highlights ?? [],
        highlightsAr: payload.highlightsAr ?? fallback?.highlightsAr ?? [],
        heroDescription:
          payload.heroDescription ?? fallback?.heroDescription ?? "",
        heroDescriptionAr:
          payload.heroDescriptionAr ?? fallback?.heroDescriptionAr,
        githubUrl: payload.githubUrl ?? fallback?.githubUrl ?? "",
        liveUrl: payload.liveUrl ?? fallback?.liveUrl,
        imageUrl: payload.imageUrl ?? fallback?.imageUrl,
        mockupUrl: payload.mockupUrl ?? fallback?.mockupUrl,
        videoUrl: payload.videoUrl ?? fallback?.videoUrl,
        skillsUsed: payload.skillsUsed ?? fallback?.skillsUsed ?? [],
        descriptionPoints:
          payload.descriptionPoints ?? fallback?.descriptionPoints ?? [],
        features: payload.features ?? fallback?.features ?? [],
        techMobile: payload.techMobile ?? fallback?.techMobile ?? [],
        techBackend: payload.techBackend ?? fallback?.techBackend ?? [],
        techTools: payload.techTools ?? fallback?.techTools ?? [],
        architectureFlow:
          payload.architectureFlow ?? fallback?.architectureFlow ?? [],
        challenges: payload.challenges ?? fallback?.challenges ?? [],
      } satisfies ProjectModel;
    });
  } catch {
    return staticProjects;
  }
}

async function fetchPublishedCaseStudiesUncached(): Promise<
  Record<string, ProjectCaseStudy>
> {
  const client = getSupabasePublicClient();
  if (!client) return staticCaseStudies;

  try {
    const { data, error } = await client
      .from("project_case_studies")
      .select("project_id, payload")
      .eq("is_published", true);

    if (error || !data || data.length === 0) {
      return staticCaseStudies;
    }

    const merged: Record<string, ProjectCaseStudy> = { ...staticCaseStudies };
    for (const row of data) {
      if (row.payload && typeof row.payload === "object") {
        merged[row.project_id] = {
          ...(staticCaseStudies[row.project_id] ?? {}),
          ...(row.payload as ProjectCaseStudy),
          projectId: row.project_id,
        };
      }
    }
    return merged;
  } catch {
    return staticCaseStudies;
  }
}

function normalizeArticleCategory(raw: string): ArticleCategory {
  return ARTICLE_TRACKS.includes(raw as ArticleCategory)
    ? (raw as ArticleCategory)
    : "Software Engineering";
}

export function mapSupabaseRowToArticle(row: Record<string, unknown>): ArticleModel {
  const slug = String(row.slug ?? row.id ?? "");
  const fallback = staticArticles.find((a) => a.slug === slug || a.id === row.id);
  return {
    id: String(row.id ?? slug),
    slug,
    category: normalizeArticleCategory(
      String(row.category ?? fallback?.category ?? "Software Engineering")
    ),
    title: String(row.title_en ?? fallback?.title ?? ""),
    titleAr: String(row.title_ar ?? fallback?.titleAr ?? ""),
    date: String(row.date_en ?? fallback?.date ?? ""),
    dateAr: String(row.date_ar ?? fallback?.dateAr ?? ""),
    readTime: String(row.read_time_en ?? fallback?.readTime ?? "5 min read"),
    readTimeAr: String(
      row.read_time_ar ?? fallback?.readTimeAr ?? "5 دقائق للقراءة"
    ),
    excerpt: String(row.excerpt_en ?? fallback?.excerpt ?? ""),
    excerptAr: String(row.excerpt_ar ?? fallback?.excerptAr ?? ""),
    tags: Array.isArray(row.tags)
      ? (row.tags as string[])
      : fallback?.tags ?? [],
    codeSnippet: String(row.code_snippet ?? fallback?.codeSnippet ?? ""),
    content: String(row.content_en ?? fallback?.content ?? ""),
    contentAr: String(row.content_ar ?? fallback?.contentAr ?? ""),
  };
}

async function fetchPublishedArticlesUncached(): Promise<ArticleModel[]> {
  const client = getSupabasePublicClient();
  if (!client) return staticArticles;

  try {
    const { data, error } = await client
      .from("articles")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return staticArticles;
    }

    return data.map((row) =>
      mapSupabaseRowToArticle(row as Record<string, unknown>)
    );
  } catch {
    return staticArticles;
  }
}

async function fetchPublishedCareerUncached(): Promise<CareerVaultBundle> {
  const client = getSupabasePublicClient();
  if (!client) return getStaticCareerFallback();

  try {
    const { data, error } = await client
      .from("career_entries")
      .select("id, kind, sort_order, payload")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return getStaticCareerFallback();
    }

    const expRows = data
      .filter((r) => r.kind === "experience")
      .map((r) => r.payload as ExperienceItem);
    const skillRows = data
      .filter((r) => r.kind === "skill_category")
      .map((r) => r.payload as SkillCategoryModel);
    const certRows = data
      .filter((r) => r.kind === "certificate")
      .map((r) => r.payload as CertificateModel);
    const recRows = data
      .filter((r) => r.kind === "recommendation")
      .map((r) => r.payload as RecommendationModel);

    const staticFallback = getStaticCareerFallback();

    return {
      experiences: expRows.length > 0 ? expRows : staticFallback.experiences,
      skillCategories:
        skillRows.length > 0 ? skillRows : staticFallback.skillCategories,
      certifications:
        certRows.length > 0 ? certRows : staticFallback.certifications,
      recommendations:
        recRows.length > 0 ? recRows : staticFallback.recommendations,
      source: "supabase",
    };
  } catch {
    return getStaticCareerFallback();
  }
}

export const getPublishedProfileSettings = safeCached(
  fetchProfileSettingsUncached,
  ["cms-profile-settings"],
  [CMS_CACHE_TAGS.PROFILE]
);

export const getPublishedProjects = safeCached(
  fetchPublishedProjectsUncached,
  ["cms-published-projects"],
  [CMS_CACHE_TAGS.PROJECTS]
);

export const getPublishedCaseStudies = safeCached(
  fetchPublishedCaseStudiesUncached,
  ["cms-published-case-studies"],
  [CMS_CACHE_TAGS.CASE_STUDIES, CMS_CACHE_TAGS.PROJECTS]
);

export const getPublishedArticles = safeCached(
  fetchPublishedArticlesUncached,
  ["cms-published-articles"],
  [CMS_CACHE_TAGS.ARTICLES]
);

export const getPublishedCareerBundle = safeCached(
  fetchPublishedCareerUncached,
  ["cms-published-career"],
  [CMS_CACHE_TAGS.CAREER]
);

export async function getPublishedPortfolioSnapshot(): Promise<CmsPortfolioSnapshot> {
  const [profile, projects, caseStudies, articles, career] = await Promise.all([
    getPublishedProfileSettings(),
    getPublishedProjects(),
    getPublishedCaseStudies(),
    getPublishedArticles(),
    getPublishedCareerBundle(),
  ]);

  return {
    profile,
    projects,
    caseStudies,
    articles,
    career,
  };
}
