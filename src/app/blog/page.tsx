import React from "react";
import { BlogClient } from "./BlogClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { CmsDataProvider } from "@/context/CmsDataContext";
import { getPublishedArticles } from "@/lib/cms/repository";
import { buildPageMetadata } from "@/lib/seo";
import { buildBlogCollectionSchema } from "@/lib/seo-schema";

export const metadata = buildPageMetadata({
  title: "Engineering Journal · المدونة الهندسية",
  description:
    "Bilingual engineering articles on Flutter Clean Architecture, BLoC, Drift SQLite FTS5, Hybrid AI RAG, and 60 FPS performance — مقالات برمجية وهندسية بالعربية والإنجليزية.",
  path: "/blog",
  keywords: ["مقالات برمجة بالعربي", "مقالات Flutter", "هندسة البرمجيات", "Engineering Blog"],
});

export default async function BlogPage() {
  const articles = await getPublishedArticles();

  return (
    <CmsDataProvider snapshot={{ articles }}>
      <JsonLd data={buildBlogCollectionSchema(articles)} />
      <BlogClient />
    </CmsDataProvider>
  );
}
