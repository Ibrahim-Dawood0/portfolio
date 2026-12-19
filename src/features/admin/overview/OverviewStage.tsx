"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Database,
  Download,
  FolderGit2,
  Inbox,
  Plus,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import type {
  AdminDatabaseHealth,
  ContactLeadRecord,
  TelemetryOverviewSummary,
} from "@/lib/cms/types";
import { StatusBadge, StudioPageHeader } from "@/features/admin/ui/StudioPrimitives";

interface OverviewStageProps {
  dbHealth: AdminDatabaseHealth;
  telemetry: TelemetryOverviewSummary;
  recentLeads: ContactLeadRecord[];
  unreadLeads: number;
  totalLeads: number;
  projectsCount: number;
  featuredCount: number;
  articlesCount: number;
}

export function OverviewStage({
  dbHealth,
  telemetry,
  recentLeads,
  unreadLeads,
  totalLeads,
  projectsCount,
  featuredCount,
  articlesCount,
}: OverviewStageProps) {
  const maxDailyViews = Math.max(
    1,
    ...telemetry.dailySeries.map((d) => d.views)
  );

  const needsSetup =
    !dbHealth.migrated || dbHealth.seededCounts.projects === 0;

  return (
    <div className="space-y-9">
      <StudioPageHeader
        trackNumber="01"
        eyebrow="COMMAND OVERVIEW & TELEMETRY"
        title="Architectural"
        accent="Command Desk."
        subtitle="Cookieless first-party engagement telemetry, client inquiry pipeline, and bilingual publication posture."
        actions={
          <>
            <Link
              href="/admin/blog/new"
              className="min-h-[42px] px-4 py-2 bg-[#10171D] hover:bg-[#152129] border border-white/15 hover:border-[#2A6F7D] font-mono text-xs text-gray-200 inline-flex items-center gap-2 transition-colors"
            >
              <Plus className="w-3.5 h-3.5 text-[#2A6F7D]" />
              <span>Write Article</span>
            </Link>
            <Link
              href="/admin/projects/new"
              className="min-h-[42px] px-5 py-2 bg-[#DDA15E] hover:bg-[#E9B97E] text-[#090D10] font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors shadow-lg shadow-[#DDA15E]/15"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New Case Study</span>
            </Link>
          </>
        }
      />

      {/* Setup / Seeding Callout Banner (Shown Only Until Migrated & Seeded) */}
      {needsSetup && (
        <div className="p-5 border border-[#DDA15E]/45 bg-[#10171D] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-[#DDA15E] font-bold">
              <Database className="w-3.5 h-3.5" />
              <span>
                {!dbHealth.migrated
                  ? "STEP 1: INITIALIZE SUPABASE SCHEMA"
                  : "STEP 2: SEED EXISTING PORTFOLIO DATA"}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              {!dbHealth.migrated
                ? "Public routes are currently protected by automatic static fallback (src/data/*.ts). Run 001_admin_cms_schema.sql in Supabase SQL Editor, then click 1-Click Seed."
                : "Your Supabase tables are live and ready! Seed all existing projects, case studies, articles, and credentials from src/data/*.ts in one click."}
            </p>
          </div>
          <Link
            href="/admin/settings"
            className="min-h-[40px] px-4 py-2 bg-[#090D10] border border-[#DDA15E] text-[#E9B97E] hover:bg-[#DDA15E] hover:text-[#090D10] font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 shrink-0 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Open Sync & Seeder</span>
          </Link>
        </div>
      )}

      {/* Monumental Frameless KPI Strip (Zero Bento Clutter) */}
      <section
        aria-label="Key Performance Indicators"
        className="border-y border-white/10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]"
      >
        <div className="py-6 sm:px-6 first:sm:pl-0 space-y-2">
          <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.15em] text-[#98A8B3]">
            <span>01 · 14D VIEWS</span>
            <TrendingUp className="w-3.5 h-3.5 text-[#2A6F7D]" />
          </div>
          <div className="font-display text-4xl sm:text-5xl font-bold text-white tabular-nums">
            {telemetry.totalViews14d.toLocaleString()}
          </div>
          <div className="font-mono text-[11px] text-gray-400">
            <span className="text-[#E9B97E]">{telemetry.projectViews14d}</span>{" "}
            case reads ·{" "}
            <span className="text-[#8ECAE6]">{telemetry.articleViews14d}</span>{" "}
            article reads
          </div>
        </div>

        <div className="py-6 sm:px-6 space-y-2">
          <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.15em] text-[#98A8B3]">
            <span>02 · CLIENT INQUIRIES</span>
            <Inbox className="w-3.5 h-3.5 text-[#DDA15E]" />
          </div>
          <div className="font-display text-4xl sm:text-5xl font-bold text-[#DDA15E] tabular-nums">
            {unreadLeads}
            <span className="text-xl text-gray-500 font-mono">
              {" "}
              / {totalLeads}
            </span>
          </div>
          <div className="font-mono text-[11px]">
            <Link
              href="/admin/inbox"
              className="text-[#E9B97E] hover:underline inline-flex items-center gap-1"
            >
              <span>Unread in pipeline ({telemetry.leadSubmits14d} in 14d)</span>
              <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
        </div>

        <div className="py-6 sm:px-6 space-y-2">
          <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.15em] text-[#98A8B3]">
            <span>03 · CV DOWNLOADS (14D)</span>
            <Download className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="font-display text-4xl sm:text-5xl font-bold text-white tabular-nums">
            {telemetry.cvDownloads14d}
          </div>
          <div className="font-mono text-[11px] text-gray-400">
            Cookieless PDF & recruiter engagement
          </div>
        </div>

        <div className="py-6 sm:px-6 last:sm:pr-0 space-y-2">
          <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.15em] text-[#98A8B3]">
            <span>04 · PUBLISHED ARCHIVE</span>
            <FolderGit2 className="w-3.5 h-3.5 text-[#DDA15E]" />
          </div>
          <div className="font-display text-4xl sm:text-5xl font-bold text-white tabular-nums">
            {projectsCount}
            <span className="text-xl text-[#2A6F7D] font-mono">
              {" "}
              + {articlesCount}
            </span>
          </div>
          <div className="font-mono text-[11px] text-gray-400">
            {featuredCount} featured on Home · {articlesCount} journal posts
          </div>
        </div>
      </section>

      {/* 14-Day Pure-SVG Architectural Horizon Telemetry */}
      <section className="border border-white/[0.08] bg-[#10171D]/70 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#DDA15E]">
              14-DAY ENGAGEMENT HORIZON
            </div>
            <h2 className="font-display text-lg font-bold text-white mt-0.5">
              Daily Portfolio Views, CV Downloads & Lead Conversions
            </h2>
          </div>

          <div className="flex items-center gap-4 font-mono text-[10.5px] text-gray-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-[#2A6F7D]" />
              <span>Views</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-[#DDA15E]" />
              <span>Leads / CV</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-14 gap-1.5 sm:gap-2.5 items-end h-36 pt-4 border-t border-white/[0.06]">
          {telemetry.dailySeries.map((pt) => {
            const heightPct = Math.max(
              6,
              Math.round((pt.views / maxDailyViews) * 100)
            );
            const hasHighIntent = pt.leads > 0 || pt.cvDownloads > 0;
            const shortDate = pt.day.slice(5);
            return (
              <div
                key={pt.day}
                title={`${pt.day}: ${pt.views} views, ${pt.leads} leads, ${pt.cvDownloads} CV downloads`}
                className="h-full flex flex-col justify-end items-center gap-1.5 group"
              >
                {hasHighIntent && (
                  <span className="w-2 h-2 rotate-45 bg-[#DDA15E] shrink-0" />
                )}
                <div className="w-full flex-1 flex items-end bg-[#090D10]/70 border border-white/[0.05]">
                  <div
                    style={{ height: `${heightPct}%` }}
                    className={`w-full transition-opacity ${
                      pt.views > 0
                        ? "bg-gradient-to-t from-[#2A6F7D]/65 to-[#2A6F7D]"
                        : "bg-white/[0.06]"
                    }`}
                  />
                </div>
                <span className="font-mono text-[9px] text-[#98A8B3] tabular-nums hidden sm:block">
                  {shortDate}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Asymmetric 7/5 Triage & Top Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
        {/* Left 7 Cols: Recent Client Inquiries */}
        <section className="lg:col-span-7 border border-white/[0.08] bg-[#10171D]/80 flex flex-col justify-between">
          <div>
            <div className="px-5 py-3.5 border-b border-white/[0.08] bg-[#0B1116] flex items-center justify-between">
              <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-white font-bold">
                RECENT CLIENT & RECRUITER INQUIRIES
              </div>
              <Link
                href="/admin/inbox"
                className="font-mono text-[11px] text-[#DDA15E] hover:underline inline-flex items-center gap-1"
              >
                <span>Open Triage Desk</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {recentLeads.length === 0 ? (
              <div className="p-8 text-center space-y-2">
                <p className="font-mono text-xs text-gray-300">
                  No inquiries captured in Supabase yet.
                </p>
                <p className="text-xs text-[#98A8B3]">
                  Submissions from /contact automatically stream into this
                  pipeline.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-white/[0.06]">
                {recentLeads.map((lead) => (
                  <Link
                    key={lead.id}
                    href={`/admin/inbox?lead=${lead.id}`}
                    className="px-5 py-4 flex items-start justify-between gap-4 hover:bg-[#152129] transition-colors"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2.5">
                        <span className="font-semibold text-sm text-white truncate">
                          {lead.name}
                        </span>
                        <StatusBadge
                          tone={
                            lead.status === "new"
                              ? "gold"
                              : lead.status === "won"
                              ? "emerald"
                              : lead.status === "replied"
                              ? "teal"
                              : "slate"
                          }
                          label={lead.status}
                        />
                      </div>
                      <p className="text-xs text-gray-300 line-clamp-1">
                        {lead.message}
                      </p>
                      <div className="font-mono text-[10.5px] text-[#98A8B3]">
                        {lead.email} · {lead.scope.toUpperCase()} ·{" "}
                        {lead.engagement.toUpperCase()}
                      </div>
                    </div>

                    <span className="font-mono text-[10px] text-gray-400 shrink-0 tabular-nums">
                      {lead.createdAt.slice(0, 10)}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Right 5 Cols: Top Performing Content & Quick Studio Shortcuts */}
        <section className="lg:col-span-5 space-y-6">
          <div className="border border-white/[0.08] bg-[#10171D]/80">
            <div className="px-5 py-3.5 border-b border-white/[0.08] bg-[#0B1116] font-mono text-[11px] uppercase tracking-[0.15em] text-white font-bold">
              TOP VIEWED CASE STUDIES & ARTICLES (14D)
            </div>

            <div className="p-5 space-y-4">
              <div className="space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#DDA15E] flex items-center gap-1.5">
                  <FolderGit2 className="w-3 h-3" />
                  <span>Projects</span>
                </div>
                {telemetry.topProjects.length === 0 ? (
                  <p className="font-mono text-xs text-gray-400">
                    Awaiting visitor views...
                  </p>
                ) : (
                  telemetry.topProjects.map((tp) => (
                    <div
                      key={tp.slug}
                      className="flex items-center justify-between font-mono text-xs py-1 border-b border-white/[0.05]"
                    >
                      <span className="text-gray-200 truncate">{tp.slug}</span>
                      <span className="text-[#E9B97E] font-bold tabular-nums">
                        {tp.count}
                      </span>
                    </div>
                  ))
                )}
              </div>

              <div className="space-y-2 pt-2">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#8ECAE6] flex items-center gap-1.5">
                  <BookOpen className="w-3 h-3" />
                  <span>Journal Articles</span>
                </div>
                {telemetry.topArticles.length === 0 ? (
                  <p className="font-mono text-xs text-gray-400">
                    Awaiting reader views...
                  </p>
                ) : (
                  telemetry.topArticles.map((ta) => (
                    <div
                      key={ta.slug}
                      className="flex items-center justify-between font-mono text-xs py-1 border-b border-white/[0.05]"
                    >
                      <span className="text-gray-200 truncate">{ta.slug}</span>
                      <span className="text-[#8ECAE6] font-bold tabular-nums">
                        {ta.count}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="border border-white/[0.08] bg-[#0B1116] p-5 space-y-3">
            <div className="font-mono text-[10.5px] uppercase tracking-[0.15em] text-[#98A8B3]">
              STUDIO SHORTCUTS
            </div>
            <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
              <Link
                href="/admin/projects"
                className="p-3 bg-[#10171D] hover:bg-[#152129] border border-white/10 hover:border-[#DDA15E]/40 text-gray-200 flex items-center justify-between"
              >
                <span>Reorder Deck</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#DDA15E]" />
              </Link>
              <Link
                href="/admin/vault"
                className="p-3 bg-[#10171D] hover:bg-[#152129] border border-white/10 hover:border-[#DDA15E]/40 text-gray-200 flex items-center justify-between"
              >
                <span>Update CV</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#DDA15E]" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
