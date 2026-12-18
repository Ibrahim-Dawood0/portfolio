import React from "react";
import type { Metadata } from "next";
import { LegalDocumentLayout } from "@/components/shared/LegalDocumentLayout";
import { TERMS_OF_USE_DATA } from "@/data/legalData";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Use · شروط الاستخدام",
  description:
    "Terms of Use governing portfolio content, educational code snippets, and software engineering engagements — شروط الاستخدام لموقع إبراهيم داود.",
  path: "/terms",
});

export default function TermsOfUsePage() {
  return <LegalDocumentLayout document={TERMS_OF_USE_DATA} />;
}
