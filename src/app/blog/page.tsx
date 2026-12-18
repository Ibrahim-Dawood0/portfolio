import React from "react";
import { BlogClient } from "./BlogClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Engineering Journal · المدونة الهندسية",
  description:
    "Bilingual engineering articles on Flutter Clean Architecture, BLoC, Drift SQLite FTS5, Hybrid AI RAG, and 60 FPS performance — مقالات برمجية وهندسية بالعربية والإنجليزية.",
  path: "/blog",
  keywords: ["مقالات برمجة بالعربي", "مقالات Flutter", "هندسة البرمجيات", "Engineering Blog"],
});

export default function BlogPage() {
  return <BlogClient />;
}
