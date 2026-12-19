import type { Metadata } from "next";
import { requireAdminOwner } from "@/lib/supabase/auth-guard";
import { getAdminLeads } from "@/lib/cms/admin-queries";
import { InboxTriageDesk } from "@/features/admin/inbox/InboxTriageDesk";

export const metadata: Metadata = {
  title: "Leads Inbox",
};

export default async function AdminInboxPage({
  searchParams,
}: {
  searchParams: Promise<{
    status?: string;
    q?: string;
    lead?: string;
  }>;
}) {
  const [{ supabase }, params] = await Promise.all([
    requireAdminOwner(),
    searchParams,
  ]);

  const status = params.status ?? "all";
  const q = params.q ?? "";
  const { leads, counts } = await getAdminLeads(supabase, { status, q });

  return (
    <InboxTriageDesk
      leads={leads}
      counts={counts}
      activeStatus={status}
      searchQuery={q}
      selectedLeadId={params.lead}
    />
  );
}
