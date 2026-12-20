"use client";

import React, { useRef, useState, useSyncExternalStore } from "react";
import {
  m,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import confetti from "canvas-confetti";
import {
  Mail,
  MapPin,
  Send,
  CheckCircle,
  ExternalLink,
  Download,
  ChevronDown,
  Clock,
  ArrowDown,
  Copy,
  Check,
  Briefcase,
  Layers,
  Zap,
} from "lucide-react";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { Navbar } from "@/components/shared/Navbar";
import { RightSectionNav } from "@/components/shared/RightSectionNav";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Footer } from "@/components/shared/Footer";
import { SectionTransitionBridge } from "@/components/motion/SectionTransitionBridge";
import {
  EditorialHeadingReveal,
  EditorialRuleReveal,
  EditorialStaggerGroup,
  EditorialStaggerItem,
  SectionDepthReveal,
} from "@/components/motion/SectionChoreography";
import { Github, Linkedin, Whatsapp } from "@/components/icons/SocialIcons";
import { personalInfo as staticPersonalInfo } from "@/data/portfolioData";
import { useTranslation } from "@/context/LanguageContext";
import { useCmsData } from "@/context/CmsDataContext";
import { useStickyRunwayEnabled } from "@/core/responsive/useViewport";
import { PageHorizonBackdrop } from "@/components/shared/PageHero";
import { submitContactInquiryAction } from "@/features/contact/submitInquiryAction";

/**
 * Redesigned /contact experience combining:
 * 1. Scroll-Driven Persuasion Opening (#contact-pitch): progressively highlights 3 value beats
 *    convincing Founders/Clients and Recruiters/Tech Leads before entering the inquiry stage.
 * 2. Lifted Slate Inquiry Atelier (#contact-form): single solid Gold CTA + pre-filled WhatsApp
 *    brief launcher, 1-click Copy Email, and recruiter role selector.
 * 3. Frameless Editorial FAQ (#faq) separated by SectionTransitionBridge dividers.
 */
const VALID_CONTACT_SCOPES = new Set([
  "mobile",
  "desktop",
  "backend",
  "role",
  "audit",
]);

const subscribeUrlChange = (onStoreChange: () => void) => {
  window.addEventListener("popstate", onStoreChange);
  return () => window.removeEventListener("popstate", onStoreChange);
};

const getUrlScopeSnapshot = (): string | null => {
  const param = new URLSearchParams(window.location.search).get("scope");
  return param && VALID_CONTACT_SCOPES.has(param) ? param : null;
};

const getServerScopeSnapshot = (): string | null => null;

