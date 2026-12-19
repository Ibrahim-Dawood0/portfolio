"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getAdminOwnerEmail } from "@/lib/supabase/config";

export interface AuthActionState {
  status: "idle" | "error" | "magic_sent" | "mfa_required";
  message?: string;
  factorId?: string;
}

export async function signInWithPasswordAction(
  _prev: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") ?? "");
  const rawNext = String(formData.get("next") ?? "/admin");
  const safeNext = rawNext.startsWith("/admin") ? rawNext : "/admin";

  if (!email || !password) {
    return {
      status: "error",
      message: "Email and password are required.",
    };
  }

  const ownerEmail = getAdminOwnerEmail();
  if (email !== ownerEmail) {
    return {
      status: "error",
      message: "Access denied. This studio is locked to the portfolio owner.",
    };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return {
      status: "error",
      message:
        "Supabase is not configured. Check NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env.local.",
    };
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data.user) {
    return {
      status: "error",
      message: error?.message ?? "Invalid credentials.",
    };
  }

  if (data.user.email?.trim().toLowerCase() !== ownerEmail) {
    await supabase.auth.signOut();
    return {
      status: "error",
      message: "Access denied. Owner verification failed.",
    };
  }

  const { data: aal } =
    await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  if (aal?.nextLevel === "aal2" && aal?.currentLevel !== "aal2") {
    const { data: factors } = await supabase.auth.mfa.listFactors();
    const verifiedTotp = factors?.totp?.find((f) => f.status === "verified");
    return {
      status: "mfa_required",
      factorId: verifiedTotp?.id,
      message: "Enter the 6-digit code from your authenticator app.",
    };
  }

  redirect(safeNext);
}

export async function sendMagicLinkAction(
  _prev: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const rawNext = String(formData.get("next") ?? "/admin");
  const safeNext = rawNext.startsWith("/admin") ? rawNext : "/admin";

  if (!email) {
    return { status: "error", message: "Owner email is required." };
  }

  const ownerEmail = getAdminOwnerEmail();
  if (email !== ownerEmail) {
    return {
      status: "error",
      message: "Access denied. This studio is locked to the portfolio owner.",
    };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return {
      status: "error",
      message: "Supabase environment variables are missing in .env.local.",
    };
  }

  const hdrs = await headers();
  const host = hdrs.get("x-forwarded-host") ?? hdrs.get("host") ?? "localhost:3000";
  const proto = hdrs.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const redirectTo = `${proto}://${host}/auth/callback?next=${encodeURIComponent(
    safeNext
  )}`;

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      shouldCreateUser: false,
      emailRedirectTo: redirectTo,
    },
  });

  if (error) {
    return {
      status: "error",
      message: error.message,
    };
  }

  return {
    status: "magic_sent",
    message: "Verification link dispatched to your owner inbox.",
  };
}

export async function verifyMfaTotpAction(
  _prev: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const code = String(formData.get("code") ?? "").replace(/\s+/g, "");
  const explicitFactorId = String(formData.get("factorId") ?? "").trim();
  const rawNext = String(formData.get("next") ?? "/admin");
  const safeNext = rawNext.startsWith("/admin") ? rawNext : "/admin";

  if (!/^\d{6}$/.test(code)) {
    return {
      status: "mfa_required",
      factorId: explicitFactorId || undefined,
      message: "Please enter a valid 6-digit TOTP code.",
    };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { status: "error", message: "Supabase is not configured." };
  }

  let factorId = explicitFactorId;
  if (!factorId) {
    const { data: factors } = await supabase.auth.mfa.listFactors();
    factorId =
      factors?.totp?.find((f) => f.status === "verified")?.id ?? "";
  }

  if (!factorId) {
    return {
      status: "error",
      message: "No verified TOTP factor found. Please sign in again.",
    };
  }

  const { data: challenge, error: challengeErr } =
    await supabase.auth.mfa.challenge({ factorId });
  if (challengeErr || !challenge) {
    return {
      status: "mfa_required",
      factorId,
      message: challengeErr?.message ?? "Failed to initiate MFA challenge.",
    };
  }

  const { error: verifyErr } = await supabase.auth.mfa.verify({
    factorId,
    challengeId: challenge.id,
    code,
  });

  if (verifyErr) {
    return {
      status: "mfa_required",
      factorId,
      message: verifyErr.message,
    };
  }

  redirect(safeNext);
}

export async function signOutAdminAction() {
  const supabase = await createSupabaseServerClient();
  if (supabase) {
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}
