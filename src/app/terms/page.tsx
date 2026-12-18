import React from "react";
import type { Metadata } from "next";
import { LegalDocumentLayout } from "@/components/shared/LegalDocumentLayout";
import { TERMS_OF_USE_DATA } from "@/data/legalData";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of Use governing Ibrahim Dawood's portfolio content, intellectual property, educational code snippets, and formal software engagement contracts.",
};

export default function TermsOfUsePage() {
  return <LegalDocumentLayout document={TERMS_OF_USE_DATA} />;
}
