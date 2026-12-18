"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { m, AnimatePresence } from "framer-motion";
import { CheckCircle2, Layers, ShieldAlert, X, ArrowUpRight } from "lucide-react";
import { Github } from "@/components/icons/SocialIcons";
import { ProjectModel } from "@/data/portfolioData";
import { useTranslation } from "@/context/LanguageContext";

interface ProjectQuickModalProps {
  project: ProjectModel | null;
  onClose: () => void;
}

/** Shared Quick-View Case Study specification modal used on Home and /work. */
export const ProjectQuickModal = ({ project, onClose }: ProjectQuickModalProps) => {
  const { t, locale } = useTranslation();
  const isAr = locale === "ar";

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-black/85 backdrop-blur-md"
          onClick={onClose}
        >
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={isAr && project.nameAr ? project.nameAr : project.name}
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[92dvh] overflow-y-auto bg-[#10171D] border border-[#DDA15E]/40 rounded-3xl text-white shadow-2xl"
          >
            {/* Sticky Modal Header Bar keeping Close button accessible */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-5 sm:px-8 pt-4 pb-3 bg-[#10171D]/95 backdrop-blur-md border-b border-white/[0.06]">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs min-w-0">
                <span className="px-3 py-1 rounded-full bg-[#DDA15E]/20 text-[#DDA15E] font-bold uppercase rtl:normal-case">
                  {project.platforms?.join(" · ") || project.category}
                </span>
                {project.roleBadge && (
                  <span dir="ltr" className="text-gray-400 truncate">
                    {project.roleBadge}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t("projects.closeModal")}
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-[#DDA15E] hover:text-black text-gray-300 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-8 pt-5 space-y-6">
              <div className="space-y-2">
                {(isAr ? project.timelineAr || project.timeline : project.timeline) && (
                  <p className="font-mono text-xs text-gray-400">
                    {isAr ? project.timelineAr || project.timeline : project.timeline}
                  </p>
                )}
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {isAr && project.nameAr ? project.nameAr : project.name}
                </h3>
                <p className="text-gray-300 text-sm font-light leading-relaxed">
                  {isAr && project.heroDescriptionAr
                    ? project.heroDescriptionAr
                    : project.heroDescription}
                </p>
              </div>

              {/* Core Features */}
              <div>
                <p className="text-xs font-mono font-bold text-[#DDA15E] uppercase rtl:normal-case tracking-wider rtl:tracking-normal mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" /> {t("featuredProjects.coreFeatures")}
                </p>
                <ul
                  dir="ltr"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-300"
                >
                  {project.features.map((feat, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 bg-[#090D10] p-3 rounded-xl border border-white/10 font-light"
                    >
                      <span className="text-[#DDA15E] font-bold">•</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <p className="text-xs font-mono font-bold text-[#DDA15E] uppercase rtl:normal-case tracking-wider rtl:tracking-normal mb-3 flex items-center gap-2">
                  <Layers className="w-4 h-4 shrink-0" /> {t("featuredProjects.technologiesUsed")}
                </p>
                <div dir="ltr" className="flex flex-wrap gap-2">
                  {project.techMobile
                    .concat(project.techBackend, project.techTools)
                    .map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-md bg-white/5 border border-white/10 font-mono text-xs text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                </div>
              </div>

              {/* Engineering Challenges */}
              {project.challenges.length > 0 && (
                <div>
                  <p className="text-xs font-mono font-bold text-[#DDA15E] uppercase rtl:normal-case tracking-wider rtl:tracking-normal mb-3 flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 shrink-0" /> {t("featuredProjects.engineeringSolutions")}
                  </p>
                  <div className="space-y-3">
                    {project.challenges.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-[#090D10] border border-white/10 space-y-1 text-xs sm:text-sm"
                      >
                        <p className="text-[#DDA15E] font-semibold">
                          <span>{t("common.challenge")}</span>{" "}
                          <span dir="ltr" className="inline-block">
                            {item.challenge}
                          </span>
                        </p>
                        <p className="text-gray-300 font-light">
                          <span>{t("common.solutionLabel")}</span>{" "}
                          <span dir="ltr" className="inline-block">
                            {item.solution}
                          </span>
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Modal Footer */}
              <div className="pt-4 border-t border-white/10 flex justify-between items-center flex-wrap gap-3">
                <Link
                  href={`/project/${project.id}`}
                  onClick={onClose}
                  className="inline-flex items-center min-h-[44px] font-mono text-xs font-bold text-[#DDA15E] hover:underline"
                >
                  {t("featuredProjects.dedicatedCase")}
                </Link>

                <div className="flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-full border border-white/15 hover:border-[#DDA15E] text-white font-mono text-xs font-semibold transition-colors"
                    >
                      <span>{t("services.openLiveLink")}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#DDA15E] rtl:-scale-x-100" />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#DDA15E] text-black font-bold text-xs sm:text-sm hover:bg-[#E9B97E] transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>{t("featuredProjects.viewRepo")}</span>
                  </a>
                </div>
              </div>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
};
