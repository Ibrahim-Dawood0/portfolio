"use client";

import React from "react";
import { m } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";
import { WORK_PROOF_METRICS } from "@/data/systemDesignData";

export const WorkDeliveryProofSection = () => {
  const { t, locale } = useTranslation();
  const isAr = locale === "ar";

  return (
    <section
      id="delivery-proof"
      aria-label={t("workAtelier.proofEyebrow")}
      className="relative py-12 sm:py-16 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="rounded-2xl border border-white/[0.08] bg-[#0C1319]/85 backdrop-blur-md overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-5 sm:px-7 py-3.5 border-b border-white/[0.06] bg-white/[0.015]">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#DDA15E] shrink-0" aria-hidden="true" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DDA15E]">
                {t("workAtelier.proofEyebrow")}
              </span>
            </div>
            <p className="text-xs text-[#94A3B8]">
              {t("workAtelier.proofSubtitle")}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x rtl:lg:divide-x-reverse divide-white/[0.06]">
            {WORK_PROOF_METRICS.map((item, idx) => (
              <m.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="p-5 sm:p-6 flex flex-col justify-between gap-2 hover:bg-white/[0.02] transition-colors"
              >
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
              </m.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
