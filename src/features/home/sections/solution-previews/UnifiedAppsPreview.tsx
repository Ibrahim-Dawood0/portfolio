"use client";

import React, { useState } from "react";
import { Layers, Monitor, Smartphone } from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";
import { NoorakDesktopMockup } from "../noorak-mockups/NoorakDesktopMockup";
import { NoorakPhoneMockup } from "../noorak-mockups/NoorakPhoneMockup";

type DeviceStageMode = "duo" | "mobile" | "desktop";

/**
 * Frameless Multi-Device Hardware Stage (Desktop Workstation + Overlapping Titanium Phone)
 * showcasing 1 shared Clean Architecture Flutter codebase shipping iOS, Android & Desktop.
 * Mockup mode switcher tabbar is reserved exclusively for Ultra-Wide (`2xl:`) displays
 * so standard laptops & 1080p screens keep 100% of both devices cleanly inside the sticky viewport.
 */
export const UnifiedAppsPreview = () => {
  const { locale } = useTranslation();
  const isAr = locale === "ar";
  const [mode, setMode] = useState<DeviceStageMode>("duo");

  const modes: { id: DeviceStageMode; label: string; icon: React.ElementType }[] = [
    {
      id: "duo",
      label: isAr ? "العرض المزدوج" : "Duo Stage",
      icon: Layers,
    },
    {
      id: "mobile",
      label: "iOS & Android",
      icon: Smartphone,
    },
    {
      id: "desktop",
      label: "Desktop",
      icon: Monitor,
    },
  ];

  return (
    <div className="relative space-y-2.5 min-[2000px]:space-y-3.5 select-none">
      {/* Ultra-Wide Only (>= 2000px) Studio Switcher & Platform Ribbon */}
      <div className="hidden min-[2000px]:flex flex-wrap items-center justify-between gap-2.5">
        <div
          dir="ltr"
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10171D]/85 border border-white/10 font-mono text-[10.5px] text-gray-300"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
          <span className="text-[#E9B97E] font-semibold">1 Codebase</span>
          <span className="text-white/25">→</span>
          <span>iOS · Android · Desktop</span>
        </div>

        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#10171D]/90 border border-white/10 backdrop-blur-md">
          {modes.map((m) => {
            const Icon = m.icon;
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[10.5px] transition-all cursor-pointer ${
                  active
                    ? "bg-[#090D10] text-white font-bold border border-[#DDA15E]/50 shadow-sm"
                    : "text-gray-400 hover:text-gray-200 border border-transparent"
                }`}
              >
                <Icon className={`w-3 h-3 ${active ? "text-[#DDA15E]" : "text-gray-500"}`} />
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Hardware Composition Stage */}
      {mode === "duo" && (
        <div className="relative">
          {/* Mobile (< sm): Centered interactive phone bezel */}
          <div className="sm:hidden py-1">
            <NoorakPhoneMockup />
          </div>

          {/* Tablet, 1080p & Ultra-Wide (sm+): Flush Desktop + Foreground Floating Phone (zero bottom clipping) */}
          <div className="hidden sm:block relative">
            <div className="w-full pe-14 xl:pe-16 min-[2000px]:pe-24">
              <NoorakDesktopMockup />
            </div>

            <div className="absolute bottom-0 end-0 z-20 w-[256px] xl:w-[264px] origin-bottom-right rtl:origin-bottom-left scale-[0.54] xl:scale-[0.58] min-[2000px]:scale-[0.72] drop-shadow-[0_24px_48px_rgba(0,0,0,0.94)] transition-transform duration-300 hover:scale-[0.57] xl:hover:scale-[0.61] min-[2000px]:hover:scale-[0.75]">
              <NoorakPhoneMockup />
            </div>
          </div>

          {/* Compact Bottom Telemetry Strip */}
          <div
            dir="ltr"
            className="hidden sm:inline-flex items-center gap-2 mt-2.5 px-3 py-1 rounded-full bg-[#0D141A]/95 border border-[#2A6F7D]/45 font-mono text-[10px] text-gray-300 shadow-lg"
          >
            <span className="text-[#DDA15E] font-bold">1 Codebase</span>
            <span className="text-white/20">·</span>
            <span>iOS · Android · Desktop</span>
            <span className="text-white/20">·</span>
            <span className="text-emerald-400">60 FPS Offline-First</span>
          </div>
        </div>
      )}

      {mode === "mobile" && (
        <div className="py-1 flex flex-col items-center">
          <NoorakPhoneMockup />
        </div>
      )}

      {mode === "desktop" && (
        <div className="py-1">
          <NoorakDesktopMockup />
        </div>
      )}
    </div>
  );
};
