import type { Metadata } from "next";
import { requireAdminOwner } from "@/lib/supabase/auth-guard";
import { getAdminProjectsList } from "@/lib/cms/admin-queries";
import { ProjectsLedgerStage } from "@/features/admin/projects/ProjectsLedgerStage";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
};

export default async function AdminProjectsPage() {
  const { supabase } = await requireAdminOwner();
  const { records, fromFallback } = await getAdminProjectsList(supabase);

  return <ProjectsLedgerStage records={records} fromFallback={fromFallback} />;
}
