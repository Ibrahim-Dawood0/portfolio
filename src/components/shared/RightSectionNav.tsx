"use client";

import React, { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { useTranslation } from "@/context/LanguageContext";

interface SectionConfig {
  id: string;
  label: string;
}

export const RightSectionNav = () => {
  const pathname = usePathname();
  const { t } = useTranslation();
  const [activeSection, setActiveSection] = useState<string>("");

  const sections = useMemo((): SectionConfig[] => {
    if (pathname === "/") {
      return [
        { id: "hero", label: t("rightNav.intro") },
        { id: "capabilities", label: t("rightNav.solutions") },
        { id: "projects", label: t("rightNav.work") },
        { id: "process", label: t("rightNav.process") },
        { id: "testimonials", label: t("rightNav.testimonials") },
        { id: "contact", label: t("rightNav.contact") },
      ];
    } else if (pathname === "/work") {
      return [
        { id: "projects", label: t("rightNav.caseStudies") },
        { id: "engineering", label: t("rightNav.engineering") },
        { id: "contact", label: t("rightNav.contact") },
      ];
    } else if (pathname === "/about") {
      return [
        { id: "about", label: t("rightNav.bioMatrix") },
        { id: "experience", label: t("rightNav.timeline") },
        { id: "skills", label: t("rightNav.capabilities") },
        { id: "stack", label: t("rightNav.stack") },
        { id: "certificates", label: t("rightNav.credentials") },
        { id: "contact", label: t("rightNav.contact") },
      ];
    } else if (pathname === "/blog") {
      return [
        { id: "featured", label: t("rightNav.featured") },
        { id: "articles", label: t("rightNav.publications") },
        { id: "contact", label: t("rightNav.contact") },
      ];
    } else if (pathname === "/contact") {
      return [
        { id: "contact-form", label: t("rightNav.inquiry") },
        { id: "faq", label: t("rightNav.faq") },
      ];
    }
    return [
      { id: "hero", label: t("rightNav.intro") },
      { id: "contact", label: t("rightNav.contact") },
    ];
  }, [pathname, t]);

  const currentActive = sections.some((s) => s.id === activeSection)
    ? activeSection
    : sections[0]?.id ?? "";

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 250;
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  const handleSectionClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      setActiveSection(id);
      if (window.history.pushState) {
        window.history.pushState(null, "", `#${id}`);
      }
    }
  };

  if (sections.length === 0) return null;

  return (
    <nav
      aria-label="Floating section navigation"
      className="fixed top-1/2 -translate-y-1/2 right-6 z-40 hidden xl:flex flex-col gap-3.5 items-end pointer-events-auto dir-ltr"
      dir="ltr"
    >
      {sections.map((sec) => {
        const isActive = currentActive === sec.id;
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            onClick={(e) => handleSectionClick(e, sec.id)}
            className="group flex items-center justify-end gap-2.5 py-0.5 cursor-pointer"
          >
            <span
              className={`whitespace-nowrap font-mono text-[10px] font-semibold uppercase tracking-[0.22em] transition-all duration-300 ${
                isActive
                  ? "text-[#E58A2B] opacity-100 translate-x-0"
                  : "text-[#94A3B8] opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0"
              }`}
            >
              {sec.label}
            </span>

            <span
              className={`w-6 h-[2px] rounded-full transition-transform duration-300 origin-right ${
                isActive
                  ? "bg-[#E58A2B] scale-x-100"
                  : "bg-white/30 scale-x-50 group-hover:scale-x-100 group-hover:bg-white/70"
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
};
