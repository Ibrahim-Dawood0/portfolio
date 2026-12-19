import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  getStaticCareerFallback,
  getStaticEnrichedRecommendations,
  getStaticProfileFallback,
  mapSupabaseRowToArticle,
} from "../src/lib/cms/fallbacks.ts";
import {
  getAdminOwnerEmail,
  getSupabasePublicConfig,
} from "../src/lib/supabase/config.ts";
import { projects as staticProjects } from "../src/data/portfolioData.ts";
import { articles as staticArticles } from "../src/data/insightsData.ts";

const ROOT = process.cwd();

function readSrc(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

describe("Architectural Command Atelier (Admin CMS, Security & Resilient Fallback)", () => {
  it("falls back cleanly to static src/data/*.ts and maps Supabase article rows losslessly", () => {
    const profile = getStaticProfileFallback();
    const career = getStaticCareerFallback();

    assert.equal(profile.personalInfo.name, "Ibrahim Dawood");
    assert.equal(profile.source, "static");
    assert.equal(profile.isAvailable, true);
    assert.ok(career.experiences.length >= 1);
    assert.ok(career.certifications.length >= 1);
    assert.ok(staticProjects.length >= 4);
    assert.ok(staticArticles.length >= 5);

    const enriched = getStaticEnrichedRecommendations();
    assert.ok(enriched.every((r) => Boolean(r.pullQuote && r.pullQuoteAr)));

    const mapped = mapSupabaseRowToArticle({
      id: "custom-post",
      slug: "custom-post",
      category: "Applied AI",
      title_en: "Hybrid Offline RAG",
      title_ar: "أنظمة RAG الهجينة",
      excerpt_en: "Excerpt EN",
      excerpt_ar: "ملخص",
      content_en: "### Heading\n\nBody",
      content_ar: "### عنوان\n\nمحتوى",
      tags: ["Python", "ONNX"],
    });
    assert.equal(mapped.category, "Applied AI");
    assert.equal(mapped.titleAr, "أنظمة RAG الهجينة");
    assert.deepEqual(mapped.tags, ["Python", "ONNX"]);

    // Verify config guard rejects placeholder keys safely
    const prevUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://your-project-ref.supabase.co";
    assert.equal(getSupabasePublicConfig(), null);
    if (prevUrl === undefined) {
      delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    } else {
      process.env.NEXT_PUBLIC_SUPABASE_URL = prevUrl;
    }
  });

  it("uses Next.js 16 src/proxy.ts (not deprecated middleware.ts), noindex headers, and robots disallow", () => {
    assert.equal(
      fs.existsSync(path.join(ROOT, "src/middleware.ts")),
      false,
      "Deprecated src/middleware.ts must not exist in Next.js 16"
    );

    const proxy = readSrc("src/proxy.ts");
    const robots = readSrc("src/app/robots.ts");
    const guard = readSrc("src/lib/supabase/auth-guard.ts");

    assert.match(proxy, /export async function proxy/);
    assert.match(proxy, /X-Robots-Tag",\s*"noindex, nofollow, noarchive"/);
    assert.match(proxy, /getAuthenticatorAssuranceLevel/);
    assert.match(proxy, /matcher:\s*\["\/admin\/:path\*"\]/);

    assert.match(robots, /disallow:\s*\["\/admin"/);
    assert.match(guard, /getAdminOwnerEmail/);
    assert.equal(getAdminOwnerEmail(), "12baraka34@gmail.com");
  });

  it("uses Next.js 16 2-argument revalidateTag(tag, 'max') and updateTag without deprecated single-arg calls", () => {
    const reval = readSrc("src/lib/cms/revalidation.ts");
    assert.match(reval, /updateTag\(tag\)/);
    assert.match(reval, /revalidateTag\(tag,\s*"max"\)/);
    assert.doesNotMatch(reval, /revalidateTag\([^,)]+\)/);
  });

  it("enforces PostgreSQL RLS, owner allowlist function, and storage policies in 001_admin_cms_schema.sql", () => {
    const sql = readSrc("supabase/migrations/001_admin_cms_schema.sql");
    for (const table of [
      "admin_owners",
      "profile_settings",
      "projects",
      "project_case_studies",
      "articles",
      "career_entries",
      "contact_leads",
      "telemetry_rollups",
    ]) {
      assert.match(
        sql,
        new RegExp(`alter table public\\.${table} enable row level security`)
      );
    }
    assert.match(sql, /create or replace function public\.is_portfolio_owner/);
    assert.match(sql, /increment_telemetry_rollup/);
    assert.match(sql, /portfolio-media/);
    assert.match(sql, /portfolio-documents/);
  });

  it("adheres to Design.md tokens (zero purple, LazyMotion m.*, next/form GET filters, Command Palette ⌘K)", () => {
    const adminFiles = [
      "src/features/admin/auth/LoginStage.tsx",
      "src/features/admin/shell/AdminAtelierShell.tsx",
      "src/features/admin/shell/AdminCommandPalette.tsx",
      "src/features/admin/overview/OverviewStage.tsx",
      "src/features/admin/inbox/InboxTriageDesk.tsx",
      "src/features/admin/projects/ProjectsLedgerStage.tsx",
      "src/features/admin/projects/ProjectEditorWorkbench.tsx",
      "src/features/admin/blog/BlogLedgerStage.tsx",
      "src/features/admin/blog/BlogEditorWorkbench.tsx",
      "src/features/admin/vault/VaultWorkbench.tsx",
      "src/features/admin/settings/SettingsWorkbench.tsx",
      "src/features/admin/ui/StudioPrimitives.tsx",
    ];

    for (const file of adminFiles) {
      const src = readSrc(file);
      assert.doesNotMatch(
        src,
        /from\s+["']framer-motion["'][\s\S]{0,60}\bmotion\b/,
        `${file} must use LazyMotion m.* instead of full motion`
      );
      assert.doesNotMatch(
        src,
        /\b(purple|violet|indigo)-\d{2,3}\b/,
        `${file} must respect the Design.md Purple Ban`
      );
    }

    assert.match(
      readSrc("src/features/admin/inbox/InboxTriageDesk.tsx"),
      /import Form from "next\/form"/
    );
    assert.match(
      readSrc("src/features/admin/blog/BlogLedgerStage.tsx"),
      /import Form from "next\/form"/
    );
    assert.match(
      readSrc("src/features/admin/shell/AdminAtelierShell.tsx"),
      /⌘K/
    );
  });
});
