# About Page (`/about`) Audit & Redesign Plan

> Goal: Transform `/about` from a repetitive card-heavy CV into a cohesive, RTL-correct, conversion-ready profile tailored to **Freelance/Agency Clients (primary)** and **Tech Leads/Recruiters (secondary)** — matching the redesigned Home editorial style (`#0B0C0E` / `#15171E` / `#E58A2B`, `Fraunces` + `Reem Kufi` + `Readex Pro` + `JetBrains Mono`).

---

## Key Problems Found

1. **Stale Numbers & Visual Drift vs. Home (`AboutSection`, `ToolsSetupSection`)**: Legacy route badges (`// 09`, `// 08`), `text-gray-400` accents instead of warm `#E58A2B`, abrupt `text-2xl sm:text-6xl` mobile headline drop, heavy `<TiltCard>` fatigue across 5 consecutive sections, and duplicate `t("about.university")` lines (`AboutSection.tsx:165` & `:170`).
2. **Broken RTL Experience Timeline (`ExperienceSection.tsx`)**: Desktop `md:flex-row` flips in RTL while connector pointers (`right-0 translate-x-full`, `left-0 -translate-x-full`) point outward away from the spine; mobile line stays `left-4`; ~55 lines of card JSX are duplicated; `experiences` and `dateUtils.ts` durations (`1+ Years`, `mos`) lack Arabic localization.
3. **80% Redundant Overlap (`SkillsSection` + `ToolsSetupSection`)**: Two consecutive `<TiltCard>` sections repeat the same technologies (`Flutter`, `Drift`, `PostgreSQL`, `ASP.NET Core`, `Python RAG`, `Figma`, `GitHub Actions`), and `skillCategories` (5 items in 3 cols) leaves an orphan slot and stays English-only in RTL.
4. **Broken & Bloated Credentials (`CertificatesSection.tsx`)**:
   - **Filter bug** (`line 151`): `selectedCategory === "All" || cert.category === group.categoryKey` never compares `selectedCategory === group.categoryKey`, making all category filter tabs non-functional.
   - **Inaccurate & untranslated copy** (`line 99`): claims `"25 accredited certificates"` while `certifications.length` is `21`, plus hardcoded English labels (`VERIFIED`, `Inspect Credential`, `Badges`, `ID:`).
   - **RTL & A11y gaps**: 4 stacked Swiper sliders cause huge vertical scroll; search clear button (`right-3`) overlaps the RTL search icon (`rtl:right-3.5`); modal close lacks `rtl:left-4 rtl:right-auto` and `Escape` key; cards use clickable `<div>` instead of semantic buttons.

---

## Actionable Tasks

1. **Localize About Data & Duration Helpers (`src/data/portfolioData.ts`, `src/utils/dateUtils.ts`, `src/i18n/locales/en.ts`, `src/i18n/locales/ar.ts`)**
   - Add bilingual (`en` / `ar`) fields or locale-keyed data for `experiences` and unified `capabilityDomains`, and localize `calculateRoleDuration` / `calculateTotalExperienceYears` for `"ar"` vs `"en"`.
   - Fix `about` messaging to spotlight **Mobile, Desktop POS & AI Systems** (instead of Mobile-only) and keep university copy single-sourced.

2. **Redesign `AboutSection.tsx` into an Editorial Bio & Conversion Stage (`src/features/about/sections/AboutSection.tsx`)**
   - Remove stale `// 09` badge, match Home's editorial arch portrait (`me1.jpeg`) + `#E58A2B` headline highlight (`text-4xl sm:text-5xl md:text-6xl`), and delete the duplicate university line.
   - Replace the redundant 4-card Contact grid (covered in `/contact` & `Footer`) with **Client/Tech-Lead Proof Strip** (availability, direct CV + Book Call CTA, academic CS '27 badge) + the **3 Core Engineering Pillars** in flat `#15171E` architectural styling without `TiltCard` overload.

3. **Upgrade `ExperienceSection.tsx` to RTL-Safe Editorial Timeline (`src/features/about/sections/ExperienceSection.tsx`)**
   - Extract a single `ExperienceCard` helper to eliminate even/odd JSX duplication, remove nested box-inside-box borders, and bind scroll progress beam (`useScroll`) like Home's process section.
   - Fix mobile timeline to logical `start-*` / `ps-*` and fix desktop connectors using RTL-aware positioning (`isStartColumn` / `rtl:` flips) so connectors always meet the center spine.

4. **Consolidate `SkillsSection` + `ToolsSetupSection` into Unified Capabilities & Arsenal (`src/features/about/sections/SkillsSection.tsx`, `src/app/about/page.tsx`, `src/components/shared/RightSectionNav.tsx`)**
   - Merge core skill pillars and filterable daily tooling into one cohesive interactive section (`#skills`) using clean tabbed filtering (eliminating `ToolsSetupSection` redundancy on `/about` and fixing the 5-card grid orphan).
   - Update `RightSectionNav.tsx` `/about` links from 6 to 5 balanced stops (`Bio`, `Experience`, `Capabilities & Stack`, `Credentials`, `Contact`).

5. **Fix & Streamline `CertificatesSection.tsx` (`src/features/recognition/sections/CertificatesSection.tsx`)**
   - Fix category filter condition (`selectedCategory === "All" || selectedCategory === group.categoryKey`), compute live `{certifications.length}` dynamically, and translate all remaining badges/buttons/modal labels via `t()`.
   - Replace 4 stacked Swipers with one **Tab-Controlled Showcase** (top flagship spotlight + clean responsive grid / single active carousel), fix RTL search clear + modal close positioning, and add semantic `<button>` triggers + `Escape` handling.

6. **Verification (`eslint` + `npm run build` + Layout Audit)**
   - Run `npx eslint` on all touched files and verify `npm run build` compiles 18/18 static/SSG routes cleanly with 0 errors.
   - Visually inspect `/about` on desktop & mobile in both `en` (LTR) and `ar` (RTL) to confirm timeline alignment, active certificate filtering, and consistent typography (`Reem Kufi` + `Readex Pro` + `Fraunces`).
