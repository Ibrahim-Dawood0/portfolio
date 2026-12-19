"use client";

import { createBrowserClient } from "@supabase/ssr";
import { getSupabasePublicConfig } from "./config";

export function createSupabaseBrowserClient() {
  const cfg = getSupabasePublicConfig();
  if (!cfg) {
    throw new Error(
      "Supabase environment variables are not configured (.env.local)."
    );
  }
  return createBrowserClient(cfg.url, cfg.publishableKey);
}
