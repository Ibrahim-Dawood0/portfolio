"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { personalInfo } from "@/data/portfolioData";
import {
  ArrowUp,
  ArrowUpRight,
  Copy,
  Check,
  MapPin,
  Download,
} from "lucide-react";
import { Github, Linkedin, Whatsapp } from "@/components/icons/SocialIcons";
import { BrandLogo } from "@/components/icons/BrandLogo";
import { useTranslation } from "@/context/LanguageContext";
import {
  EditorialFadeRise,
  EditorialHeadingReveal,
  EditorialRuleReveal,
  EditorialStaggerGroup,
  EditorialStaggerItem,
} from "@/components/motion/SectionChoreography";

interface FooterProps {
  hideContactCard?: boolean;
}

/**
 * Editorial Conversion Footer featuring a crisp CTA banner, live Cairo time,
 * clean multi-column sitemap, and zero duplicate form bloat.
 */
export const Footer = ({ hideContactCard = false }: FooterProps) => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const [cairoTime, setCairoTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCairoTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Africa/Cairo",
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 15000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const whatsappUrl = `https://wa.me/${personalInfo.phone.replace(/[^0-9]/g, "")}`;

  return (
    <footer
      id={hideContactCard ? undefined : "contact"}
      className="relative z-10 border-t border-white/10 bg-[#090D10] text-gray-300 pt-14 sm:pt-20 pb-10 overflow-hidden"
    >
      {/* Signature Horizon Crescent Finale Arc & Orbital Geometry (Zero Heavy Blur Overhead) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
      >
        <div className="hidden lg:block absolute end-[-10%] -top-24 w-[480px] aspect-square rounded-full border border-white/[0.035]">
          <div className="w-[80%] h-[80%] m-[10%] rounded-full border border-dashed border-[#DDA15E]/[0.06]" />
        </div>
        <div
          className="absolute left-1/2 -translate-x-1/2 -bottom-[320px] sm:-bottom-[370px] w-[145vw] max-w-[2200px] h-[440px] sm:h-[510px] rounded-[100%] border-t border-[#DDA15E]/35 [mask-image:linear-gradient(to_right,transparent_4%,black_20%,black_80%,transparent_96%)] [-webkit-mask-image:linear-gradient(to_right,transparent_4%,black_20%,black_80%,transparent_96%)]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(221,161,94,0.14) 0%, rgba(42,111,125,0.10) 42%, rgba(9,13,16,0) 76%)",
          }}
        />
      </div>

      <div className="shell-container space-y-14 sm:space-y-16 relative z-10">
        {/* Editorial Conversion CTA Band */}
        {!hideContactCard && (
          <EditorialFadeRise className="pb-14 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <EditorialRuleReveal>
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span>{t("footer.available")}</span>
              </EditorialRuleReveal>

              <EditorialHeadingReveal>
                <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.08] text-balance">
                  {t("footer.headline")}{" "}
                  <span className="italic font-semibold text-[#DDA15E] rtl:not-italic">
                    {t("footer.headlineAccent")}
                  </span>
                </h2>
              </EditorialHeadingReveal>

              <p className="text-gray-400 text-sm sm:text-base font-light leading-relaxed max-w-xl">
                {t("footer.desc")}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="relative overflow-hidden inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#DDA15E] hover:bg-[#E9B97E] text-black font-mono text-xs sm:text-sm font-bold transition-all shadow-lg shadow-[#DDA15E]/25 group"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -start-10 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent translate-x-[-140%] group-hover:translate-x-[420%] rtl:translate-x-[140%] rtl:group-hover:translate-x-[-420%] transition-transform duration-700 ease-out"
                  />
                  <span className="relative z-10">{t("footer.startProject")}</span>
                  <ArrowUpRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#10171D] border border-white/15 hover:border-[#DDA15E] text-white font-mono text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Whatsapp className="w-4 h-4 text-[#DDA15E]" />
                  <span>{t("footer.whatsappCta")}</span>
                </a>
              </div>

              {/* 1-Tap Copy Email Pill */}
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-full bg-[#10171D]/80 border border-white/10 hover:border-[#DDA15E]/50 font-mono text-xs text-gray-300 hover:text-white transition-colors cursor-pointer"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#DDA15E]" />
                )}
                <span dir={copied ? undefined : "ltr"}>
                  {copied ? t("footer.emailCopied") : personalInfo.email}
                </span>
              </button>
            </div>
          </EditorialFadeRise>
        )}

        {/* Clean 12-Col Architectural Sitemap */}
        <EditorialStaggerGroup className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-12 gap-10 border-b border-white/10 pb-12">
          {/* Brand Column (5 cols) */}
          <EditorialStaggerItem index={0} className="sm:col-span-3 lg:col-span-5 space-y-4">
            <Link
              href="/"
              dir="ltr"
              className="dir-ltr inline-flex items-center gap-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white group"
            >
              <BrandLogo
                size={40}
                className="transition-transform duration-300 group-hover:scale-105"
              />
              <span
                className="inline-flex items-baseline gap-2 font-display font-bold tracking-tight leading-none"
                style={{ fontVariationSettings: '"opsz" 32' }}
              >
                <span className="text-[#F3F5F6]">Ibrahim</span>
                <span className="text-[#DDA15E]">Dawood</span>
              </span>
            </Link>

            <p className="text-gray-400 text-sm font-light leading-relaxed max-w-sm">
              {t("footer.taglineQuote")}
            </p>

            <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-gray-400 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#DDA15E]" />
                <span>{t("hero.location")}</span>
              </span>
              <span className="text-white/20">·</span>
              <span>
                {t("footer.localTime")}{" "}
                <strong dir="ltr" className="text-gray-200 font-semibold inline-block">
                  {cairoTime || "EET"}
                </strong>
              </span>
            </div>
          </EditorialStaggerItem>

          {/* Pages Column (2 cols) */}
          <EditorialStaggerItem index={1} className="lg:col-span-2 space-y-3">
            <p className="font-mono text-xs font-bold text-[#DDA15E] uppercase rtl:normal-case tracking-[0.2em] rtl:tracking-normal">
              {t("footer.navigation")}
            </p>
            <ul className="space-y-0.5 sm:space-y-2.5 text-sm font-mono">
              <li>
                <Link href="/" className="inline-flex items-center min-h-[44px] sm:min-h-0 py-1.5 sm:py-0.5 text-gray-400 hover:text-white transition-colors">
                  {t("footer.home")}
                </Link>
              </li>
              <li>
                <Link href="/work" className="inline-flex items-center min-h-[44px] sm:min-h-0 py-1.5 sm:py-0.5 text-gray-400 hover:text-white transition-colors">
                  {t("footer.work")}
                </Link>
              </li>
              <li>
                <Link href="/about" className="inline-flex items-center min-h-[44px] sm:min-h-0 py-1.5 sm:py-0.5 text-gray-400 hover:text-white transition-colors">
                  {t("footer.about")}
                </Link>
              </li>
              <li>
                <Link href="/blog" className="inline-flex items-center min-h-[44px] sm:min-h-0 py-1.5 sm:py-0.5 text-gray-400 hover:text-white transition-colors">
                  {t("footer.blog")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="inline-flex items-center min-h-[44px] sm:min-h-0 py-1.5 sm:py-0.5 text-gray-400 hover:text-white transition-colors">
                  {t("nav.contactLink")}
                </Link>
              </li>
            </ul>
          </EditorialStaggerItem>

          {/* Flagship Work Column (3 cols) */}
          <EditorialStaggerItem index={2} className="lg:col-span-3 space-y-3">
            <p className="font-mono text-xs font-bold text-[#DDA15E] uppercase rtl:normal-case tracking-[0.2em] rtl:tracking-normal">
              {t("footer.caseStudies")}
            </p>
            <ul className="space-y-0.5 sm:space-y-2.5 text-sm font-mono">
              <li>
                <Link href="/project/mot7km" className="inline-flex items-center min-h-[44px] sm:min-h-0 py-1.5 sm:py-0.5 text-gray-400 hover:text-white transition-colors">
                  <span dir="ltr">Mot7km (F&amp;B SaaS &amp; POS)</span>
                </Link>
              </li>
              <li>
                <Link href="/project/studysync" className="inline-flex items-center min-h-[44px] sm:min-h-0 py-1.5 sm:py-0.5 text-gray-400 hover:text-white transition-colors">
                  <span dir="ltr">StudySync (Academic AI)</span>
                </Link>
              </li>
              <li>
                <Link href="/project/noorak" className="inline-flex items-center min-h-[44px] sm:min-h-0 py-1.5 sm:py-0.5 text-gray-400 hover:text-white transition-colors">
                  <span dir="ltr">Noorak</span>
                  <span className="ms-1.5 text-gray-500">(نُورَك)</span>
                </Link>
              </li>
              <li>
                <Link href="/project/donors-management" className="inline-flex items-center min-h-[44px] sm:min-h-0 py-1.5 sm:py-0.5 text-gray-400 hover:text-white transition-colors">
                  <span dir="ltr">Donation Ecosystem</span>
                </Link>
              </li>
            </ul>
          </EditorialStaggerItem>

          {/* Direct Channels Column (2 cols) */}
          <EditorialStaggerItem index={3} className="lg:col-span-2 space-y-3">
            <p className="font-mono text-xs font-bold text-[#DDA15E] uppercase rtl:normal-case tracking-[0.2em] rtl:tracking-normal">
              {t("footer.connectLabel")}
            </p>
            <ul className="space-y-0.5 sm:space-y-2.5 text-sm font-mono">
              <li>
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] sm:min-h-0 py-1.5 sm:py-0.5 text-gray-400 hover:text-white transition-colors"
                >
                  <Github className="w-3.5 h-3.5 text-[#DDA15E]" />
                  <span>GitHub</span>
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] sm:min-h-0 py-1.5 sm:py-0.5 text-gray-400 hover:text-white transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 text-[#DDA15E]" />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] sm:min-h-0 py-1.5 sm:py-0.5 text-gray-400 hover:text-white transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-[#DDA15E]" />
                  <span>{t("footer.cvPdf")}</span>
                </a>
              </li>
            </ul>
          </EditorialStaggerItem>
        </EditorialStaggerGroup>

        {/* Bottom Copyright, Legal Links & Back to Top */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs text-gray-400">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-start">
            <p>
              © {new Date().getFullYear()} Ibrahim Dawood (Ibrahim Nasser Dawood). {t("footer.copyright")}
            </p>
            <span className="hidden sm:inline text-white/20" aria-hidden="true">
              ·
            </span>
            <nav
              aria-label={t("footer.legalNavAria")}
              className="flex items-center gap-3"
            >
              <Link
                href="/privacy"
                className="inline-flex items-center min-h-[44px] sm:min-h-0 py-1.5 sm:py-0.5 text-gray-300 hover:text-[#DDA15E] transition-colors underline-offset-4 hover:underline"
              >
                {t("footer.privacyPolicy")}
              </Link>
              <span className="text-white/20" aria-hidden="true">
                ·
              </span>
              <Link
                href="/terms"
                className="inline-flex items-center min-h-[44px] sm:min-h-0 py-1.5 sm:py-0.5 text-gray-300 hover:text-[#DDA15E] transition-colors underline-offset-4 hover:underline"
              >
                {t("footer.termsOfUse")}
              </Link>
            </nav>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-full bg-[#10171D] border border-white/10 hover:border-[#DDA15E] text-gray-300 hover:text-[#DDA15E] transition-all active:scale-95 cursor-pointer"
          >
            <span>{t("footer.backToTop")}</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#DDA15E]" />
          </button>
        </div>
      </div>
    </footer>
  );
};
