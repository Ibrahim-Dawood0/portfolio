"use client";

import React from "react";
import { UnifiedAppsPreview } from "./solution-previews/UnifiedAppsPreview";
import { WebPortalsPreview } from "./solution-previews/WebPortalsPreview";
import { BackendSyncPreview } from "./solution-previews/BackendSyncPreview";
import { AiRagPreview } from "./solution-previews/AiRagPreview";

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
 * Lightweight Hardware & System Mockup Stage with clean CSS radial rim lighting
 * (zero heavy GPU blur filters) directly inside the active alternating Solution view.
 */
export const SolutionStagePreview = ({ id }: SolutionStagePreviewProps) => {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl opacity-35"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(42,111,125,0.22) 0%, rgba(221,161,94,0.10) 52%, transparent 78%)",
        }}
      />

      <div className="relative z-10">
        {id === "apps" && <UnifiedAppsPreview />}
        {id === "web" && <WebPortalsPreview />}
        {id === "backend" && <BackendSyncPreview />}
        {id === "ai" && <AiRagPreview />}
      </div>
    </div>
  );
};
