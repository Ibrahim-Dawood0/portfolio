import type {
  CertificateModel,
  ExperienceItem,
  ProjectModel,
  RecommendationModel,
  SkillCategoryModel,
  personalInfo as staticPersonalInfo,
} from "@/data/portfolioData";
import type { ArticleCategory, ArticleModel } from "@/data/insightsData";
import type { ProjectCaseStudy } from "@/data/projectCaseStudies";

export const CMS_CACHE_TAGS = {
  PROFILE: "cms:profile",
  PROJECTS: "cms:projects",
  CASE_STUDIES: "cms:case-studies",
  ARTICLES: "cms:articles",
  CAREER: "cms:career",
  LEADS: "cms:leads",
  TELEMETRY: "cms:telemetry",
} as const;

export type PersonalInfoRecord = typeof staticPersonalInfo & {
  titleAr?: string;
  locationAr?: string;
  summaryHeadlineAr?: string;
  summaryDetailsAr?: string;
};

export interface ProfileSettingsBundle {
  personalInfo: PersonalInfoRecord;
  isAvailable: boolean;
  availabilityTextEn: string;
  availabilityTextAr: string;
  cvUrl: string;
  updatedAt?: string;
  source: "supabase" | "static";
}

export type CareerEntryKind =
  | "experience"
  | "skill_category"
  | "certificate"
  | "recommendation";

export interface CareerVaultBundle {
  experiences: ExperienceItem[];
  skillCategories: SkillCategoryModel[];
  certifications: CertificateModel[];
  recommendations: RecommendationModel[];
  source: "supabase" | "static";
}

export interface CmsPortfolioSnapshot {
  profile: ProfileSettingsBundle;
  projects: ProjectModel[];
  caseStudies: Record<string, ProjectCaseStudy>;
  articles: ArticleModel[];
  career: CareerVaultBundle;
}

export type ContactLeadStatus =
  | "new"
  | "reviewing"
  | "replied"
  | "won"
  | "archived";

export interface ContactLeadRecord {
  id: string;
  name: string;
  email: string;
  scope: string;
  engagement: string;
  message: string;
  locale: "en" | "ar";
  status: ContactLeadStatus;
  internalNotes: string;
  createdAt: string;
  repliedAt: string | null;
}

export type TelemetryEventType =
  | "page_view"
  | "project_view"
  | "article_view"
  | "cv_download"
  | "lead_submit";

export interface TelemetryDailyPoint {
  day: string;
  views: number;
  leads: number;
  cvDownloads: number;
}

export interface TelemetryTopItem {
  slug: string;
  count: number;
}

export interface TelemetryOverviewSummary {
  totalViews14d: number;
  projectViews14d: number;
  articleViews14d: number;
  cvDownloads14d: number;
  leadSubmits14d: number;
  dailySeries: TelemetryDailyPoint[];
  topProjects: TelemetryTopItem[];
  topArticles: TelemetryTopItem[];
}

export interface AdminProjectRecord {
  id: string;
  sortOrder: number;
  isFeatured: boolean;
  isPublished: boolean;
  project: ProjectModel;
  caseStudy: ProjectCaseStudy | null;
  updatedAt?: string;
}

export interface AdminArticleRecord extends ArticleModel {
  sortOrder: number;
  isPublished: boolean;
  category: ArticleCategory;
  updatedAt?: string;
}

export interface AdminDatabaseHealth {
  configured: boolean;
  connected: boolean;
  migrated: boolean;
  seededCounts: {
    projects: number;
    articles: number;
    careerEntries: number;
    leads: number;
  };
  errorMessage?: string;
}
