"use server";

import { revalidatePath } from "next/cache";
import { ARTICLE_TRACKS, type ArticleCategory } from "@/data/insightsData";
import { requireAdminOwner } from "@/lib/supabase/auth-guard";
import { revalidateArticlesCache } from "@/lib/cms/revalidation";

export interface ArticleEditorActionState {
  status: "idle" | "saved" | "error";
  message?: string;
  savedSlug?: string;
}

function estimateMinutes(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.ceil(words / 185));
}

function parseJsonStringArray(raw: FormDataEntryValue | null): string[] {
  const str = String(raw ?? "").trim();
  if (!str) return [];
  try {
    const parsed = JSON.parse(str);
    return Array.isArray(parsed)
      ? parsed.map((x) => String(x).trim()).filter(Boolean)
      : [];
  } catch {
    return [];
  }
}

export async function saveArticleAction(
  _prev: ArticleEditorActionState,
  formData: FormData
): Promise<ArticleEditorActionState> {
  const { supabase } = await requireAdminOwner();

  const rawSlug = String(formData.get("slug") ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const id = String(formData.get("id") ?? "").trim() || rawSlug;

  const titleEn = String(formData.get("title") ?? "").trim();
  const titleAr = String(formData.get("titleAr") ?? "").trim() || titleEn;
  const contentEn = String(formData.get("content") ?? "").trim();
  const contentAr = String(formData.get("contentAr") ?? "").trim() || contentEn;

  if (!rawSlug || !titleEn || !contentEn) {
    return {
      status: "error",
      message: "Slug, English Title, and English Markdown body are required.",
    };
  }

  const rawCategory = String(formData.get("category") ?? ARTICLE_TRACKS[0]);
  const category: ArticleCategory = ARTICLE_TRACKS.includes(
    rawCategory as ArticleCategory
  )
    ? (rawCategory as ArticleCategory)
    : ARTICLE_TRACKS[0];

  const minsEn = estimateMinutes(contentEn);
  const minsAr = estimateMinutes(contentAr);
  const readTimeEn =
    String(formData.get("readTime") ?? "").trim() || `${minsEn} min read`;
  const readTimeAr =
    String(formData.get("readTimeAr") ?? "").trim() ||
    `${minsAr} دقائق للقراءة`;

  const now = new Date();
  const defaultDateEn = now.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
  const defaultDateAr = now.toLocaleDateString("ar-EG", {
    month: "long",
    year: "numeric",
  });

  const dateEn = String(formData.get("date") ?? "").trim() || defaultDateEn;
  const dateAr = String(formData.get("dateAr") ?? "").trim() || defaultDateAr;
  const excerptEn = String(formData.get("excerpt") ?? "").trim();
  const excerptAr = String(formData.get("excerptAr") ?? "").trim() || excerptEn;
  const codeSnippet = String(formData.get("codeSnippet") ?? "");
  const tags = parseJsonStringArray(formData.get("tags"));
  const sortOrder = Number(formData.get("sortOrder") ?? 0) || 0;
  const isPublished = formData.get("isPublished") === "on";

  const { error } = await supabase.from("articles").upsert(
    {
      id,
      slug: rawSlug,
      category,
      sort_order: sortOrder,
      is_published: isPublished,
      title_en: titleEn,
      title_ar: titleAr,
      excerpt_en: excerptEn,
      excerpt_ar: excerptAr,
      content_en: contentEn,
      content_ar: contentAr,
      code_snippet: codeSnippet,
      tags,
      date_en: dateEn,
      date_ar: dateAr,
      read_time_en: readTimeEn,
      read_time_ar: readTimeAr,
    },
    { onConflict: "id" }
  );

  if (error) {
    return {
      status: "error",
      message: error.message,
    };
  }

  revalidateArticlesCache(rawSlug);
  revalidatePath("/admin/blog");
  revalidatePath(`/admin/blog/${id}`);

  return {
    status: "saved",
    savedSlug: rawSlug,
    message: "Article saved and journal + sitemap cache revalidated.",
  };
}

export async function toggleArticlePublishedAction(
  articleId: string,
  slug: string,
  isPublished: boolean
): Promise<{ ok: boolean; error?: string }> {
  const { supabase } = await requireAdminOwner();

  const { error } = await supabase
    .from("articles")
    .update({ is_published: isPublished })
    .eq("id", articleId);

  if (error) {
    return {
      ok: false,
      error:
        error.message ||
        "Seed articles to Supabase first via Sync & Security.",
    };
  }

  revalidateArticlesCache(slug);
  revalidatePath("/admin/blog");
  return { ok: true };
}

export async function deleteArticleAction(
  articleId: string,
  slug: string
): Promise<{ ok: boolean; error?: string }> {
  const { supabase } = await requireAdminOwner();
  const { error } = await supabase
    .from("articles")
    .delete()
    .eq("id", articleId);

  if (error) return { ok: false, error: error.message };

  revalidateArticlesCache(slug);
  revalidatePath("/admin/blog");
  return { ok: true };
}
