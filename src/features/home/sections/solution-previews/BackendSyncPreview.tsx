"use client";

import React, { useState } from "react";
import {
  Database,
  Lock,
  RefreshCw,
  ShieldCheck,
  Terminal,
  Zap,
} from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";

/**
 * Frameless Workstation System Terminal & SignalR Multi-Branch Sync Bezel
 * demonstrating 4-tier RBAC tenant isolation and ~22ms WebSocket broadcasts.
 */
export const BackendSyncPreview = () => {
  const { locale } = useTranslation();
  const isAr = locale === "ar";

  const [role, setRole] = useState<"owner" | "manager" | "cashier">("owner");
  const [eventSeq, setEventSeq] = useState(412);
  const [isSyncing, setIsSyncing] = useState(false);

  const triggerSync = () => {
    setIsSyncing(true);
    setEventSeq((n) => n + 1);
    setTimeout(() => setIsSyncing(false), 450);
  };

  const roleMeta = {
    owner: {
      label: isAr ? "مالك (كل الفروع)" : "Owner",
      tenantTag: "ALL_TENANTS",
      scope: isAr
        ? "رؤية مجمّعة لكل الفروع · سجلات التدقيق المالي"
        : "Cross-Branch Analytics · Financial Audit Logs",
    },
    manager: {
      label: isAr ? "مدير فرع" : "Manager",
      tenantTag: "BRANCH_04",
      scope: isAr
        ? "عزل صارم لبيانات الفرع فقط · المخزون والورديات"
        : "Isolated Tenant #04 Only · Inventory & Shifts",
    },
    cashier: {
      label: isAr ? "كاشير POS" : "Cashier",
      tenantTag: "POS_TERM_02",
      scope: isAr
        ? "إدخال الطلبات فقط · بث لحظي للصالة والمطبخ"
        : "Scoped Checkout Only · Live Kitchen & Floor Sync",
    },
  };

  return (
    <div className="relative select-none">
      {/* Workstation Metallic Dark Window Chassis */}
      <div className="rounded-2xl p-[1.5px] bg-gradient-to-b from-white/20 via-white/[0.08] to-[#2A6F7D]/40 shadow-[0_28px_75px_rgba(0,0,0,0.88)]">
        <div className="rounded-[15px] bg-[#060A0D] overflow-hidden">
          {/* Workstation Window Titlebar */}
          <div
            dir="ltr"
            className="px-3.5 py-2.5 bg-[#0B1116] border-b border-white/10 flex items-center justify-between gap-2"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/75" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/75" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]/75" />
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-gray-300 truncate">
                <Terminal className="w-3 h-3 text-[#DDA15E] shrink-0" />
                <span className="truncate">mot7km-sync-hub — .NET Core · NestJS</span>
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 font-mono text-[10px] text-emerald-300 font-bold shrink-0">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>WS 22ms</span>
            </span>
          </div>

          <div className="p-4 sm:p-5 space-y-4">
            {/* RBAC Role Switcher + Broadcast Trigger */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#0C1217] border border-white/10">
                {(["owner", "manager", "cashier"] as const).map((rKey) => {
                  const active = role === rKey;
                  return (
                    <button
                      key={rKey}
                      type="button"
                      onClick={() => setRole(rKey)}
                      className={`px-2.5 py-1 rounded-lg font-mono text-[10.5px] transition-all cursor-pointer ${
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
                <span>{isAr ? "بث حدث SignalR" : "Push SignalR Delta"}</span>
              </button>
            </div>

            {/* 3-Node Pipeline Topology */}
            <div dir="ltr" className="grid grid-cols-3 gap-2 font-mono">
              <div
                className={`p-3 rounded-xl bg-[#0D1419] border transition-colors space-y-1 ${
                  isSyncing ? "border-[#DDA15E]" : "border-white/[0.08]"
                }`}
              >
                <div className="flex items-center justify-between text-[9.5px] text-gray-400">
                  <span>01 · EDGE</span>
                  <Zap className="w-3 h-3 text-[#DDA15E]" />
                </div>
                <div className="text-[11px] font-bold text-white truncate">POS & Mobile</div>
                <div className="text-[9.5px] text-gray-400 truncate">SQLite Queue</div>
              </div>

              <div
                className={`p-3 rounded-xl bg-[#0D1419] border transition-colors space-y-1 ${
                  isSyncing ? "border-[#DDA15E]" : "border-[#2A6F7D]/50"
                }`}
              >
                <div className="flex items-center justify-between text-[9.5px] text-gray-400">
                  <span>02 · API</span>
                  <Lock className="w-3 h-3 text-emerald-400" />
                </div>
                <div className="text-[11px] font-bold text-white truncate">.NET & NestJS</div>
                <div className="text-[9.5px] text-emerald-400 truncate">JWT + RBAC</div>
              </div>

              <div
                className={`p-3 rounded-xl bg-[#0D1419] border transition-colors space-y-1 ${
                  isSyncing ? "border-[#DDA15E]" : "border-white/[0.08]"
                }`}
              >
                <div className="flex items-center justify-between text-[9.5px] text-gray-400">
                  <span>03 · CORE</span>
                  <Database className="w-3 h-3 text-[#DDA15E]" />
                </div>
                <div className="text-[11px] font-bold text-white truncate">PostgreSQL</div>
                <div className="text-[9.5px] text-[#E9B97E] truncate">SignalR Hub</div>
              </div>
            </div>

            {/* Live Tenant Guard & Structured Stream Output */}
            <div className="rounded-xl bg-[#040709] border border-white/[0.08] p-3 space-y-2 font-mono text-[10.5px]">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/[0.06]">
                <span className="inline-flex items-center gap-1.5 text-[#E9B97E] font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#DDA15E] shrink-0" />
                  <span>{roleMeta[role].scope}</span>
                </span>
              </div>

              <div dir="ltr" className="space-y-1 text-[10px] leading-relaxed">
                <div className="flex items-center justify-between text-gray-400">
                  <span className="truncate">
                    <span className="text-[#2A6F7D]">[GUARD]</span> scope=
                    <span className="text-gray-200">{roleMeta[role].tenantTag}</span> · jwt_verified=true
                  </span>
                  <span className="text-emerald-400 font-bold shrink-0">ALLOW</span>
                </div>
                <div className="flex items-center justify-between text-gray-300">
                  <span className="truncate">
                    <span className="text-[#DDA15E]">[HUB]</span> OrderDelta#{eventSeq} → broadcast to floor &amp; kitchen
                  </span>
                  <span className="text-emerald-400 font-bold shrink-0">200 OK</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
