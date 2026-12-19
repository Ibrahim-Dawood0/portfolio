import React from "react";
import { notFound } from "next/navigation";
import { InsightDetailClient } from "@/features/insight-detail/components/InsightDetailClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { CmsDataProvider } from "@/context/CmsDataContext";
import { getPublishedArticles } from "@/lib/cms/repository";
import { buildPageMetadata } from "@/lib/seo";
import { buildArticleSchema } from "@/lib/seo-schema";

export async function generateStaticParams() {
  const articles = await getPublishedArticles();
  return articles.map((a) => ({
    slug: a.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const [{ slug }, articles] = await Promise.all([
    params,
    getPublishedArticles(),
  ]);
  const article = articles.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };

  return buildPageMetadata({
    title: `${article.title} · ${article.titleAr}`,
    description: `${article.excerpt} — ${article.excerptAr}`,
    path: `/blog/${article.slug}`,
    ogType: "article",
    keywords: [article.titleAr, article.category, ...article.tags],
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const [{ slug }, articles] = await Promise.all([
    params,
    getPublishedArticles(),
  ]);
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <CmsDataProvider snapshot={{ articles }}>
      <JsonLd data={buildArticleSchema(article)} />
      <InsightDetailClient article={article} />
    </CmsDataProvider>
  );
}
