"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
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
  Sparkles,
} from "lucide-react";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { Navbar } from "@/components/shared/Navbar";
import { RightSectionNav } from "@/components/shared/RightSectionNav";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { DeveloperTerminalModal } from "@/components/shared/DeveloperTerminalModal";
import { Footer } from "@/components/shared/Footer";
import { Github, Linkedin, Whatsapp } from "@/components/icons/SocialIcons";
import { personalInfo } from "@/data/portfolioData";
import { useTranslation } from "@/context/LanguageContext";

export function ContactClient() {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedScope, setSelectedScope] = useState("mobile");
  const [selectedEngagement, setSelectedEngagement] = useState("fixed");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const scopes = [
    { id: "mobile", label: t("contactPage.scopeMobile") },
    { id: "desktop", label: t("contactPage.scopeDesktop") },
    { id: "backend", label: t("contactPage.scopeBackend") },
    { id: "audit", label: t("contactPage.scopeAudit") },
  ];

  const engagements = [
    { id: "fixed", label: t("contactPage.engFixed") },
    { id: "retainer", label: t("contactPage.engRetainer") },
    { id: "consult", label: t("contactPage.engConsult") },
  ];

  const faqs = [
    { q: t("contactPage.faq1Q"), a: t("contactPage.faq1A") },
    { q: t("contactPage.faq2Q"), a: t("contactPage.faq2A") },
    { q: t("contactPage.faq3Q"), a: t("contactPage.faq3A") },
    { q: t("contactPage.faq4Q"), a: t("contactPage.faq4A") },
  ];

  const whatsappUrl = `https://wa.me/${personalInfo.phone.replace(/[^0-9]/g, "")}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    const scopeLabel = scopes.find((s) => s.id === selectedScope)?.label ?? selectedScope;
    const engLabel = engagements.find((en) => en.id === selectedEngagement)?.label ?? selectedEngagement;
    const subject = encodeURIComponent(
      `[Project Inquiry] ${scopeLabel} (${engLabel}) — ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nScope: ${scopeLabel}\nEngagement: ${engLabel}\n\nProject Details:\n${formData.message}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;

    setSubmitted(true);
    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#E58A2B", "#F5A642", "#FFFFFF"],
    });

    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 5000);
  };

  return (
    <AuroraBackground>
      <CustomCursor />
      <Navbar />
      <RightSectionNav />

      <main className="pt-28 pb-16 px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto space-y-24">
        {/* Primary Contact & Project Inquiry Section */}
        <section id="contact-form" className="space-y-12">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E58A2B]/10 border border-[#E58A2B]/20 text-[#E58A2B] font-mono text-xs font-semibold uppercase tracking-[0.2em]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t("contact.badge")}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.05]">
              {t("contact.title")}
            </h1>

            <p className="text-gray-300 text-base sm:text-lg font-light leading-relaxed">
              {t("contact.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column (5 cols): Direct Instant Channels */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-5 space-y-5"
            >
              <div className="p-5 rounded-2xl bg-[#15171E] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#E58A2B]">
                  <Clock className="w-4 h-4" />
                  <span>{t("contactPage.responseBadge")}</span>
                </div>
                <p className="text-gray-300 text-sm font-light leading-relaxed">
                  {t("contact.availableDesc")}
                </p>
              </div>

              {/* WhatsApp Card */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-5 rounded-2xl bg-[#15171E] border border-white/10 hover:border-[#E58A2B]/60 transition-all text-white group shadow-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-[#E58A2B]/10 text-[#E58A2B] group-hover:scale-110 transition-transform">
                    <Whatsapp className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#E58A2B] uppercase tracking-wider block font-bold">
                      {t("contact.whatsappCardLabel")}
                    </span>
                    <span className="font-bold text-sm sm:text-base group-hover:text-[#E58A2B] transition-colors dir-ltr inline-block" dir="ltr">
                      {personalInfo.phone}
                    </span>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-[#E58A2B] transition-colors" />
              </a>

              {/* Email Card */}
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center justify-between p-5 rounded-2xl bg-[#15171E] border border-white/10 hover:border-[#E58A2B]/60 transition-all text-white group shadow-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-[#E58A2B]/10 text-[#E58A2B] group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#E58A2B] uppercase tracking-wider block font-bold">
                      {t("contact.emailCardLabel")}
                    </span>
                    <span className="font-bold text-sm sm:text-base group-hover:text-[#E58A2B] transition-colors">
                      {personalInfo.email}
                    </span>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-[#E58A2B] transition-colors" />
              </a>

              {/* Location Card */}
              <div className="flex items-center gap-4 p-5 rounded-2xl bg-[#15171E] border border-white/10 text-white shadow-lg">
                <div className="p-3 rounded-xl bg-white/5 text-[#E58A2B]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">
                    {t("contact.location")}
                  </span>
                  <span className="font-bold text-sm sm:text-base">{t("hero.location")}</span>
                </div>
              </div>

              {/* Social & CV Row */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#15171E] border border-white/10 hover:border-[#E58A2B] hover:text-[#E58A2B] text-gray-300 font-mono text-xs font-semibold transition-all"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href={personalInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#15171E] border border-white/10 hover:border-[#E58A2B] hover:text-[#E58A2B] text-gray-300 font-mono text-xs font-semibold transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={personalInfo.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E58A2B]/10 border border-[#E58A2B]/30 hover:bg-[#E58A2B] hover:text-black text-[#E58A2B] font-mono text-xs font-bold transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>{t("hero.downloadResume")}</span>
                </a>
              </div>
            </motion.div>

            {/* Right Column (7 cols): Client Scope & Inquiry Form */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-[#15171E] border border-white/10 shadow-2xl space-y-6"
            >
              <h2 className="font-display text-2xl font-bold text-white">
                {t("contact.formTitle")}
              </h2>

              {submitted ? (
                <div className="py-14 text-center space-y-3">
                  <CheckCircle className="w-16 h-16 text-[#E58A2B] mx-auto animate-bounce" />
                  <h3 className="font-display text-2xl font-bold text-white">
                    {t("contact.successTitle")}
                  </h3>
                  <p className="text-gray-300 text-sm font-light max-w-md mx-auto">
                    {t("contact.successMessage")}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Project Scope Selector */}
                  <div className="space-y-2">
                    <span className="block text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider">
                      {t("contactPage.scopeLabel")}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {scopes.map((scope) => (
                        <button
                          key={scope.id}
                          type="button"
                          onClick={() => setSelectedScope(scope.id)}
                          className={`px-3.5 py-2 rounded-full font-mono text-xs transition-all cursor-pointer ${
                            selectedScope === scope.id
                              ? "bg-[#E58A2B] text-black font-bold shadow-md shadow-[#E58A2B]/20"
                              : "bg-[#0B0C0E] border border-white/10 text-gray-300 hover:border-[#E58A2B]/50"
                          }`}
                        >
                          {scope.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Engagement Model Selector */}
                  <div className="space-y-2">
                    <span className="block text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider">
                      {t("contactPage.engagementLabel")}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {engagements.map((eng) => (
                        <button
                          key={eng.id}
                          type="button"
                          onClick={() => setSelectedEngagement(eng.id)}
                          className={`px-3.5 py-2 rounded-full font-mono text-xs transition-all cursor-pointer ${
                            selectedEngagement === eng.id
                              ? "bg-white text-black font-bold"
                              : "bg-[#0B0C0E] border border-white/10 text-gray-300 hover:border-white/30"
                          }`}
                        >
                          {eng.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider mb-2">
                        {t("contact.nameLabel")}
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={t("contact.namePlaceholder")}
                        className="w-full px-4 py-3 rounded-xl bg-[#0B0C10] border border-white/10 focus:border-[#E58A2B] focus:outline-none text-white text-sm transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider mb-2">
                        {t("contact.emailLabel")}
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder={t("contact.emailPlaceholder")}
                        className="w-full px-4 py-3 rounded-xl bg-[#0B0C10] border border-white/10 focus:border-[#E58A2B] focus:outline-none text-white text-sm transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider mb-2">
                      {t("contact.messageLabel")}
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={t("contact.messagePlaceholder")}
                      className="w-full px-4 py-3 rounded-xl bg-[#0B0C10] border border-white/10 focus:border-[#E58A2B] focus:outline-none text-white text-sm transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#E58A2B] hover:bg-[#F5A642] text-black font-bold text-sm shadow-lg shadow-[#E58A2B]/20 transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{t("contact.sendButton")}</span>
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </section>

        {/* Client Engagement FAQ Section */}
        <section id="faq" className="pt-12 border-t border-white/[0.06] space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs text-[#E58A2B] uppercase tracking-[0.2em]">
              {t("contactPage.faqBadge")}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {t("contactPage.faqTitle")}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#15171E] border border-white/10 overflow-hidden transition-colors hover:border-[#E58A2B]/40"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full p-5 text-left rtl:text-right flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-display text-base font-bold text-white">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#E58A2B] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-gray-300 font-light leading-relaxed border-t border-white/5 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <DeveloperTerminalModal />
      <Footer hideContactCard />
    </AuroraBackground>
  );
}
