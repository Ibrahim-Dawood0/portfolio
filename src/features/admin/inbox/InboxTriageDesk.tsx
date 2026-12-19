"use client";

import React, { useState, useTransition } from "react";
import Form from "next/form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  Copy,
  Inbox,
  Mail,
  Save,
  Search,
  Trash2,
} from "lucide-react";
import type { ContactLeadRecord, ContactLeadStatus } from "@/lib/cms/types";
import { StatusBadge, StudioPageHeader } from "@/features/admin/ui/StudioPrimitives";
import {
  deleteLeadAction,
  saveLeadInternalNotesAction,
  updateLeadStatusAction,
} from "./actions";

const STATUS_TABS: { key: "all" | ContactLeadStatus; label: string }[] = [
  { key: "all", label: "All" },
  { key: "new", label: "New" },
  { key: "reviewing", label: "Reviewing" },
  { key: "replied", label: "Replied" },
  { key: "won", label: "Won" },
  { key: "archived", label: "Archived" },
];

const PIPELINE_STEPS: { key: ContactLeadStatus; label: string }[] = [
  { key: "new", label: "New" },
  { key: "reviewing", label: "Reviewing" },
  { key: "replied", label: "Replied" },
  { key: "won", label: "Won" },
  { key: "archived", label: "Archived" },
];

function statusTone(
  status: ContactLeadStatus
): "gold" | "teal" | "emerald" | "slate" | "amber" {
  switch (status) {
    case "new":
      return "gold";
    case "reviewing":
      return "amber";
    case "replied":
      return "teal";
    case "won":
      return "emerald";
    case "archived":
      return "slate";
  }
}

interface InboxTriageDeskProps {
  leads: ContactLeadRecord[];
  counts: Record<"all" | ContactLeadStatus, number>;
  activeStatus: string;
  searchQuery: string;
  selectedLeadId?: string;
}

