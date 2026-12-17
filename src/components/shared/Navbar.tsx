"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { personalInfo } from "@/data/portfolioData";
import {
  Download,
  Menu,
  X,
  Home,
  User,
  Briefcase,
  BookOpen,
  ChevronDown,
  Mail,
  MessageSquare,
  ExternalLink,
  Globe,
  Terminal,
} from "lucide-react";
import { Github, Linkedin, Whatsapp } from "@/components/icons/SocialIcons";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { AmbientAudioPlayer } from "@/components/ui/AmbientAudioPlayer";
import { useTranslation } from "@/context/LanguageContext";

export const Navbar = () => {
  const pathname = usePathname();
  const { locale, toggleLocale, t } = useTranslation();
  const [contactPopoverOpen, setContactPopoverOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const contactRef = useRef<HTMLDivElement | null>(null);

  // Lock body scroll when mobile menu drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // 5 Flat Primary Navigation Links (Hick's Law)
  const primaryLinks = [
    { name: t("nav.home"), href: "/", icon: Home },
    { name: t("nav.work"), href: "/work", icon: Briefcase },
    { name: t("nav.about"), href: "/about", icon: User },
    { name: t("nav.blog"), href: "/blog", icon: BookOpen },
    { name: t("nav.contactLink"), href: "/contact", icon: MessageSquare },
  ];

  const isLinkActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/work") return pathname === "/work" || pathname.startsWith("/project/");
    if (href === "/blog") return pathname === "/blog" || pathname.startsWith("/blog/");
    return pathname === href;
  };

  // Close contact popover on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (contactRef.current && !contactRef.current.contains(event.target as Node)) {
        setContactPopoverOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const whatsappUrl = `https://wa.me/${personalInfo.phone.replace(/[^0-9]/g, "")}`;

  const contactChannels = [
    {
      name: t("nav.whatsappDirect"),
      desc: personalInfo.phone,
      href: whatsappUrl,
      icon: Whatsapp,
    },
    {
      name: t("nav.linkedinProfile"),
      desc: t("nav.linkedinDesc"),
      href: personalInfo.linkedinUrl,
      icon: Linkedin,
    },
    {
      name: t("nav.githubRepos"),
      desc: t("nav.githubDesc"),
      href: personalInfo.githubUrl,
      icon: Github,
    },
    {
      name: t("nav.emailInbox"),
      desc: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
    },
    {
      name: t("nav.downloadCV"),
      desc: t("nav.cvDesc"),
      href: personalInfo.cvUrl,
      icon: Download,
    },
  ];

  return (
    <>
      <ScrollProgress />
      <header className="fixed inset-x-0 top-0 z-50 py-3 px-3 sm:px-6 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
          {/* Left: Brand Logo Pill */}
          <Link
            href="/"
            aria-label="Ibrahim Nasser Home Page"
            className="flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-1.5 rounded-full bg-[#15171E]/90 backdrop-blur-xl border border-white/10 shadow-xl group hover:border-[#E58A2B]/50 transition-all shrink-0"
          >
            <div className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E58A2B] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E58A2B]" />
            </div>
            <span dir="ltr" className="dir-ltr font-display text-sm sm:text-base font-bold tracking-tight text-white">
              Ibrahim<span className="text-[#E58A2B]">.Nasser</span>
            </span>
          </Link>

          {/* Center: Desktop 5-Link Primary Navigation Pill */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 p-1 rounded-full bg-[#15171E]/90 backdrop-blur-xl border border-white/10 shadow-2xl"
          >
            {primaryLinks.map((link) => {
              const Icon = link.icon;
              const isActive = isLinkActive(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-colors z-10 ${
                    isActive ? "text-black font-bold" : "text-gray-300 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavPill"
                      className="absolute inset-0 rounded-full bg-[#E58A2B] z-[-1] shadow-md shadow-[#E58A2B]/30"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}

                  <Icon className={`w-3.5 h-3.5 ${isActive ? "text-black" : "text-[#E58A2B]"}`} />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right: Symmetrical Desktop CTA Actions Dock */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(
                  new KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true })
                )
              }
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#15171E] border border-white/10 hover:border-[#E58A2B] text-gray-300 hover:text-[#E58A2B] font-mono text-xs transition-all cursor-pointer shadow-md active:scale-95"
              title="Developer Terminal (Ctrl+K)"
              aria-label="Open Developer Terminal"
            >
              <Terminal className="w-3.5 h-3.5 text-[#E58A2B]" />
              <span className="hidden lg:inline text-[11px] font-semibold">CLI</span>
            </button>

            <button
              onClick={toggleLocale}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#15171E] border border-white/10 hover:border-[#E58A2B] text-gray-300 hover:text-white font-mono text-xs transition-all cursor-pointer shadow-md active:scale-95"
              title="Switch Language (EN / AR)"
            >
              <Globe className="w-3.5 h-3.5 text-[#E58A2B]" />
              <span className="font-bold uppercase">{locale === "en" ? "AR" : "EN"}</span>
            </button>

            <AmbientAudioPlayer />

            {/* Direct Channels & CV Popover */}
            <div ref={contactRef} className="relative">
              <button
                onClick={() => setContactPopoverOpen(!contactPopoverOpen)}
                className="flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-300 font-mono text-xs shadow-lg bg-[#E58A2B] hover:bg-[#F5A642] text-black font-bold border-transparent shadow-[#E58A2B]/20 cursor-pointer"
                aria-expanded={contactPopoverOpen}
              >
                <MessageSquare className="w-3.5 h-3.5 text-black" />
                <span>{t("nav.connect")}</span>
                <ChevronDown className={`w-3 h-3 text-black transition-transform duration-300 ${contactPopoverOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {contactPopoverOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full right-0 rtl:right-auto rtl:left-0 mt-2 w-80 bg-[#15171E] border border-white/15 rounded-3xl p-4 shadow-2xl backdrop-blur-2xl space-y-3 z-50 ring-1 ring-black/50"
                  >
                    <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                      <span className="font-mono text-xs font-bold text-[#E58A2B] uppercase tracking-wider">
                        {t("nav.contactChannels")}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#E58A2B]/10 border border-[#E58A2B]/30 text-[#E58A2B] text-[10px] font-mono font-bold tracking-wider">
                        {t("nav.direct")}
                      </span>
                    </div>

                    <div className="space-y-2">
                      {contactChannels.map((chan) => {
                        const Icon = chan.icon;
                        return (
                          <a
                            key={chan.name}
                            href={chan.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setContactPopoverOpen(false)}
                            className="group/item flex items-center justify-between p-3 rounded-2xl bg-white/[0.03] hover:bg-white/10 border border-white/5 hover:border-[#E58A2B]/40 transition-all duration-300"
                          >
                            <div className="flex items-center gap-3">
                              <div className="p-2 rounded-xl bg-white/5 text-[#E58A2B] group-hover/item:bg-[#E58A2B] group-hover/item:text-black transition-colors">
                                <Icon className="w-4 h-4" />
                              </div>
                              <div>
                                <div className="text-xs font-mono font-bold text-white group-hover/item:text-[#E58A2B] transition-colors">
                                  {chan.name}
                                </div>
                                <div className="text-[10px] text-gray-400 font-mono truncate max-w-[160px]">
                                  {chan.desc}
                                </div>
                              </div>
                            </div>

                            <ExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover/item:text-white transition-colors" />
                          </a>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile Navigation Controls & Language Switcher */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleLocale}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#15171E]/95 border border-white/10 hover:border-[#E58A2B] text-gray-300 hover:text-white font-mono text-xs transition-all cursor-pointer shadow-md active:scale-95 shrink-0"
              title="Switch Language (EN / AR)"
              aria-label="Switch Language"
            >
              <Globe className="w-3.5 h-3.5 text-[#E58A2B]" />
              <span className="font-bold uppercase">{locale === "en" ? "AR" : "EN"}</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full bg-[#15171E]/90 border border-white/10 text-gray-300 hover:text-white backdrop-blur-md shadow-lg"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#E58A2B]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Categorized Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="md:hidden pointer-events-auto mt-3 max-w-7xl mx-auto bg-[#15171E]/95 border border-white/10 rounded-2xl p-5 backdrop-blur-2xl shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto"
            >
              <div className="grid grid-cols-2 gap-2">
                {primaryLinks.map((link, idx) => {
                  const Icon = link.icon;
                  const isActive = isLinkActive(link.href);

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-2.5 p-3 min-h-[44px] rounded-xl font-mono text-xs transition-all ${
                        idx === primaryLinks.length - 1 ? "col-span-2" : ""
                      } ${
                        isActive
                          ? "bg-[#E58A2B] text-black font-bold shadow-md shadow-[#E58A2B]/20"
                          : "bg-white/5 border border-white/5 text-gray-300 hover:text-white"
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{link.name}</span>
                    </Link>
                  );
                })}
              </div>

              {/* Direct Quick Contact Buttons inside Drawer */}
              <div className="pt-3 border-t border-white/10 space-y-2">
                <span className="font-mono text-[10px] font-bold text-[#E58A2B] uppercase tracking-wider block">
                  {t("nav.contactChannels")}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-xs font-mono font-medium hover:border-[#E58A2B]/40"
                  >
                    <Whatsapp className="w-4 h-4 text-[#E58A2B]" />
                    <span className="truncate">WhatsApp</span>
                  </a>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-xs font-mono font-medium hover:border-[#E58A2B]/40"
                  >
                    <Mail className="w-4 h-4 text-[#E58A2B]" />
                    <span className="truncate">Email</span>
                  </a>
                </div>
              </div>

              {/* Drawer Footer Actions */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between flex-wrap gap-2.5">
                <div className="flex items-center gap-2">
                  <button
                    onClick={toggleLocale}
                    className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/5 border border-white/10 text-gray-200 hover:text-white font-mono text-xs font-bold active:scale-95 transition-all"
                  >
                    <Globe className="w-4 h-4 text-[#E58A2B]" />
                    <span>{locale === "en" ? "العربية (AR)" : "English (EN)"}</span>
                  </button>

                  <AmbientAudioPlayer />
                </div>

                <div className="flex items-center gap-1.5">
                  <a
                    href={personalInfo.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-[#E58A2B]"
                    aria-label="GitHub Profile"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={personalInfo.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-[#E58A2B]"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>

                <a
                  href={personalInfo.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center py-2.5 text-xs font-mono font-bold text-black bg-[#E58A2B] hover:bg-[#F5A642] rounded-full shadow-md transition-all block"
                >
                  {t("nav.resume")}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
