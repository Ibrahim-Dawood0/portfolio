# Solutions Section Scroll-Driven Redesign Plan

## Goal
Replace the static 2×2 card grid in `ServicesCapabilitiesSection.tsx` with a scroll-linked **Sticky Stage + 5 Editorial Solution Chapters** covering **Mobile Apps**, **Desktop POS & Systems**, **Web & Landing Pages**, **Backend & Real-Time APIs**, and **AI Systems & Performance**, each paired with concrete deliverables and a live project example.

## Design Commitment (Anti-Cliché)
- **Topological Choice**: Replace the 2×2 Bento/TiltCard grid with an asymmetric **Sticky Preview Stage (5 cols) + Scroll-Tracked Narrative Chapters (7 cols)** on desktop, and a clean vertical stack on mobile (`< lg`).
- **Cliché Liquidation**: Remove `TiltCard` boxes and heavy `backdrop-blur-xl` glassmorphism around every card; use crisp `#15171E` surfaces, sharp `#E58A2B` active indicators, and bespoke device/system frame previews per solution.
- **Sticky Layout Prerequisite**: Switch `overflow-x-hidden` → `overflow-x-clip` in `AuroraBackground.tsx` and `globals.css` (`body`) so `lg:sticky` works reliably without breaking horizontal clipping.

## 5 Solution Chapters & Real Examples
1. **01 · Cross-Platform Mobile Apps** (`iOS & Android`) — Offline-first Flutter, `BLoC/Cubit`, `Drift SQLite`, OS alarms, bilingual RTL/LTR, CI/CD → **Example**: `Noorak (نُورَك)` (`/project/noorak`) & `StudySync` (`/project/studysync`).
2. **02 · Enterprise Desktop & POS Systems** (`Windows & macOS`) — Multi-window ops, offline checkout queues, high-density tables, PDF/Excel exports → **Example**: `Mot7km Desktop POS` (`/project/mot7km`) & `Student Info System` (`/project/student-info-system`).
3. **03 · Web Apps & Landing Pages** (`Next.js 16 & React`) — High-converting SaaS landing pages, SEO/GEO (`llms.txt`), bilingual portals & owner dashboards → **Example**: `Noorak Web Portal` (`noorak.vercel.app`) & `Mot7km Dashboard`.
4. **04 · Scalable Backends & Real-Time Sync** (`ASP.NET Core · NestJS · PostgreSQL · SignalR`) — Multi-tenant isolation, 4-tier RBAC, JWT/Refresh auth, live floor sync → **Example**: `Mot7km Core API` (`/project/mot7km`) & `Donation C# API` (`/project/donors-management`).
5. **05 · Applied AI Systems & 60 FPS Optimization** (`Python RAG · ChromaDB · DevTools`) — Hybrid RAG (ChromaDB ONNX + BM25 + SSE citations), Dart Isolates, cold-boot & ABI tuning → **Example**: `StudySync AI Tutor` (`/project/studysync`).

## Tasks
- [x] Task 1: Replace `overflow-x-hidden` with `overflow-x-clip` in `src/components/ui/AuroraBackground.tsx` and `src/app/globals.css` → Verify: `lg:sticky` container stays pinned while scrolling on desktop without introducing horizontal scrollbar.
- [x] Task 2: Add bilingual `services.chapters` data & translation keys (deliverables, device frame labels, real example links) in `src/i18n/locales/en.ts` and `src/i18n/locales/ar.ts` → Verify: All 5 solution pillars render clean EN and AR/RTL copy with zero missing keys.
- [x] Task 3: Build a dedicated `SolutionStagePreview.tsx` helper inside `src/features/home/sections/` rendering bespoke visual device/system frames (Phone, Desktop POS, Browser Landing, API/SignalR Topology, RAG/60 FPS Meter) for the active chapter → Verify: Switching active index smoothly transitions the stage preview with `AnimatePresence` and respects `prefers-reduced-motion`.
- [x] Task 4: Refactor `src/features/home/sections/ServicesCapabilitiesSection.tsx` to use a 5-col `lg:sticky lg:top-28` preview stage + 7-col scroll-tracked chapters (`IntersectionObserver` / Framer Motion `useInView` with `amount: 0.45`) and click-to-jump progress index (`01`–`05`) → Verify: Scrolling past each chapter updates the sticky preview, highlights the active step, and displays the real project example link.
- [x] Task 5: Ensure mobile (`< 1024px`) renders compact stacked chapters with inline example badges and `44px+` touch targets, and run `npx eslint` + `npm run build` → Verify: Zero lint errors, `npm run build` exits 0, and layout fits `360px` and `1440px` cleanly in both LTR and RTL.

## Done When
- [x] All 5 solution areas (Mobile, Desktop, Web & Landing Pages, Backend & Real-Time, AI & Performance) are scroll-linked with clear deliverables and real portfolio examples.
- [x] `npx eslint` and `npm run build` pass cleanly.
