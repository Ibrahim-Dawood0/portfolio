import type { Metadata } from "next";
import { requireAdminOwner } from "@/lib/supabase/auth-guard";
import { getAdminArticlesList } from "@/lib/cms/admin-queries";
import { BlogLedgerStage } from "@/features/admin/blog/BlogLedgerStage";

export const metadata: Metadata = {
  title: "Journal Studio",
};

export default async function AdminBlogPage({
  searchParams,
}: {
  searchParams: Promise<{ track?: string; q?: string }>;
}) {
  const [{ supabase }, params] = await Promise.all([
    requireAdminOwner(),
    searchParams,
  ]);

  const { records, fromFallback } = await getAdminArticlesList(supabase);

  return (
    <BlogLedgerStage
      records={records}
      fromFallback={fromFallback}
      activeTrack={params.track ?? "All"}
      searchQuery={params.q ?? ""}
    />
  );
}
