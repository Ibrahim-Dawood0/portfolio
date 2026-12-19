"use server";

import { revalidatePath } from "next/cache";
import { requireAdminOwner } from "@/lib/supabase/auth-guard";
import { invalidateCmsTag } from "@/lib/cms/revalidation";
import { CMS_CACHE_TAGS, type ContactLeadStatus } from "@/lib/cms/types";

const ALLOWED_STATUSES = new Set<ContactLeadStatus>([
  "new",
  "reviewing",
  "replied",
  "won",
  "archived",
]);

export async function updateLeadStatusAction(
  leadId: string,
  status: ContactLeadStatus
): Promise<{ ok: boolean; error?: string }> {
  if (!ALLOWED_STATUSES.has(status)) {
    return { ok: false, error: "Invalid status value." };
  }

  const { supabase } = await requireAdminOwner();
  const patch: Record<string, unknown> = { status };
  if (status === "replied" || status === "won") {
    patch.replied_at = new Date().toISOString();
  }

  const { error } = await supabase
    .from("contact_leads")
    .update(patch)
    .eq("id", leadId);

  if (error) {
    return { ok: false, error: error.message };
  }

  invalidateCmsTag(CMS_CACHE_TAGS.LEADS);
  revalidatePath("/admin");
  revalidatePath("/admin/inbox");
  return { ok: true };
}

export async function saveLeadInternalNotesAction(
  leadId: string,
  internalNotes: string
): Promise<{ ok: boolean; error?: string }> {
  const { supabase } = await requireAdminOwner();

  const { error } = await supabase
    .from("contact_leads")
    .update({ internal_notes: internalNotes.slice(0, 4000) })
    .eq("id", leadId);

  if (error) {
    return { ok: false, error: error.message };
  }

  revalidatePath("/admin/inbox");
  return { ok: true };
}

export async function deleteLeadAction(
  leadId: string
): Promise<{ ok: boolean; error?: string }> {
  const { supabase } = await requireAdminOwner();

  const { error } = await supabase
    .from("contact_leads")
    .delete()
    .eq("id", leadId);

  if (error) {
    return { ok: false, error: error.message };
  }

  invalidateCmsTag(CMS_CACHE_TAGS.LEADS);
  revalidatePath("/admin");
  revalidatePath("/admin/inbox");
  return { ok: true };
}
