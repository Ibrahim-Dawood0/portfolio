import React from "react";
import { notFound } from "next/navigation";
import { ProjectDetailClient } from "@/features/project-detail/components/ProjectDetailClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { CmsDataProvider } from "@/context/CmsDataContext";
import {
  getPublishedCaseStudies,
  getPublishedProjects,
} from "@/lib/cms/repository";
import { buildPageMetadata } from "@/lib/seo";
import { buildProjectSchema } from "@/lib/seo-schema";

export async function generateStaticParams() {
  const projects = await getPublishedProjects();
  return projects.map((p) => ({
    id: p.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [{ id }, projects] = await Promise.all([
    params,
    getPublishedProjects(),
  ]);
  const project = projects.find((p) => p.id === id);
  if (!project) return { title: "Project Not Found" };

  const title = project.nameAr
    ? `${project.name} (${project.nameAr}) Case Study`
    : `${project.name} Case Study`;
  const description = project.heroDescriptionAr
    ? `${project.heroDescription} — ${project.heroDescriptionAr}`
    : project.heroDescription;

  return buildPageMetadata({
    title,
    description,
    path: `/project/${project.id}`,
    keywords: [
      project.name,
      ...(project.nameAr ? [project.nameAr] : []),
      ...project.skillsUsed,
    ],
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [{ id }, projects, caseStudies] = await Promise.all([
    params,
    getPublishedProjects(),
    getPublishedCaseStudies(),
  ]);
  const currentIndex = projects.findIndex((p) => p.id === id);

  if (currentIndex === -1) {
    notFound();
  }

  const project = projects[currentIndex];
  const prevProject =
    projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <CmsDataProvider snapshot={{ projects, caseStudies }}>
      <JsonLd data={buildProjectSchema(project)} />
      <ProjectDetailClient
        currentIndex={currentIndex}
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
      />
    </CmsDataProvider>
  );
}
