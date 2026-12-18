import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  calculateRoleDuration,
  calculateTotalExperienceYears,
} from "../src/utils/dateUtils.ts";

describe("Experience Date Utilities", () => {
  it("formats single-role duration accurately in English and Arabic", () => {
    const enSpan = calculateRoleDuration("2025-11-01", "2026-01-31", "en");
    const arSpan = calculateRoleDuration("2025-11-01", "2026-01-31", "ar");

    assert.equal(enSpan, "3 mos");
    assert.equal(arSpan, "3 شهور");
  });

  it("returns empty string cleanly on invalid start dates", () => {
    assert.equal(calculateRoleDuration("invalid-date", undefined, "en"), "");
  });

  it("computes cumulative experience safely with empty fallback", () => {
    assert.equal(calculateTotalExperienceYears([], "en"), "1+ Years");
    assert.equal(calculateTotalExperienceYears([], "ar"), "+1 سنة");

    const multiYear = calculateTotalExperienceYears(
      [{ startDate: "2024-01-01" }],
      "en"
    );
    assert.match(multiYear, /\+ Years$/);
  });
});
