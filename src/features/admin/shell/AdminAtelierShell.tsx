"use client";

import React, { useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  BookOpen,
  Command,
  FolderGit2,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  RefreshCw,
  Settings,
  ShieldCheck,
  UserCheck,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/icons/BrandLogo";
import { signOutAdminAction } from "@/features/admin/auth/actions";
import type { AdminDatabaseHealth } from "@/lib/cms/types";
import {
  purgePortfolioCacheAction,
  quickToggleAvailabilityAction,
} from "./actions";
import {
  AdminCommandPalette,
  type CommandPaletteQuickItem,
} from "./AdminCommandPalette";

interface AdminAtelierShellProps {
  ownerEmail: string;
  mfaActive: boolean;
  dbHealth: AdminDatabaseHealth;
  unreadLeadsCount: number;
  initialIsAvailable: boolean;
  quickJumpItems: CommandPaletteQuickItem[];
  children: React.ReactNode;
}

const NAV_TRACKS = [
  {
    num: "01",
    label: "Overview & Telemetry",
    href: "/admin",
    icon: LayoutDashboard,
    exact: true,
  },
  {
    num: "02",
    label: "Leads Inbox",
    href: "/admin/inbox",
    icon: Inbox,
    badgeKey: "leads" as const,
  },
  {
    num: "03",
    label: "Projects & Cases",
    href: "/admin/projects",
    icon: FolderGit2,
  },
  {
    num: "04",
    label: "Journal Studio",
    href: "/admin/blog",
    icon: BookOpen,
  },
  {
    num: "05",
    label: "Profile & Career Vault",
    href: "/admin/vault",
    icon: UserCheck,
  },
  {
    num: "06",
    label: "Sync, Seed & Security",
    href: "/admin/settings",
    icon: Settings,
  },
];

export function AdminAtelierShell({
  ownerEmail,
  mfaActive,
  dbHealth,
  unreadLeadsCount,
  initialIsAvailable,
  quickJumpItems,
  children,
}: AdminAtelierShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [optimisticAvail, setOptimisticAvail] = useState<boolean | null>(null);
  const isAvailable = optimisticAvail ?? initialIsAvailable;
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [isPurging, startPurge] = useTransition();

  useEffect(() => {
    const handleGlobalShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleGlobalShortcut);
    return () => window.removeEventListener("keydown", handleGlobalShortcut);
  }, []);

  const flashToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handlePurgeCache = () => {
    startPurge(async () => {
      await purgePortfolioCacheAction();
      router.refresh();
      flashToast("All CMS cache tags & public SSG routes revalidated.");
    });
  };

  const handleToggleAvailability = () => {
    const next = !isAvailable;
    setOptimisticAvail(next);
    startPurge(async () => {
      const res = await quickToggleAvailabilityAction(next);
      if (!res.ok) {
        setOptimisticAvail(null);
        flashToast(res.error ?? "Run SQL migration first in Sync & Security.");
      } else {
        router.refresh();
        flashToast(
          next
            ? "Hero Status set to: Available"
            : "Hero Status set to: Booked / Selective"
        );
      }
    });
  };

  const isActiveTrack = (href: string, exact?: boolean) => {
    if (exact) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const renderSidebarContent = (closeMobile?: () => void) => (
    <div className="h-full flex flex-col justify-between bg-[#090D10]">
      <div className="space-y-6">
        {/* Monogram Header */}
        <div className="h-14 px-5 border-b border-white/[0.08] flex items-center justify-between">
          <Link
            href="/admin"
            onClick={closeMobile}
            className="flex items-center gap-2.5"
          >
            <BrandLogo variant="badge" size={30} />
            <div>
              <div className="font-mono text-[11px] font-bold tracking-[0.14em] text-white leading-none">
                COMMAND ATELIER
              </div>
              <div className="font-mono text-[9.5px] text-[#DDA15E] mt-1 leading-none">
                IBRAHIM DAWOOD CMS
              </div>
            </div>
          </Link>

          {closeMobile && (
            <button
              type="button"
              onClick={closeMobile}
              aria-label="Close navigation"
              className="p-1.5 text-gray-400 hover:text-white lg:hidden cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Engine Health & Availability Pill */}
        <div className="px-4 space-y-2">
          <div className="p-3 bg-[#10171D] border border-white/[0.08] space-y-2 font-mono text-[10.5px]">
            <div className="flex items-center justify-between">
              <span className="text-[#98A8B3]">ENGINE</span>
              {dbHealth.migrated ? (
                <span className="inline-flex items-center gap-1.5 text-emerald-300 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>SUPABASE LIVE</span>
                </span>
              ) : (
                <Link
                  href="/admin/settings"
                  onClick={closeMobile}
                  className="inline-flex items-center gap-1.5 text-amber-300 hover:underline font-semibold"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span>SETUP SQL →</span>
                </Link>
              )}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-white/[0.06]">
              <span className="text-[#98A8B3]">HERO BADGE</span>
              <button
                type="button"
                onClick={handleToggleAvailability}
                className={`px-2 py-0.5 border text-[10px] font-bold transition-colors cursor-pointer ${
                  isAvailable
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                    : "border-[#DDA15E]/40 bg-[#DDA15E]/10 text-[#E9B97E]"
                }`}
              >
                {isAvailable ? "● AVAILABLE" : "● SELECTIVE"}
              </button>
            </div>
          </div>
        </div>

        {/* 6 Architectural Navigation Tracks */}
        <nav aria-label="Admin Studio Sections" className="px-3 space-y-1">
          {NAV_TRACKS.map((track) => {
            const Icon = track.icon;
            const active = isActiveTrack(track.href, track.exact);
            return (
              <Link
                key={track.href}
                href={track.href}
                onClick={closeMobile}
                className={`group flex items-center justify-between gap-2 px-3 py-2.5 border-l-2 transition-colors ${
                  active
                    ? "border-l-[#DDA15E] bg-[#10171D] text-white"
                    : "border-l-transparent text-gray-400 hover:text-white hover:bg-[#10171D]/55"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`font-mono text-[10px] tabular-nums ${
                      active ? "text-[#DDA15E] font-bold" : "text-[#98A8B3]"
                    }`}
                  >
                    {track.num}
                  </span>
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      active
                        ? "text-[#DDA15E]"
                        : "text-[#2A6F7D] group-hover:text-[#E9B97E]"
                    }`}
                  />
                  <span className="text-xs font-medium truncate">
                    {track.label}
                  </span>
                </div>

                {track.badgeKey === "leads" && unreadLeadsCount > 0 && (
                  <span className="px-1.5 py-0.5 bg-[#DDA15E] text-[#090D10] font-mono text-[10px] font-bold tabular-nums">
                    {unreadLeadsCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Owner Session Dossier */}
      <div className="p-4 border-t border-white/[0.08] space-y-3 bg-[#080C0F]">
        <div className="space-y-1">
          <div className="flex items-center justify-between font-mono text-[10px] text-[#98A8B3]">
            <span>VERIFIED OWNER</span>
            {mfaActive && (
              <span className="inline-flex items-center gap-1 text-emerald-300">
                <ShieldCheck className="w-3 h-3" />
                <span>2FA AAL2</span>
              </span>
            )}
          </div>
          <div className="font-mono text-[11px] text-gray-200 truncate">
            {ownerEmail}
          </div>
        </div>

        <form action={signOutAdminAction}>
          <button
            type="submit"
            className="w-full min-h-[38px] px-3 py-1.5 bg-[#10171D] hover:bg-red-950/40 border border-white/10 hover:border-red-500/40 font-mono text-[11px] text-gray-300 hover:text-red-200 flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out Studio</span>
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <div
      dir="ltr"
      className="min-h-svh w-full bg-[#090D10] text-[#F3F5F6] flex selection:bg-[#DDA15E]/30 selection:text-white"
    >
      {/* Desktop Fixed Architectural Command Spine */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-white/[0.08] sticky top-0 h-svh">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Slide-Over Spine */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/75"
          />
          <div className="relative z-10 w-72 max-w-[85vw] h-full border-r border-white/15">
            {renderSidebarContent(() => setMobileMenuOpen(false))}
          </div>
        </div>
      )}

      {/* Main Atelier Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Command Bar */}
        <header className="sticky top-0 z-30 h-14 px-4 sm:px-7 bg-[#090D10]/92 backdrop-blur-md border-b border-white/[0.08] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open admin navigation"
              className="lg:hidden p-2 bg-[#10171D] border border-white/10 text-gray-200 cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>

            <div className="font-mono text-[11px] text-[#98A8B3] truncate">
              <span className="text-[#2A6F7D]">atelier://</span>
              <span className="text-gray-200">{pathname}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Command Palette Trigger */}
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="min-h-[36px] px-3 bg-[#10171D] hover:bg-[#152129] border border-white/12 hover:border-[#DDA15E]/45 font-mono text-[11px] text-gray-300 hover:text-white inline-flex items-center gap-2.5 transition-colors cursor-pointer"
            >
              <Command className="w-3.5 h-3.5 text-[#DDA15E]" />
              <span className="hidden sm:inline">Command</span>
              <kbd className="px-1.5 py-0.5 bg-[#090D10] border border-white/10 text-[10px] text-[#E9B97E]">
                ⌘K
              </kbd>
            </button>

            {/* Revalidate Live Cache */}
            <button
              type="button"
              disabled={isPurging}
              onClick={handlePurgeCache}
              title="Revalidate all CMS cache tags"
              className="min-h-[36px] px-3 bg-[#10171D] hover:bg-[#152129] border border-white/12 hover:border-[#2A6F7D] font-mono text-[11px] text-gray-300 hover:text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 text-[#2A6F7D] ${
                  isPurging ? "animate-spin" : ""
                }`}
              />
              <span className="hidden md:inline">Revalidate</span>
            </button>

            {/* Live Site Link */}
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[36px] px-3 bg-[#10171D] hover:bg-[#152129] border border-[#DDA15E]/35 hover:border-[#DDA15E] font-mono text-[11px] text-[#E9B97E] inline-flex items-center gap-1.5 transition-colors"
            >
              <span className="hidden sm:inline">Live Site</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </header>

        {/* Live Feedback Banner */}
        {toastMsg && (
          <div
            role="status"
            className="px-5 py-2.5 bg-[#10171D] border-b border-[#DDA15E]/40 font-mono text-xs text-[#E9B97E] flex items-center justify-between"
          >
            <span>✦ {toastMsg}</span>
            <button
              type="button"
              onClick={() => setToastMsg(null)}
              className="text-gray-400 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Active Workbench Content */}
        <main className="flex-1 p-5 sm:p-7 xl:p-9 max-w-[1600px] w-full mx-auto">
          {children}
        </main>
      </div>

      <AdminCommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        items={quickJumpItems}
        onPurgeCache={handlePurgeCache}
        onToggleAvailability={handleToggleAvailability}
        isAvailable={isAvailable}
      />
    </div>
  );
}
