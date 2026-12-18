"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const PreviewSkeleton = () => (
  <div
    aria-hidden="true"
    className="w-full min-h-[340px] sm:min-h-[370px] rounded-2xl border border-white/[0.08] bg-[#0B1116]/85 flex flex-col justify-between p-5"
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

const UnifiedAppsPreview = dynamic(
  () =>
    import("./solution-previews/UnifiedAppsPreview").then(
      (mod) => mod.UnifiedAppsPreview
    ),
  { ssr: false, loading: PreviewSkeleton }
);

const WebPortalsPreview = dynamic(
  () =>
    import("./solution-previews/WebPortalsPreview").then(
      (mod) => mod.WebPortalsPreview
    ),
  { ssr: false, loading: PreviewSkeleton }
);

const BackendSyncPreview = dynamic(
  () =>
    import("./solution-previews/BackendSyncPreview").then(
      (mod) => mod.BackendSyncPreview
    ),
  { ssr: false, loading: PreviewSkeleton }
);

const AiRagPreview = dynamic(
  () =>
    import("./solution-previews/AiRagPreview").then((mod) => mod.AiRagPreview),
  { ssr: false, loading: PreviewSkeleton }
);

export type SolutionKind = "apps" | "web" | "backend" | "ai";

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

/**
 * Lightweight Hardware & System Mockup Stage with clean CSS radial rim lighting.
 * Defers heavy interactive device DOM & chunks until the visitor approaches `#capabilities`
 * so initial SSR HTML stays lean (<1,300 nodes) with zero CLS.
 */
export const SolutionStagePreview = ({ id }: SolutionStagePreviewProps) => {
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
    <div ref={containerRef} className="relative min-h-[340px] sm:min-h-[370px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl opacity-35"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(42,111,125,0.22) 0%, rgba(221,161,94,0.10) 52%, transparent 78%)",
        }}
      />

      <div className="relative z-10">
        {!shouldMount ? (
          <PreviewSkeleton />
        ) : (
          <>
            {id === "apps" && <UnifiedAppsPreview />}
            {id === "web" && <WebPortalsPreview />}
            {id === "backend" && <BackendSyncPreview />}
            {id === "ai" && <AiRagPreview />}
          </>
        )}
      </div>
    </div>
  );
};
