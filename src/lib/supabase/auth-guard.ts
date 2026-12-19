import { cache } from "react";
import { redirect } from "next/navigation";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import { createSupabaseServerClient } from "./server";
import { getAdminOwnerEmail } from "./config";

export interface VerifiedAdminSession {
  supabase: SupabaseClient;
  user: User;
  email: string;
  aal: "aal1" | "aal2";
  mfaEnrolled: boolean;
}

export const getVerifiedAdminSession = cache(
  async (): Promise<VerifiedAdminSession | null> => {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return null;

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user?.email) return null;

    const email = user.email.trim().toLowerCase();
    if (email !== getAdminOwnerEmail()) {
      return null;
    }

    const { data: aalData } =
      await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    const mfaEnrolled = aalData?.nextLevel === "aal2";
    const currentLevel = aalData?.currentLevel === "aal2" ? "aal2" : "aal1";

    if (mfaEnrolled && currentLevel !== "aal2") {
      return null;
    }

    return {
      supabase,
      user,
      email,
      aal: currentLevel,
      mfaEnrolled,
    };
  }
);

export async function requireAdminOwner(): Promise<VerifiedAdminSession> {
  const session = await getVerifiedAdminSession();
  if (!session) {
    redirect("/admin/login");
  }
  return session;
}
