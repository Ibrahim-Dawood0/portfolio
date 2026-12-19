"use client";

import React, { createContext, useContext } from "react";
import {
  certifications as staticCertifications,
  experiences as staticExperiences,
  personalInfo as staticPersonalInfo,
  projects as staticProjects,
  recommendations as staticRecommendations,
  skillCategories as staticSkillCategories,
} from "@/data/portfolioData";
import { articles as staticArticles } from "@/data/insightsData";
import { projectCaseStudies as staticCaseStudies } from "@/data/projectCaseStudies";
import { en } from "@/i18n/locales/en";
import { ar } from "@/i18n/locales/ar";
import type { CmsPortfolioSnapshot } from "@/lib/cms/types";

const DEFAULT_SNAPSHOT: CmsPortfolioSnapshot = {
  profile: {
    personalInfo: { ...staticPersonalInfo },
    isAvailable: true,
    availabilityTextEn: en.hero.statusBadge,
    availabilityTextAr: ar.hero.statusBadge,
    cvUrl: staticPersonalInfo.cvUrl,
    source: "static",
  },
  projects: staticProjects,
  caseStudies: staticCaseStudies,
  articles: staticArticles,
  career: {
    experiences: staticExperiences,
    skillCategories: staticSkillCategories,
    certifications: staticCertifications,
    recommendations: staticRecommendations,
    source: "static",
  },
};

const CmsDataContext = createContext<CmsPortfolioSnapshot>(DEFAULT_SNAPSHOT);

export function CmsDataProvider({
  snapshot,
  children,
}: {
  snapshot?: Partial<CmsPortfolioSnapshot>;
  children: React.ReactNode;
}) {
  const merged: CmsPortfolioSnapshot = snapshot
    ? {
        profile: snapshot.profile ?? DEFAULT_SNAPSHOT.profile,
        projects: snapshot.projects ?? DEFAULT_SNAPSHOT.projects,
        caseStudies: snapshot.caseStudies ?? DEFAULT_SNAPSHOT.caseStudies,
        articles: snapshot.articles ?? DEFAULT_SNAPSHOT.articles,
        career: snapshot.career ?? DEFAULT_SNAPSHOT.career,
      }
    : DEFAULT_SNAPSHOT;

  return (
    <CmsDataContext.Provider value={merged}>{children}</CmsDataContext.Provider>
  );
}

export function useCmsData(): CmsPortfolioSnapshot {
  return useContext(CmsDataContext);
}
