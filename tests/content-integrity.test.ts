import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { ARTICLE_TRACKS, articles } from "../src/data/insightsData.ts";
import { projects } from "../src/data/portfolioData.ts";
import { en } from "../src/i18n/locales/en.ts";
import { ar } from "../src/i18n/locales/ar.ts";

function collectLeafKeys(obj: Record<string, unknown>, prefix = ""): string[] {
  const keys: string[] = [];
  for (const [k, v] of Object.entries(obj)) {
    const next = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) {
      keys.push(...collectLeafKeys(v as Record<string, unknown>, next));
    } else {
      keys.push(next);
    }
  }
  return keys.sort();
}

describe("Content & Bilingual Locale Integrity", () => {
  it("matches every translation key between English and Arabic locales", () => {
    const enKeys = collectLeafKeys(en as unknown as Record<string, unknown>);
    const arKeys = collectLeafKeys(ar as unknown as Record<string, unknown>);

    assert.deepEqual(enKeys, arKeys);
  });

  it("covers all 5 journal tracks with unique bilingual articles and code blocks", () => {
    const slugs = new Set(articles.map((a) => a.slug));
    assert.equal(slugs.size, articles.length);

    for (const track of ARTICLE_TRACKS) {
      const trackArticles = articles.filter((a) => a.category === track);
      assert.ok(trackArticles.length >= 1, `Expected at least 1 article for track ${track}`);
    }

    for (const art of articles) {
      assert.ok(art.titleAr.trim().length > 0);
      assert.ok(art.excerptAr.trim().length > 0);
      assert.ok(art.contentAr.trim().length > 0);
      assert.ok(art.codeSnippet.trim().length > 0);
    }
  });

  it("keeps featured flagship projects valid with bilingual metadata", () => {
    const featured = projects.filter((p) => p.isFeatured);
    assert.equal(featured.length, 4);

    for (const proj of featured) {
      assert.ok(proj.nameAr && proj.nameAr.length > 0);
      assert.ok(proj.heroDescriptionAr && proj.heroDescriptionAr.length > 0);
      assert.ok(proj.skillsUsed.length >= 3);
    }
  });
});
