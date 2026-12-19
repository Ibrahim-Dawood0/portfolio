import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireAdminOwner } from "@/lib/supabase/auth-guard";
import { getAdminProjectsList } from "@/lib/cms/admin-queries";
import type { AdminProjectRecord } from "@/lib/cms/types";
import { ProjectEditorWorkbench } from "@/features/admin/projects/ProjectEditorWorkbench";

export const metadata: Metadata = {
  title: "Case Study Workbench",
};

const BLANK_PROJECT_RECORD: AdminProjectRecord = {
  id: "",
  sortOrder: 0,
  isFeatured: false,
  isPublished: true,
  project: {
    id: "",
    name: "",
    nameAr: "",
    category: "Mobile",
    platforms: ["mobile"],
    layoutWeight: "card",
    timeline: "2026",
    timelineAr: "2026",
    isFeatured: false,
    roleBadge: "Lead Software Engineer",
    roleBadgeAr: "مهندس البرمجيات الرئيسي",
    statusBadge: "Production",
    statusBadgeAr: "إنتاج فعلي",
    highlights: [],
    highlightsAr: [],
    heroDescription: "",
    heroDescriptionAr: "",
    githubUrl: "",
    liveUrl: "",
    imageUrl: "",
    skillsUsed: ["Flutter", "Clean Architecture", "BLoC"],
    descriptionPoints: [],
    features: [],
    techMobile: [],
    techBackend: [],
    techTools: [],
    architectureFlow: [],
    challenges: [],
  },
  caseStudy: null,
};

export default async function AdminProjectEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [{ supabase }, { id }] = await Promise.all([
    requireAdminOwner(),
    params,
  ]);

  const { records } = await getAdminProjectsList(supabase);

  if (id === "new") {
    return (
      <ProjectEditorWorkbench
        record={{ ...BLANK_PROJECT_RECORD, sortOrder: records.length }}
        isNew
      />
    );
  }

  const found = records.find((r) => r.id === id);
  if (!found) {
    notFound();
  }

  return <ProjectEditorWorkbench record={found} isNew={false} />;
}
