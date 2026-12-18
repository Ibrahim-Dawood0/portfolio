"use client";

import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "@/context/LanguageContext";
import { MobileAppsPreview } from "./solution-previews/MobileAppsPreview";
import { DesktopSystemsPreview } from "./solution-previews/DesktopSystemsPreview";
import { WebPortalsPreview } from "./solution-previews/WebPortalsPreview";
import { BackendSyncPreview } from "./solution-previews/BackendSyncPreview";

export type SolutionKind = "mobile" | "desktop" | "web" | "ecosystem";

export interface SolutionTechGroup {
  label: string;
  items: string[];
}

export interface SolutionRationaleItem {
  num: string;
  title: string;
  desc: string;
}

export interface SolutionProofProject {
  projectId: string;
  name: string;
  note: string;
  liveUrl?: string;
}

export interface SolutionChapterData {
  id: SolutionKind;
  anchorId: string;
  contactScope: "mobile" | "desktop" | "backend";
  step: string;
  tabLabel: string;
  badge: string;
  title: string;
  promise: string;
  techIntro: string;
  techGroups: SolutionTechGroup[];
  standards: SolutionRationaleItem[];
  proofs: SolutionProofProject[];
}

interface SolutionStagePreviewProps {
  id: SolutionKind;
}

const PreviewSkeleton = () => (
  <div
    aria-hidden="true"
    className="w-full h-[290px] xl:h-[315px] min-[2000px]:h-[385px] rounded-2xl border border-white/[0.08] bg-[#0B1116]/85 flex flex-col justify-between p-5"
  >
    <div className="flex items-center justify-between gap-3">
      <span className="h-2.5 w-24 rounded-full bg-white/10" />
      <span className="h-2.5 w-14 rounded-full bg-[#DDA15E]/25" />
    </div>
    <div className="space-y-2.5 my-auto py-8">
      <div className="h-3 w-2/3 rounded-full bg-white/[0.07]" />
      <div className="h-2.5 w-1/2 rounded-full bg-white/[0.05]" />
    </div>
    <div className="flex items-center gap-2">
      <span className="h-5 w-16 rounded-full bg-white/[0.06]" />
      <span className="h-5 w-20 rounded-full bg-white/[0.04]" />
    </div>
  </div>
);

/**
 * Consistent Hardware & System Mockup Stage anchored on a bounded container
 * so all 4 solutions (`01` Mobile, `02` Desktop, `03` Web, `04` Connected Ecosystem)
 * maintain identical vertical rhythm while remaining genuinely interactive.
 */
export const SolutionStagePreview = ({ id }: SolutionStagePreviewProps) => {
  const { locale } = useTranslation();
  const isAr = locale === "ar";
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    if (shouldMount) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setShouldMount(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldMount]);

  return (
    <div
      ref={containerRef}
      className="relative max-w-[740px] 2xl:max-w-[920px] min-h-[295px] xl:min-h-[320px] min-[2000px]:min-h-[395px] flex flex-col justify-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-3xl opacity-35"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(42,111,125,0.20) 0%, rgba(221,161,94,0.09) 52%, transparent 78%)",
        }}
      />

      <div className="relative z-10 w-full space-y-2">
        <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-[#98A8B3]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>
              {isAr
                ? "معاينة تفاعلية · جرّب التبويبات بالداخل"
                : "Interactive Preview · Click tabs inside"}
            </span>
          </span>
        </div>

        {!shouldMount ? (
          <PreviewSkeleton />
        ) : (
          <div className="w-full">
            {id === "mobile" && <MobileAppsPreview />}
            {id === "desktop" && <DesktopSystemsPreview />}
            {id === "web" && <WebPortalsPreview />}
            {id === "ecosystem" && <BackendSyncPreview />}
          </div>
        )}
      </div>
    </div>
  );
};
