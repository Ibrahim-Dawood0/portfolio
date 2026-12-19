"use server";

import { revalidatePath } from "next/cache";
import type {
  CertificateModel,
  ExperienceItem,
  RecommendationModel,
  SkillCategoryModel,
} from "@/data/portfolioData";
import { requireAdminOwner } from "@/lib/supabase/auth-guard";
import { revalidateProfileAndCareerCache } from "@/lib/cms/revalidation";
import type { CareerEntryKind, PersonalInfoRecord } from "@/lib/cms/types";
import { getStaticProfileFallback } from "@/lib/cms/repository";

export interface VaultActionState {
  status: "idle" | "saved" | "error";
  message?: string;
}

export async function saveProfileSettingsAction(
  _prev: VaultActionState,
  formData: FormData
): Promise<VaultActionState> {
  const { supabase } = await requireAdminOwner();
  const base = getStaticProfileFallback();

  const cvUrl =
    String(formData.get("cvUrl") ?? "").trim() || base.personalInfo.cvUrl;
  const profileImage =
    String(formData.get("profileImage") ?? "").trim() ||
    base.personalInfo.profileImage;

  const personalInfo: PersonalInfoRecord = {
    ...base.personalInfo,
    name: String(formData.get("name") ?? "").trim() || base.personalInfo.name,
    introName:
      String(formData.get("name") ?? "").trim() || base.personalInfo.introName,
    fullName:
      String(formData.get("fullName") ?? "").trim() ||
      base.personalInfo.fullName,
    title:
      String(formData.get("title") ?? "").trim() || base.personalInfo.title,
    titleAr: String(formData.get("titleAr") ?? "").trim() || undefined,
    email:
      String(formData.get("email") ?? "").trim() || base.personalInfo.email,
    phone:
      String(formData.get("phone") ?? "").trim() || base.personalInfo.phone,
    location:
      String(formData.get("location") ?? "").trim() ||
      base.personalInfo.location,
    locationAr: String(formData.get("locationAr") ?? "").trim() || undefined,
    linkedinUrl:
      String(formData.get("linkedinUrl") ?? "").trim() ||
      base.personalInfo.linkedinUrl,
    githubUrl:
      String(formData.get("githubUrl") ?? "").trim() ||
      base.personalInfo.githubUrl,
    summaryHeadline:
      String(formData.get("summaryHeadline") ?? "").trim() ||
      base.personalInfo.summaryHeadline,
    summaryHeadlineAr:
      String(formData.get("summaryHeadlineAr") ?? "").trim() || undefined,
    summaryDetails:
      String(formData.get("summaryDetails") ?? "").trim() ||
      base.personalInfo.summaryDetails,
    summaryDetailsAr:
      String(formData.get("summaryDetailsAr") ?? "").trim() || undefined,
    profileImage,
    cvUrl,
  };

  const isAvailable = formData.get("isAvailable") === "on";
  const availabilityTextEn =
    String(formData.get("availabilityTextEn") ?? "").trim() ||
    base.availabilityTextEn;
  const availabilityTextAr =
    String(formData.get("availabilityTextAr") ?? "").trim() ||
    base.availabilityTextAr;

  const { error } = await supabase.from("profile_settings").upsert(
    {
      id: 1,
      personal_info: personalInfo,
      is_available: isAvailable,
      availability_text_en: availabilityTextEn,
      availability_text_ar: availabilityTextAr,
      cv_url: cvUrl,
    },
    { onConflict: "id" }
  );

  if (error) {
    return { status: "error", message: error.message };
  }

  revalidateProfileAndCareerCache();
  revalidatePath("/admin");
  revalidatePath("/admin/vault");

  return {
    status: "saved",
    message:
      "Profile identity, Hero availability badge, and CV URL saved & revalidated.",
  };
}

export async function upsertCareerEntryAction(input: {
  id: string;
  kind: CareerEntryKind;
  sortOrder: number;
  isPublished?: boolean;
  payload:
    | ExperienceItem
    | SkillCategoryModel
    | CertificateModel
    | RecommendationModel;
}): Promise<{ ok: boolean; error?: string }> {
  const { supabase } = await requireAdminOwner();

  const cleanId = input.id
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-");
  if (!cleanId) return { ok: false, error: "Entry ID is required." };

  const { error } = await supabase.from("career_entries").upsert(
    {
      id: cleanId,
      kind: input.kind,
      sort_order: input.sortOrder,
      is_published: input.isPublished ?? true,
      payload: input.payload,
    },
    { onConflict: "id" }
  );

  if (error) return { ok: false, error: error.message };

  revalidateProfileAndCareerCache();
  revalidatePath("/admin/vault");
  return { ok: true };
}

export async function deleteCareerEntryAction(
  id: string
): Promise<{ ok: boolean; error?: string }> {
  const { supabase } = await requireAdminOwner();
  const { error } = await supabase.from("career_entries").delete().eq("id", id);

  if (error) return { ok: false, error: error.message };

  revalidateProfileAndCareerCache();
  revalidatePath("/admin/vault");
  return { ok: true };
}
