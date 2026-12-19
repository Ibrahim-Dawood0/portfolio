import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireAdminOwner } from "@/lib/supabase/auth-guard";
import { getAdminArticlesList } from "@/lib/cms/admin-queries";
import type { AdminArticleRecord } from "@/lib/cms/types";
import { BlogEditorWorkbench } from "@/features/admin/blog/BlogEditorWorkbench";

export const metadata: Metadata = {
  title: "Article Markdown IDE",
};

const BLANK_ARTICLE: AdminArticleRecord = {
  id: "",
  slug: "",
  title: "",
  titleAr: "",
  category: "Software Engineering",
  date: "",
  dateAr: "",
  readTime: "",
  readTimeAr: "",
  excerpt: "",
  excerptAr: "",
  tags: ["Flutter", "Clean Architecture"],
  codeSnippet: "",
  content: "",
  contentAr: "",
  sortOrder: 0,
  isPublished: true,
};

export default async function AdminBlogEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [{ supabase }, { id }] = await Promise.all([
    requireAdminOwner(),
    params,
  ]);

  const { records } = await getAdminArticlesList(supabase);

  if (id === "new") {
    return (
      <BlogEditorWorkbench
        record={{ ...BLANK_ARTICLE, sortOrder: records.length }}
        isNew
      />
    );
  }

  const found = records.find((a) => a.id === id || a.slug === id);
  if (!found) {
    notFound();
  }

  return <BlogEditorWorkbench record={found} isNew={false} />;
}
