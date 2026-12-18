"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";

interface CodeBlockProps {
  code: string;
  language?: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  language = "dart",
}) => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    try {
      void navigator.clipboard?.writeText(code.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <div
      dir="ltr"
      className="relative my-4 rounded-2xl overflow-hidden bg-[#090D10] border border-white/10 shadow-xl font-mono text-xs"
    >
      {/* Header Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#10171D] border-b border-white/[0.08]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#DDA15E]/80" aria-hidden="true" />
          <span className="text-gray-300 font-bold uppercase text-[10px] tracking-wider">
            {language}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 min-h-[40px] sm:min-h-[32px] px-3.5 py-1.5 rounded-md bg-white/5 hover:bg-[#DDA15E] hover:text-[#090D10] text-gray-300 transition-colors text-[11px] font-semibold cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#DDA15E]" />
              <span className="text-[#DDA15E]">{t("engineering.copied")}</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>{t("engineering.copyCode")}</span>
            </>
          )}
        </button>
      </div>

      {/* Code Body */}
      <pre className="p-3.5 sm:p-5 overflow-x-auto text-amber-100/90 font-mono text-[11px] sm:text-xs leading-relaxed">
        <code>{code.trim()}</code>
      </pre>
    </div>
  );
};
