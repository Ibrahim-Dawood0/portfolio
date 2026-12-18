"use client";

import React, { useState } from "react";
import {
  Database,
  Globe,
  Monitor,
  RefreshCw,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";

/**
 * Interactive Connected Ecosystem Showcase (`04`):
 * Demonstrates Mobile App + Desktop POS + Owner Web Panel operating together
 * as one real-time synchronized business system.
 */
export const BackendSyncPreview = () => {
  const { locale } = useTranslation();
  const isAr = locale === "ar";

  const [role, setRole] = useState<"customer" | "cashier" | "owner">("customer");
  const [eventSeq, setEventSeq] = useState(418);
  const [isSyncing, setIsSyncing] = useState(false);

  const triggerSync = () => {
    setIsSyncing(true);
    setEventSeq((n) => n + 1);
    setTimeout(() => setIsSyncing(false), 450);
  };

  const roleMeta = {
    customer: {
      label: isAr ? "عميل (موبايل)" : "Customer (Mobile)",
      tenantTag: "MOBILE_APP",
      scope: isAr
        ? "العميل يطلب من الموبايل ← الفاتورة تصل فوراً لكاشير الفرع"
        : "Customer places order on Mobile → reaches store POS & owner live",
      logLine: isAr
        ? `طلب #${eventSeq} من الموبايل وصل لفرع 04 ولشاشة المالك`
        : `Order #${eventSeq} from Mobile synced to Branch 04 POS & Owner`,
    },
    cashier: {
      label: isAr ? "كاشير (ديسكتوب POS)" : "Cashier (Desktop POS)",
      tenantTag: "DESKTOP_POS",
      scope: isAr
        ? "الكاشير يسجل الطلب محلياً ← يتحدث في المطبخ والويب بدون تعطّل"
        : "Cashier rings bill offline or online → updates kitchen & cloud",
      logLine: isAr
        ? `فاتورة #${eventSeq} محفوظة محلياً ومرفوعة للسحابة في ~25ms`
        : `Ticket #${eventSeq} printed locally & synced across cloud (~25ms)`,
    },
    owner: {
      label: isAr ? "مالك (ويب وسحابة)" : "Owner (Web Panel)",
      tenantTag: "ALL_BRANCHES",
      scope: isAr
        ? "المالك يتابع مبيعات الفروع وصلاحيات الفريق من لوحة ويب واحدة"
        : "Owner monitors live revenue & controls staff roles across branches",
      logLine: isAr
        ? `تحديث #${eventSeq} لتقرير الفروع وصلاحيات الوردية على الويب`
        : `Report #${eventSeq} refreshed live across 4 branch permissions`,
    },
  };

  return (
    <div className="relative select-none">
      {/* Dark Titanium Ecosystem Bezel */}
      <div className="rounded-2xl p-[1px] bg-gradient-to-b from-white/20 via-white/[0.08] to-[#2A6F7D]/40 shadow-xl shadow-black/50">
        <div className="rounded-[15px] bg-[#070B0E] overflow-hidden">
          {/* Workstation Top Chrome */}
          <div className="px-3.5 py-2 bg-[#0C1217] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-[10.5px]" dir="ltr">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-white font-semibold">
                CONNECTED ECOSYSTEM · MOBILE + POS + WEB
              </span>
            </div>

            <div dir="ltr" className="flex items-center gap-2 font-mono text-[10px]">
              <span className="px-2 py-0.5 rounded-md bg-[#10171D] border border-white/10 text-[#DDA15E] font-bold">
                SignalR ~25ms
              </span>
              <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold">
                100% Synced
              </span>
            </div>
          </div>

          <div className="p-3.5 sm:p-4 space-y-3">
            {/* Role Perspective Switcher + Live Sync Trigger */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#0C1217] border border-white/10">
                {(["customer", "cashier", "owner"] as const).map((rKey) => {
                  const active = role === rKey;
                  return (
                    <button
                      key={rKey}
                      type="button"
                      onClick={() => setRole(rKey)}
                      className={`min-h-[38px] sm:min-h-[32px] px-2.5 py-1 rounded-lg font-mono text-[10px] sm:text-[10.5px] transition-colors cursor-pointer ${
                        active
                          ? "bg-[#152129] text-white font-bold border border-[#DDA15E]/50"
                          : "text-gray-400 hover:text-gray-200 border border-transparent"
                      }`}
                    >
                      {roleMeta[rKey].label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={triggerSync}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#10171D] hover:bg-[#152129] border border-[#2A6F7D]/70 hover:border-[#DDA15E]/60 text-[#E9B97E] font-mono text-[10.5px] font-bold transition-colors cursor-pointer"
              >
                <RefreshCw className={`w-3 h-3 ${isSyncing ? "animate-spin" : ""}`} />
                <span>{isAr ? "محاكاة مزامنة حية" : "Trigger Live Sync"}</span>
              </button>
            </div>

            {/* 3-Node Connected Loop: Mobile App -> Desktop POS -> Web Cloud */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono">
              <div
                className={`p-3 rounded-xl bg-[#0D1419] border transition-colors space-y-1 ${
                  role === "customer" || isSyncing
                    ? "border-[#DDA15E]"
                    : "border-white/[0.08]"
                }`}
              >
                <div className="flex items-center justify-between text-[9.5px] text-gray-400">
                  <span dir="ltr">01 · MOBILE</span>
                  <Smartphone className="w-3 h-3 text-[#DDA15E]" />
                </div>
                <div className="text-[11px] font-bold text-white truncate">
                  {isAr ? "تطبيق العميل والمندوب" : "Customer & Staff"}
                </div>
                <div className="text-[9.5px] text-gray-400 truncate">
                  iOS &amp; Android
                </div>
              </div>

              <div
                className={`p-3 rounded-xl bg-[#0D1419] border transition-colors space-y-1 ${
                  role === "cashier" || isSyncing
                    ? "border-[#DDA15E]"
                    : "border-[#2A6F7D]/50"
                }`}
              >
                <div className="flex items-center justify-between text-[9.5px] text-gray-400">
                  <span dir="ltr">02 · DESKTOP</span>
                  <Monitor className="w-3 h-3 text-emerald-400" />
                </div>
                <div className="text-[11px] font-bold text-white truncate">
                  {isAr ? "كاشير الفرع POS" : "Branch Cashier POS"}
                </div>
                <div className="text-[9.5px] text-emerald-400 truncate">
                  Offline First
                </div>
              </div>

              <div
                className={`p-3 rounded-xl bg-[#0D1419] border transition-colors space-y-1 ${
                  role === "owner" || isSyncing
                    ? "border-[#DDA15E]"
                    : "border-white/[0.08]"
                }`}
              >
                <div className="flex items-center justify-between text-[9.5px] text-gray-400">
                  <span dir="ltr">03 · WEB &amp; CLOUD</span>
                  <Globe className="w-3 h-3 text-[#DDA15E]" />
                </div>
                <div className="text-[11px] font-bold text-white truncate">
                  {isAr ? "لوحة المالك والويب" : "Owner Dashboard"}
                </div>
                <div className="text-[9.5px] text-[#E9B97E] truncate">
                  All Branches Live
                </div>
              </div>
            </div>

            {/* Live Connected Event Feed */}
            <div className="rounded-xl bg-[#040709] border border-white/[0.08] p-3 space-y-2 font-mono text-[10.5px]">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/[0.06]">
                <span className="inline-flex items-center gap-1.5 text-[#E9B97E] font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#DDA15E] shrink-0" />
                  <span>{roleMeta[role].scope}</span>
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 text-[10px] text-gray-300">
                <span className="inline-flex items-center gap-1.5 truncate">
                  <Database className="w-3 h-3 text-[#2A6F7D] shrink-0" />
                  <span className="truncate">{roleMeta[role].logLine}</span>
                </span>
                <span dir="ltr" className="text-emerald-400 font-bold shrink-0">
                  SYNCED
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
