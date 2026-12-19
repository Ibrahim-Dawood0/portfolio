import React from "react";
import { ContactClient } from "./ContactClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { en } from "@/i18n/locales/en";
import { ar } from "@/i18n/locales/ar";
import { buildPageMetadata } from "@/lib/seo";
import { buildContactFaqSchema } from "@/lib/seo-schema";
import { CmsDataProvider } from "@/context/CmsDataContext";
import { getPublishedProfileSettings } from "@/lib/cms/repository";

export const metadata = buildPageMetadata({
  title: "Contact & Project Inquiry · تواصل معي",
  description:
    "Start a Flutter Mobile, Desktop POS, Next.js Web, or AI project with Ibrahim Dawood — تواصل مع إبراهيم داود لتنفيذ مشروعك البرمجي أو للتوظيف عبر واتساب والبريد.",
  path: "/contact",
  keywords: ["تواصل مع مطور فلاتر", "توظيف مهندس برمجيات", "طلب تصميم تطبيق موبايل"],
});

export default async function ContactPage() {
  const profile = await getPublishedProfileSettings();
  const bilingualFaqs = [
    { question: en.contactPage.faq1Q, answer: en.contactPage.faq1A },
    { question: en.contactPage.faq2Q, answer: en.contactPage.faq2A },
    { question: en.contactPage.faq3Q, answer: en.contactPage.faq3A },
    { question: en.contactPage.faq4Q, answer: en.contactPage.faq4A },
    { question: ar.contactPage.faq1Q, answer: ar.contactPage.faq1A },
    { question: ar.contactPage.faq2Q, answer: ar.contactPage.faq2A },
    { question: ar.contactPage.faq3Q, answer: ar.contactPage.faq3A },
    { question: ar.contactPage.faq4Q, answer: ar.contactPage.faq4A },
  ];

  return (
    <CmsDataProvider snapshot={{ profile }}>
      <JsonLd data={buildContactFaqSchema(bilingualFaqs)} />
      <ContactClient />
    </CmsDataProvider>
  );
}
