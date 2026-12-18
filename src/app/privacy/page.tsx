import React from "react";
import type { Metadata } from "next";
import { LegalDocumentLayout } from "@/components/shared/LegalDocumentLayout";
import { PRIVACY_POLICY_DATA } from "@/data/legalData";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Ibrahim Dawood's software engineering portfolio: zero ad trackers, local-only UI language preferences, and transparent direct inquiry handling.",
};

export default function PrivacyPolicyPage() {
  return <LegalDocumentLayout document={PRIVACY_POLICY_DATA} />;
}
