"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  BarChart3,
  Gauge,
  Globe,
  Lock,
  Search,
  Sparkles,
} from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";

/**
 * Frameless Arc/macOS Browser Hardware Mockup rendering the live Noorak Next.js 16 Portal
 * (`https://noorak.vercel.app/`) alongside an Executive Multi-Branch SaaS KPI Dashboard view.
 */
export const WebPortalsPreview = () => {
  const { locale } = useTranslation();
  const isAr = locale === "ar";
  const [viewMode, setViewMode] = useState<"portal" | "dashboard">("portal");

  return (
    <div className="relative select-none">
      {/* Titanium Dark Browser Window Bezel */}
      <div className="rounded-2xl p-[1px] bg-gradient-to-b from-white/20 via-white/[0.08] to-[#2A6F7D]/35 shadow-xl shadow-black/50">
        <div className="rounded-[15px] bg-[#070B0E] overflow-hidden">
          {/* Top Arc / Safari Browser Chrome */}
          <div className="px-3.5 py-2 bg-[#0C1217] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5" dir="ltr">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/75" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/75" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]/75" />
              </div>

              <a
                href="https://noorak.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#070B0E] hover:bg-[#10171D] border border-white/10 hover:border-[#DDA15E]/45 text-[10.5px] font-mono text-gray-300 hover:text-white transition-colors group"
              >
                <Lock className="w-2.5 h-2.5 text-emerald-400 shrink-0" />
                <span>
                  {viewMode === "portal" ? "noorak.vercel.app" : "app.mot7km.com/owner"}
                </span>
                <ArrowUpRight className="w-2.5 h-2.5 text-[#DDA15E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Segmented Mode Pill — Interactive Across Mobile, Tablet & Desktop */}
            <div className="inline-flex items-center gap-1 p-0.5 rounded-full bg-[#070B0E] border border-white/10">
              <button
                type="button"
                onClick={() => setViewMode("portal")}
                className={`min-h-[36px] sm:min-h-[30px] px-2.5 py-1 rounded-full font-mono text-[10.5px] transition-all cursor-pointer ${
                  viewMode === "portal"
                    ? "bg-[#10171D] text-white font-bold border border-[#DDA15E]/45"
                    : "text-gray-400 hover:text-gray-200 border border-transparent"
                }`}
              >
                {isAr ? "البوابة الحية" : "Live Portal"}
              </button>
              <button
                type="button"
                onClick={() => setViewMode("dashboard")}
                className={`min-h-[36px] sm:min-h-[30px] px-2.5 py-1 rounded-full font-mono text-[10.5px] transition-all cursor-pointer ${
                  viewMode === "dashboard"
                    ? "bg-[#10171D] text-white font-bold border border-[#DDA15E]/45"
                    : "text-gray-400 hover:text-gray-200 border border-transparent"
                }`}
              >
                {isAr ? "لوحة SaaS" : "SaaS Dashboard"}
              </button>
            </div>
          </div>

          {/* Browser Viewport */}
          {viewMode === "portal" ? (
            <div className="relative h-[220px] sm:h-[255px] xl:h-[275px] min-[2000px]:h-[345px] w-full overflow-hidden bg-[#060A0D]">
              <Image
                src="/assets/projectImages/noorak-web.jpg"
                alt="Noorak Official Bilingual Web Portal — Next.js 16 & Supabase"
                width={1280}
                height={800}
                sizes="(max-width: 1024px) 94vw, 48vw"
                className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
              />
              {/* Subtle Bottom Editorial Vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#070B0E] via-[#070B0E]/45 to-transparent"
              />

              {/* Direct Live Visit Overlay Chip */}
              <a
                href="https://noorak.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 start-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#090D10]/90 hover:bg-[#10171D] border border-[#DDA15E]/45 text-[#E9B97E] font-mono text-[10.5px] font-bold backdrop-blur-md transition-colors"
              >
                <Globe className="w-3 h-3 text-[#DDA15E]" />
                <span>{isAr ? "زيارة الموقع الحي" : "Open noorak.vercel.app"}</span>
                <ArrowUpRight className="w-3 h-3 rtl:-scale-x-100" />
              </a>
            </div>
          ) : (
            <div className="p-4 sm:p-5 space-y-4 bg-[#070B0E]">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono">
                <div className="p-3 rounded-xl bg-[#10171D] border border-white/[0.08] space-y-1">
                  <span className="text-[10px] text-gray-400 block">
                    {isAr ? "الفروع النشطة" : "Active Branches"}
                  </span>
                  <span className="text-base sm:text-lg font-bold text-white tabular-nums">
                    12 / 12
                  </span>
                  <span className="text-[10px] text-emerald-400 block">100% Synced</span>
                </div>
                <div className="p-3 rounded-xl bg-[#10171D] border border-white/[0.08] space-y-1">
                  <span className="text-[10px] text-gray-400 block">
                    {isAr ? "نمو التحويل" : "Funnel Lift"}
                  </span>
                  <span className="text-base sm:text-lg font-bold text-[#DDA15E] tabular-nums">
                    +38.4%
                  </span>
                  <span className="text-[10px] text-gray-400 block">QR & Web</span>
                </div>
                <div className="p-3 rounded-xl bg-[#10171D] border border-white/[0.08] space-y-1">
                  <span className="text-[10px] text-gray-400 block">
                    {isAr ? "نطاق الصلاحية" : "Access Scope"}
                  </span>
                  <span className="text-base sm:text-lg font-bold text-white">4-Tier</span>
                  <span className="text-[10px] text-[#E9B97E] block">Owner RBAC</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#10171D]/90 border border-white/[0.08] space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white font-semibold flex items-center gap-1.5">
                    <BarChart3 className="w-3.5 h-3.5 text-[#DDA15E]" />
                    <span>
                      {isAr
                        ? "مؤشرات المبيعات والفروع اللحظية"
                        : "Multi-Branch Revenue & Order Telemetry"}
                    </span>
                  </span>
                  <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    <span>SignalR Live</span>
                  </span>
                </div>

                <div className="h-24 flex items-end gap-2 pt-2 px-1">
                  {[38, 54, 49, 71, 65, 86, 95].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 flex flex-col items-center h-full justify-end"
                    >
                      <div
                        style={{ height: `${h}%` }}
                        className={`w-full rounded-t-md transition-all duration-500 ${
                          i >= 5 ? "bg-[#DDA15E]" : "bg-[#2A6F7D]/65"
                        }`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Compact Core Web Vitals & GEO Telemetry Strip */}
      <div
        dir="ltr"
        className="mt-2 inline-flex flex-wrap items-center gap-2.5 px-3 py-1 rounded-full bg-[#0D151B]/95 border border-white/12 font-mono text-[10px] shadow-md"
      >
        <span className="inline-flex items-center gap-1 text-emerald-400 font-bold">
          <Gauge className="w-3.5 h-3.5" />
          <span>99 Speed Score</span>
        </span>
        <span className="text-white/20">·</span>
        <span className="inline-flex items-center gap-1 text-gray-200">
          <Search className="w-3 h-3 text-[#DDA15E]" />
          <span>Google SEO Ready</span>
        </span>
        <span className="text-white/20">·</span>
        <span className="text-[#E9B97E] font-semibold">Next.js</span>
      </div>
    </div>
  );
};
