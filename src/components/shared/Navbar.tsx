"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { m, AnimatePresence } from "framer-motion";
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
  Languages,
} from "lucide-react";
import { Github, Linkedin, Whatsapp } from "@/components/icons/SocialIcons";
import { BrandLogo } from "@/components/icons/BrandLogo";
import { AmbientAudioPlayer } from "@/components/ui/AmbientAudioPlayer";
import { useTranslation } from "@/context/LanguageContext";

export const Navbar = () => {
  const pathname = usePathname();
  const { locale, toggleLocale, t } = useTranslation();
  const [contactPopoverOpen, setContactPopoverOpen] = useState(false);
  const [menuState, setMenuState] = useState<{ open: boolean; pathname: string }>({
    open: false,
    pathname,
  });
  const mobileMenuOpen = menuState.open && menuState.pathname === pathname;

  const setMobileMenuOpen = (open: boolean) => {
    setMenuState({ open, pathname });
  };

  const contactRef = useRef<HTMLDivElement | null>(null);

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

  useEffect(() => {
    if (!mobileMenuOpen && !contactPopoverOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuState((prev) => ({ ...prev, open: false }));
        setContactPopoverOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen, contactPopoverOpen]);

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
      isLtr: true,
      href: whatsappUrl,
      icon: Whatsapp,
    },
    {
      name: t("nav.linkedinProfile"),
      desc: t("nav.linkedinDesc"),
      isLtr: false,
      href: personalInfo.linkedinUrl,
      icon: Linkedin,
    },
    {
      name: t("nav.githubRepos"),
      desc: t("nav.githubDesc"),
      isLtr: false,
      href: personalInfo.githubUrl,
      icon: Github,
    },
    {
      name: t("nav.emailInbox"),
      desc: personalInfo.email,
      isLtr: true,
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
    },
    {
      name: t("nav.downloadCV"),
      desc: t("nav.cvDesc"),
      isLtr: false,
      href: personalInfo.cvUrl,
      icon: Download,
    },
  ];

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-3.5 pointer-events-none">
        <div className="shell-container pointer-events-auto">
          {/* Unified Architectural Floating Topbar */}
          <div className="flex items-center justify-between gap-3 rounded-full bg-[#090D10]/80 backdrop-blur-2xl border border-white/[0.09] px-2.5 sm:px-3.5 py-1.5 shadow-[0_14px_45px_rgba(0,0,0,0.55)]">
            {/* Brand Signature Mark */}
            <Link
              href="/"
              aria-label="Ibrahim Dawood Home Page"
              className="flex items-center gap-2.5 pe-2 group shrink-0"
            >
              <BrandLogo
                size={34}
                className="transition-transform duration-300 group-hover:scale-105"
              />
              <span
                dir="ltr"
                className="dir-ltr inline-flex items-baseline gap-1.5 font-display font-bold tracking-tight text-sm sm:text-[15.5px] leading-none"
                style={{ fontVariationSettings: '"opsz" 24' }}
              >
                <span className="text-[#F3F5F6]">Ibrahim</span>
                <span className="text-[#DDA15E]">Dawood</span>
              </span>
            </Link>

            {/* Center Editorial Text Navigation (Desktop) */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-1"
            >
              {primaryLinks.map((link) => {
                const isActive = isLinkActive(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative flex items-center gap-1.5 px-3.5 xl:px-4 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors z-10 ${
                      isActive ? "text-white font-semibold" : "text-gray-400 hover:text-gray-100"
                    }`}
                  >
                    {isActive && (
                      <m.div
                        layoutId="activeNavPill"
                        className="absolute inset-0 rounded-full bg-[#10171D] border border-[#DDA15E]/35 z-[-1]"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      />
                    )}

                    {isActive && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#DDA15E] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span>{link.name}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Right Controls Dock (Language, Audio, Connect — Zero CLI Clutter) */}
            <div className="hidden lg:flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={toggleLocale}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#DDA15E]/40 text-gray-300 hover:text-white font-mono text-xs transition-colors cursor-pointer"
                title="Switch Language (EN / AR)"
                aria-label="Switch Language"
              >
                <Languages className="w-3.5 h-3.5 text-[#DDA15E]" />
                <span className="font-bold uppercase">{locale === "en" ? "AR" : "EN"}</span>
              </button>

              <AmbientAudioPlayer />

              {/* Direct Channels & CV Popover */}
              <div ref={contactRef} className="relative">
                <button
                  type="button"
                  onClick={() => setContactPopoverOpen(!contactPopoverOpen)}
                  className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full border font-semibold text-xs transition-colors cursor-pointer ${
                    contactPopoverOpen
                      ? "bg-[#DDA15E] border-[#DDA15E] text-[#090D10]"
                      : "bg-[#DDA15E]/12 hover:bg-[#DDA15E] border-[#DDA15E]/40 hover:border-[#DDA15E] text-[#E9B97E] hover:text-[#090D10]"
                  }`}
                  aria-expanded={contactPopoverOpen}
                >
                  <span>{t("nav.connect")}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-300 ${
                      contactPopoverOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {contactPopoverOpen && (
                    <m.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full end-0 mt-3 w-80 max-h-[calc(100dvh-6rem)] overflow-y-auto bg-[#10171D] border border-white/15 rounded-3xl p-4 shadow-2xl backdrop-blur-2xl space-y-3 z-50 ring-1 ring-black/50"
                    >
                      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                        <span className="font-mono text-xs font-bold text-[#DDA15E] uppercase tracking-wider">
                          {t("nav.contactChannels")}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#DDA15E]/10 border border-[#DDA15E]/30 text-[#DDA15E] text-[10px] font-mono font-bold tracking-wider">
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
                              className="group/item flex items-center justify-between p-3 rounded-2xl bg-white/[0.03] hover:bg-white/10 border border-white/5 hover:border-[#DDA15E]/40 transition-all duration-300"
                            >
                              <div className="flex items-center gap-3">
                                <div className="p-2 rounded-xl bg-white/5 text-[#DDA15E] group-hover/item:bg-[#DDA15E] group-hover/item:text-black transition-colors">
                                  <Icon className="w-4 h-4" />
                                </div>
                                <div>
                                  <div className="text-xs font-mono font-bold text-white group-hover/item:text-[#DDA15E] transition-colors">
                                    {chan.name}
                                  </div>
                                  <div
                                    dir={chan.isLtr ? "ltr" : undefined}
                                    className={`text-[10px] text-gray-400 font-mono truncate max-w-[160px] ${
                                      chan.isLtr ? "rtl:text-end" : ""
                                    }`}
                                  >
                                    {chan.desc}
                                  </div>
                                </div>
                              </div>

                              <ExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover/item:text-white transition-colors rtl:-scale-x-100 shrink-0" />
                            </a>
                          );
                        })}
                      </div>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Mobile & Tablet Navigation Controls & Language Switcher */}
            <div className="lg:hidden flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleLocale}
                className="flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-full bg-white/[0.04] border border-white/10 hover:border-[#DDA15E] text-gray-300 hover:text-white font-mono text-xs transition-colors cursor-pointer shrink-0"
                title="Switch Language (EN / AR)"
                aria-label="Switch Language"
              >
                <Languages className="w-3.5 h-3.5 text-[#DDA15E]" />
                <span className="font-bold uppercase">{locale === "en" ? "AR" : "EN"}</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-white/[0.04] border border-white/10 text-gray-300 hover:text-white cursor-pointer"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5 text-[#DDA15E]" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Drawer Backdrop */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <m.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden fixed inset-0 bg-black/55 backdrop-blur-[2px] z-[-1] pointer-events-auto cursor-default"
            />
          )}
        </AnimatePresence>

        {/* Mobile & Tablet Categorized Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <m.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="lg:hidden pointer-events-auto mt-2.5 shell-container"
            >
              <div className="bg-[#10171D]/95 border border-white/10 rounded-2xl p-5 backdrop-blur-2xl shadow-2xl space-y-4 max-h-[calc(100dvh-5.5rem)] overflow-y-auto">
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
                            ? "bg-[#DDA15E] text-black font-bold shadow-md shadow-[#DDA15E]/20"
                            : "bg-white/5 border border-white/5 text-gray-300 hover:text-white"
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{link.name}</span>
                      </Link>
                    );
                  })}
                </div>

                <div className="pt-3 border-t border-white/10 space-y-2">
                  <span className="font-mono text-[10px] font-bold text-[#DDA15E] uppercase tracking-wider block">
                    {t("nav.contactChannels")}
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2 p-2.5 min-h-[44px] rounded-xl bg-white/5 border border-white/10 text-gray-300 text-xs font-mono font-medium hover:border-[#DDA15E]/40"
                    >
                      <Whatsapp className="w-4 h-4 text-[#DDA15E]" />
                      <span className="truncate">WhatsApp</span>
                    </a>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2 p-2.5 min-h-[44px] rounded-xl bg-white/5 border border-white/10 text-gray-300 text-xs font-mono font-medium hover:border-[#DDA15E]/40"
                    >
                      <Mail className="w-4 h-4 text-[#DDA15E]" />
                      <span className="truncate">Email</span>
                    </a>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between flex-wrap gap-2.5">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={toggleLocale}
                      className="flex items-center gap-2 px-4 min-h-[44px] rounded-full bg-white/5 border border-white/10 text-gray-200 hover:text-white font-mono text-xs font-bold active:scale-95 transition-all cursor-pointer"
                    >
                      <Languages className="w-4 h-4 text-[#DDA15E]" />
                      <span>{locale === "en" ? "العربية (AR)" : "English (EN)"}</span>
                    </button>

                    <AmbientAudioPlayer />
                  </div>

                  <div className="flex items-center gap-1.5">
                    <a
                      href={personalInfo.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-11 h-11 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-[#DDA15E]"
                      aria-label="GitHub Profile"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <a
                      href={personalInfo.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-11 h-11 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-[#DDA15E]"
                      aria-label="LinkedIn Profile"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  </div>

                  <a
                    href={personalInfo.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[44px] flex items-center justify-center text-xs font-mono font-bold text-black bg-[#DDA15E] hover:bg-[#E9B97E] rounded-full shadow-md transition-all"
                  >
                    {t("nav.resume")}
                  </a>
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
