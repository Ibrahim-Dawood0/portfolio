import {
  certifications as staticCertifications,
  experiences as staticExperiences,
  personalInfo as staticPersonalInfo,
  recommendations as staticRecommendations,
  skillCategories as staticSkillCategories,
  type RecommendationModel,
} from "../../data/portfolioData.ts";
import {
  ARTICLE_TRACKS,
  articles as staticArticles,
  type ArticleCategory,
  type ArticleModel,
} from "../../data/insightsData.ts";
import { en } from "../../i18n/locales/en.ts";
import { ar } from "../../i18n/locales/ar.ts";
import type { CareerVaultBundle, ProfileSettingsBundle } from "./types.ts";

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
      highlights:
        rec.highlights ??
        (enItem?.highlights ? [...enItem.highlights] : undefined),
      highlightsAr:
        rec.highlightsAr ??
        (arItem?.highlights ? [...arItem.highlights] : undefined),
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

function normalizeArticleCategory(raw: string): ArticleCategory {
  return ARTICLE_TRACKS.includes(raw as ArticleCategory)
    ? (raw as ArticleCategory)
    : "Software Engineering";
}

export function mapSupabaseRowToArticle(
  row: Record<string, unknown>
): ArticleModel {
  const slug = String(row.slug ?? row.id ?? "");
  const fallback = staticArticles.find(
    (a) => a.slug === slug || a.id === row.id
  );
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
