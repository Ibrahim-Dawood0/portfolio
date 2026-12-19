import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { requireAdminOwner } from "@/lib/supabase/auth-guard";
import { getAdminDatabaseHealth } from "@/lib/cms/admin-queries";
import { SettingsWorkbench } from "@/features/admin/settings/SettingsWorkbench";

export const metadata: Metadata = {
  title: "Sync, Seed & Security",
};

export default async function AdminSettingsPage() {
  const { supabase, email } = await requireAdminOwner();
  const dbHealth = await getAdminDatabaseHealth(supabase);

  let migrationSql = "";
  try {
    migrationSql = fs.readFileSync(
      path.join(
        process.cwd(),
        "supabase",
        "migrations",
        "001_admin_cms_schema.sql"
      ),
      "utf8"
    );
  } catch {
    migrationSql = "-- Migration file not found on disk.";
  }

  return (
    <SettingsWorkbench
      dbHealth={dbHealth}
      migrationSql={migrationSql}
      ownerEmail={email}
    />
  );
}
