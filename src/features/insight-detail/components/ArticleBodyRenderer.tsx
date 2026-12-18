"use client";

import React from "react";
import { CodeBlock } from "@/components/ui/CodeBlock";

interface ArticleBodyRendererProps {
  content: string;
}

type ParsedBlock =
  | { type: "heading"; text: string }
  | { type: "code"; language: string; code: string }
  | { type: "list"; items: string[]; ordered: boolean }
  | { type: "paragraph"; text: string };

/** Renders lightweight **bold** emphasis cleanly inside body lines without unsafe HTML injection. */
function renderInlineEmphasis(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function parseArticleMarkdown(raw: string): ParsedBlock[] {
  const blocks: ParsedBlock[] = [];
  const codeSegments = raw.trim().split(/```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g);

  for (let i = 0; i < codeSegments.length; i += 3) {
    const proseChunk = codeSegments[i]?.trim();
    if (proseChunk) {
      const paragraphs = proseChunk.split(/\n{2,}/);
      for (const block of paragraphs) {
        const lines = block
          .split("\n")
          .map((l) => l.trim())
          .filter(Boolean);
        if (lines.length === 0) continue;

        if (lines.length === 1 && lines[0].startsWith("### ")) {
          blocks.push({ type: "heading", text: lines[0].slice(4).trim() });
        } else if (lines.every((l) => l.startsWith("- "))) {
          blocks.push({
            type: "list",
            ordered: false,
            items: lines.map((l) => l.slice(2).trim()),
          });
        } else if (lines.every((l) => /^\d+\.\s+/.test(l))) {
          blocks.push({
            type: "list",
            ordered: true,
            items: lines.map((l) => l.replace(/^\d+\.\s+/, "").trim()),
          });
        } else {
          blocks.push({ type: "paragraph", text: lines.join(" ") });
        }
      }
    }

    const lang = codeSegments[i + 1];
    const code = codeSegments[i + 2];
    if (code !== undefined) {
      blocks.push({
        type: "code",
        language: lang?.trim() || "dart",
        code: code.trim(),
      });
    }
  }

  return blocks;
}

/**
 * Shared editorial article reader converting markdown-lite blocks and fenced Dart snippets
 * cleanly for both the /blog Reader Modal and the dedicated /blog/[slug] route.
 */
export const ArticleBodyRenderer = ({ content }: ArticleBodyRendererProps) => {
  const blocks = parseArticleMarkdown(content);

  return (
    <div className="space-y-5 text-sm sm:text-base text-gray-300 font-light leading-relaxed">
      {blocks.map((block, idx) => {
        if (block.type === "heading") {
          return (
            <h3
              key={idx}
              className="font-display text-xl sm:text-2xl font-bold text-white pt-2"
            >
              {block.text}
            </h3>
          );
        }

        if (block.type === "code") {
          return (
            <CodeBlock
              key={idx}
              language={block.language}
              code={block.code}
            />
          );
        }

        if (block.type === "list") {
          return (
            <ul key={idx} className="space-y-2.5 ps-1">
              {block.items.map((item, itemIdx) => (
                <li key={itemIdx} className="flex items-start gap-3">
                  {block.ordered ? (
                    <span
                      dir="ltr"
                      className="font-mono text-xs font-bold text-[#DDA15E] mt-1 shrink-0 tabular-nums"
                    >
                      0{itemIdx + 1}
                    </span>
                  ) : (
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#DDA15E] mt-2 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span className="leading-relaxed">{renderInlineEmphasis(item)}</span>
                </li>
              ))}
            </ul>
          );
        }

        return <p key={idx}>{renderInlineEmphasis(block.text)}</p>;
      })}
    </div>
  );
};
