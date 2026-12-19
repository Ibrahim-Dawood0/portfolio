"use server";

import { getSupabasePublicClient } from "@/lib/supabase/public";
import type { TelemetryEventType } from "@/lib/cms/types";

const ALLOWED_EVENTS = new Set<TelemetryEventType>([
  "page_view",
  "project_view",
  "article_view",
  "cv_download",
  "lead_submit",
]);

export async function recordTelemetryEventAction(
  eventType: TelemetryEventType,
  targetSlug = "/"
): Promise<void> {
  if (!ALLOWED_EVENTS.has(eventType)) return;

  const client = getSupabasePublicClient();
  if (!client) return;

  const cleanSlug = (targetSlug || "/").trim().slice(0, 160) || "/";

  try {
    await client.rpc("increment_telemetry_rollup", {
      p_event_type: eventType,
      p_target_slug: cleanSlug,
    });
  } catch {
    // Silent no-op when unmigrated or offline so visitor UX is never impacted.
  }
}
