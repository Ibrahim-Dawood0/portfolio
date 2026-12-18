/**
 * Utility functions for dynamic experience duration and cumulative career calculation.
 */

export interface ExperienceDateConfig {
  startDate: string; // ISO date string e.g. "2026-05-01" or "2025-07-01"
  endDate?: string;  // ISO date string e.g. "2026-01-31" or undefined for Present
}

/**
 * Calculates human-readable duration for a single role in English or Arabic.
 */
export function calculateRoleDuration(
  startDateStr: string,
  endDateStr?: string,
  locale: "en" | "ar" = "en"
): string {
  const start = new Date(startDateStr);
  const end = endDateStr ? new Date(endDateStr) : new Date();

  if (isNaN(start.getTime())) return "";

  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth() + 1; // inclusive of start month

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  if (years > 0 && months >= 12) {
    years += Math.floor(months / 12);
    months = months % 12;
  }

  const parts: string[] = [];

  if (locale === "ar") {
    if (years > 0) {
      parts.push(years === 1 ? "سنة" : years === 2 ? "سنتان" : `${years} سنوات`);
    }
    if (months > 0) {
      parts.push(
        months === 1 ? "شهر" : months === 2 ? "شهران" : months <= 10 ? `${months} شهور` : `${months} شهراً`
      );
    }
    return parts.join(" و ") || "شهر";
  }

  if (years > 0) {
    parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`);
  }

  if (months > 0) {
    parts.push(`${months} ${months === 1 ? "mo" : "mos"}`);
  }

  return parts.join(" ") || "1 mo";
}

/**
 * Calculates cumulative total engineering experience across all roles relative to new Date().
 */
export function calculateTotalExperienceYears(
  experiences: ExperienceDateConfig[],
  locale: "en" | "ar" = "en"
): string {
  if (!experiences || experiences.length === 0) {
    return locale === "ar" ? "+1 سنة" : "1+ Years";
  }

  let earliestStart: Date | null = null;

  experiences.forEach((exp) => {
    const s = new Date(exp.startDate);
    if (!isNaN(s.getTime())) {
      if (!earliestStart || s < earliestStart) {
        earliestStart = s;
      }
    }
  });

  if (!earliestStart) {
    return locale === "ar" ? "+1 سنة" : "1+ Years";
  }

  const now = new Date();
  let totalYears = now.getFullYear() - (earliestStart as Date).getFullYear();
  const monthDiff = now.getMonth() - (earliestStart as Date).getMonth();

  if (monthDiff < 0) {
    totalYears -= 1;
  }

  const exactYears = Math.max(1, totalYears);
  if (locale === "ar") {
    return exactYears === 1 ? "+1 سنة" : `+${exactYears} سنوات`;
  }
  return `${exactYears}+ Years`;
}
