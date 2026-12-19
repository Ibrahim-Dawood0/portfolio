"use client";

import React, { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  Check,
  Copy,
  Database,
  Download,
  QrCode,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Trash2,
} from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import type { AdminDatabaseHealth } from "@/lib/cms/types";
import { purgePortfolioCacheAction } from "@/features/admin/shell/actions";
import { StatusBadge, StudioPageHeader } from "@/features/admin/ui/StudioPrimitives";
import {
  exportCmsSnapshotJsonAction,
  seedStaticPortfolioToSupabaseAction,
} from "./actions";

interface SettingsWorkbenchProps {
  dbHealth: AdminDatabaseHealth;
  migrationSql: string;
  ownerEmail: string;
}

interface EnrolledFactor {
  id: string;
  friendly_name?: string;
  status: string;
}

export function SettingsWorkbench({
  dbHealth,
  migrationSql,
  ownerEmail,
}: SettingsWorkbenchProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);
  const [copiedSql, setCopiedSql] = useState(false);
  const [showSql, setShowSql] = useState(!dbHealth.migrated);

  // TOTP MFA State
  const [factors, setFactors] = useState<EnrolledFactor[]>([]);
  const [enrollingQr, setEnrollingQr] = useState<{
    factorId: string;
    qrSvg: string;
    secret: string;
  } | null>(null);
  const [verifyCode, setVerifyCode] = useState("");

  useEffect(() => {
    let active = true;
    const loadFactors = async () => {
      try {
        const supabase = createSupabaseBrowserClient();
        const { data } = await supabase.auth.mfa.listFactors();
        if (active && data?.totp) {
          setFactors(data.totp);
        }
      } catch {
        // Ignore if unconfigured
      }
    };
    void loadFactors();
    return () => {
      active = false;
    };
  }, []);

  const handleCopySql = () => {
    void navigator.clipboard?.writeText(migrationSql);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2400);
  };

  const handleSeed = () => {
    startTransition(async () => {
      const res = await seedStaticPortfolioToSupabaseAction();
      setFeedback({
        ok: res.ok,
        text: res.counts
          ? `${res.message} (${res.counts.projects} projects, ${res.counts.caseStudies} case studies, ${res.counts.articles} articles, ${res.counts.careerEntries} career records).`
          : res.message,
      });
      if (res.ok) router.refresh();
    });
  };

  const handleExportSnapshot = () => {
    startTransition(async () => {
      const res = await exportCmsSnapshotJsonAction();
      if (!res.ok || !res.json) {
        setFeedback({ ok: false, text: res.error ?? "Export failed" });
        return;
      }
      const blob = new Blob([res.json], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `ibrahim-portfolio-cms-backup-${new Date()
        .toISOString()
        .slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setFeedback({ ok: true, text: "Full CMS JSON snapshot downloaded." });
    });
  };

  const handlePurge = () => {
    startTransition(async () => {
      await purgePortfolioCacheAction();
      router.refresh();
      setFeedback({
        ok: true,
        text: "All Next.js 16 cache tags and public SSG paths revalidated.",
      });
    });
  };

  const handleStartMfaEnroll = async () => {
    try {
      const supabase = createSupabaseBrowserClient();
      const { data, error } = await supabase.auth.mfa.enroll({
        factorType: "totp",
        friendlyName: "Ibrahim Command Atelier",
      });
      if (error || !data) {
        setFeedback({
          ok: false,
          text: error?.message ?? "Failed to start TOTP enrollment.",
        });
        return;
      }
      setEnrollingQr({
        factorId: data.id,
        qrSvg: data.totp.qr_code,
        secret: data.totp.secret,
      });
    } catch (err) {
      setFeedback({
        ok: false,
        text: err instanceof Error ? err.message : "MFA enrollment error",
      });
    }
  };

  const handleConfirmMfaEnroll = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enrollingQr) return;
    try {
      const supabase = createSupabaseBrowserClient();
      const { data: challenge, error: chErr } =
        await supabase.auth.mfa.challenge({ factorId: enrollingQr.factorId });
      if (chErr || !challenge) {
        setFeedback({
          ok: false,
          text: chErr?.message ?? "Challenge failed",
        });
        return;
      }
      const { error: verErr } = await supabase.auth.mfa.verify({
        factorId: enrollingQr.factorId,
        challengeId: challenge.id,
        code: verifyCode.trim(),
      });
      if (verErr) {
        setFeedback({ ok: false, text: verErr.message });
        return;
      }
      setEnrollingQr(null);
      setVerifyCode("");
      const { data } = await supabase.auth.mfa.listFactors();
      setFactors(data?.totp ?? []);
      router.refresh();
      setFeedback({
        ok: true,
        text: "TOTP 2FA (AAL2) verified and active on your owner account!",
      });
    } catch (err) {
      setFeedback({
        ok: false,
        text: err instanceof Error ? err.message : "Verification failed",
      });
    }
  };

  const handleUnenrollMfa = async (factorId: string) => {
    if (!window.confirm("Remove this TOTP 2FA authenticator factor?")) return;
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.mfa.unenroll({ factorId });
    if (error) {
      setFeedback({ ok: false, text: error.message });
      return;
    }
    const { data } = await supabase.auth.mfa.listFactors();
    setFactors(data?.totp ?? []);
    router.refresh();
    setFeedback({ ok: true, text: "TOTP factor removed." });
  };

  return (
    <div className="space-y-8">
      <StudioPageHeader
        trackNumber="06"
        eyebrow="DATABASE SEEDING, CACHE & MFA SECURITY"
        title="Sync, Seed &"
        accent="Security."
        subtitle="1-click idempotent static-to-Supabase seeder, SQL schema migration inspector, JSON backup exporter, and TOTP 2FA enrollment."
      />

      {feedback && (
        <div
          role="status"
          className={`p-4 border font-mono text-xs ${
            feedback.ok
              ? "border-emerald-500/40 bg-emerald-950/35 text-emerald-200"
              : "border-red-500/40 bg-red-950/35 text-red-200"
          }`}
        >
          ✦ {feedback.text}
        </div>
      )}

      {/* Database Posture & 1-Click Seeder */}
      <section className="border border-white/10 bg-[#10171D] p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <Database className="w-4 h-4 text-[#DDA15E]" />
              <h2 className="font-display text-xl font-bold text-white">
                Supabase Engine & 1-Click Portfolio Seeder
              </h2>
              <StatusBadge
                tone={dbHealth.migrated ? "emerald" : "amber"}
                label={dbHealth.migrated ? "Schema Live" : "Migration Pending"}
              />
            </div>
            <p className="text-xs text-gray-300">
              Synchronize all projects, 2-Act case studies, bilingual articles,
              and career credentials from{" "}
              <code className="text-[#E9B97E]">src/data/*.ts</code> into
              Supabase idempotently.
            </p>
          </div>

          <button
            type="button"
            disabled={isPending}
            onClick={handleSeed}
            className="min-h-[44px] px-5 py-2.5 bg-[#DDA15E] hover:bg-[#E9B97E] disabled:opacity-50 text-[#090D10] font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors cursor-pointer shrink-0 shadow-lg shadow-[#DDA15E]/15"
          >
            <Sparkles className="w-4 h-4" />
            <span>
              {isPending ? "Seeding Database..." : "1-Click Seed Static Data"}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
          <div className="p-3.5 bg-[#090D10] border border-white/[0.08]">
            <div className="text-[10px] text-[#98A8B3]">SEEDED PROJECTS</div>
            <div className="text-2xl font-display font-bold text-white mt-1 tabular-nums">
              {dbHealth.seededCounts.projects}
            </div>
          </div>
          <div className="p-3.5 bg-[#090D10] border border-white/[0.08]">
            <div className="text-[10px] text-[#98A8B3]">SEEDED ARTICLES</div>
            <div className="text-2xl font-display font-bold text-white mt-1 tabular-nums">
              {dbHealth.seededCounts.articles}
            </div>
          </div>
          <div className="p-3.5 bg-[#090D10] border border-white/[0.08]">
            <div className="text-[10px] text-[#98A8B3]">CAREER ENTRIES</div>
            <div className="text-2xl font-display font-bold text-white mt-1 tabular-nums">
              {dbHealth.seededCounts.careerEntries}
            </div>
          </div>
          <div className="p-3.5 bg-[#090D10] border border-white/[0.08]">
            <div className="text-[10px] text-[#98A8B3]">CAPTURED LEADS</div>
            <div className="text-2xl font-display font-bold text-[#DDA15E] mt-1 tabular-nums">
              {dbHealth.seededCounts.leads}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            disabled={isPending}
            onClick={handleExportSnapshot}
            className="min-h-[38px] px-4 py-1.5 bg-[#090D10] border border-white/15 hover:border-[#DDA15E]/50 font-mono text-xs text-gray-200 inline-flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#DDA15E]" />
            <span>Export JSON Backup Snapshot</span>
          </button>

          <button
            type="button"
            disabled={isPending}
            onClick={handlePurge}
            className="min-h-[38px] px-4 py-1.5 bg-[#090D10] border border-white/15 hover:border-[#2A6F7D] font-mono text-xs text-gray-200 inline-flex items-center gap-2 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#2A6F7D]" />
            <span>Force Revalidate All Cache Tags</span>
          </button>
        </div>
      </section>

      {/* SQL Schema Migration Inspector */}
      <section className="border border-white/10 bg-[#10171D] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-mono text-[10.5px] uppercase tracking-[0.15em] text-[#DDA15E]">
              SUPABASE POSTGRESQL + RLS + STORAGE MIGRATION
            </div>
            <h2 className="font-display text-lg font-bold text-white mt-0.5">
              supabase/migrations/001_admin_cms_schema.sql
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowSql((s) => !s)}
              className="min-h-[36px] px-3 bg-[#090D10] border border-white/15 font-mono text-xs text-gray-300 cursor-pointer"
            >
              {showSql ? "Collapse SQL" : "Inspect SQL"}
            </button>
            <button
              type="button"
              onClick={handleCopySql}
              className="min-h-[36px] px-4 bg-[#090D10] border border-[#DDA15E] font-mono text-xs font-bold text-[#E9B97E] inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copiedSql ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Copied SQL</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Full SQL</span>
                </>
              )}
            </button>
          </div>
        </div>

        {showSql && (
          <pre className="p-4 bg-[#090D10] border border-white/10 font-mono text-[11px] text-gray-300 max-h-80 overflow-auto leading-relaxed">
            {migrationSql}
          </pre>
        )}
      </section>

      {/* Owner TOTP 2FA (AAL2) Security Section */}
      <section className="border border-white/10 bg-[#10171D] p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.15em] text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>MULTI-FACTOR AUTHENTICATION (TOTP AAL2)</span>
            </div>
            <h2 className="font-display text-xl font-bold text-white">
              Authenticator App Protection ({ownerEmail})
            </h2>
            <p className="text-xs text-gray-400">
              When enrolled, Next.js 16 proxy.ts and Server Actions enforce AAL2
              6-digit verification before unlocking /admin.
            </p>
          </div>

          {!enrollingQr && (
            <button
              type="button"
              onClick={handleStartMfaEnroll}
              className="min-h-[40px] px-4 py-2 bg-[#090D10] border border-[#DDA15E]/50 hover:border-[#DDA15E] font-mono text-xs text-[#E9B97E] inline-flex items-center gap-2 cursor-pointer"
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>Enroll TOTP Authenticator</span>
            </button>
          )}
        </div>

        {factors.length > 0 && (
          <div className="divide-y divide-white/[0.08] border border-white/10 bg-[#090D10]">
            {factors.map((f) => (
              <div
                key={f.id}
                className="p-3.5 flex items-center justify-between font-mono text-xs"
              >
                <div className="flex items-center gap-3">
                  <StatusBadge
                    tone={f.status === "verified" ? "emerald" : "amber"}
                    label={f.status}
                  />
                  <span className="text-white">
                    {f.friendly_name || "Authenticator App"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleUnenrollMfa(f.id)}
                  className="text-gray-400 hover:text-red-300 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              </div>
            ))}
          </div>
        )}

        {enrollingQr && (
          <form
            onSubmit={handleConfirmMfaEnroll}
            className="p-5 bg-[#090D10] border border-[#DDA15E]/45 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
          >
            <div className="md:col-span-4 flex justify-center bg-white p-3 max-w-[180px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={enrollingQr.qrSvg}
                alt="Scan TOTP QR Code"
                className="w-40 h-40"
              />
            </div>
            <div className="md:col-span-8 space-y-3 font-mono text-xs">
              <div className="text-[#E9B97E] font-bold">
                SCAN WITH GOOGLE AUTHENTICATOR, 1PASSWORD, OR AUTHY
              </div>
              <div className="text-gray-400 break-all">
                Manual Secret: <span className="text-white">{enrollingQr.secret}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  required
                  value={verifyCode}
                  onChange={(e) => setVerifyCode(e.target.value)}
                  placeholder="Enter 6-digit code"
                  className="h-10 w-44 px-3 bg-[#10171D] border border-white/15 focus:border-[#DDA15E] focus:outline-none text-white tracking-[0.25em]"
                />
                <button
                  type="submit"
                  className="h-10 px-4 bg-[#DDA15E] text-[#090D10] font-bold uppercase cursor-pointer"
                >
                  Verify & Enable
                </button>
                <button
                  type="button"
                  onClick={() => setEnrollingQr(null)}
                  className="h-10 px-3 bg-[#10171D] border border-white/10 text-gray-300 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
