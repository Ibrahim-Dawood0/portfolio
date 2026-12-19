"use client";

import React, { useActionState, useState } from "react";
import Link from "next/link";
import { m, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  KeyRound,
  Lock,
  Mail,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { BrandLogo } from "@/components/icons/BrandLogo";
import { LUXURY_EASE } from "@/components/motion/SectionChoreography";
import {
  sendMagicLinkAction,
  signInWithPasswordAction,
  verifyMfaTotpAction,
  type AuthActionState,
} from "./actions";

const INITIAL_AUTH_STATE: AuthActionState = { status: "idle" };

interface LoginStageProps {
  configured: boolean;
  ownerEmailHint: string;
  nextPath: string;
  initialError?: string;
  forceMfa?: boolean;
}

export function LoginStage({
  configured,
  ownerEmailHint,
  nextPath,
  initialError,
  forceMfa = false,
}: LoginStageProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [mode, setMode] = useState<"password" | "magic">("password");

  const [pwdState, pwdAction, pwdPending] = useActionState(
    signInWithPasswordAction,
    INITIAL_AUTH_STATE
  );
  const [magicState, magicAction, magicPending] = useActionState(
    sendMagicLinkAction,
    INITIAL_AUTH_STATE
  );
  const initialMfaState: AuthActionState = forceMfa
    ? { status: "mfa_required" }
    : INITIAL_AUTH_STATE;
  const [mfaState, mfaAction, mfaPending] = useActionState(
    verifyMfaTotpAction,
    initialMfaState
  );

  const showMfa =
    forceMfa ||
    pwdState.status === "mfa_required" ||
    mfaState.status === "mfa_required";
  const activeFactorId = mfaState.factorId ?? pwdState.factorId ?? "";

  const activeMessage = showMfa
    ? mfaState.message ?? pwdState.message
    : mode === "password"
    ? pwdState.message
    : magicState.message;

  const urlBanner =
    initialError === "forbidden"
      ? "Unauthorized account rejected. Only the verified portfolio owner can enter."
      : initialError === "invalid_link"
      ? "Verification link expired or invalid. Request a fresh link."
      : null;

  return (
    <div
      dir="ltr"
      className="min-h-svh w-full bg-[#090D10] text-[#F3F5F6] flex flex-col justify-between relative overflow-x-clip selection:bg-[#DDA15E]/30 selection:text-white"
    >
      {/* Subtle Studio Architectural Grid & Ambient Rim Light (Zero Purple) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-32 right-0 w-[520px] h-[340px] rounded-full opacity-25"
        style={{
          background:
            "radial-gradient(circle, rgba(221,161,94,0.34) 0%, transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-32 left-0 w-[520px] h-[340px] rounded-full opacity-25"
        style={{
          background:
            "radial-gradient(circle, rgba(42,111,125,0.38) 0%, transparent 72%)",
        }}
      />

      {/* Top Architectural Hairline Header */}
      <header className="relative z-10 border-b border-white/[0.08] px-5 sm:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <BrandLogo variant="badge" size={34} />
          <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#98A8B3]">
            <span className="text-white font-bold">IBRAHIM DAWOOD</span>
            <span className="mx-2 text-[#2A6F7D]">/</span>
            <span className="text-[#DDA15E]">COMMAND ATELIER</span>
          </div>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-1.5 border border-white/10 bg-[#10171D]/85 hover:bg-[#152129] hover:border-[#DDA15E]/40 font-mono text-xs text-gray-300 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-[#DDA15E]" />
          <span>Public Portfolio</span>
        </Link>
      </header>

      {/* Center Asymmetric Architectural Gate */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-5 py-12">
        <m.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: LUXURY_EASE }}
          className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 border border-white/10 bg-[#10171D]/95 shadow-2xl shadow-black/70"
        >
          {/* Left Manifesto Spine (5 Cols) */}
          <div className="lg:col-span-5 p-7 sm:p-9 border-b lg:border-b-0 lg:border-r border-white/[0.08] bg-[#0B1116] flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#DDA15E]/35 bg-[#090D10] font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#E9B97E]">
                <Lock className="w-3 h-3 text-[#DDA15E]" />
                <span>VAULT GATE · OWNER ONLY</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-bold text-white leading-[1.12] tracking-tight">
                Editorial{" "}
                <span className="italic font-semibold text-[#DDA15E]">
                  Command
                </span>{" "}
                Studio.
              </h1>

              <p className="text-sm text-gray-300 font-light leading-relaxed">
                Manage bilingual EN/AR case studies, engineering journal
                publications, client inquiries, career credentials, and
                cookieless telemetry with instant cache revalidation.
              </p>
            </div>

            <div className="space-y-2.5 pt-6 border-t border-white/[0.08] font-mono text-[11px] text-[#98A8B3]">
              <div className="flex items-center justify-between">
                <span>SECURITY POSTURE</span>
                <span className="text-emerald-400 font-semibold">
                  RLS + PROXY + DAL
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>SUPABASE ENGINE</span>
                <span
                  className={
                    configured ? "text-[#E9B97E]" : "text-amber-400"
                  }
                >
                  {configured ? "CONNECTED" : "STATIC FALLBACK"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>ALLOWLIST</span>
                <span className="text-gray-300 truncate max-w-[175px]">
                  {ownerEmailHint}
                </span>
              </div>
            </div>
          </div>

          {/* Right Authentication Workbench (7 Cols) */}
          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
            {!configured && (
              <div className="mb-6 p-4 border border-amber-500/40 bg-amber-500/10 text-amber-200 text-xs font-mono space-y-1.5">
                <div className="font-bold flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>SUPABASE KEYS MISSING</span>
                </div>
                <p className="text-amber-100/80 leading-relaxed">
                  Add NEXT_PUBLIC_SUPABASE_URL and
                  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY to .env.local to unlock
                  live authentication. Public routes continue serving static
                  data safely.
                </p>
              </div>
            )}

            {urlBanner && (
              <div
                role="alert"
                className="mb-5 p-3.5 border border-red-500/40 bg-red-950/40 text-red-200 font-mono text-xs flex items-start gap-2.5"
              >
                <ShieldAlert className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>{urlBanner}</span>
              </div>
            )}

            {showMfa ? (
              <form action={mfaAction} className="space-y-5">
                <input type="hidden" name="next" value={nextPath} />
                <input type="hidden" name="factorId" value={activeFactorId} />

                <div className="space-y-1.5">
                  <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#DDA15E]">
                    STEP 02 · TOTP SECOND FACTOR (AAL2)
                  </div>
                  <h2 className="font-display text-2xl font-bold text-white">
                    Authenticator Verification
                  </h2>
                  <p className="text-xs text-gray-400">
                    Enter the 6-digit TOTP code from your authenticator app to
                    elevate your studio session.
                  </p>
                </div>

                {activeMessage && (
                  <div
                    role="status"
                    className="p-3 border border-[#DDA15E]/35 bg-[#090D10] font-mono text-xs text-[#E9B97E]"
                  >
                    {activeMessage}
                  </div>
                )}

                <div className="space-y-2">
                  <label
                    htmlFor="mfa-code"
                    className="block font-mono text-[11px] uppercase tracking-wider text-gray-300"
                  >
                    6-Digit Authenticator Code
                  </label>
                  <input
                    id="mfa-code"
                    name="code"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    pattern="[0-9]{6}"
                    maxLength={6}
                    required
                    placeholder="000000"
                    className="w-full h-12 px-4 bg-[#090D10] border border-white/15 focus:border-[#DDA15E] focus:outline-none font-mono text-lg tracking-[0.35em] text-white tabular-nums"
                  />
                </div>

                <button
                  type="submit"
                  disabled={mfaPending || !configured}
                  className="w-full min-h-[46px] px-6 py-3 bg-[#DDA15E] hover:bg-[#E9B97E] disabled:opacity-50 text-[#090D10] font-mono text-xs font-bold uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>
                    {mfaPending ? "Verifying Factor..." : "Verify & Unlock Studio"}
                  </span>
                </button>
              </form>
            ) : (
              <div className="space-y-6">
                {/* Mode Switcher (Password vs Magic Link) */}
                <div className="grid grid-cols-2 border border-white/10 bg-[#090D10] p-1">
                  <button
                    type="button"
                    onClick={() => setMode("password")}
                    className={`min-h-[38px] font-mono text-[11px] uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                      mode === "password"
                        ? "bg-[#10171D] text-[#E9B97E] border border-[#DDA15E]/40 font-bold"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    <KeyRound className="w-3.5 h-3.5" />
                    <span>Password</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode("magic")}
                    className={`min-h-[38px] font-mono text-[11px] uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                      mode === "magic"
                        ? "bg-[#10171D] text-[#E9B97E] border border-[#DDA15E]/40 font-bold"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Magic Link OTP</span>
                  </button>
                </div>

                {activeMessage && (
                  <div
                    role="alert"
                    className={`p-3.5 border font-mono text-xs flex items-start gap-2.5 ${
                      magicState.status === "magic_sent" && mode === "magic"
                        ? "border-emerald-500/40 bg-emerald-950/35 text-emerald-200"
                        : "border-red-500/40 bg-red-950/35 text-red-200"
                    }`}
                  >
                    {magicState.status === "magic_sent" && mode === "magic" ? (
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <ShieldAlert className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    )}
                    <span>{activeMessage}</span>
                  </div>
                )}

                {mode === "password" ? (
                  <form action={pwdAction} className="space-y-4">
                    <input type="hidden" name="next" value={nextPath} />

                    <div className="space-y-1.5">
                      <label
                        htmlFor="admin-email"
                        className="block font-mono text-[11px] uppercase tracking-wider text-gray-300"
                      >
                        Owner Email
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#2A6F7D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="admin-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          defaultValue={ownerEmailHint}
                          className="w-full h-11 pl-10 pr-3.5 bg-[#090D10] border border-white/15 focus:border-[#DDA15E] focus:outline-none font-mono text-xs text-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="admin-password"
                        className="block font-mono text-[11px] uppercase tracking-wider text-gray-300"
                      >
                        Studio Passphrase
                      </label>
                      <div className="relative">
                        <KeyRound className="w-4 h-4 text-[#2A6F7D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="admin-password"
                          name="password"
                          type="password"
                          required
                          autoComplete="current-password"
                          placeholder="••••••••••••"
                          className="w-full h-11 pl-10 pr-3.5 bg-[#090D10] border border-white/15 focus:border-[#DDA15E] focus:outline-none font-mono text-xs text-white"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={pwdPending || !configured}
                      className="w-full min-h-[46px] mt-2 px-6 py-3 bg-[#DDA15E] hover:bg-[#E9B97E] disabled:opacity-50 text-[#090D10] font-mono text-xs font-bold uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-lg shadow-[#DDA15E]/15"
                    >
                      <span>
                        {pwdPending
                          ? "Authenticating..."
                          : "Authenticate Studio"}
                      </span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </form>
                ) : (
                  <form action={magicAction} className="space-y-4">
                    <input type="hidden" name="next" value={nextPath} />

                    <div className="space-y-1.5">
                      <label
                        htmlFor="magic-email"
                        className="block font-mono text-[11px] uppercase tracking-wider text-gray-300"
                      >
                        Owner Email (One-Time Sign-In Link)
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#2A6F7D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="magic-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          defaultValue={ownerEmailHint}
                          className="w-full h-11 pl-10 pr-3.5 bg-[#090D10] border border-white/15 focus:border-[#DDA15E] focus:outline-none font-mono text-xs text-white"
                        />
                      </div>
                      <p className="text-[11px] text-[#98A8B3] leading-relaxed">
                        Sends a cryptographic PKCE sign-in link to your owner
                        inbox (account creation is disabled).
                      </p>
                    </div>

                    <button
                      type="submit"
                      disabled={magicPending || !configured}
                      className="w-full min-h-[46px] mt-2 px-6 py-3 bg-[#DDA15E] hover:bg-[#E9B97E] disabled:opacity-50 text-[#090D10] font-mono text-xs font-bold uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-lg shadow-[#DDA15E]/15"
                    >
                      <span>
                        {magicPending
                          ? "Dispatching Link..."
                          : "Send Owner Magic Link"}
                      </span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </m.div>
      </main>

      {/* Bottom Security Ledger Footer */}
      <footer className="relative z-10 border-t border-white/[0.08] px-5 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] text-[#98A8B3]">
        <span>NEXT.JS 16 PROXY + SUPABASE RLS PROTECTED</span>
        <span>NOINDEX · SINGLE-OWNER SESSION</span>
      </footer>
    </div>
  );
}
