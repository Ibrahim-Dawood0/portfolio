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
 * Frameless Hardware & System Mockup Stage mounted directly inside each alternating
 * sticky chapter header—zero outer card-in-card borders, pure physical device bezels
 * over subtle Petrol Teal & Champagne Gold studio rim light.
 */
export const SolutionStagePreview = ({ id }: SolutionStagePreviewProps) => {
  return (
    <div className="relative">
      {/* Subtle Studio Ambient Rim Backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-[40px] opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(42,111,125,0.28) 0%, rgba(221,161,94,0.14) 52%, transparent 80%)",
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
