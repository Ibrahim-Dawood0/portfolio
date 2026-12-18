"use client";

import React, { useState } from "react";
import { m } from "framer-motion";
import { Check, Copy, FileCode2, Gauge, Sparkles } from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";
import { LUXURY_EASE } from "@/components/motion/SectionChoreography";
import type { ProductionCodeDiff } from "@/data/systemDesignData";

interface ProductionCodeDiffStageProps {
  diff: ProductionCodeDiff;
  direction?: 1 | -1;
}

export const ProductionCodeDiffStage = ({
  diff,
  direction = 1,
}: ProductionCodeDiffStageProps) => {
  const { t, locale } = useTranslation();
  const isAr = locale === "ar";
  const [variant, setVariant] = useState<"after" | "before">("after");
  const [copied, setCopied] = useState(false);

  const isAfter = variant === "after";
  const activeCode = isAfter ? diff.afterCode : diff.beforeCode;
  const activeFile = isAfter ? diff.afterFile : diff.beforeFile;
  const activeSummary = isAfter
    ? isAr
      ? diff.afterSummaryAr
      : diff.afterSummaryEn
    : isAr
      ? diff.beforeSummaryAr
      : diff.beforeSummaryEn;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <m.div
      key={diff.id}
      initial={{ opacity: 0, y: direction * 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: direction * -14 }}
      transition={{ duration: 0.3, ease: LUXURY_EASE }}
      className="flex flex-col gap-4"
    >
      {/* Header + Real Before/After Switch */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#0C1319]/90 p-5 sm:p-6 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase rtl:normal-case tracking-[0.2em] rtl:tracking-normal text-[#DDA15E]">
              {isAr ? diff.tagAr : diff.tagEn}
            </span>
            <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#F3F5F6]">
              {isAr ? diff.titleAr : diff.titleEn}
            </h3>
            <p className="mt-1 text-xs text-[#94A3B8]">
              {isAr ? diff.projectAr : diff.projectEn}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t("workAtelier.diffToggleLabel")}
            className="inline-flex items-center p-1 rounded-full border border-white/10 bg-[#070B0E] self-start sm:self-center shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!isAfter}
              onClick={() => setVariant("before")}
              className={`min-h-[44px] sm:min-h-[38px] px-3.5 py-1.5 rounded-full font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                !isAfter
                  ? "bg-amber-500/20 text-amber-200 border border-amber-400/35"
                  : "text-[#94A3B8] hover:text-[#F3F5F6]"
              }`}
            >
              {t("workAtelier.beforeLabel")}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isAfter}
              onClick={() => setVariant("after")}
              className={`min-h-[44px] sm:min-h-[38px] px-3.5 py-1.5 rounded-full font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                isAfter
                  ? "bg-[#DDA15E]/20 text-[#E9B97E] border border-[#DDA15E]/40"
                  : "text-[#94A3B8] hover:text-[#F3F5F6]"
              }`}
            >
              {t("workAtelier.afterLabel")}
            </button>
          </div>
        </div>

        {/* Before vs After Impact Readout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div
            className={`rounded-xl border px-4 py-3 flex items-center justify-between gap-3 transition-opacity ${
              !isAfter
                ? "border-amber-400/35 bg-amber-500/[0.06] opacity-100"
                : "border-white/[0.06] bg-white/[0.015] opacity-65"
            }`}
          >
            <div className="flex items-center gap-2">
              <Gauge className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
              <span className="font-mono text-[10px] uppercase rtl:normal-case tracking-wider rtl:tracking-normal text-[#94A3B8]">
                {t("workAtelier.beforeLabel")}
              </span>
            </div>
            <span dir={isAr ? undefined : "ltr"} className="font-mono text-xs font-semibold text-amber-200">
              {isAr ? diff.beforeMetricAr : diff.beforeMetricEn}
            </span>
          </div>

          <div
            className={`rounded-xl border px-4 py-3 flex items-center justify-between gap-3 transition-opacity ${
              isAfter
                ? "border-[#DDA15E]/35 bg-[#DDA15E]/[0.08] opacity-100"
                : "border-white/[0.06] bg-white/[0.015] opacity-65"
            }`}
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#DDA15E] shrink-0" aria-hidden="true" />
              <span className="font-mono text-[10px] uppercase rtl:normal-case tracking-wider rtl:tracking-normal text-[#94A3B8]">
                {t("workAtelier.afterLabel")}
              </span>
            </div>
            <span dir={isAr ? undefined : "ltr"} className="font-mono text-xs font-semibold text-[#E9B97E]">
              {isAr ? diff.afterMetricAr : diff.afterMetricEn}
            </span>
          </div>
        </div>
      </div>

      {/* Live Code Block */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#070B0E] overflow-hidden">
        <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-white/[0.07] bg-[#0C1319]/80">
          <div className="flex items-center gap-2 min-w-0">
            <FileCode2 className="w-4 h-4 text-[#DDA15E] shrink-0" aria-hidden="true" />
            <span
              dir="ltr"
              className="font-mono text-xs text-[#CBD5E1] truncate"
            >
              {activeFile}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[34px] px-3 py-1.5 rounded-lg border border-white/10 bg-white/[0.03] hover:border-[#DDA15E]/40 text-xs font-mono text-[#CBD5E1] hover:text-[#E9B97E] transition-colors cursor-pointer shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#DDA15E]" aria-hidden="true" />
                <span>{t("workAtelier.copiedCode")}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t("workAtelier.copyCode")}</span>
              </>
            )}
          </button>
        </div>

        <pre
          dir="ltr"
          className="p-4 sm:p-5 overflow-x-auto lg:max-h-[36svh] xl:max-h-[42svh] overflow-y-auto text-xs sm:text-[13px] leading-relaxed font-mono text-[#E2E8F0]"
        >
          <code>{activeCode}</code>
        </pre>

        <div className="px-4 sm:px-5 py-3.5 border-t border-white/[0.07] bg-[#0C1319]/60">
          <p className="text-xs sm:text-[13px] text-[#CBD5E1] leading-relaxed">
            {activeSummary}
          </p>
        </div>
      </div>
    </m.div>
  );
};