export function ContactClient() {
  const { t, locale } = useTranslation();
  const { profile } = useCmsData();
  const personalInfo = profile.personalInfo ?? staticPersonalInfo;
  const isAr = locale === "ar";
  const pitchRef = useRef<HTMLDivElement | null>(null);
  const useRunway = useStickyRunwayEnabled();
  const prefersReducedMotion = useReducedMotion();

  const [activeBeat, setActiveBeat] = useState<number>(0);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const [emailCopied, setEmailCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [scopeOverride, setSelectedScope] = useState<string | null>(null);
  const urlScope = useSyncExternalStore(
    subscribeUrlChange,
    getUrlScopeSnapshot,
    getServerScopeSnapshot
  );
  const selectedScope = scopeOverride ?? urlScope ?? "mobile";
  const [selectedEngagement, setSelectedEngagement] = useState("fixed");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const { scrollYProgress } = useScroll({
    target: pitchRef,
    offset: ["start start", "end end"],
  });

  const beamScaleY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [0.15, 1]
  );

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const nextBeat = progress < 0.34 ? 0 : progress < 0.72 ? 1 : 2;
    if (nextBeat !== activeBeat) {
      setActiveBeat(nextBeat);
    }
  });

  const persuasionBeats = [
    {
      num: t("contactPage.beat1Num"),
      tag: t("contactPage.beat1Tag"),
      title: t("contactPage.beat1Title"),
      desc: t("contactPage.beat1Desc"),
      icon: Layers,
    },
    {
      num: t("contactPage.beat2Num"),
      tag: t("contactPage.beat2Tag"),
      title: t("contactPage.beat2Title"),
      desc: t("contactPage.beat2Desc"),
      icon: Briefcase,
    },
    {
      num: t("contactPage.beat3Num"),
      tag: t("contactPage.beat3Tag"),
      title: t("contactPage.beat3Title"),
      desc: t("contactPage.beat3Desc"),
      icon: Zap,
    },
  ];

  const scopes = [
    { id: "mobile", label: t("contactPage.scopeMobile") },
    { id: "desktop", label: t("contactPage.scopeDesktop") },
    { id: "backend", label: t("contactPage.scopeBackend") },
    { id: "role", label: t("contactPage.scopeRole") },
    { id: "audit", label: t("contactPage.scopeAudit") },
  ];

  const engagements = [
    { id: "fixed", label: t("contactPage.engFixed") },
    { id: "retainer", label: t("contactPage.engRetainer") },
    { id: "fulltime", label: t("contactPage.engFulltime") },
    { id: "consult", label: t("contactPage.engConsult") },
  ];

  const faqs = [
    { q: t("contactPage.faq1Q"), a: t("contactPage.faq1A") },
    { q: t("contactPage.faq2Q"), a: t("contactPage.faq2A") },
    { q: t("contactPage.faq3Q"), a: t("contactPage.faq3A") },
    { q: t("contactPage.faq4Q"), a: t("contactPage.faq4A") },
  ];

  const basePhone = personalInfo.phone.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${basePhone}`;

  const buildBriefText = () => {
    const scopeLabel = scopes.find((s) => s.id === selectedScope)?.label ?? selectedScope;
    const engLabel = engagements.find((e) => e.id === selectedEngagement)?.label ?? selectedEngagement;
    const nameLine = formData.name.trim() || (isAr ? "عميل / مسؤول توظيف" : "Client / Recruiter");
    const emailLine = formData.email.trim() ? `\nEmail: ${formData.email.trim()}` : "";
    const msgLine = formData.message.trim()
      ? `\n\nDetails:\n${formData.message.trim()}`
      : "";

    return `Hello Ibrahim,\nName: ${nameLine}${emailLine}\nTopic: ${scopeLabel}\nModel: ${engLabel}${msgLine}`;
  };

  const handleCopyEmail = () => {
    try {
      void navigator.clipboard?.writeText(personalInfo.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleWhatsappDispatch = () => {
    const text = encodeURIComponent(buildBriefText());
    window.open(`https://wa.me/${basePhone}?text=${text}`, "_blank", "noopener,noreferrer");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message || submitting) return;

    setSubmitting(true);
    setSubmitError(null);

    try {
      const result = await submitContactInquiryAction({
        name: formData.name,
        email: formData.email,
        scope: selectedScope,
        engagement: selectedEngagement,
        message: formData.message,
        locale: isAr ? "ar" : "en",
        honeypot,
      });

      if (result.rateLimited && result.error) {
        setSubmitError(result.error);
        setSubmitting(false);
        return;
      }

      if (!result.storedInSupabase && !honeypot) {
        // Fallback to native mailto when Supabase schema has not been migrated yet
        const scopeLabel = scopes.find((s) => s.id === selectedScope)?.label ?? selectedScope;
        const engLabel = engagements.find((en) => en.id === selectedEngagement)?.label ?? selectedEngagement;
        const subject = encodeURIComponent(
          `[Inquiry] ${scopeLabel} (${engLabel}) — ${formData.name}`
        );
        const body = encodeURIComponent(buildBriefText());
        window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
      }

      setSubmitted(true);
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#DDA15E", "#E9B97E", "#FFFFFF"],
        disableForReducedMotion: true,
      });

      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: "", email: "", message: "" });
      }, 5000);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuroraBackground>
      <CustomCursor />
      <Navbar />
      <RightSectionNav />

      <main className="pt-20">
        {/* Section 1: Scroll-Driven Persuasion Runway (Sticky when runway enabled, Stacked otherwise) */}
        <section
          id="contact-pitch"
          ref={pitchRef}
          className={`relative w-full ${useRunway ? "lg:h-[195vh]" : ""}`}
        >
          <div
            className={
              useRunway
                ? "lg:sticky lg:top-20 lg:min-h-[calc(100svh-5rem)] flex items-center overflow-x-clip py-10 lg:py-6"
                : "relative flex items-center overflow-x-clip py-12 sm:py-16 lg:py-20"
            }
          >
            <PageHorizonBackdrop progress={scrollYProgress} />
            <div className="shell-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Narrative Opener (5 cols) */}
              <div className="lg:col-span-5 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10171D]/90 border border-white/10 text-[#E9B97E] font-mono text-[11px] font-medium">
                  <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
                    <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                  </span>
                  <span>{t("footer.available")}</span>
                </div>

                <div>
                  <EditorialRuleReveal immediate>
                    <span>{t("contactPage.pitchEyebrow")}</span>
                  </EditorialRuleReveal>
                </div>

                <EditorialHeadingReveal immediate>
                  <h1 className="font-display text-3xl sm:text-5xl xl:text-[3.1rem] 2xl:text-6xl font-bold text-white tracking-tight leading-[1.06] rtl:leading-[1.18] text-balance">
                    {t("contactPage.pitchTitle")}{" "}
                    <span className="italic font-semibold text-[#DDA15E] rtl:not-italic block sm:inline">
                      {t("contactPage.pitchTitleAccent")}
                    </span>
                  </h1>
                </EditorialHeadingReveal>

                <p className="text-gray-300 text-sm sm:text-base font-light leading-relaxed max-w-xl">
                  {t("contactPage.pitchSubtitle")}
                </p>

                <div className="pt-1 flex flex-wrap items-center gap-4">
                  <a
                    href="#contact-form"
                    className="inline-flex items-center gap-2 min-h-[44px] sm:min-h-[42px] px-5 py-2.5 rounded-full bg-[#DDA15E] hover:bg-[#E9B97E] text-[#090D10] font-mono text-xs font-bold shadow-lg shadow-[#DDA15E]/20 transition-colors group"
                  >
                    <span>{t("contactPage.skipToForm")}</span>
                    <ArrowDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-0.5" />
                  </a>

                  {useRunway && (
                    <span className="hidden lg:inline-flex items-center gap-2 font-mono text-[11px] text-gray-500">
                      <span dir="ltr" className="text-[#DDA15E] font-bold">
                        0{activeBeat + 1} / 03
                      </span>
                      <span>· {t("contactPage.scrollHint")}</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Scroll-Driven 3-Beat Value Rail (7 cols) */}
              <div className="lg:col-span-7 relative lg:ps-7">
                {/* Vertical Scroll Track + Animated Champagne Gold Beam */}
                {useRunway && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:block absolute start-0 top-4 bottom-4 w-px bg-white/10 overflow-hidden"
                  >
                    <m.div
                      style={{ scaleY: beamScaleY }}
                      className="w-full h-full bg-gradient-to-b from-[#DDA15E] via-[#E9B97E] to-[#2A6F7D] origin-top"
                    />
                  </div>
                )}

                <div className="space-y-3.5 sm:space-y-4">
                  {persuasionBeats.map((beat, idx) => {
                    const Icon = beat.icon;
                    const isFocused = activeBeat === idx;

                    return (
                      <button
                        key={beat.num}
                        type="button"
                        onClick={() => setActiveBeat(idx)}
                        className={`w-full text-start relative rounded-2xl p-4 sm:p-5 border transition-all duration-500 cursor-pointer ${
                          isFocused
                            ? "bg-[#10171D]/95 border-[#DDA15E]/55 shadow-2xl lg:translate-x-1 rtl:lg:-translate-x-1"
                            : "bg-[#0C1319]/60 border-white/[0.08] lg:opacity-75 hover:opacity-100"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3.5 min-w-0">
                            <span
                              dir="ltr"
                              className={`font-display text-2xl sm:text-3xl font-bold tabular-nums shrink-0 leading-none mt-0.5 transition-colors ${
                                isFocused ? "text-[#DDA15E]" : "text-gray-600"
                              }`}
                            >
                              {beat.num}
                            </span>

                            <div className="space-y-1.5 min-w-0">
                              <span className="inline-block font-mono text-[10px] font-bold uppercase rtl:normal-case tracking-widest rtl:tracking-normal text-[#98C1C9]">
                                {beat.tag}
                              </span>
                              <h2 className="font-display text-base sm:text-xl font-bold text-white leading-snug">
                                {beat.title}
                              </h2>
                              <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                                {beat.desc}
                              </p>
                            </div>
                          </div>

                          <div
                            className={`p-2 rounded-xl border shrink-0 transition-colors ${
                              isFocused
                                ? "bg-[#090D10] border-[#DDA15E]/45 text-[#DDA15E]"
                                : "bg-[#090D10]/70 border-white/[0.06] text-gray-500"
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        <SectionTransitionBridge />

        {/* Section 2: Lifted Slate Inquiry Atelier (#contact-form) */}
        <section
          id="contact-form"
          className="relative w-full scroll-mt-16 bg-[#0C1319]/75 border-y border-white/[0.06]"
        >
          <div className="section-spacing shell-container space-y-10">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-3 text-[11px] font-mono uppercase rtl:normal-case tracking-[0.22em] rtl:tracking-normal text-[#DDA15E]">
                <span className="w-7 h-px bg-gradient-to-r rtl:bg-gradient-to-l from-[#DDA15E]/70 to-transparent" aria-hidden="true" />
                <span>{t("contactPage.formEyebrow")}</span>
              </div>

              <EditorialHeadingReveal>
                <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight text-balance">
                  {t("contact.title")}
                </h2>
              </EditorialHeadingReveal>

              <p className="text-gray-300 text-sm sm:text-base font-light leading-relaxed">
                {t("contact.subtitle")}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Column (5 cols): Hairline Direct Access Channels */}
              <m.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45 }}
                className="lg:col-span-5 rounded-2xl sm:rounded-3xl bg-[#090D10]/80 border border-white/10 divide-y divide-white/[0.08] overflow-hidden"
              >
                {/* SLA Block */}
                <div className="p-5 sm:p-6 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#DDA15E]">
                    <Clock className="w-4 h-4" />
                    <span>{t("contactPage.responseBadge")}</span>
                  </div>
                  <p className="text-gray-300 text-xs sm:text-sm font-light leading-relaxed">
                    {t("contact.availableDesc")}
                  </p>
                </div>

                {/* WhatsApp Channel */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-5 sm:p-6 hover:bg-[#10171D]/80 transition-colors text-white group"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="p-2.5 rounded-xl bg-[#10171D] border border-[#2A6F7D]/45 text-[#DDA15E] shrink-0">
                      <Whatsapp className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono text-[#DDA15E] uppercase rtl:normal-case tracking-wider rtl:tracking-normal block font-bold">
                        {t("contact.whatsappCardLabel")}
                      </span>
                      <span
                        dir="ltr"
                        className="font-semibold text-sm sm:text-base group-hover:text-[#DDA15E] transition-colors inline-block"
                      >
                        {personalInfo.phone}
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-[#DDA15E] transition-colors shrink-0 rtl:-scale-x-100" />
                </a>

                {/* Direct Email Channel + 1-Click Copy */}
                <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 p-5 sm:p-6 hover:bg-[#10171D]/55 transition-colors">
                  <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-4 min-w-0 group flex-1">
                    <div className="p-2.5 rounded-xl bg-[#10171D] border border-white/10 text-[#DDA15E] shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono text-[#DDA15E] uppercase rtl:normal-case tracking-wider rtl:tracking-normal block font-bold">
                        {t("contact.emailCardLabel")}
                      </span>
                      <span dir="ltr" className="font-semibold text-sm sm:text-base text-white group-hover:text-[#DDA15E] transition-colors break-all sm:break-normal sm:truncate block">
                        {personalInfo.email}
                      </span>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3.5 py-1.5 rounded-full bg-[#10171D] border border-white/10 hover:border-[#DDA15E]/50 text-[11px] font-mono text-gray-300 hover:text-[#DDA15E] transition-colors shrink-0 cursor-pointer"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-300">{t("contactPage.emailCopiedBtn")}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 text-[#DDA15E]" />
                        <span>{t("contactPage.copyEmailBtn")}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Location & Timezone */}
                <div className="flex items-center gap-4 p-5 sm:p-6 text-white">
                  <div className="p-2.5 rounded-xl bg-[#10171D] border border-white/10 text-[#DDA15E] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-gray-400 uppercase rtl:normal-case tracking-wider rtl:tracking-normal block">
                      {t("contact.location")}
                    </span>
                    <span className="font-semibold text-sm sm:text-base">{t("hero.location")}</span>
                  </div>
                </div>

                {/* Social & Résumé PDF Strip */}
                <div className="p-5 sm:p-6 flex flex-wrap items-center gap-2.5 bg-[#10171D]/40">
                  <a
                    href={personalInfo.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[44px] sm:min-h-[38px] px-4 py-1.5 rounded-full bg-[#10171D] border border-white/10 hover:border-[#DDA15E]/50 hover:text-[#DDA15E] text-gray-300 font-mono text-xs font-semibold transition-all"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={personalInfo.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[44px] sm:min-h-[38px] px-4 py-1.5 rounded-full bg-[#10171D] border border-white/10 hover:border-[#DDA15E]/50 hover:text-[#DDA15E] text-gray-300 font-mono text-xs font-semibold transition-all"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href={personalInfo.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[44px] sm:min-h-[38px] px-4 py-1.5 rounded-full bg-[#10171D] border border-[#DDA15E]/40 hover:border-[#DDA15E] text-[#E9B97E] font-mono text-xs font-bold transition-all"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t("hero.downloadResume")}</span>
                  </a>
                </div>
              </m.div>

              {/* Right Column (7 cols): Inquiry & Scope Composer */}
              <m.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="lg:col-span-7 p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#090D10]/85 border border-white/10 shadow-2xl space-y-6"
              >
                <h3 className="font-display text-2xl font-bold text-white">
                  {t("contact.formTitle")}
                </h3>

                {submitted ? (
                  <div className="py-14 text-center space-y-3">
                    <CheckCircle className="w-14 h-14 text-[#DDA15E] mx-auto" />
                    <h4 className="font-display text-2xl font-bold text-white">
                      {t("contact.successTitle")}
                    </h4>
                    <p className="text-gray-300 text-sm font-light max-w-md mx-auto">
                      {t("contact.successMessage")}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Project Scope / Recruiter Selector (Obsidian-Gold Active Pill) */}
                    <div className="space-y-2">
                      <span className="block text-[10px] font-mono font-bold text-gray-400 uppercase rtl:normal-case tracking-wider rtl:tracking-normal">
                        {t("contactPage.scopeLabel")}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {scopes.map((scope) => {
                          const isActive = selectedScope === scope.id;
                          return (
                            <button
                              key={scope.id}
                              type="button"
                              onClick={() => setSelectedScope(scope.id)}
                              className={`min-h-[44px] sm:min-h-[38px] px-3.5 py-1.5 rounded-full font-mono text-xs transition-all cursor-pointer border ${
                                isActive
                                  ? "bg-[#152129] border-[#DDA15E]/65 text-[#DDA15E] font-bold"
                                  : "bg-[#10171D]/70 border-white/10 text-gray-300 hover:border-white/25"
                              }`}
                            >
                              {scope.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Engagement Model Selector */}
                    <div className="space-y-2">
                      <span className="block text-[10px] font-mono font-bold text-gray-400 uppercase rtl:normal-case tracking-wider rtl:tracking-normal">
                        {t("contactPage.engagementLabel")}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {engagements.map((eng) => {
                          const isActive = selectedEngagement === eng.id;
                          return (
                            <button
                              key={eng.id}
                              type="button"
                              onClick={() => setSelectedEngagement(eng.id)}
                              className={`min-h-[44px] sm:min-h-[38px] px-3.5 py-1.5 rounded-full font-mono text-xs transition-all cursor-pointer border ${
                                isActive
                                  ? "bg-[#152129] border-[#2A6F7D] text-[#98C1C9] font-bold"
                                  : "bg-[#10171D]/70 border-white/10 text-gray-300 hover:border-white/25"
                              }`}
                            >
                              {eng.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-[10px] font-mono font-bold text-gray-400 uppercase rtl:normal-case tracking-wider rtl:tracking-normal mb-2"
                        >
                          {t("contact.nameLabel")}
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          autoComplete="name"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder={t("contact.namePlaceholder")}
                          className="w-full px-4 py-3 rounded-xl bg-[#0C1319] border border-white/10 focus:border-[#DDA15E] focus:outline-none text-white text-base sm:text-sm transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-[10px] font-mono font-bold text-gray-400 uppercase rtl:normal-case tracking-wider rtl:tracking-normal mb-2"
                        >
                          {t("contact.emailLabel")}
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          autoComplete="email"
                          dir="ltr"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder={t("contact.emailPlaceholder")}
                          className="w-full px-4 py-3 rounded-xl bg-[#0C1319] border border-white/10 focus:border-[#DDA15E] focus:outline-none text-white text-base sm:text-sm rtl:text-end transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-[10px] font-mono font-bold text-gray-400 uppercase rtl:normal-case tracking-wider rtl:tracking-normal mb-2"
                      >
                        {t("contact.messageLabel")}
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder={t("contact.messagePlaceholder")}
                        className="w-full px-4 py-3 rounded-xl bg-[#0C1319] border border-white/10 focus:border-[#DDA15E] focus:outline-none text-white text-base sm:text-sm transition-colors resize-none"
                      />
                    </div>

                    {/* Anti-Bot Honeypot (Hidden from humans & screen readers) */}
                    <div className="hidden" aria-hidden="true">
                      <input
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="p-3 rounded-xl border border-red-500/40 bg-red-950/35 text-red-200 font-mono text-xs"
                      >
                        {submitError}
                      </div>
                    )}

                    {/* Primary Gold Email Submit + Instant WhatsApp Brief Button */}
                    <div className="pt-1 flex flex-col sm:flex-row gap-3">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="flex-1 min-h-[46px] py-3 px-6 rounded-full bg-[#DDA15E] hover:bg-[#E9B97E] disabled:opacity-60 text-[#090D10] font-bold text-sm shadow-lg shadow-[#DDA15E]/20 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Send className="w-4 h-4 rtl:-scale-x-100" />
                        <span>{t("contact.sendButton")}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleWhatsappDispatch}
                        className="min-h-[46px] py-3 px-5 rounded-full bg-[#10171D] border border-white/15 hover:border-[#DDA15E]/55 text-gray-200 hover:text-[#DDA15E] font-mono text-xs font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Whatsapp className="w-4 h-4 text-[#DDA15E]" />
                        <span>{t("contactPage.sendWhatsappBtn")}</span>
                      </button>
                    </div>
                  </form>
                )}
              </m.div>
            </div>
          </div>
        </section>

        <SectionTransitionBridge />

        {/* Section 3: Frameless Editorial Engagement FAQ (#faq) */}
        <section id="faq" className="relative section-spacing shell-container space-y-10">
          <SectionDepthReveal className="space-y-10">
          <div className="max-w-2xl space-y-3">
            <EditorialRuleReveal>
              <span>{t("contactPage.faqEyebrow")}</span>
            </EditorialRuleReveal>

            <EditorialHeadingReveal>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                {t("contactPage.faqTitle")}
              </h2>
            </EditorialHeadingReveal>
          </div>

          <EditorialStaggerGroup className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <EditorialStaggerItem key={idx} index={idx} className="transition-colors hover:bg-[#0C1319]/45">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 sm:py-6 px-2 sm:px-4 text-start flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span
                        dir="ltr"
                        className={`font-display text-xl sm:text-2xl font-bold tabular-nums shrink-0 ${
                          isOpen ? "text-[#DDA15E]" : "text-gray-600"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="font-display text-base sm:text-xl font-bold text-white">
                        {item.q}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#DDA15E] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <m.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="px-2 sm:px-4 sm:ps-14 pb-6 text-sm text-gray-300 font-light leading-relaxed max-w-3xl">
                          {item.a}
                        </p>
                      </m.div>
                    )}
                  </AnimatePresence>
                </EditorialStaggerItem>
              );
            })}
          </EditorialStaggerGroup>
          </SectionDepthReveal>
        </section>

        <SectionTransitionBridge />
      </main>

      <Footer hideContactCard />
    </AuroraBackground>
  );
}
