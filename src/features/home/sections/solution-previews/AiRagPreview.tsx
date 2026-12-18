"use client";

import React, { useState } from "react";
import { Cpu, FileCheck2, SearchCheck, Sparkles } from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";

/**
 * Frameless Studio Tablet Hardware Bezel demonstrating bilingual Hybrid RAG
 * (`ChromaDB ONNX + BM25`) with streamed answers and verified PDF page citations.
 */
export const AiRagPreview = () => {
  const { locale } = useTranslation();
  const isAr = locale === "ar";
  const [selectedIdx, setSelectedIdx] = useState(0);

  const scenarios = isAr
    ? [
        {
          tab: "محاضرة جامعية (StudySync)",
          question: "كيف يمنع نظام التزامن حدوث تعارض عند انقطاع الاتصال؟",
          answer:
            "تُسجَّل التعديلات محلياً بختم زمني تسلسلي داخل قاعدة البيانات أولاً، ثم تُطبَّق عملية الدمج الذري (Idempotent Merge) عند عودة الشبكة دون فقد أي سجل.",
          source: "Lecture_04_Distributed_Systems.pdf",
          page: "صفحة 18",
          score: "99.2% تطابق هجين",
        },
        {
          tab: "دليل تشغيل الشركة (SOP)",
          question: "ما هي صلاحية اعتماد المرتجعات المالية داخل الفروع؟",
          answer:
            "تُنفَّذ المرتجعات خلال 14 يوماً تلقائياً بالفاتورة الرقمية، بينما تتطلب المبالغ الأعلى من الحد المسموح توقيع مدير الفرع عبر صلاحيات RBAC.",
          source: "Branch_Operations_SOP_2026.pdf",
          page: "صفحة 31",
          score: "98.8% تطابق هجين",
        },
      ]
    : [
        {
          tab: "University Lecture (StudySync)",
          question: "How does optimistic offline sync prevent write conflicts on reconnect?",
          answer:
            "Mutations append locally with deterministic lamport timestamps first, then reconcile through idempotent batch endpoints upon network recovery.",
          source: "Lecture_04_Distributed_Systems.pdf",
          page: "Page 18",
          score: "99.2% Hybrid Match",
        },
        {
          tab: "Enterprise SOP Manual",
          question: "What is the branch refund threshold requiring manager sign-off?",
          answer:
            "Refunds within 14 days clear instantly with a verified receipt ID; amounts above the tier limit trigger automatic Branch Manager RBAC approval.",
          source: "Branch_Operations_SOP_2026.pdf",
          page: "Page 31",
          score: "98.8% Hybrid Match",
        },
      ];

  const active = scenarios[selectedIdx];

  return (
    <div className="relative select-none">
      {/* Studio Tablet Metallic Outer Bezel */}
      <div className="rounded-[26px] p-[3px] bg-gradient-to-b from-[#2A6F7D]/55 via-[#18232B] to-[#DDA15E]/35 shadow-[0_28px_75px_rgba(0,0,0,0.88)]">
        <div className="rounded-[23px] bg-[#060B0E] border border-white/[0.06] overflow-hidden">
          {/* Tablet Top Camera / Status Bezel */}
          <div
            dir="ltr"
            className="px-4 py-2 bg-[#0A1015] border-b border-white/[0.08] flex items-center justify-between text-[10px] font-mono text-gray-400"
          >
            <span>10:42 · AI Tutor</span>
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#030507] border border-white/15"
            />
            <span className="inline-flex items-center gap-1 text-emerald-300 font-semibold">
              <Cpu className="w-3 h-3" />
              <span>ONNX + BM25</span>
            </span>
          </div>

          {/* Tablet Screen Workspace */}
          <div className="p-4 sm:p-5 space-y-3.5">
            {/* Prompt Switcher Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {scenarios.map((sc, idx) => {
                const isSelected = selectedIdx === idx;
                return (
                  <button
                    key={sc.tab}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`px-3 py-1.5 rounded-full font-mono text-[10.5px] transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#10171D] text-white font-bold border border-[#DDA15E]/50 shadow-sm"
                        : "bg-[#0B1116] text-gray-400 hover:text-gray-200 border border-white/10"
                    }`}
                  >
                    {sc.tab}
                  </button>
                );
              })}
            </div>

            {/* User Query Row */}
            <div className="p-3 rounded-xl bg-[#0D141A] border border-white/[0.08] flex items-start gap-2.5">
              <SearchCheck className="w-4 h-4 text-[#DDA15E] shrink-0 mt-0.5" />
              <p className="text-xs sm:text-[13.5px] text-white font-medium leading-snug">
                {active.question}
              </p>
            </div>

            {/* Streamed Grounded AI Answer + Mandatory PDF Page Citation */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-[#10171D] via-[#0D151B] to-[#2A6F7D]/15 border border-[#DDA15E]/30 space-y-3">
              <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                <span className="inline-flex items-center gap-1.5 text-[#E9B97E] font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-[#DDA15E]" />
                  <span>{isAr ? "بث مباشر موثق (SSE)" : "Grounded SSE Stream"}</span>
                </span>
                <span className="text-emerald-400 font-bold">{active.score}</span>
              </div>

              <p className="text-xs sm:text-[13px] text-gray-200 font-light leading-relaxed">
                {active.answer}
              </p>

              {/* Verified PDF Citation Card */}
              <div className="p-2.5 rounded-xl bg-[#060A0D]/95 border border-white/10 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="p-1.5 rounded-lg bg-[#DDA15E]/15 text-[#DDA15E] shrink-0">
                    <FileCheck2 className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <span dir="ltr" className="block text-gray-200 font-semibold truncate">
                      {active.source}
                    </span>
                    <span className="text-[#E9B97E]">{active.page}</span>
                  </div>
                </div>

                <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 font-semibold shrink-0">
                  {isAr ? "صفر هلوسة" : "0 Hallucinations"}
                </span>
              </div>
            </div>

            {/* Bottom Tablet Home Pill */}
            <div className="pt-0.5 flex justify-center">
              <span aria-hidden="true" className="h-1 w-16 rounded-full bg-white/15" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
