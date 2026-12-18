import React from "react";
import { ContactClient } from "./ContactClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact & Project Inquiry · تواصل معي",
  description:
    "Start a Flutter Mobile, Desktop POS, Next.js Web, or AI project with Ibrahim Dawood — تواصل مع إبراهيم داود لتنفيذ مشروعك البرمجي أو للتوظيف عبر واتساب والبريد.",
  path: "/contact",
  keywords: ["تواصل مع مطور فلاتر", "توظيف مهندس برمجيات", "طلب تصميم تطبيق موبايل"],
});

export default function ContactPage() {
  return <ContactClient />;
}
