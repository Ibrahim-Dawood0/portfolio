import type { Metadata } from "next";
import { requireAdminOwner } from "@/lib/supabase/auth-guard";
import {
  getAdminArticlesList,
  getAdminDatabaseHealth,
  getAdminLeads,
  getAdminProjectsList,
  getAdminVaultState,
} from "@/lib/cms/admin-queries";
import { AdminAtelierShell } from "@/features/admin/shell/AdminAtelierShell";
import type { CommandPaletteQuickItem } from "@/features/admin/shell/AdminCommandPalette";

export const metadata: Metadata = {
  title: {
    default: "Command Atelier · Ibrahim Dawood",
    template: "%s · Command Atelier",
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export const dynamic = "force-dynamic";

export default async function AdminAtelierLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAdminOwner();

  const [dbHealth, leadsBundle, projectsBundle, articlesBundle, vault] =
    await Promise.all([
      getAdminDatabaseHealth(session.supabase),
      getAdminLeads(session.supabase),
      getAdminProjectsList(session.supabase),
      getAdminArticlesList(session.supabase),
      getAdminVaultState(session.supabase),
    ]);

  const quickJumpItems: CommandPaletteQuickItem[] = [
    {
      id: "mod-overview",
      label: "01 · Overview & Telemetry",
      sublabel: "KPIs, 14-day traffic & quick triage",
      href: "/admin",
      group: "Modules",
    },
    {
      id: "mod-inbox",
      label: "02 · Contact Leads Inbox",
      sublabel: `${leadsBundle.counts.new} unread · ${leadsBundle.counts.all} total inquiries`,
      href: "/admin/inbox",
      group: "Modules",
    },
    {
      id: "mod-projects",
      label: "03 · Projects & Case Studies Studio",
      sublabel: `${projectsBundle.records.length} case studies`,
      href: "/admin/projects",
      group: "Modules",
    },
    {
      id: "mod-blog",
      label: "04 · Engineering Journal Studio",
      sublabel: `${articlesBundle.records.length} bilingual articles`,
      href: "/admin/blog",
      group: "Modules",
    },
    {
      id: "mod-vault",
      label: "05 · Profile & Career Vault",
      sublabel: "Availability, CV, Experience, Skills, Certs, Reviews",
      href: "/admin/vault",
      group: "Modules",
    },
    {
      id: "mod-settings",
      label: "06 · Sync, Seed & Security",
      sublabel: "1-Click Seeder, SQL Migration & TOTP 2FA",
      href: "/admin/settings",
      group: "Modules",
    },
    ...projectsBundle.records.map((rec) => ({
      id: `proj-${rec.id}`,
      label: rec.project.name,
      sublabel: `/admin/projects/${rec.id}`,
      href: `/admin/projects/${rec.id}`,
      group: "Projects" as const,
    })),
    ...articlesBundle.records.map((art) => ({
      id: `art-${art.id}`,
      label: art.title,
      sublabel: `/admin/blog/${art.id}`,
      href: `/admin/blog/${art.id}`,
      group: "Articles" as const,
    })),
  ];

  return (
    <AdminAtelierShell
      ownerEmail={session.email}
      mfaActive={session.aal === "aal2"}
      dbHealth={dbHealth}
      unreadLeadsCount={leadsBundle.counts.new}
      initialIsAvailable={vault.profile.isAvailable}
      quickJumpItems={quickJumpItems}
    >
      {children}
    </AdminAtelierShell>
  );
}
