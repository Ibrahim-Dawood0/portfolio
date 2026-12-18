"use client";

import React, { useState } from "react";
import { Check, Monitor, Printer, Receipt, Search, WifiOff } from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";
import { NoorakDesktopMockup } from "../noorak-mockups/NoorakDesktopMockup";

type DesktopMode = "pos" | "noorak";

/**
 * Interactive Standalone Desktop Systems & POS Showcase (`02`):
 * Switches cleanly between a Mot7km Offline Restaurant POS register
 * and the wide Noorak Windows Desktop hub — zero mobile overlay clutter.
 */
export const DesktopSystemsPreview = () => {
  const { locale } = useTranslation();
  const isAr = locale === "ar";
  const [mode, setMode] = useState<DesktopMode>("pos");

  const posItems = isAr
    ? [
        { name: "وجبة برجر سبيشال", qty: "×2", price: "340 ج.م" },
        { name: "بيتزا مارجريتا كبيرة", qty: "×1", price: "220 ج.م" },
        { name: "مشروب غازي بارد", qty: "×3", price: "90 ج.م" },
      ]
    : [
        { name: "Signature Burger Meal", qty: "×2", price: "340 EGP" },
        { name: "Large Margherita Pizza", qty: "×1", price: "220 EGP" },
        { name: "Chilled Craft Soda", qty: "×3", price: "90 EGP" },
      ];

  return (
    <div className="relative rounded-2xl p-[1px] bg-gradient-to-b from-white/20 via-white/[0.08] to-[#2A6F7D]/35 shadow-xl shadow-black/50 select-none">
      <div className="rounded-[15px] bg-[#070B0E] overflow-hidden">
        {/* Desktop Window Chrome + Interactive Mode Switcher */}
        <div className="px-3.5 py-2 bg-[#0C1217] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2" dir="ltr">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/75" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/75" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]/75" />
            <span className="ms-1.5 font-mono text-[10.5px] text-gray-300 font-semibold flex items-center gap-1.5">
              <Monitor className="w-3 h-3 text-[#DDA15E]" />
              <span>
                {mode === "pos"
                  ? isAr
                    ? "كاشير متحكم — Windows POS"
                    : "Mot7km Desktop POS · Windows / macOS"
                  : isAr
                    ? "نُورَك — نسخة سطح المكتب"
                    : "Noorak Windows Suite · Native Desktop"}
              </span>
            </span>
          </div>

          <div className="inline-flex items-center gap-1 p-0.5 rounded-full bg-[#070B0E] border border-white/10">
            <button
              type="button"
              onClick={() => setMode("pos")}
              className={`px-2.5 py-1 rounded-full font-mono text-[10px] transition-colors cursor-pointer ${
                mode === "pos"
                  ? "bg-[#152129] text-white font-bold border border-[#DDA15E]/45"
                  : "text-gray-400 hover:text-gray-200 border border-transparent"
              }`}
            >
              {isAr ? "نظام كاشير POS" : "POS Register"}
            </button>
            <button
              type="button"
              onClick={() => setMode("noorak")}
              className={`px-2.5 py-1 rounded-full font-mono text-[10px] transition-colors cursor-pointer ${
                mode === "noorak"
                  ? "bg-[#152129] text-white font-bold border border-[#DDA15E]/45"
                  : "text-gray-400 hover:text-gray-200 border border-transparent"
              }`}
            >
              {isAr ? "نُورَك ديسكتوب" : "Noorak Desktop"}
            </button>
          </div>
        </div>

        {/* Bounded Desktop Stage */}
        {mode === "pos" ? (
          <div className="p-3.5 sm:p-4 min-h-[230px] sm:h-[250px] xl:h-[268px] flex flex-col justify-between bg-[#070B0E]">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 h-full">
              {/* Fast Cashier Item Lookup & Table Grid */}
              <div className="sm:col-span-7 flex flex-col justify-between space-y-2.5 rounded-xl bg-[#0D1419] border border-white/[0.08] p-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#070B0E] border border-white/10 text-[10.5px] font-mono text-gray-300 flex-1">
                    <Search className="w-3 h-3 text-[#DDA15E]" />
                    <span>{isAr ? "بحث فوري بالاسم أو الباركود..." : "Instant SKU / Barcode search..."}</span>
                  </div>
                  <span
                    dir="ltr"
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 font-mono text-[9.5px] text-emerald-400 font-bold"
                  >
                    <WifiOff className="w-3 h-3" />
                    <span>OFFLINE OK</span>
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 font-mono text-[10px]">
                  {[
                    { code: "T-04", status: isAr ? "طاولة مفتوحة" : "Active Table", active: true },
                    { code: "T-07", status: isAr ? "تجهيز مطبخ" : "Kitchen Queue", active: false },
                    { code: "TK-19", status: isAr ? "تيك أواي" : "Takeaway", active: false },
                  ].map((tbl) => (
                    <div
                      key={tbl.code}
                      className={`p-2 rounded-lg border ${
                        tbl.active
                          ? "bg-[#152129] border-[#DDA15E]/50 text-white"
                          : "bg-[#090E12] border-white/[0.06] text-gray-300"
                      }`}
                    >
                      <div className="font-bold text-[#DDA15E]">{tbl.code}</div>
                      <div className="text-[9.5px] text-gray-400 truncate mt-0.5">{tbl.status}</div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-white/[0.06] font-mono text-[10px] text-gray-400">
                  <span className="inline-flex items-center gap-1 text-emerald-400">
                    <Check className="w-3 h-3" />
                    <span>{isAr ? "محفوظ محلياً في SQLite" : "Local SQLite Queue Saved"}</span>
                  </span>
                  <span>{isAr ? "الوردية #12 نشطة" : "Shift #12 Open"}</span>
                </div>
              </div>

              {/* Active Receipt Summary */}
              <div className="sm:col-span-5 flex flex-col justify-between rounded-xl bg-[#0D1419] border border-[#DDA15E]/25 p-3 font-mono">
                <div className="flex items-center justify-between text-[10.5px] pb-2 border-b border-white/[0.08]">
                  <span className="font-bold text-white flex items-center gap-1.5">
                    <Receipt className="w-3.5 h-3.5 text-[#DDA15E]" />
                    <span>{isAr ? "فاتورة #418" : "Ticket #418"}</span>
                  </span>
                  <span className="text-[9.5px] text-[#E9B97E]">T-04</span>
                </div>

                <div className="space-y-1.5 py-2 text-[10.5px]">
                  {posItems.map((item) => (
                    <div key={item.name} className="flex items-center justify-between gap-2 text-gray-300">
                      <span className="truncate">
                        {item.name} <span className="text-gray-500">{item.qty}</span>
                      </span>
                      <span dir="ltr" className="text-white font-semibold shrink-0 tabular-nums">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between gap-2">
                  <div>
                    <span className="block text-[9px] text-gray-400">{isAr ? "الإجمالي" : "TOTAL"}</span>
                    <span dir="ltr" className="text-sm font-bold text-[#DDA15E] tabular-nums">
                      {isAr ? "650 ج.م" : "650 EGP"}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#DDA15E] text-[#090D10] text-[10px] font-bold">
                    <Printer className="w-3 h-3" />
                    <span>{isAr ? "طباعة وحفظ" : "Print & Sync"}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="min-h-[230px] sm:h-[250px] xl:h-[268px] overflow-x-auto overflow-y-hidden no-scrollbar sm:overflow-hidden flex justify-start sm:justify-center items-start bg-[#060A0D] p-2">
            <div className="min-w-[600px] sm:min-w-0 sm:w-[106%] sm:origin-top sm:scale-[0.82] xl:scale-[0.84]">
              <NoorakDesktopMockup />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