export function InboxTriageDesk({
  leads,
  counts,
  activeStatus,
  searchQuery,
  selectedLeadId,
}: InboxTriageDeskProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const activeLead =
    leads.find((l) => l.id === selectedLeadId) ?? leads[0] ?? null;

  const [notesDraftMap, setNotesDraftMap] = useState<Record<string, string>>(
    {}
  );
  const currentNotes = activeLead
    ? notesDraftMap[activeLead.id] ?? activeLead.internalNotes
    : "";

  const notify = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 2600);
  };

  const handleStatusChange = (lead: ContactLeadRecord, next: ContactLeadStatus) => {
    startTransition(async () => {
      const res = await updateLeadStatusAction(lead.id, next);
      if (!res.ok) {
        notify(res.error ?? "Status update failed");
      } else {
        router.refresh();
        notify(`Lead marked as ${next.toUpperCase()}.`);
      }
    });
  };

  const handleSaveNotes = (lead: ContactLeadRecord) => {
    startTransition(async () => {
      const res = await saveLeadInternalNotesAction(lead.id, currentNotes);
      if (!res.ok) {
        notify(res.error ?? "Failed to save notes");
      } else {
        router.refresh();
        notify("Internal dossier notes saved.");
      }
    });
  };

  const handleDelete = (lead: ContactLeadRecord) => {
    if (!window.confirm(`Delete inquiry from ${lead.name}?`)) return;
    startTransition(async () => {
      const res = await deleteLeadAction(lead.id);
      if (res.ok) {
        router.push("/admin/inbox");
        router.refresh();
      } else {
        notify(res.error ?? "Delete failed");
      }
    });
  };

  const handleReplyEmail = (lead: ContactLeadRecord) => {
    const subject = encodeURIComponent(
      `Re: ${lead.scope.toUpperCase()} Inquiry — Ibrahim Dawood`
    );
    const greeting =
      lead.locale === "ar" ? `مرحباً ${lead.name}،\n\n` : `Hi ${lead.name},\n\n`;
    const body = encodeURIComponent(
      `${greeting}Thank you for reaching out regarding your ${lead.scope} (${lead.engagement}) inquiry.\n\nBest regards,\nIbrahim Dawood`
    );
    window.open(`mailto:${lead.email}?subject=${subject}&body=${body}`, "_self");
    if (lead.status === "new" || lead.status === "reviewing") {
      handleStatusChange(lead, "replied");
    }
  };

  const handleCopyEmail = (email: string) => {
    void navigator.clipboard?.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <div className="space-y-7">
      <StudioPageHeader
        trackNumber="02"
        eyebrow="CLIENT & RECRUITER PIPELINE"
        title="Contact Leads"
        accent="Triage Desk."
        subtitle="Golden-ratio (38% : 62%) inquiry workbench with status tracking, internal dossier notes, and 1-click reply dispatch."
      />

      {/* Filter & Search Command Strip (Next.js 16 <Form> GET Navigation) */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
        <div className="flex flex-wrap items-center gap-1.5">
          {STATUS_TABS.map((tab) => {
            const selected =
              (activeStatus || "all").toLowerCase() === tab.key;
            const href =
              tab.key === "all"
                ? searchQuery
                  ? `/admin/inbox?q=${encodeURIComponent(searchQuery)}`
                  : "/admin/inbox"
                : `/admin/inbox?status=${tab.key}${
                    searchQuery ? `&q=${encodeURIComponent(searchQuery)}` : ""
                  }`;
            return (
              <Link
                key={tab.key}
                href={href}
                className={`min-h-[36px] px-3 py-1.5 border font-mono text-[11px] inline-flex items-center gap-2 transition-colors ${
                  selected
                    ? "bg-[#10171D] border-[#DDA15E] text-[#E9B97E] font-bold"
                    : "bg-[#090D10] border-white/10 text-gray-400 hover:text-white hover:border-white/25"
                }`}
              >
                <span>{tab.label}</span>
                <span className="px-1.5 py-0.2 bg-[#090D10] border border-white/10 text-[10px] tabular-nums">
                  {counts[tab.key]}
                </span>
              </Link>
            );
          })}
        </div>

        <Form action="/admin/inbox" className="flex items-center gap-2">
          {activeStatus && activeStatus !== "all" && (
            <input type="hidden" name="status" value={activeStatus} />
          )}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#2A6F7D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              name="q"
              defaultValue={searchQuery}
              placeholder="Search name, email, brief..."
              className="h-9 w-64 pl-9 pr-3 bg-[#10171D] border border-white/12 focus:border-[#DDA15E] focus:outline-none font-mono text-xs text-white"
            />
          </div>
          <button
            type="submit"
            className="h-9 px-3.5 bg-[#10171D] hover:bg-[#152129] border border-white/15 font-mono text-xs text-gray-200 cursor-pointer"
          >
            Filter
          </button>
        </Form>
      </div>

      {feedback && (
        <div className="px-4 py-2.5 bg-[#10171D] border border-[#DDA15E]/40 font-mono text-xs text-[#E9B97E]">
          ✦ {feedback}
        </div>
      )}

      {/* Golden-Ratio Master-Detail Split (5 Cols List : 7 Cols Dossier) */}
      {leads.length === 0 ? (
        <div className="border border-white/[0.08] bg-[#10171D]/60 p-12 text-center space-y-2">
          <Inbox className="w-8 h-8 text-[#DDA15E] mx-auto" />
          <h2 className="font-display text-xl font-bold text-white">
            No matching inquiries in this view
          </h2>
          <p className="text-xs text-[#98A8B3] max-w-md mx-auto">
            New messages submitted through the public /contact form appear here
            automatically in real time.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 5 Cols (38%): Inquiry Stream */}
          <div className="lg:col-span-5 border border-white/[0.08] bg-[#10171D]/75 divide-y divide-white/[0.06] max-h-[75vh] overflow-y-auto">
            {leads.map((lead) => {
              const isSelected = activeLead?.id === lead.id;
              const params = new URLSearchParams();
              if (activeStatus && activeStatus !== "all") {
                params.set("status", activeStatus);
              }
              if (searchQuery) params.set("q", searchQuery);
              params.set("lead", lead.id);

              return (
                <Link
                  key={lead.id}
                  href={`/admin/inbox?${params.toString()}`}
                  className={`block p-4 border-l-2 transition-colors ${
                    isSelected
                      ? "border-l-[#DDA15E] bg-[#152129]"
                      : lead.status === "new"
                      ? "border-l-[#DDA15E]/40 bg-[#0D141A] hover:bg-[#152129]/70"
                      : "border-l-transparent hover:bg-[#152129]/50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-semibold text-sm text-white truncate">
                      {lead.name}
                    </span>
                    <StatusBadge
                      tone={statusTone(lead.status)}
                      label={lead.status}
                    />
                  </div>
                  <p className="text-xs text-gray-300 line-clamp-2 mb-2">
                    {lead.message}
                  </p>
                  <div className="flex items-center justify-between font-mono text-[10px] text-[#98A8B3]">
                    <span>
                      {lead.scope.toUpperCase()} · {lead.engagement.toUpperCase()}
                    </span>
                    <span className="tabular-nums">
                      {lead.createdAt.slice(0, 10)}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Right 7 Cols (62%): Active Inquiry Dossier */}
          {activeLead && (
            <div className="lg:col-span-7 border border-white/10 bg-[#10171D] space-y-6 p-6 sm:p-7">
              {/* Top Identity & Primary Reply CTA */}
              <div className="pb-5 border-b border-white/[0.08] flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="font-display text-2xl font-bold text-white">
                      {activeLead.name}
                    </h2>
                    <StatusBadge
                      tone={statusTone(activeLead.status)}
                      label={activeLead.status}
                    />
                    <span className="px-2 py-0.5 bg-[#090D10] border border-white/10 font-mono text-[10px] text-[#98A8B3] uppercase">
                      {activeLead.locale}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-gray-300">
                    <span>{activeLead.email}</span>
                    <button
                      type="button"
                      onClick={() => handleCopyEmail(activeLead.email)}
                      className="inline-flex items-center gap-1 text-[#DDA15E] hover:underline cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="font-mono text-[11px] text-[#98A8B3]">
                    Received {new Date(activeLead.createdAt).toLocaleString()}
                    {activeLead.repliedAt &&
                      ` · Replied ${new Date(
                        activeLead.repliedAt
                      ).toLocaleDateString()}`}
                  </div>
                </div>

                {/* Isolated Primary Champagne Gold Reply Action */}
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleReplyEmail(activeLead)}
                    className="min-h-[42px] px-4 py-2 bg-[#DDA15E] hover:bg-[#E9B97E] text-[#090D10] font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Reply via Email</span>
                  </button>

                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => handleDelete(activeLead)}
                    aria-label="Delete inquiry"
                    className="min-h-[42px] px-3 bg-[#090D10] hover:bg-red-950/40 border border-white/10 hover:border-red-500/40 text-gray-400 hover:text-red-300 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Scope & Engagement Metadata Strip */}
              <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                <div className="p-3 bg-[#090D10] border border-white/[0.08]">
                  <div className="text-[10px] text-[#98A8B3] uppercase">
                    PROJECT / ROLE SCOPE
                  </div>
                  <div className="text-[#E9B97E] font-bold uppercase mt-1">
                    {activeLead.scope}
                  </div>
                </div>
                <div className="p-3 bg-[#090D10] border border-white/[0.08]">
                  <div className="text-[10px] text-[#98A8B3] uppercase">
                    ENGAGEMENT MODEL
                  </div>
                  <div className="text-[#8ECAE6] font-bold uppercase mt-1">
                    {activeLead.engagement}
                  </div>
                </div>
              </div>

              {/* Full Client Brief (RTL-aware when submitted in Arabic) */}
              <div className="space-y-2">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#98A8B3]">
                  CLIENT / RECRUITER BRIEF
                </div>
                <div
                  dir={activeLead.locale === "ar" ? "rtl" : "ltr"}
                  className="p-4 bg-[#090D10] border border-white/10 text-sm text-gray-100 whitespace-pre-wrap leading-relaxed"
                >
                  {activeLead.message}
                </div>
              </div>

              {/* Pipeline Status Stepper */}
              <div className="space-y-2">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#98A8B3]">
                  PIPELINE STAGE
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {PIPELINE_STEPS.map((st) => {
                    const active = activeLead.status === st.key;
                    return (
                      <button
                        key={st.key}
                        type="button"
                        disabled={isPending}
                        onClick={() => handleStatusChange(activeLead, st.key)}
                        className={`min-h-[36px] px-3 py-1 border font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                          active
                            ? "bg-[#152129] border-[#DDA15E] text-[#E9B97E] font-bold"
                            : "bg-[#090D10] border-white/10 text-gray-400 hover:text-white"
                        }`}
                      >
                        {st.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Private Internal Notes */}
              <div className="space-y-2 pt-3 border-t border-white/[0.08]">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="lead-internal-notes"
                    className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#98A8B3]"
                  >
                    PRIVATE DOSSIER NOTES (OWNER ONLY)
                  </label>
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => handleSaveNotes(activeLead)}
                    className="min-h-[32px] px-3 py-1 bg-[#090D10] border border-[#2A6F7D] hover:border-[#DDA15E] font-mono text-[11px] text-[#E9B97E] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Save className="w-3 h-3" />
                    <span>Save Notes</span>
                  </button>
                </div>
                <textarea
                  id="lead-internal-notes"
                  rows={3}
                  value={currentNotes}
                  onChange={(e) =>
                    setNotesDraftMap((prev) => ({
                      ...prev,
                      [activeLead.id]: e.target.value,
                    }))
                  }
                  placeholder="Budget estimate, follow-up date, technical architecture notes..."
                  className="w-full p-3 bg-[#090D10] border border-white/12 focus:border-[#DDA15E] focus:outline-none text-xs font-mono text-gray-200"
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
