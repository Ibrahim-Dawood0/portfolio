"use client";

import React from "react";
import { ShieldCheck } from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";
import { WORK_PROOF_METRICS } from "@/data/systemDesignData";
import {
  EditorialRuleReveal,
  EditorialStaggerGroup,
  EditorialStaggerItem,
  SectionDepthReveal,
} from "@/components/motion/SectionChoreography";

export const WorkDeliveryProofSection = () => {
  const { t, locale } = useTranslation();
  const isAr = locale === "ar";

  return (
    <section
      id="delivery-proof"
      aria-label={t("workAtelier.proofEyebrow")}
      className="relative py-12 sm:py-16 overflow-hidden"
    >
      <SectionDepthReveal className="shell-container">
        <div className="rounded-2xl border border-white/[0.08] bg-[#0C1319]/85 backdrop-blur-md overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-5 sm:px-7 py-3.5 border-b border-white/[0.06] bg-white/[0.015]">
            <EditorialRuleReveal withRule={false} className="tracking-[0.2em]">
              <ShieldCheck className="w-4 h-4 text-[#DDA15E] shrink-0" aria-hidden="true" />
              <span>{t("workAtelier.proofEyebrow")}</span>
            </EditorialRuleReveal>
            <p className="text-xs text-[#94A3B8]">
              {t("workAtelier.proofSubtitle")}
            </p>
          </div>

          <EditorialStaggerGroup className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.06]">
            {WORK_PROOF_METRICS.map((item, idx) => (
              <div
                key={item.id}
                className="p-5 sm:p-6 bg-[#0C1319] hover:bg-[#10171D] transition-colors"
              >
                <EditorialStaggerItem index={idx} className="h-full flex flex-col justify-between gap-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span
                      dir="ltr"
                      className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-[#DDA15E] tabular-nums"
                    >
                      {item.value}
                    </span>
                    <span
                      dir="ltr"
                      className="font-mono text-[10px] text-white/35 tracking-widest"
                    >
                      0{idx + 1}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-[#F3F5F6]">
                      {isAr ? item.labelAr : item.labelEn}
                    </h3>
                    <p className="mt-1 text-xs text-[#94A3B8] leading-relaxed">
                      {isAr ? item.detailAr : item.detailEn}
                    </p>
                  </div>
                </EditorialStaggerItem>
              </div>
            ))}
          </EditorialStaggerGroup>
        </div>
      </SectionDepthReveal>
    </section>
  );
};
