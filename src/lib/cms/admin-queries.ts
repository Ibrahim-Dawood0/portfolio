import type { SupabaseClient } from "@supabase/supabase-js";
import {
  projects as staticProjects,
  type CertificateModel,
  type ExperienceItem,
  type ProjectModel,
  type RecommendationModel,
  type SkillCategoryModel,
} from "@/data/portfolioData";
import {
  articles as staticArticles,
  type ArticleCategory,
} from "@/data/insightsData";
import {
  projectCaseStudies as staticCaseStudies,
  type ProjectCaseStudy,
} from "@/data/projectCaseStudies";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  getStaticCareerFallback,
  getStaticProfileFallback,
  mapSupabaseRowToArticle,
} from "./repository";
import type {
  AdminArticleRecord,
  AdminDatabaseHealth,
  AdminProjectRecord,
  CareerEntryKind,
  ContactLeadRecord,
  ContactLeadStatus,
  ProfileSettingsBundle,
  TelemetryDailyPoint,
  TelemetryOverviewSummary,
} from "./types";

function isMissingTableError(err: { code?: string; message?: string } | null): boolean {
  if (!err) return false;
  return (
    err.code === "PGRST205" ||
    err.code === "42P01" ||
    Boolean(err.message?.includes("schema cache")) ||
    Boolean(err.message?.includes("does not exist"))
  );
}

export async function getAdminDatabaseHealth(
  supabase: SupabaseClient
): Promise<AdminDatabaseHealth> {
  const configured = isSupabaseConfigured();
  if (!configured) {
    return {
      configured: false,
      connected: false,
      migrated: false,
      seededCounts: { projects: 0, articles: 0, careerEntries: 0, leads: 0 },
    };
  }

  try {
    const [projRes, artRes, careerRes, leadsRes] = await Promise.all([
      supabase.from("projects").select("id", { count: "exact", head: true }),
      supabase.from("articles").select("id", { count: "exact", head: true }),
      supabase
        .from("career_entries")
        .select("id", { count: "exact", head: true }),
      supabase
        .from("contact_leads")
        .select("id", { count: "exact", head: true }),
    ]);

    const firstError =
      projRes.error ?? artRes.error ?? careerRes.error ?? leadsRes.error;

    if (firstError) {
      if (isMissingTableError(firstError)) {
        return {
          configured: true,
          connected: true,
          migrated: false,
          seededCounts: { projects: 0, articles: 0, careerEntries: 0, leads: 0 },
          errorMessage:
            "Tables not created yet. Run supabase/migrations/001_admin_cms_schema.sql in Supabase SQL Editor.",
        };
      }
      return {
        configured: true,
        connected: false,
        migrated: false,
        seededCounts: { projects: 0, articles: 0, careerEntries: 0, leads: 0 },
        errorMessage: firstError.message,
      };
    }

    return {
      configured: true,
      connected: true,
      migrated: true,
      seededCounts: {
        projects: projRes.count ?? 0,
        articles: artRes.count ?? 0,
        careerEntries: careerRes.count ?? 0,
        leads: leadsRes.count ?? 0,
      },
    };
  } catch (err) {
    return {
      configured: true,
      connected: false,
      migrated: false,
      seededCounts: { projects: 0, articles: 0, careerEntries: 0, leads: 0 },
      errorMessage: err instanceof Error ? err.message : "Connection failed",
    };
  }
}

