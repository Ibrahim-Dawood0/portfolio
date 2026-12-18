"use client";

import React, { useState } from "react";
import { Layers, Monitor, Smartphone } from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";
import { NoorakDesktopMockup } from "../noorak-mockups/NoorakDesktopMockup";
import { NoorakPhoneMockup } from "../noorak-mockups/NoorakPhoneMockup";

type DeviceStageMode = "duo" | "mobile" | "desktop";

/**
 * Compact Multi-Device Hardware Stage (Desktop + Phone) calibrated so 100% of both
 * devices remain completely unclipped inside standard 1080p laptop sticky viewports.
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
    <div className="relative space-y-2 min-[2000px]:space-y-3 select-none">
      {/* Ultra-Wide Only (>= 2000px) Studio Switcher Ribbon */}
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
          {/* Mobile (< sm): Compact scaled phone preview */}
          <div className="sm:hidden h-[360px] flex justify-center overflow-hidden">
            <div className="origin-top scale-[0.72]">
              <NoorakPhoneMockup />
            </div>
          </div>

          {/* Laptop, 1080p & 2K (sm+): Proportionally scaled Desktop + Overlapping Phone */}
          <div className="hidden sm:block relative h-[270px] xl:h-[300px] min-[2000px]:h-[395px] w-full">
            <div className="w-[116%] xl:w-[112%] origin-top-left rtl:origin-top-right scale-[0.72] xl:scale-[0.78] min-[2000px]:w-[88%] min-[2000px]:scale-[0.95]">
              <NoorakDesktopMockup />
            </div>

            <div className="absolute bottom-0 end-0 z-20 w-[264px] origin-bottom-right rtl:origin-bottom-left scale-[0.46] xl:scale-[0.51] min-[2000px]:scale-[0.68] drop-shadow-[0_18px_36px_rgba(0,0,0,0.85)] transition-transform duration-300 hover:scale-[0.50] xl:hover:scale-[0.54] min-[2000px]:hover:scale-[0.71]">
              <NoorakPhoneMockup />
            </div>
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
