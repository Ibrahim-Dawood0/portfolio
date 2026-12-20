"use client";

import React, { useEffect, useMemo, useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { CertificateModel } from "@/data/portfolioData";
import { useCmsData } from "@/context/CmsDataContext";
import {
  Award,
  Eye,
  X,
  CheckCircle2,
  Search,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import Image from "next/image";
import { useTranslation } from "@/context/LanguageContext";
import {
  EditorialHeadingReveal,
  EditorialRuleReveal,
  SectionDepthReveal,
  SectionStageEntrance,
} from "@/components/motion/SectionChoreography";

const INITIAL_ALL_LIMIT = 6;

export const CertificatesSection = () => {
  const { t, locale } = useTranslation();
  const { career } = useCmsData();
  const certifications = career.certifications;
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showAllInAllTab, setShowAllInAllTab] = useState<boolean>(false);
  const [activeCert, setActiveCert] = useState<CertificateModel | null>(null);

  useEffect(() => {
    if (!activeCert) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCert(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeCert]);

  const categories = [
    { key: "All", label: t("certificates.all") },
    { key: "Mobile", label: t("certificates.mobile") },
    { key: "Backend", label: t("certificates.backend") },
    { key: "UI/UX", label: t("certificates.uiux") },
    { key: "Tools & Core", label: t("certificates.core") },
  ];

  const getCategoryCount = (categoryKey: string) => {
    if (categoryKey === "All") return certifications.length;
    return certifications.filter((c) => c.category === categoryKey).length;
  };

  const getCategoryDisplayLabel = (categoryKey: CertificateModel["category"]) => {
    switch (categoryKey) {
      case "Mobile":
        return t("certificates.mobile");
      case "Backend":
        return t("certificates.backend");
      case "UI/UX":
        return t("certificates.uiux");
      case "Tools & Core":
        return t("certificates.core");
    }
  };

  const filteredCerts = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return certifications.filter((cert) => {
      const matchesCategory =
        selectedCategory === "All" || cert.category === selectedCategory;
      const matchesSearch =
        !query ||
        cert.title.toLowerCase().includes(query) ||
        cert.issuer.toLowerCase().includes(query) ||
        cert.skillsAcquired.some((s) => s.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [certifications, selectedCategory, searchQuery]);

  const isFilteredView =
    selectedCategory !== "All" || searchQuery.trim().length > 0;
  const visibleCerts =
    isFilteredView || showAllInAllTab
      ? filteredCerts
      : filteredCerts.slice(0, INITIAL_ALL_LIMIT);

  const subtitleText = t("certificates.subtitle").replace(
    "{count}",
    String(certifications.length)
  );

  return (
    <section
      id="certificates"
      className="relative w-full bg-[#0C1319]/75 border-y border-white/[0.06]"
    >
      <SectionDepthReveal className="section-spacing shell-container space-y-12">
      {/* Editorial Header + Controls */}
      <div className="space-y-4">
        <EditorialRuleReveal>
          <span>
            {t("certificates.eyebrow")} · {certifications.length}
          </span>
        </EditorialRuleReveal>

        <EditorialHeadingReveal>
          <h2 className="font-display text-3xl sm:text-5xl md:text-[3.1rem] font-bold text-white tracking-tight leading-[1.08] rtl:leading-[1.2] text-balance">
            {t("certificates.title")}{" "}
            <span className="italic font-semibold text-[#DDA15E] rtl:not-italic block sm:inline">
              {t("certificates.titleAccent")}
            </span>
          </h2>
        </EditorialHeadingReveal>

        <p className="max-w-3xl text-gray-300 text-sm sm:text-base font-light leading-relaxed">
          {subtitleText}
        </p>

        {/* Category Filter Tabs & RTL-Safe Search Input */}
        <div className="pt-6 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 border-t border-white/[0.08]">
          <div
            role="tablist"
            aria-label={t("certificates.badge")}
            className="flex flex-wrap items-center gap-2"
          >
            {categories.map((cat) => {
              const count = getCategoryCount(cat.key);
              const isActive = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`min-h-[44px] sm:min-h-[38px] px-4 py-1.5 rounded-full text-xs font-mono font-semibold transition-colors cursor-pointer border ${
                    isActive
                      ? "bg-[#152129] border-[#DDA15E]/65 text-[#DDA15E]"
                      : "bg-[#090D10]/70 border-white/10 text-gray-300 hover:border-white/25 hover:text-white"
                  }`}
                >
                  <span>{cat.label}</span>{" "}
                  <span dir="ltr" className="opacity-75 text-[10px]">
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative lg:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("certificates.searchPlaceholder")}
              aria-label={t("certificates.searchPlaceholder")}
              className="w-full min-h-[44px] sm:min-h-[38px] ps-10 pe-11 py-2 rounded-full bg-[#090D10]/90 border border-white/10 focus:border-[#DDA15E]/65 text-base sm:text-xs font-mono text-white focus:outline-none placeholder:text-gray-500 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label={t("certificates.resetFilters")}
                onClick={() => setSearchQuery("")}
                className="absolute end-1 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-full text-gray-400 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Filtered Credentials Grid */}
      {visibleCerts.length === 0 ? (
        <div className="p-12 rounded-2xl sm:rounded-3xl bg-[#10171D]/85 border border-white/10 text-center space-y-4">
          <p className="text-gray-300 text-sm font-mono">{t("certificates.noResults")}</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="min-h-[40px] px-5 py-2 rounded-full bg-[#152129] border border-[#DDA15E]/55 hover:bg-[#DDA15E] text-[#E9B97E] hover:text-[#090D10] font-mono text-xs font-bold transition-colors cursor-pointer"
          >
            {t("certificates.resetFilters")}
          </button>
        </div>
      ) : (
        <SectionStageEntrance delay={0.05} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleCerts.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => setActiveCert(cert)}
                className="group text-start rounded-3xl bg-[#10171D] border border-white/10 hover:border-[#DDA15E]/55 overflow-hidden transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 shadow-xl cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#DDA15E]"
              >
                <div className="w-full">
                  {/* Certificate Media Preview */}
                  <div className="relative aspect-[16/10] w-full bg-[#090D10] overflow-hidden">
                    <Image
                      src={cert.imageUrl}
                      alt={cert.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#10171D] via-transparent to-transparent opacity-85" />

                    {/* Top Badges */}
                    <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 pointer-events-none">
                      <span className="px-2.5 py-1 rounded-full bg-black/75 border border-white/10 text-[#DDA15E] font-mono text-[10px] font-bold backdrop-blur-md truncate">
                        {getCategoryDisplayLabel(cert.category)}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-black/75 border border-white/10 text-[#DDA15E] font-mono text-[10px] font-bold backdrop-blur-md inline-flex items-center gap-1 shrink-0">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{t("certificates.verified")}</span>
                      </span>
                    </div>

                    {/* Hover Lens (Subtle persistent pill on touch devices) */}
                    <div className="absolute inset-x-3 bottom-3 lg:inset-0 flex items-end justify-end lg:items-center lg:justify-center opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                      <span className="inline-flex items-center gap-1.5 lg:gap-2 px-3 py-1.5 lg:px-4 lg:py-2 rounded-full bg-[#090D10]/90 border border-[#DDA15E]/60 text-[#E9B97E] font-mono text-[10.5px] lg:text-xs font-bold shadow-2xl backdrop-blur-md">
                        <Eye className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[#DDA15E]" />
                        <span>{t("certificates.inspectCredential")}</span>
                      </span>
                    </div>
                  </div>

                  {/* Certificate Details */}
                  <div className="p-6 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#DDA15E]">
                      <span className="font-bold inline-flex items-center gap-1.5 truncate">
                        <Award className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{cert.issuer}</span>
                      </span>
                      <span dir="ltr" className="text-gray-400 shrink-0">{cert.date}</span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-white group-hover:text-[#DDA15E] transition-colors leading-snug line-clamp-2">
                      {cert.title}
                    </h3>

                    {cert.credentialId && (
                      <p className="text-[11px] text-gray-400 font-mono truncate">
                        {t("certificates.idPrefix")}{" "}
                        <span dir="ltr" className="text-gray-300">{cert.credentialId}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Skill Tags Footer */}
                <div className="w-full px-6 pb-6 pt-0">
                  <div dir="ltr" className="flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-3">
                    {cert.skillsAcquired.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/10 px-2.5 py-0.5 font-mono text-[10px] text-gray-300 bg-[#090D10]/70"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Expand / Collapse All toggle when viewing default "All" tab */}
          {!isFilteredView && filteredCerts.length > INITIAL_ALL_LIMIT && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setShowAllInAllTab((prev) => !prev)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#10171D] border border-[#DDA15E]/40 hover:bg-[#DDA15E] hover:text-black text-[#DDA15E] font-mono text-xs font-bold transition-colors cursor-pointer"
              >
                {showAllInAllTab ? (
                  <>
                    <ChevronUp className="w-4 h-4" />
                    <span>
                      {locale === "ar"
                        ? "عرض أبرز 6 شهادات فقط"
                        : "Show Top 6 Flagship Credentials"}
                    </span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4" />
                    <span>
                      {locale === "ar"
                        ? `عرض جميع الشهادات (${filteredCerts.length})`
                        : `View All ${filteredCerts.length} Verified Credentials`}
                    </span>
                  </>
                )}
              </button>
            </div>
          )}
        </SectionStageEntrance>
      )}
      </SectionDepthReveal>

      {/* High-Res Lightbox Modal (Outside SectionDepthReveal transform so position:fixed anchors to viewport) */}
      <AnimatePresence>
        {activeCert && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.title}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-black/90 backdrop-blur-md"
          >
            <m.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90dvh] bg-[#10171D] border border-[#DDA15E]/40 rounded-3xl text-white shadow-2xl overflow-y-auto"
            >
              {/* Sticky Lightbox Header Bar */}
              <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-5 sm:px-8 pt-4 pb-3 bg-[#10171D]/95 backdrop-blur-md border-b border-white/[0.06]">
                <span className="px-3 py-1 rounded-full bg-[#DDA15E]/20 text-[#DDA15E] font-mono text-xs font-bold truncate">
                  {getCategoryDisplayLabel(activeCert.category)}
                </span>
                <button
                  type="button"
                  aria-label={t("certificates.closeModal")}
                  onClick={() => setActiveCert(null)}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-[#DDA15E] hover:text-black text-gray-300 transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 sm:p-8 pt-5 space-y-6">
                <div className="relative w-full h-[38dvh] sm:h-[48dvh] min-h-[200px] sm:min-h-[260px] rounded-2xl overflow-hidden bg-black border border-white/10">
                  <Image
                    src={activeCert.imageUrl}
                    alt={activeCert.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 800px"
                    className="object-contain"
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                    <span className="text-gray-300 font-bold">
                      {activeCert.issuer} · {activeCert.date}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {activeCert.title}
                  </h3>

                  {activeCert.credentialId && (
                    <p className="text-xs text-gray-400 font-mono">
                      {t("certificates.credentialId")}{" "}
                      <span dir="ltr" className="text-[#DDA15E] font-bold">{activeCert.credentialId}</span>
                    </p>
                  )}

                  <div dir="ltr" className="pt-2 flex flex-wrap gap-2">
                    {activeCert.skillsAcquired.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/10 px-3.5 py-1 font-mono text-xs text-gray-300 bg-[#090D10]/85"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </m.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