export async function getAdminTelemetrySummary(
  supabase: SupabaseClient
): Promise<TelemetryOverviewSummary> {
  const days: string[] = [];
  const now = new Date();
  for (let i = 13; i >= 0; i--) {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - i));
    days.push(d.toISOString().slice(0, 10));
  }

  const startDay = days[0];
  const emptySeries: TelemetryDailyPoint[] = days.map((day) => ({
    day,
    views: 0,
    leads: 0,
    cvDownloads: 0,
  }));

  try {
    const { data, error } = await supabase
      .from("telemetry_rollups")
      .select("day, event_type, target_slug, count")
      .gte("day", startDay);

    if (error || !data) {
      return {
        totalViews14d: 0,
        projectViews14d: 0,
        articleViews14d: 0,
        cvDownloads14d: 0,
        leadSubmits14d: 0,
        dailySeries: emptySeries,
        topProjects: [],
        topArticles: [],
      };
    }

    const byDay = new Map<string, TelemetryDailyPoint>(
      emptySeries.map((pt) => [pt.day, { ...pt }])
    );
    const projectTotals = new Map<string, number>();
    const articleTotals = new Map<string, number>();

    let totalViews14d = 0;
    let projectViews14d = 0;
    let articleViews14d = 0;
    let cvDownloads14d = 0;
    let leadSubmits14d = 0;

    for (const row of data) {
      const c = Number(row.count ?? 0);
      const dayKey = String(row.day);
      const bucket = byDay.get(dayKey);
      const ev = String(row.event_type);
      const slug = String(row.target_slug ?? "/");

      if (ev === "page_view" || ev === "project_view" || ev === "article_view") {
        totalViews14d += c;
        if (bucket) bucket.views += c;
      }
      if (ev === "project_view") {
        projectViews14d += c;
        projectTotals.set(slug, (projectTotals.get(slug) ?? 0) + c);
      }
      if (ev === "article_view") {
        articleViews14d += c;
        articleTotals.set(slug, (articleTotals.get(slug) ?? 0) + c);
      }
      if (ev === "cv_download") {
        cvDownloads14d += c;
        if (bucket) bucket.cvDownloads += c;
      }
      if (ev === "lead_submit") {
        leadSubmits14d += c;
        if (bucket) bucket.leads += c;
      }
    }

    const topProjects = [...projectTotals.entries()]
      .map(([slug, count]) => ({ slug, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    const topArticles = [...articleTotals.entries()]
      .map(([slug, count]) => ({ slug, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    return {
      totalViews14d,
      projectViews14d,
      articleViews14d,
      cvDownloads14d,
      leadSubmits14d,
      dailySeries: days.map((d) => byDay.get(d)!),
      topProjects,
      topArticles,
    };
  } catch {
    return {
      totalViews14d: 0,
      projectViews14d: 0,
      articleViews14d: 0,
      cvDownloads14d: 0,
      leadSubmits14d: 0,
      dailySeries: emptySeries,
      topProjects: [],
      topArticles: [],
    };
  }
}

export async function getAdminLeads(
  supabase: SupabaseClient,
  filters?: {
    status?: string;
    scope?: string;
    q?: string;
  }
): Promise<{
  leads: ContactLeadRecord[];
  counts: Record<"all" | ContactLeadStatus, number>;
}> {
  const counts: Record<"all" | ContactLeadStatus, number> = {
    all: 0,
    new: 0,
    reviewing: 0,
    replied: 0,
    won: 0,
    archived: 0,
  };

  try {
    const { data, error } = await supabase
      .from("contact_leads")
      .select("*")
      .order("created_at", { ascending: false });

    if (error || !data) {
      return { leads: [], counts };
    }

    const mapped: ContactLeadRecord[] = data.map((row) => {
      const status = (row.status as ContactLeadStatus) ?? "new";
      counts.all += 1;
      if (status in counts) {
        counts[status] += 1;
      }
      return {
        id: String(row.id),
        name: String(row.name ?? ""),
        email: String(row.email ?? ""),
        scope: String(row.scope ?? "mobile"),
        engagement: String(row.engagement ?? "fixed"),
        message: String(row.message ?? ""),
        locale: row.locale === "ar" ? "ar" : "en",
        status,
        internalNotes: String(row.internal_notes ?? ""),
        createdAt: String(row.created_at ?? new Date().toISOString()),
        repliedAt: row.replied_at ? String(row.replied_at) : null,
      };
    });

    const query = filters?.q?.trim().toLowerCase() ?? "";
    const statusFilter = filters?.status?.trim().toLowerCase() ?? "all";
    const scopeFilter = filters?.scope?.trim().toLowerCase() ?? "all";

    const filtered = mapped.filter((lead) => {
      if (statusFilter && statusFilter !== "all" && lead.status !== statusFilter) {
        return false;
      }
      if (scopeFilter && scopeFilter !== "all" && lead.scope !== scopeFilter) {
        return false;
      }
      if (query) {
        const hay = `${lead.name} ${lead.email} ${lead.message} ${lead.internalNotes}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    return { leads: filtered, counts };
  } catch {
    return { leads: [], counts };
  }
}

export async function getAdminProjectsList(
  supabase: SupabaseClient
): Promise<{ records: AdminProjectRecord[]; fromFallback: boolean }> {
  try {
    const [projRes, csRes] = await Promise.all([
      supabase
        .from("projects")
        .select("*")
        .order("sort_order", { ascending: true }),
      supabase.from("project_case_studies").select("*"),
    ]);

    if (!projRes.error && projRes.data && projRes.data.length > 0) {
      const csMap = new Map<string, ProjectCaseStudy>();
      if (!csRes.error && csRes.data) {
        for (const row of csRes.data) {
          if (row.payload) {
            csMap.set(String(row.project_id), row.payload as ProjectCaseStudy);
          }
        }
      }

      const records: AdminProjectRecord[] = projRes.data.map((row, idx) => {
        const payload = (row.payload ?? {}) as Partial<ProjectModel>;
        const fallback = staticProjects.find((p) => p.id === row.id);
        const project: ProjectModel = {
          id: String(row.id),
          name: payload.name ?? fallback?.name ?? String(row.id),
          nameAr: payload.nameAr ?? fallback?.nameAr,
          category:
            (row.category as ProjectModel["category"]) ??
            payload.category ??
            fallback?.category ??
            "Mobile",
          platforms:
            (Array.isArray(row.platforms)
              ? (row.platforms as ProjectModel["platforms"])
              : payload.platforms) ??
            fallback?.platforms ??
            ["mobile"],
          layoutWeight:
            (row.layout_weight as ProjectModel["layoutWeight"]) ??
            payload.layoutWeight ??
            fallback?.layoutWeight ??
            "card",
          timeline: payload.timeline ?? fallback?.timeline,
          timelineAr: payload.timelineAr ?? fallback?.timelineAr,
          isFeatured: Boolean(row.is_featured),
          roleBadge: payload.roleBadge ?? fallback?.roleBadge,
          roleBadgeAr: payload.roleBadgeAr ?? fallback?.roleBadgeAr,
          statusBadge: payload.statusBadge ?? fallback?.statusBadge,
          statusBadgeAr: payload.statusBadgeAr ?? fallback?.statusBadgeAr,
          highlights: payload.highlights ?? fallback?.highlights ?? [],
          highlightsAr: payload.highlightsAr ?? fallback?.highlightsAr ?? [],
          heroDescription:
            payload.heroDescription ?? fallback?.heroDescription ?? "",
          heroDescriptionAr:
            payload.heroDescriptionAr ?? fallback?.heroDescriptionAr,
          githubUrl: payload.githubUrl ?? fallback?.githubUrl ?? "",
          liveUrl: payload.liveUrl ?? fallback?.liveUrl,
          imageUrl: payload.imageUrl ?? fallback?.imageUrl,
          mockupUrl: payload.mockupUrl ?? fallback?.mockupUrl,
          videoUrl: payload.videoUrl ?? fallback?.videoUrl,
          skillsUsed: payload.skillsUsed ?? fallback?.skillsUsed ?? [],
          descriptionPoints:
            payload.descriptionPoints ?? fallback?.descriptionPoints ?? [],
          features: payload.features ?? fallback?.features ?? [],
          techMobile: payload.techMobile ?? fallback?.techMobile ?? [],
          techBackend: payload.techBackend ?? fallback?.techBackend ?? [],
          techTools: payload.techTools ?? fallback?.techTools ?? [],
          architectureFlow:
            payload.architectureFlow ?? fallback?.architectureFlow ?? [],
          challenges: payload.challenges ?? fallback?.challenges ?? [],
        };

        return {
          id: project.id,
          sortOrder: typeof row.sort_order === "number" ? row.sort_order : idx,
          isFeatured: Boolean(row.is_featured),
          isPublished:
            typeof row.is_published === "boolean" ? row.is_published : true,
          project,
          caseStudy:
            csMap.get(project.id) ?? staticCaseStudies[project.id] ?? null,
          updatedAt: row.updated_at ? String(row.updated_at) : undefined,
        };
      });

      return { records, fromFallback: false };
    }
  } catch {
    // Fall through to static snapshot
  }

  return {
    records: staticProjects.map((project, idx) => ({
      id: project.id,
      sortOrder: idx,
      isFeatured: Boolean(project.isFeatured),
      isPublished: true,
      project,
      caseStudy: staticCaseStudies[project.id] ?? null,
    })),
    fromFallback: true,
  };
}

export async function getAdminArticlesList(
  supabase: SupabaseClient
): Promise<{ records: AdminArticleRecord[]; fromFallback: boolean }> {
  try {
    const { data, error } = await supabase
      .from("articles")
      .select("*")
      .order("sort_order", { ascending: true });

    if (!error && data && data.length > 0) {
      return {
        records: data.map((row, idx) => {
          const base = mapSupabaseRowToArticle(row as Record<string, unknown>);
          return {
            ...base,
            category: base.category as ArticleCategory,
            sortOrder:
              typeof row.sort_order === "number" ? row.sort_order : idx,
            isPublished:
              typeof row.is_published === "boolean" ? row.is_published : true,
            updatedAt: row.updated_at ? String(row.updated_at) : undefined,
          };
        }),
        fromFallback: false,
      };
    }
  } catch {
    // Fall through to static snapshot
  }

  return {
    records: staticArticles.map((art, idx) => ({
      ...art,
      sortOrder: idx,
      isPublished: true,
    })),
    fromFallback: true,
  };
}

export interface AdminVaultRecord<T> {
  id: string;
  kind: CareerEntryKind;
  sortOrder: number;
  isPublished: boolean;
  payload: T;
}

export async function getAdminVaultState(supabase: SupabaseClient): Promise<{
  profile: ProfileSettingsBundle;
  experiences: AdminVaultRecord<ExperienceItem>[];
  skillCategories: AdminVaultRecord<SkillCategoryModel>[];
  certifications: AdminVaultRecord<CertificateModel>[];
  recommendations: AdminVaultRecord<RecommendationModel>[];
  fromFallback: boolean;
}> {
  const staticProfile = getStaticProfileFallback();
  const staticCareer = getStaticCareerFallback();

  try {
    const [profRes, careerRes] = await Promise.all([
      supabase.from("profile_settings").select("*").eq("id", 1).maybeSingle(),
      supabase
        .from("career_entries")
        .select("*")
        .order("sort_order", { ascending: true }),
    ]);

    const profile: ProfileSettingsBundle =
      !profRes.error && profRes.data
        ? {
            personalInfo: {
              ...staticProfile.personalInfo,
              ...((profRes.data.personal_info ?? {}) as Record<string, unknown>),
              cvUrl:
                typeof profRes.data.cv_url === "string" &&
                profRes.data.cv_url.trim()
                  ? profRes.data.cv_url.trim()
                  : staticProfile.cvUrl,
            },
            isAvailable:
              typeof profRes.data.is_available === "boolean"
                ? profRes.data.is_available
                : true,
            availabilityTextEn:
              profRes.data.availability_text_en ||
              staticProfile.availabilityTextEn,
            availabilityTextAr:
              profRes.data.availability_text_ar ||
              staticProfile.availabilityTextAr,
            cvUrl:
              profRes.data.cv_url || staticProfile.cvUrl,
            updatedAt: profRes.data.updated_at,
            source: "supabase",
          }
        : staticProfile;

    if (!careerRes.error && careerRes.data && careerRes.data.length > 0) {
      const rows = careerRes.data;
      const pick = <T,>(kind: CareerEntryKind, fallbackArr: T[], idFn: (item: T, idx: number) => string): AdminVaultRecord<T>[] => {
        const matched = rows
          .filter((r) => r.kind === kind)
          .map((r, idx) => ({
            id: String(r.id),
            kind,
            sortOrder: typeof r.sort_order === "number" ? r.sort_order : idx,
            isPublished:
              typeof r.is_published === "boolean" ? r.is_published : true,
            payload: r.payload as T,
          }));
        if (matched.length > 0) return matched;
        return fallbackArr.map((item, idx) => ({
          id: idFn(item, idx),
          kind,
          sortOrder: idx,
          isPublished: true,
          payload: item,
        }));
      };

      return {
        profile,
        experiences: pick("experience", staticCareer.experiences, (_, i) => `exp-${i + 1}`),
        skillCategories: pick("skill_category", staticCareer.skillCategories, (_, i) => `skill-cat-${i + 1}`),
        certifications: pick("certificate", staticCareer.certifications, (c) => c.id),
        recommendations: pick("recommendation", staticCareer.recommendations, (r) => r.id),
        fromFallback: false,
      };
    }

    return {
      profile,
      experiences: staticCareer.experiences.map((item, idx) => ({
        id: `exp-${idx + 1}`,
        kind: "experience",
        sortOrder: idx,
        isPublished: true,
        payload: item,
      })),
      skillCategories: staticCareer.skillCategories.map((item, idx) => ({
        id: `skill-cat-${idx + 1}`,
        kind: "skill_category",
        sortOrder: idx,
        isPublished: true,
        payload: item,
      })),
      certifications: staticCareer.certifications.map((item, idx) => ({
        id: item.id,
        kind: "certificate",
        sortOrder: idx,
        isPublished: true,
        payload: item,
      })),
      recommendations: staticCareer.recommendations.map((item, idx) => ({
        id: item.id,
        kind: "recommendation",
        sortOrder: idx,
        isPublished: true,
        payload: item,
      })),
      fromFallback: profile.source === "static",
    };
  } catch {
    return {
      profile: staticProfile,
      experiences: staticCareer.experiences.map((item, idx) => ({
        id: `exp-${idx + 1}`,
        kind: "experience",
        sortOrder: idx,
        isPublished: true,
        payload: item,
      })),
      skillCategories: staticCareer.skillCategories.map((item, idx) => ({
        id: `skill-cat-${idx + 1}`,
        kind: "skill_category",
        sortOrder: idx,
        isPublished: true,
        payload: item,
      })),
      certifications: staticCareer.certifications.map((item, idx) => ({
        id: item.id,
        kind: "certificate",
        sortOrder: idx,
        isPublished: true,
        payload: item,
      })),
      recommendations: staticCareer.recommendations.map((item, idx) => ({
        id: item.id,
        kind: "recommendation",
        sortOrder: idx,
        isPublished: true,
        payload: item,
      })),
      fromFallback: true,
    };
  }
}
