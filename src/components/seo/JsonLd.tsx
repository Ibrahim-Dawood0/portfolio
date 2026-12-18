import React from "react";

interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Renders schema.org JSON-LD safely in Server Components, escaping `<` characters
 * to prevent inline script tag injection.
 */
export function JsonLd({ data }: JsonLdProps) {
  const safeJson = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJson }}
    />
  );
}
