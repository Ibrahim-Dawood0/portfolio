"use client";

import React, { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { m } from "framer-motion";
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
        { id: "work-hero", label: t("rightNav.intro") },
        { id: "projects", label: t("rightNav.caseStudies") },
        { id: "delivery-proof", label: t("rightNav.proof") },
        { id: "engineering", label: t("rightNav.systemDesign") },
        { id: "performance-diffs", label: t("rightNav.codeDiffs") },
        { id: "qa-security", label: t("rightNav.qaSecurity") },
        { id: "handover", label: t("rightNav.handover") },
        { id: "contact", label: t("rightNav.contact") },
      ];
    } else if (pathname === "/about") {
      return [
        { id: "about-hero", label: t("rightNav.intro") },
        { id: "about", label: t("rightNav.bioMatrix") },
        { id: "experience", label: t("rightNav.timeline") },
        { id: "skills", label: t("rightNav.capabilities") },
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
        { id: "contact-pitch", label: t("rightNav.intro") },
        { id: "contact-form", label: t("rightNav.inquiry") },
        { id: "faq", label: t("rightNav.faq") },
      ];
    } else if (pathname === "/privacy" || pathname === "/terms") {
      return [
        { id: "legal-summary", label: t("rightNav.summary") },
        { id: "legal-clauses", label: t("rightNav.clauses") },
      ];
    } else if (pathname.startsWith("/project/")) {
      return [
        { id: "case-hero", label: t("rightNav.overview") },
        { id: "case-story", label: t("rightNav.story") },
        { id: "case-engineering", label: t("rightNav.engineering") },
        { id: "case-challenges", label: t("rightNav.decisions") },
        { id: "contact", label: t("rightNav.contact") },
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
          const top = el.getBoundingClientRect().top + window.scrollY;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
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
      className="fixed top-1/2 -translate-y-1/2 end-4 2xl:end-8 z-40 hidden xl:flex flex-col gap-3.5 items-end pointer-events-auto"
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
              className={`whitespace-nowrap font-mono text-[10px] font-semibold uppercase rtl:normal-case tracking-[0.22em] rtl:tracking-normal px-2.5 py-1 rounded-full bg-[#090D10]/95 backdrop-blur-md border border-white/10 shadow-lg min-[1840px]:px-0 min-[1840px]:py-0 min-[1840px]:rounded-none min-[1840px]:bg-transparent min-[1840px]:backdrop-blur-none min-[1840px]:border-0 min-[1840px]:shadow-none transition-all duration-300 ${
                isActive
                  ? "text-[#DDA15E] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 translate-x-2 rtl:-translate-x-2 group-hover:translate-x-0 group-focus-visible:translate-x-0 min-[1840px]:opacity-100 min-[1840px]:translate-x-0"
                  : "text-[#94A3B8] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 translate-x-2 rtl:-translate-x-2 group-hover:translate-x-0 group-focus-visible:translate-x-0"
              }`}
            >
              {sec.label}
            </span>

            <span className="relative flex items-center justify-end w-7 h-[3px]">
              <span
                className={`h-[1.5px] rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-0 opacity-0"
                    : "w-3 bg-white/30 group-hover:w-5 group-hover:bg-white/70"
                }`}
              />
              {isActive && (
                <m.span
                  layoutId="rightSectionActiveIndicator"
                  transition={{ type: "spring", stiffness: 280, damping: 28 }}
                  className="absolute inset-y-0 end-0 w-7 h-[2px] my-auto rounded-full bg-gradient-to-l rtl:bg-gradient-to-r from-[#DDA15E] to-[#E9B97E] shadow-[0_0_10px_rgba(221,161,94,0.65)]"
                />
              )}
            </span>
          </a>
        );
      })}
    </nav>
  );
};
