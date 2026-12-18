import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { ARTICLE_TRACKS, articles } from "../src/data/insightsData.ts";
import { experiences, projects } from "../src/data/portfolioData.ts";
import { getProjectCaseStudy } from "../src/data/projectCaseStudies.ts";
import {
  HANDOVER_DELIVERABLES,
  PRODUCTION_CODE_DIFFS,
  QA_DISCIPLINE_PILLARS,
  SYSTEM_DESIGN_DECISIONS,
  WORK_PROOF_METRICS,
} from "../src/data/systemDesignData.ts";
import {
  PRIVACY_POLICY_DATA,
  TERMS_OF_USE_DATA,
} from "../src/data/legalData.ts";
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
      assert.ok(proj.highlights && proj.highlights.length >= 2);
      assert.ok(proj.highlightsAr && proj.highlightsAr.length >= 2);
      assert.ok(proj.layoutWeight === "spotlight" || proj.layoutWeight === "card");
      assert.ok(proj.skillsUsed.length >= 3);
    }
  });

  it("keeps StudySync in graduation projects only and dates Noorak from Nov 2026 across About & Work", () => {
    const hasStudySyncExp = experiences.some((e) =>
      `${e.company} ${e.title}`.toLowerCase().includes("studysync")
    );
    const hasStudySyncProj = projects.some((p) => p.id === "studysync");
    const noorakExp = experiences.find((e) => e.company.includes("Noorak"));
    const noorakProj = projects.find((p) => p.id === "noorak");

    assert.equal(hasStudySyncExp, false);
    assert.equal(hasStudySyncProj, true);
    assert.ok(noorakExp);
    assert.equal(noorakExp.startDate, "2026-11-01");
    assert.match(noorakExp.date, /Nov 2026/);
    assert.ok(noorakProj);
    assert.match(noorakProj.timeline ?? "", /Nov 2026/);
  });

  it("provides full bilingual story steps and technical deep-dive data for Noorak case study", () => {
    const noorakCase = getProjectCaseStudy("noorak");
    assert.ok(noorakCase);
    assert.equal(noorakCase.storyChapters.length, 4);
    assert.equal(noorakCase.nativeEngines.length, 3);
    assert.equal(noorakCase.webEndpoints.length, 4);
    assert.equal(noorakCase.adrChallenges.length, 3);

    for (const ch of noorakCase.storyChapters) {
      assert.ok(ch.titleAr.trim().length > 0);
      assert.ok(ch.summaryAr.trim().length > 0);
      assert.ok(ch.points.length >= 3);
    }
  });

  it("provides bilingual System Design trade-off matrices, real before/after diffs, proof metrics, and handover standards", () => {
    assert.deepEqual(
      SYSTEM_DESIGN_DECISIONS.map((d) => d.id),
      [
        "clean-arch-vs-mvvm",
        "supabase-vs-custom-backend",
        "local-storage-matrix",
        "api-protocols-matrix",
        "native-vs-flutter",
      ]
    );

    for (const decision of SYSTEM_DESIGN_DECISIONS) {
      assert.ok(decision.shortTitleAr.trim().length > 0);
      assert.ok(decision.questionAr.trim().length > 0);
      assert.ok(decision.ruleAr.trim().length > 0);
      assert.ok(decision.options.length >= 2);
      assert.ok(decision.appliedIn.length >= 2);
      for (const opt of decision.options) {
        assert.ok(opt.bestForAr.trim().length > 0);
        assert.ok(opt.watchOutAr.trim().length > 0);
        assert.ok(opt.strengthsEn.length >= 2);
        assert.ok(opt.strengthsAr.length >= 2);
      }
    }

    assert.equal(PRODUCTION_CODE_DIFFS.length, 4);
    for (const diff of PRODUCTION_CODE_DIFFS) {
      assert.notEqual(diff.beforeCode.trim(), diff.afterCode.trim());
      assert.notEqual(diff.beforeFile, diff.afterFile);
      assert.ok(diff.titleAr.trim().length > 0);
    }

    assert.equal(WORK_PROOF_METRICS.length, 4);
    assert.equal(QA_DISCIPLINE_PILLARS.length, 4);
    assert.equal(HANDOVER_DELIVERABLES.length, 4);
  });

  it("provides complete bilingual Privacy Policy and Terms of Use clauses and summaries", () => {
    for (const doc of [PRIVACY_POLICY_DATA, TERMS_OF_USE_DATA]) {
      assert.equal(doc.summary.length, 3);
      assert.equal(doc.clauses.length, 6);
      assert.ok(doc.titleAr.trim().length > 0);
      assert.ok(doc.subtitleAr.trim().length > 0);
      for (const clause of doc.clauses) {
        assert.ok(clause.titleEn.trim().length > 0);
        assert.ok(clause.titleAr.trim().length > 0);
        assert.ok(clause.bodyEn.trim().length > 0);
        assert.ok(clause.bodyAr.trim().length > 0);
      }
    }
  });
});
