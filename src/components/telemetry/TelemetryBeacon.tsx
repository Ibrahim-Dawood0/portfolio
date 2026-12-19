"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { recordTelemetryEventAction } from "@/features/admin/telemetry/actions";

/**
 * Privacy-first, cookieless first-party telemetry beacon:
 * - Zero cookies, zero IP storage, zero fingerprinting (100% aligned with /privacy).
 * - Deduplicates route views per browser tab session via sessionStorage.
 * - Automatically records CV PDF download clicks across the portfolio.
 */
export function TelemetryBeacon() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;

    const sessionKey = `id_telemetry:${pathname}`;
    try {
      if (window.sessionStorage.getItem(sessionKey)) return;
      window.sessionStorage.setItem(sessionKey, "1");
    } catch {
      // sessionStorage disabled
    }

    if (pathname.startsWith("/project/")) {
      const id = pathname.replace("/project/", "").split("/")[0] || pathname;
      void recordTelemetryEventAction("project_view", id);
    } else if (pathname.startsWith("/blog/")) {
      const slug = pathname.replace("/blog/", "").split("/")[0] || pathname;
      void recordTelemetryEventAction("article_view", slug);
    } else {
      void recordTelemetryEventAction("page_view", pathname);
    }
  }, [pathname]);

  useEffect(() => {
    if (pathname?.startsWith("/admin")) return;

    const handleDocumentClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href") ?? "";
      if (
        href.toLowerCase().endsWith(".pdf") ||
        anchor.hasAttribute("download") ||
        href.toLowerCase().includes("/cv/")
      ) {
        void recordTelemetryEventAction("cv_download", "cv");
      }
    };

    document.addEventListener("click", handleDocumentClick, { passive: true });
    return () => document.removeEventListener("click", handleDocumentClick);
  }, [pathname]);

  return null;
}
