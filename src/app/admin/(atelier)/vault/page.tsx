import type { Metadata } from "next";
import { requireAdminOwner } from "@/lib/supabase/auth-guard";
import { getAdminVaultState } from "@/lib/cms/admin-queries";
import { VaultWorkbench } from "@/features/admin/vault/VaultWorkbench";

export const metadata: Metadata = {
  title: "Profile & Credibility Vault",
};

export default async function AdminVaultPage() {
  const { supabase } = await requireAdminOwner();
  const vault = await getAdminVaultState(supabase);

  return (
    <VaultWorkbench
      profile={vault.profile}
      experiences={vault.experiences}
      skillCategories={vault.skillCategories}
      certifications={vault.certifications}
      recommendations={vault.recommendations}
      fromFallback={vault.fromFallback}
    />
  );
}
