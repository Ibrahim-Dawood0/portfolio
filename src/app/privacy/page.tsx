import React from "react";
import type { Metadata } from "next";
import { LegalDocumentLayout } from "@/components/shared/LegalDocumentLayout";
import { JsonLd } from "@/components/seo/JsonLd";
import { PRIVACY_POLICY_DATA } from "@/data/legalData";
import { buildPageMetadata } from "@/lib/seo";
import { buildLegalPageSchema } from "@/lib/seo-schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy · سياسة الخصوصية",
  description:
    "Privacy Policy for Ibrahim Dawood's software engineering portfolio: zero ad trackers and transparent inquiry handling — سياسة الخصوصية لموقع إبراهيم داود.",
  path: "/privacy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={buildLegalPageSchema({
          title: "Privacy Policy · سياسة الخصوصية",
          description:
            "Privacy Policy for Ibrahim Dawood's portfolio: zero ad trackers and transparent direct inquiry handling.",
          path: "/privacy",
        })}
      />
      <LegalDocumentLayout document={PRIVACY_POLICY_DATA} />
    </>
  );
}
