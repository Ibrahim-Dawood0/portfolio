# Above-the-Fold Hero & Navbar UX Polish Plan

> Goal: Eliminate visual clipping, competing pill clutter, and z-index/lighting flaws in the above-the-fold experience (`Navbar` + `HeroSection` + `ImpactMetricsSection`) so conversion hierarchy, 3D editorial depth, and architectural restraint feel effortless across EN & AR.

---

## Key Problems Identified (From Live Screenshot & Code Audit)

1. **Horizon Arc Hard Vertical Cutoff (`HeroSection.tsx:51,182`)**: `<section id="hero">` applies `.shell-container` (`max-width`) together with `overflow-x-clip`, causing the curved Champagne Gold horizon line (`border-t border-[#DDA15E]/40`) and its glow to abruptly terminate in mid-air at the left and right container margins.
2. **Inverted 3D Magazine Layering (`HeroSection.tsx:54,250`)**: The header block (`z-30`) renders *in front of* the portrait (`z-20`), so the white letters `M` and `D` cut flatly across the hair curls instead of the portrait rising in front of `IBRAHIM DAWOOD`.
3. **Underexposed Resting Portrait (`HeroSection.tsx:291`)**: Defaulting the desktop portrait to `brightness-[0.82] saturate-[0.90]` makes the face and suit look dark and muted during the first 3-second visceral impression for visitors who haven't hovered yet.
4. **Von Restorff & Hick's Law Clutter (14+ Competing Pills & Duplicates)**:
   - Solid `#DDA15E` gold is shared by 3 elements at once (`Navbar Connect`, `Start a Project`, and the non-clickable `Desktop POS` chip), diluting the primary CTA.
   - Left column duplicates `Mot7km · Tech Lead` in both the status pill and bottom role pills.
   - Right column crams Seal + Quote + Location + uneven 2-line KPIs (`Offline FTS5 / Records`) + 5 stack pills that immediately repeat in the Marquee 60px below, while colliding visually with `RightSectionNav` (`INTRO ――`).
5. **Intersecting Multi-Center Circles (`HeroSection.tsx:134-155,182`)**: Four different circular arcs with different centers (outer ring, dashed ring, offset teal circle, horizon arc) cut directly through `SOFTWARE` / `ENGINEER` text.

---

## Actionable Implementation Tasks

1. **Full-Bleed Hero Stage & Edge-Faded Horizon (`src/features/home/sections/HeroSection.tsx`)**
   - Make `<section id="hero">` full-width (`w-full overflow-x-clip`) and move `.shell-container` to the inner layout wrapper so the horizon crescent spans edge-to-edge with a smooth horizontal CSS mask (`transparent -> black -> transparent`), removing the vertical box cutoff.

2. **True 3D Editorial Z-Index Layering & Geometry Cleanup (`src/features/home/sections/HeroSection.tsx`)**
   - Set `IBRAHIM DAWOOD` to `z-10`, the Portrait to `z-20` (overlapping cleanly *in front* of the giant name with a subtle crown rim glow so hair separates from `#090D10`), and keep interactive `SOFTWARE` / `ENGINEER` triggers + side columns at `z-30`.
   - Replace the 4 competing off-center circles with one unified concentric architectural arc + clean horizon crescent that frames the portrait without slicing through text.

3. **Calibrate Resting & Hover Studio Exposure (`src/features/home/sections/HeroSection.tsx`)**
   - Lift resting desktop portrait brightness from `0.82` to `0.95` (`contrast-[1.03]`) so facial features and suit tailoring look sharp immediately on page load, while hovering `SOFTWARE`, `ENGINEER`, or the portrait adds directional rim beams and a `brightness-[1.05]` studio highlight.

4. **Declutter Side Columns & Enforce Von Restorff CTA Isolation (`src/features/home/sections/HeroSection.tsx`, `src/components/shared/Navbar.tsx`, `src/i18n/locales/en.ts`, `src/i18n/locales/ar.ts`)**
   - **Navbar `Connect` button**: Switch from solid gold fill to a refined Champagne-bordered glass button (`bg-[#DDA15E]/12 border-[#DDA15E]/40 text-[#E9B97E] hover:bg-[#DDA15E] hover:text-[#090D10]`) so **`Start a Project`** is the sole solid-gold focal point above the fold.
   - **Left Column**: Shorten status badge to availability only (`Available for Select Projects`), keep the pitch + 2 CTAs, and replace the 3 pill boxes with a clean, borderless inline proof trail (`Mot7km · StudySync · Noorak`) with hover underlines.
   - **Right Column**: Remove the 5 redundant stack chips (already in the Marquee directly below), tighten KPI labels so all 3 metrics fit cleanly on 1 line (`3+ Shipped Systems`, `16.6K+ Offline Records`, `60 FPS Native UI`), and inset the right column slightly (`xl:pe-8`) so it breathes comfortably away from `RightSectionNav`.

5. **Verification (`eslint` + `npm run build` + EN/AR Visual Check)**
   - Run `npx eslint` on `HeroSection.tsx`, `Navbar.tsx`, `en.ts`, and `ar.ts`.
   - Run `npm run build` (`18/18` static/SSG pages) and verify above-the-fold balance at `1080p`, `2K`, and `Mobile` in both English and Arabic.
