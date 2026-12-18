"use client";

import React from "react";
import Link from "next/link";
import { m } from "framer-motion";
import { AlertTriangle, ArrowUpRight, CheckCircle2, Compass } from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";
import { LUXURY_EASE } from "@/components/motion/SectionChoreography";
import type { OptionTone, SystemDesignDecision } from "@/data/systemDesignData";

interface SystemDesignStageProps {
  decision: SystemDesignDecision;
  direction?: 1 | -1;
}

function getToneStyles(tone: OptionTone) {
  if (tone === "gold") {
    return {
      cardBorder: "border-[#DDA15E]/30 bg-[#10171D]/95",
      badge: "border-[#DDA15E]/35 bg-[#DDA15E]/12 text-[#E9B97E]",
      dot: "bg-[#DDA15E]",
    };
  }
  if (tone === "teal") {
    return {
      cardBorder: "border-[#2A6F7D]/35 bg-[#0C1319]/95",
      badge: "border-[#2A6F7D]/45 bg-[#2A6F7D]/18 text-[#6CC3D4]",
      dot: "bg-[#3D95A6]",
    };
  }
  return {
    cardBorder: "border-white/[0.08] bg-[#0C1319]/90",
    badge: "border-white/15 bg-white/[0.04] text-[#CBD5E1]",
    dot: "bg-[#94A3B8]",
  };
}

export const SystemDesignStage = ({
  decision,
  direction = 1,
}: SystemDesignStageProps) => {
  const { t, locale } = useTranslation();
  const isAr = locale === "ar";
  const isTwoCol = decision.options.length === 2;

  return (
    <m.div
      key={decision.id}
      initial={{ opacity: 0, y: direction * 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: direction * -14 }}
      transition={{ duration: 0.3, ease: LUXURY_EASE }}
      className="flex flex-col gap-3.5 xl:gap-4"
    >
      {/* Decision Header */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#0C1319]/90 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span
            dir="ltr"
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DDA15E]"
          >
            {`DECISION ${decision.index} // SYSTEM TRADE-OFF`}
          </span>
          <span className="font-mono text-[11px] text-[#94A3B8]">
            {isAr ? decision.subtitleAr : decision.subtitleEn}
          </span>
        </div>
        <h3 className="font-display text-lg sm:text-xl xl:text-[1.4rem] font-bold text-[#F3F5F6] leading-snug text-balance">
          {isAr ? decision.questionAr : decision.questionEn}
        </h3>
      </div>

      {/* Options Comparison Grid */}
      <div
        className={`grid grid-cols-1 ${
          isTwoCol ? "md:grid-cols-2" : "md:grid-cols-2 xl:grid-cols-3"
        } gap-3.5`}
      >
        {decision.options.map((opt) => {
          const styles = getToneStyles(opt.tone);
          const strengths = isAr ? opt.strengthsAr : opt.strengthsEn;

          return (
            <div
              key={opt.id}
              className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 transition-colors ${styles.cardBorder}`}
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-mono text-[10px] font-semibold uppercase rtl:normal-case tracking-wider rtl:tracking-normal ${styles.badge}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${styles.dot}`} />
                    {isAr ? opt.tagAr : opt.tagEn}
                  </span>
                </div>

                <h4
                  dir="ltr"
                  className="font-mono text-[13px] sm:text-sm font-bold text-[#F3F5F6] leading-snug text-start"
                >
                  {opt.name}
                </h4>

                <div>
                  <span className="block font-mono text-[10px] uppercase rtl:normal-case tracking-[0.16em] rtl:tracking-normal text-[#DDA15E] mb-0.5">
                    {t("workAtelier.whenToChoose")}
                  </span>
                  <p className="text-xs text-[#CBD5E1] leading-relaxed">
                    {isAr ? opt.bestForAr : opt.bestForEn}
                  </p>
                </div>

                <ul className="space-y-1.5 pt-0.5">
                  {strengths.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-[11.5px] text-[#94A3B8] leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-[#3D95A6] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2.5 border-t border-white/[0.06] flex items-start gap-2">
                <AlertTriangle
                  className="w-3.5 h-3.5 text-[#DDA15E]/85 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-[11px] text-[#94A3B8] leading-relaxed">
                  <span className="text-[#E9B97E] font-medium">
                    {t("workAtelier.watchOut")}{" "}
                  </span>
                  {isAr ? opt.watchOutAr : opt.watchOutEn}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Rule of Thumb + Real Project Proof */}
      <div className="rounded-2xl border border-[#DDA15E]/25 bg-gradient-to-br from-[#10171D] via-[#0C1319] to-[#0A1116] p-4 sm:p-5 flex flex-col gap-3">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#DDA15E]/12 border border-[#DDA15E]/30 flex items-center justify-center shrink-0 mt-0.5">
            <Compass className="w-4 h-4 text-[#DDA15E]" aria-hidden="true" />
          </div>
          <div className="space-y-0.5">
            <span className="font-mono text-[10px] font-semibold uppercase rtl:normal-case tracking-[0.2em] rtl:tracking-normal text-[#DDA15E]">
              {t("workAtelier.engineeringRule")}
            </span>
            <p className="text-xs sm:text-[13.5px] text-[#F3F5F6] leading-relaxed">
              {isAr ? decision.ruleAr : decision.ruleEn}
            </p>
          </div>
        </div>

        <div className="pt-2.5 border-t border-white/[0.07] flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10px] uppercase rtl:normal-case tracking-[0.18em] rtl:tracking-normal text-[#94A3B8] me-1">
            {t("workAtelier.appliedIn")}
          </span>
          {decision.appliedIn.map((ref) => (
            <Link
              key={ref.id}
              href={ref.href}
              className="inline-flex items-center gap-1.5 min-h-[40px] sm:min-h-[32px] px-3 py-1.5 sm:py-1 rounded-full border border-white/10 bg-white/[0.03] hover:border-[#DDA15E]/40 hover:text-[#E9B97E] text-[11.5px] font-medium text-[#CBD5E1] transition-colors"
            >
              <span>{isAr ? ref.labelAr : ref.labelEn}</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0 rtl:-scale-x-100" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </m.div>
  );
};
