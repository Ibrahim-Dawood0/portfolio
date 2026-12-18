# Adaptive & Responsive Architecture Layer Plan

> Goal: Build a single-source-of-truth **Adaptive + Responsive Layer** classifying both **Device Form Factor (`mobile` | `tablet` | `desktop`)** and **Granular Size Tiers (`sm` | `md` | `lg` | `xl` | `xxl`)** (including per-device sub-scales), with zero SSR hydration flicker, `matchMedia`-driven minimal re-renders, and full integration across all portfolio layouts.

---

## Breakpoint & Device Matrix

| Tier | Viewport Range | Device Class | Device Sub-Scale Target |
| :--- | :--- | :--- | :--- |
| **`sm`** | `< 768px` (compact `320–479` · large `480–767`) | **`mobile`** | Phones (compact portrait -> phablet / landscape) |
| **`md`** | `768px – 1023px` (portrait `768–899` · wide `900–1023`) | **`tablet`** | iPad Mini / Air / Pro Portrait & compact Tablets |
| **`lg`** | `1024px – 1279px` | **`desktop`** *(or `tablet` landscape if touch)* | Tablets Landscape & 12–13" Laptops |
| **`xl`** | `1280px – 1535px` | **`desktop`** | Standard Laptops & 1080p Monitors |
| **`xxl`** | `>= 1536px` | **`desktop`** | Large Desktops & 2K/4K Displays |

> **Architectural Rule (Next.js 16 + SSR Safety):** Initial visual layout uses **CSS-first responsive rules** (`@theme` tokens + container classes) so pre-rendered SSG pages never flash or throw hydration mismatches; JS runtime hooks subscribe strictly to **`matchMedia` boundary changes** via `useSyncExternalStore` (zero per-pixel resize re-renders).

---

## Implementation Tasks

1. **Define CSS Design Tokens & Fluid Containers (`src/app/globals.css`)**
   - Add Tailwind v4 `@theme` breakpoints (`--breakpoint-sm` through `--breakpoint-2xl` / `--breakpoint-xxl: 96rem`) plus adaptive tokens (`--shell-max-w`, `--section-py`, `--section-px`) scaling cleanly from `sm` (`<640px`) through `xxl` (`>=1536px`).
   - Add `.shell-container` and `.section-spacing` utility classes to unify horizontal padding (`px-4` -> `px-14`) and unlock `1400px` canvas breathing room on `xxl` monitors.

2. **Create Core Responsive Spec & Pure Calculators (`src/core/responsive/breakpoints.ts`)**
   - Export typed constants and pure helpers for `DeviceType` (`mobile | tablet | desktop`), `SizeTier` (`sm | md | lg | xl | xxl`), per-device sub-scale resolution (`getDeviceSubScale(device, width)`), orientation (`portrait | landscape`), and pointer/touch detection (`hasTouch`, `isCoarsePointer`).

3. **Build Hydration-Safe Adaptive Runtime & Hooks (`src/core/responsive/useViewport.ts`, `src/context/ResponsiveContext.tsx`)**
   - Implement `useViewport()` / `useDevice()` backed by `useSyncExternalStore` + `window.matchMedia` listeners so components only re-render when crossing `sm/md/lg/xl/xxl` boundaries or device orientation changes.
   - Wrap the app in `ResponsiveProvider` inside `src/app/layout.tsx` and sync `data-device` / `data-tier` attributes on `<html>` for CSS-level adaptive styling.

4. **Create Reusable Adaptive UI Primitives (`src/components/adaptive/AdaptiveLayout.tsx`)**
   - Provide `<AdaptiveSlot mobile={...} tablet={...} desktop={...} />`, `<BreakpointOnly tiers={[...]} />`, and `<ResponsiveShell />` (plus optional dev-only viewport badge toggle in development mode for instant QA across `SM..XXL`).

5. **Refactor Core Visual & Layout Consumers Across Device Tiers**
   - **`AuroraBackground.tsx` & `CustomCursor.tsx`**: Consume `useViewport()` (`device`, `isCoarsePointer`, `tier`) instead of duplicated `window.innerWidth` / `matchMedia` logic; tune particle budgets for `mobile` vs `tablet` vs `desktop` (`xl`/`xxl`).
   - **`HeroSection.tsx`**: Add dedicated **`tablet` (`md`)** 2-column stage bridge + **`xxl`** expanded scale (`h-[600px]`, wider split typography) while keeping mobile stacked and desktop overlapping.
   - **`ServicesCapabilitiesSection.tsx` & `RightSectionNav.tsx` & `Footer.tsx`**: Adopt `.shell-container`, add tablet (`md`) compact mockup dock + desktop `xxl` sticky column proportions, and ensure `>= 44px` touch targets on `mobile`/`tablet`.

6. **Verification (`eslint` + `npm run build` + Viewport Matrix Check)**
   - Run `npx eslint` on all new/modified files and `npm run build` (`18/18` SSG routes).
   - Verify SSR hydration (no console warnings) and inspect layout behavior across `sm` (`375px`), `md` (`768px`), `lg` (`1024px`), `xl` (`1280px`), and `xxl` (`1536px+`) in both `EN` and `AR` (`RTL`).
