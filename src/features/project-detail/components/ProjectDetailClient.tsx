"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProjectModel } from "@/data/portfolioData";
import { getProjectCaseStudy } from "@/data/projectCaseStudies";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { Navbar } from "@/components/shared/Navbar";
import { RightSectionNav } from "@/components/shared/RightSectionNav";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Footer } from "@/components/shared/Footer";
import { SectionTransitionBridge } from "@/components/motion/SectionTransitionBridge";
import { CaseHeroShowcase } from "@/features/project-detail/components/CaseHeroShowcase";
import { CaseStoryStepper } from "@/features/project-detail/components/CaseStoryStepper";
import { CaseTechnicalDeepDive } from "@/features/project-detail/components/CaseTechnicalDeepDive";
import { useTranslation } from "@/context/LanguageContext";
import { useCmsData } from "@/context/CmsDataContext";

interface ProjectDetailClientProps {
  currentIndex: number;
  project: ProjectModel;
  prevProject: ProjectModel;
  nextProject: ProjectModel;
}

/**
 * Redesigned Two-Act Editorial Project Case Study (`/project/[id]`):
 * Act 0: Hero, KPI strip & interactive multi-surface product showcase.
 * Act 1: Engaging step-by-step product narrative (`#case-story`) BEFORE deep technical jargon.
 * Act 2: Technical engineering blueprint (`#case-engineering`) & ADR decisions (`#case-challenges`).
 */
export const ProjectDetailClient = ({
  currentIndex,
  project,
  prevProject,
  nextProject,
}: ProjectDetailClientProps) => {
  const { t, locale } = useTranslation();
  const { caseStudies } = useCmsData();
  const isAr = locale === "ar";
  const caseStudy = caseStudies[project.id] ?? getProjectCaseStudy(project.id);

  const prevTitle = isAr && prevProject.nameAr ? prevProject.nameAr : prevProject.name;
  const nextTitle = isAr && nextProject.nameAr ? nextProject.nameAr : nextProject.name;

  return (
    <AuroraBackground>
      <CustomCursor />
      <Navbar />
      <RightSectionNav />

      <main>
        <CaseHeroShowcase
          currentIndex={currentIndex}
          project={project}
          caseStudy={caseStudy}
        />

        <SectionTransitionBridge />

        <CaseStoryStepper project={project} caseStudy={caseStudy} />

        <SectionTransitionBridge />

        <CaseTechnicalDeepDive project={project} caseStudy={caseStudy} />

        {/* Case Study Sequential Footer Navigation */}
        <section className="pb-16">
          <div className="shell-container">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-8 border-t border-white/[0.08]">
              <Link
                href={`/project/${prevProject.id}`}
                className="p-5 sm:p-6 rounded-2xl bg-[#10171D]/85 border border-white/10 hover:border-[#DDA15E]/50 transition-colors group flex items-center gap-4"
              >
                <div className="p-3 rounded-full bg-[#090D10] border border-white/10 text-gray-400 group-hover:text-[#DDA15E] transition-colors shrink-0">
                  <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[10.5px] text-gray-400 uppercase rtl:normal-case tracking-wider rtl:tracking-normal block">
                    {t("projectDetail.previousCase")}
                  </span>
                  <span className="font-display text-base sm:text-lg font-bold text-white group-hover:text-[#DDA15E] transition-colors block truncate">
                    {prevTitle}
                  </span>
                </div>
              </Link>

              <Link
                href={`/project/${nextProject.id}`}
                className="p-5 sm:p-6 rounded-2xl bg-[#10171D]/85 border border-white/10 hover:border-[#DDA15E]/50 transition-colors group flex items-center justify-between gap-4 text-end"
              >
                <div className="min-w-0 ms-auto">
                  <span className="font-mono text-[10.5px] text-gray-400 uppercase rtl:normal-case tracking-wider rtl:tracking-normal block">
                    {t("projectDetail.nextCase")}
                  </span>
                  <span className="font-display text-base sm:text-lg font-bold text-white group-hover:text-[#DDA15E] transition-colors block truncate">
                    {nextTitle}
                  </span>
                </div>
                <div className="p-3 rounded-full bg-[#090D10] border border-white/10 text-gray-400 group-hover:text-[#DDA15E] transition-colors shrink-0">
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </div>
              </Link>
            </div>
          </div>
        </section>

        <SectionTransitionBridge />
      </main>

      <Footer />
    </AuroraBackground>
  );
};
