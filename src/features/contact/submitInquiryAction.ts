"use server";

import { headers } from "next/headers";
import { getSupabasePublicClient } from "@/lib/supabase/public";

const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const ipSubmissionBuckets = new Map<string, number[]>();

function checkRateLimit(ipKey: string): boolean {
  const now = Date.now();
  const prev = ipSubmissionBuckets.get(ipKey) ?? [];
  const active = prev.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (active.length >= MAX_REQUESTS_PER_WINDOW) {
    ipSubmissionBuckets.set(ipKey, active);
    return false;
  }
  active.push(now);
  ipSubmissionBuckets.set(ipKey, active);
  return true;
}

export interface SubmitInquiryPayload {
  name: string;
  email: string;
  scope: string;
  engagement: string;
  message: string;
  locale: "en" | "ar";
  honeypot?: string;
}

export interface SubmitInquiryResult {
  ok: boolean;
  storedInSupabase: boolean;
  rateLimited?: boolean;
  error?: string;
}

export async function submitContactInquiryAction(
  payload: SubmitInquiryPayload
): Promise<SubmitInquiryResult> {
  // Silent bot trap
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return { ok: true, storedInSupabase: false };
  }

  const name = payload.name.trim();
  const email = payload.email.trim().toLowerCase();
  const message = payload.message.trim();
  const scope = (payload.scope || "mobile").trim().slice(0, 48);
  const engagement = (payload.engagement || "fixed").trim().slice(0, 48);
  const locale = payload.locale === "ar" ? "ar" : "en";

  if (name.length < 1 || name.length > 160) {
    return {
      ok: false,
      storedInSupabase: false,
      error: "Please enter a valid name.",
    };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return {
      ok: false,
      storedInSupabase: false,
      error: "Please enter a valid email address.",
    };
  }

  if (message.length < 3 || message.length > 5000) {
    return {
      ok: false,
      storedInSupabase: false,
      error: "Message must be between 3 and 5,000 characters.",
    };
  }

  const hdrs = await headers();
  const forwarded = hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anon";
  if (!checkRateLimit(forwarded)) {
    return {
      ok: false,
      storedInSupabase: false,
      rateLimited: true,
      error: "Too many submissions in a short period. Please wait a few minutes or message via WhatsApp.",
    };
  }

  const client = getSupabasePublicClient();
  if (!client) {
    return { ok: false, storedInSupabase: false };
  }

  try {
    const { error } = await client.from("contact_leads").insert({
      name,
      email,
      scope,
      engagement,
      message,
      locale,
      status: "new",
      internal_notes: "",
    });

    if (error) {
      return { ok: false, storedInSupabase: false };
    }

    // Fire-and-forget conversion telemetry increment
    void client.rpc("increment_telemetry_rollup", {
      p_event_type: "lead_submit",
      p_target_slug: scope,
    });

    return { ok: true, storedInSupabase: true };
  } catch {
    return { ok: false, storedInSupabase: false };
  }
}
