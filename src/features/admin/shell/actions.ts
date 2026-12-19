"use server";

import { requireAdminOwner } from "@/lib/supabase/auth-guard";
import {
  revalidateEntirePortfolioCache,
  revalidateProfileAndCareerCache,
} from "@/lib/cms/revalidation";
import { getStaticProfileFallback } from "@/lib/cms/repository";

export async function purgePortfolioCacheAction(): Promise<{
  ok: boolean;
  timestamp: string;
}> {
  await requireAdminOwner();
  revalidateEntirePortfolioCache();
  return {
    ok: true,
    timestamp: new Date().toISOString(),
  };
}

export async function quickToggleAvailabilityAction(
  nextAvailable: boolean
): Promise<{ ok: boolean; error?: string }> {
  const { supabase } = await requireAdminOwner();
  const fallback = getStaticProfileFallback();

  const { data: existing } = await supabase
    .from("profile_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  const { error } = existing
    ? await supabase
        .from("profile_settings")
        .update({ is_available: nextAvailable })
        .eq("id", 1)
    : await supabase.from("profile_settings").insert({
        id: 1,
        personal_info: fallback.personalInfo,
        is_available: nextAvailable,
        availability_text_en: fallback.availabilityTextEn,
        availability_text_ar: fallback.availabilityTextAr,
        cv_url: fallback.cvUrl,
      });

  if (error) {
    return { ok: false, error: error.message };
  }

  revalidateProfileAndCareerCache();
  return { ok: true };
}
