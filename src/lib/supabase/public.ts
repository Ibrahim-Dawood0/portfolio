import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getSupabasePublicConfig } from "./config";

let cachedPublicClient: SupabaseClient | null = null;

/**
 * Stateless read-only Supabase client safe inside `unstable_cache` and SSG pre-renders
 * (never accesses `cookies()` or `headers()`).
 */
export function getSupabasePublicClient(): SupabaseClient | null {
  const cfg = getSupabasePublicConfig();
  if (!cfg) return null;

  if (!cachedPublicClient) {
    cachedPublicClient = createClient(cfg.url, cfg.publishableKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    });
  }

  return cachedPublicClient;
}
