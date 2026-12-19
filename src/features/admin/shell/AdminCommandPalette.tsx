"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  FolderGit2,
  Inbox,
  LayoutDashboard,
  Plus,
  RefreshCw,
  Search,
  Settings,
  UserCheck,
  X,
} from "lucide-react";
import { LUXURY_EASE } from "@/components/motion/SectionChoreography";

export interface CommandPaletteQuickItem {
  id: string;
  label: string;
  sublabel: string;
  href: string;
  group: "Modules" | "Quick Actions" | "Projects" | "Articles";
}

interface AdminCommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items: CommandPaletteQuickItem[];
  onPurgeCache: () => void;
  onToggleAvailability: () => void;
  isAvailable: boolean;
}

export function AdminCommandPalette({
  open,
  onClose,
  items,
  onPurgeCache,
  onToggleAvailability,
  isAvailable,
}: AdminCommandPaletteProps) {
  const router = useRouter();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(t);
    }
  }, [open]);

  const allEntries = useMemo(() => {
    const baseActions = [
      {
        id: "act-new-project",
        label: "+ Create New Project / Case Study",
        sublabel: "Open bilingual project workbench",
        group: "Quick Actions" as const,
        run: () => router.push("/admin/projects/new"),
      },
      {
        id: "act-new-article",
        label: "+ Write New Journal Article",
        sublabel: "Open EN/AR Markdown & code IDE",
        group: "Quick Actions" as const,
        run: () => router.push("/admin/blog/new"),
      },
      {
        id: "act-toggle-avail",
        label: isAvailable
          ? "Set Hero Status: Booked / Limited Availability"
          : "Set Hero Status: Available for Projects",
        sublabel: "Updates Hero badge immediately",
        group: "Quick Actions" as const,
        run: () => onToggleAvailability(),
      },
      {
        id: "act-purge-cache",
        label: "Purge & Revalidate Portfolio Cache",
        sublabel: "Invalidates all CMS tags and public routes",
        group: "Quick Actions" as const,
        run: () => onPurgeCache(),
      },
      {
        id: "act-seed",
        label: "Open 1-Click Static Data Seeder & Security",
        sublabel: "Import src/data/*.ts into Supabase",
        group: "Quick Actions" as const,
        run: () => router.push("/admin/settings"),
      },
      {
        id: "act-live-site",
        label: "Open Live Public Portfolio ↗",
        sublabel: "/",
        group: "Quick Actions" as const,
        run: () => window.open("/", "_blank", "noopener,noreferrer"),
      },
    ];

    const navEntries = items.map((it) => ({
      ...it,
      run: () => router.push(it.href),
    }));

    return [...baseActions, ...navEntries];
  }, [items, isAvailable, onPurgeCache, onToggleAvailability, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allEntries;
    return allEntries.filter(
      (entry) =>
        entry.label.toLowerCase().includes(q) ||
        entry.sublabel.toLowerCase().includes(q) ||
        entry.group.toLowerCase().includes(q)
    );
  }, [allEntries, query]);

  const clampedIndex = Math.min(
    selectedIndex,
    Math.max(0, filtered.length - 1)
  );

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length > 0 ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length > 0
            ? (prev - 1 + filtered.length) % filtered.length
            : 0
        );
      } else if (e.key === "Enter" && filtered[clampedIndex]) {
        e.preventDefault();
        const chosen = filtered[clampedIndex];
        onClose();
        setQuery("");
        chosen.run();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, clampedIndex, onClose]);

  const renderIcon = (group: string, id: string) => {
    if (id.includes("purge")) return <RefreshCw className="w-3.5 h-3.5 text-[#DDA15E]" />;
    if (id.includes("avail")) return <UserCheck className="w-3.5 h-3.5 text-emerald-400" />;
    if (id.includes("new-")) return <Plus className="w-3.5 h-3.5 text-[#DDA15E]" />;
    if (id.includes("seed")) return <Settings className="w-3.5 h-3.5 text-[#2A6F7D]" />;
    if (group === "Projects") return <FolderGit2 className="w-3.5 h-3.5 text-[#DDA15E]" />;
    if (group === "Articles") return <BookOpen className="w-3.5 h-3.5 text-[#2A6F7D]" />;
    if (id.includes("inbox")) return <Inbox className="w-3.5 h-3.5 text-[#DDA15E]" />;
    return <LayoutDashboard className="w-3.5 h-3.5 text-[#98A8B3]" />;
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Studio Command Palette"
          className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4"
        >
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
          />

          <m.div
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -12, scale: 0.985 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -8, scale: 0.985 }
            }
            transition={{ duration: 0.22, ease: LUXURY_EASE }}
            className="relative z-10 w-full max-w-2xl bg-[#10171D] border border-[#DDA15E]/35 shadow-2xl shadow-black/80 overflow-hidden"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 px-4 h-13 border-b border-white/10 bg-[#090D10]">
              <Search className="w-4 h-4 text-[#DDA15E] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Type a command, project name, or article title..."
                className="flex-1 bg-transparent font-mono text-xs text-white placeholder:text-gray-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="p-1.5 text-gray-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[58vh] overflow-y-auto divide-y divide-white/[0.06]">
              {filtered.length === 0 ? (
                <div className="p-8 text-center font-mono text-xs text-gray-400">
                  No matching studio commands or records found.
                </div>
              ) : (
                filtered.map((entry, idx) => {
                  const isActive = idx === clampedIndex;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        onClose();
                        setQuery("");
                        entry.run();
                      }}
                      className={`w-full px-4 py-3 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#152129] border-l-2 border-l-[#DDA15E]"
                          : "hover:bg-[#152129]/60"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-7 h-7 bg-[#090D10] border border-white/10 flex items-center justify-center shrink-0">
                          {renderIcon(entry.group, entry.id)}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-white truncate">
                            {entry.label}
                          </div>
                          <div className="font-mono text-[10.5px] text-[#98A8B3] truncate">
                            {entry.sublabel}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-mono text-[9.5px] uppercase tracking-wider px-2 py-0.5 bg-[#090D10] border border-white/10 text-gray-400">
                          {entry.group}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#DDA15E]" />
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Keyboard Hints Footer */}
            <div className="px-4 py-2 border-t border-white/10 bg-[#090D10] flex items-center justify-between font-mono text-[10px] text-[#98A8B3]">
              <span>↑↓ Navigate · Enter Execute · Esc Dismiss</span>
              <span className="text-[#DDA15E]">ATELIER COMMAND</span>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
