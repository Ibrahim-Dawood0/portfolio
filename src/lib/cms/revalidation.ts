import { revalidatePath, revalidateTag, updateTag } from "next/cache";
import { CMS_CACHE_TAGS } from "./types";

export function invalidateCmsTag(tag: string) {
  try {
    updateTag(tag);
  } catch {
    // updateTag is valid inside Server Actions; fallback to revalidateTag in Route Handlers
  }
  revalidateTag(tag, "max");
}

export function revalidateProjectsCache(projectId?: string) {
  invalidateCmsTag(CMS_CACHE_TAGS.PROJECTS);
  invalidateCmsTag(CMS_CACHE_TAGS.CASE_STUDIES);
  revalidatePath("/");
  revalidatePath("/work");
  revalidatePath("/sitemap.xml");
  if (projectId) {
    revalidatePath(`/project/${projectId}`);
  }
}

export function revalidateArticlesCache(slug?: string) {
  invalidateCmsTag(CMS_CACHE_TAGS.ARTICLES);
  revalidatePath("/blog");
  revalidatePath("/sitemap.xml");
  if (slug) {
    revalidatePath(`/blog/${slug}`);
  }
}

export function revalidateProfileAndCareerCache() {
  invalidateCmsTag(CMS_CACHE_TAGS.PROFILE);
  invalidateCmsTag(CMS_CACHE_TAGS.CAREER);
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/contact");
}

export function revalidateEntirePortfolioCache() {
  for (const tag of Object.values(CMS_CACHE_TAGS)) {
    invalidateCmsTag(tag);
  }
  revalidatePath("/", "layout");
  revalidatePath("/work");
  revalidatePath("/about");
  revalidatePath("/blog");
  revalidatePath("/contact");
  revalidatePath("/sitemap.xml");
}
