"use client";

import React, { useId, useRef, useState } from "react";
import { Upload, X, Plus, ExternalLink, FileText, ImageIcon, Loader2 } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function StudioPageHeader({
  trackNumber,
  eyebrow,
  title,
  accent,
  subtitle,
  actions,
}: {
  trackNumber: string;
  eyebrow: string;
  title: string;
  accent?: string;
  subtitle?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="pb-6 mb-8 border-b border-white/[0.08] flex flex-col lg:flex-row lg:items-end justify-between gap-5">
      <div className="space-y-2.5">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#DDA15E]">
          <span>{`// ${trackNumber}`}</span>
          <span className="text-white/25">|</span>
          <span className="text-[#98A8B3]">{eyebrow}</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl xl:text-4xl font-bold text-white tracking-tight leading-[1.12]">
          {title}{" "}
          {accent && (
            <span className="italic font-semibold text-[#DDA15E]">{accent}</span>
          )}
        </h1>
        {subtitle && (
          <p className="text-xs sm:text-sm text-gray-300 font-light max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {actions}
        </div>
      )}
    </div>
  );
}

export function StatusBadge({
  tone,
  label,
}: {
  tone: "gold" | "emerald" | "teal" | "slate" | "red" | "amber";
  label: string;
}) {
  const styles: Record<typeof tone, string> = {
    gold: "border-[#DDA15E]/45 bg-[#DDA15E]/10 text-[#E9B97E]",
    emerald: "border-emerald-500/35 bg-emerald-500/10 text-emerald-300",
    teal: "border-[#2A6F7D]/50 bg-[#2A6F7D]/15 text-[#8ECAE6]",
    slate: "border-white/12 bg-[#090D10] text-gray-300",
    red: "border-red-500/40 bg-red-500/10 text-red-300",
    amber: "border-amber-500/40 bg-amber-500/10 text-amber-200",
  };

  return (
    <span
      dir="ltr"
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 border font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${styles[tone]}`}
    >
      <span className="w-1.5 h-1.5 bg-current opacity-85" />
      <span>{label}</span>
    </span>
  );
}

export function BilingualSplitField({
  label,
  nameEn,
  nameAr,
  defaultValueEn = "",
  defaultValueAr = "",
  multiline = false,
  rows = 3,
  requiredEn = false,
  placeholderEn,
  placeholderAr,
  mono = false,
}: {
  label: string;
  nameEn: string;
  nameAr: string;
  defaultValueEn?: string;
  defaultValueAr?: string;
  multiline?: boolean;
  rows?: number;
  requiredEn?: boolean;
  placeholderEn?: string;
  placeholderAr?: string;
  mono?: boolean;
}) {
  const baseId = useId();
  const inputClass = `w-full bg-[#090D10] border border-white/12 focus:border-[#DDA15E] focus:outline-none px-3.5 py-2.5 text-white placeholder:text-gray-500 transition-colors ${
    mono ? "font-mono text-xs" : "text-sm"
  }`;

  return (
    <div className="border border-white/[0.08] bg-[#10171D]/75">
      <div className="px-4 py-2 border-b border-white/[0.08] bg-[#0B1116] flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-gray-200 font-semibold">
          {label}
        </span>
        <span className="font-mono text-[10px] text-[#98A8B3]">
          EN (LTR) ⇄ AR (RTL)
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]">
        {/* English LTR Column */}
        <div className="p-4 space-y-1.5" dir="ltr">
          <label
            htmlFor={`${baseId}-en`}
            className="block font-mono text-[10px] uppercase tracking-wider text-[#2A6F7D] font-bold"
          >
            English (LTR) {requiredEn ? "*" : ""}
          </label>
          {multiline ? (
            <textarea
              id={`${baseId}-en`}
              name={nameEn}
              rows={rows}
              required={requiredEn}
              defaultValue={defaultValueEn}
              placeholder={placeholderEn}
              className={inputClass}
            />
          ) : (
            <input
              id={`${baseId}-en`}
              name={nameEn}
              type="text"
              required={requiredEn}
              defaultValue={defaultValueEn}
              placeholder={placeholderEn}
              className={inputClass}
            />
          )}
        </div>

        {/* Arabic RTL Column */}
        <div className="p-4 space-y-1.5" dir="rtl">
          <label
            htmlFor={`${baseId}-ar`}
            className="block font-mono text-[10px] text-[#DDA15E] font-bold text-start"
          >
            العربية (RTL)
          </label>
          {multiline ? (
            <textarea
              id={`${baseId}-ar`}
              name={nameAr}
              rows={rows}
              defaultValue={defaultValueAr}
              placeholder={placeholderAr}
              className={`${inputClass} leading-[1.75]`}
            />
          ) : (
            <input
              id={`${baseId}-ar`}
              name={nameAr}
              type="text"
              defaultValue={defaultValueAr}
              placeholder={placeholderAr}
              className={inputClass}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export function TechTokenInput({
  label,
  name,
  defaultTokens = [],
  placeholder = "Add token (e.g. Flutter, Drift SQLite + FTS5) & press Enter",
}: {
  label: string;
  name: string;
  defaultTokens?: string[];
  placeholder?: string;
}) {
  const [tokens, setTokens] = useState<string[]>(defaultTokens);
  const [draft, setDraft] = useState("");

  const addToken = (raw: string) => {
    const parts = raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length === 0) return;
    setTokens((prev) => {
      const next = [...prev];
      for (const p of parts) {
        if (!next.includes(p)) next.push(p);
      }
      return next;
    });
    setDraft("");
  };

  const removeToken = (target: string) => {
    setTokens((prev) => prev.filter((t) => t !== target));
  };

  return (
    <div className="space-y-2" dir="ltr">
      <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-gray-300">
        {label}
      </label>
      <input type="hidden" name={name} value={JSON.stringify(tokens)} />

      <div className="p-3 bg-[#090D10] border border-white/12 focus-within:border-[#DDA15E] space-y-2.5">
        {tokens.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            {tokens.map((tok) => (
              <span
                key={tok}
                dir="ltr"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#10171D] border border-white/15 font-mono text-[11px] text-gray-100"
              >
                <span>{tok}</span>
                <button
                  type="button"
                  onClick={() => removeToken(tok)}
                  aria-label={`Remove ${tok}`}
                  className="text-gray-400 hover:text-[#DDA15E] cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === ",") {
                e.preventDefault();
                addToken(draft);
              }
            }}
            placeholder={placeholder}
            className="flex-1 bg-transparent font-mono text-xs text-white placeholder:text-gray-500 focus:outline-none py-1"
          />
          <button
            type="button"
            onClick={() => addToken(draft)}
            className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#10171D] border border-white/15 hover:border-[#DDA15E]/50 font-mono text-[10.5px] text-[#E9B97E] cursor-pointer"
          >
            <Plus className="w-3 h-3" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function MediaUploadField({
  label,
  name,
  defaultValue = "",
  bucket = "portfolio-media",
  folder = "uploads",
  accept = "image/webp,image/avif,image/png,image/jpeg",
}: {
  label: string;
  name: string;
  defaultValue?: string;
  bucket?: "portfolio-media" | "portfolio-documents";
  folder?: string;
  accept?: string;
}) {
  const [url, setUrl] = useState(defaultValue);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);
    setUploading(true);

    try {
      const supabase = createSupabaseBrowserClient();
      const safeName = file.name
        .toLowerCase()
        .replace(/[^a-z0-9.\-_]+/g, "-")
        .replace(/-+/g, "-");
      const objectPath = `${folder}/${Date.now()}-${safeName}`;

      const { error } = await supabase.storage
        .from(bucket)
        .upload(objectPath, file, {
          cacheControl: "31536000",
          upsert: false,
        });

      if (error) {
        setErrorMsg(error.message);
        return;
      }

      const { data } = supabase.storage.from(bucket).getPublicUrl(objectPath);
      if (data?.publicUrl) {
        setUrl(data.publicUrl);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const isPdf = bucket === "portfolio-documents" || url.toLowerCase().endsWith(".pdf");

  return (
    <div className="space-y-2" dir="ltr">
      <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-gray-300">
        {label}
      </label>

      <div className="p-3.5 bg-[#10171D]/80 border border-white/10 space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <input
            type="text"
            name={name}
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder={
              isPdf
                ? "/assets/cv/Ibrahim NasserCV (Flutter).pdf or Supabase URL"
                : "/assets/projectImages/... or upload to Supabase Storage"
            }
            className="flex-1 h-10 px-3 bg-[#090D10] border border-white/15 focus:border-[#DDA15E] focus:outline-none font-mono text-xs text-white"
          />

          <input
            ref={fileRef}
            type="file"
            accept={accept}
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            type="button"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
            className="min-h-[40px] px-4 bg-[#090D10] border border-[#DDA15E]/45 hover:border-[#DDA15E] text-[#E9B97E] font-mono text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
          >
            {uploading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Upload className="w-3.5 h-3.5" />
            )}
            <span>{uploading ? "Uploading..." : "Upload File"}</span>
          </button>
        </div>

        {errorMsg && (
          <p className="font-mono text-xs text-red-300">{errorMsg}</p>
        )}

        {url && (
          <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/[0.08] font-mono text-[11px] text-[#98A8B3]">
            <div className="inline-flex items-center gap-2 truncate">
              {isPdf ? (
                <FileText className="w-3.5 h-3.5 text-[#DDA15E] shrink-0" />
              ) : (
                <ImageIcon className="w-3.5 h-3.5 text-[#2A6F7D] shrink-0" />
              )}
              <span className="truncate">{url}</span>
            </div>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#E9B97E] hover:underline shrink-0"
            >
              <span>Inspect</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
