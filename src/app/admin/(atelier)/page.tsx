import { requireAdminOwner } from "@/lib/supabase/auth-guard";
import {
  getAdminArticlesList,
  getAdminDatabaseHealth,
  getAdminLeads,
  getAdminProjectsList,
  getAdminTelemetrySummary,
} from "@/lib/cms/admin-queries";
import { OverviewStage } from "@/features/admin/overview/OverviewStage";

export default async function AdminOverviewPage() {
  const { supabase } = await requireAdminOwner();

  const [dbHealth, telemetry, leadsBundle, projectsBundle, articlesBundle] =
    await Promise.all([
      getAdminDatabaseHealth(supabase),
      getAdminTelemetrySummary(supabase),
      getAdminLeads(supabase),
      getAdminProjectsList(supabase),
      getAdminArticlesList(supabase),
    ]);

  const featuredCount = projectsBundle.records.filter(
    (r) => r.isFeatured && r.isPublished
  ).length;

  return (
    <OverviewStage
      dbHealth={dbHealth}
      telemetry={telemetry}
      recentLeads={leadsBundle.leads.slice(0, 5)}
      unreadLeads={leadsBundle.counts.new}
      totalLeads={leadsBundle.counts.all}
      projectsCount={projectsBundle.records.length}
      featuredCount={featuredCount}
      articlesCount={articlesBundle.records.length}
    />
  );
}
