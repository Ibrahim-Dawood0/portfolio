# Alternating Sticky Solutions & Device Mockups Plan

> Goal: Redesign `#capabilities` (`ServicesCapabilitiesSection`) into an **Alternating Right ⇄ Left Editorial Scrollytelling** experience where each of the 4 Solutions pins a frameless **Sticky Header + Realistic Device/System Mockup** on one side (`Right -> Left -> Right -> Left`), while the opposite side scrolls smoothly through **3 Hairline Engineering Beats** (`01 Tech Stack` → `02 Why These Standards` → `03 Shipped Project Proof`) connected by a live `useScroll` progress spine.

---

## Visual & Scroll Architecture

- **Alternating 2-Column Rhythm (`lg:grid-cols-12`)**:
  - **Chapter `01` (`iOS · Android · Desktop` — 1 Codebase)**: Sticky Header + Overlapping Desktop & Phone Mockups on **Start (Right in AR / Left in EN)** ⇄ 3 Scrolling Beats on **End**.
  - **Chapter `02` (`Web Portals, Dashboards & Landing Pages`)**: Sticky Header + Floating Browser (`noorak-web.jpg`) & SaaS Analytics Mockup on **End (Left in AR / Right in EN)** ⇄ 3 Scrolling Beats on **Start**.
  - **Chapter `03` (`Scalable Backend APIs & Real-Time Sync`)**: Sticky Header + Multi-Branch API & SignalR Terminal Mockup on **Start** ⇄ 3 Scrolling Beats on **End**.
  - **Chapter `04` (`Applied AI Assistants & Verified Document RAG`)**: Sticky Header + Bilingual AI Chat & PDF Citation Device Mockup on **End** ⇄ 3 Scrolling Beats on **Start**.
- **Anti-Box Discipline**: Remove nested card-in-card wrappers. The sticky anchor floats directly on `#090D10` with oversized ghosted `Fraunces` numerals (`01`–`04`), and the 3 scrolling beats use architectural hairlines (`border-t border-white/10`), active scroll highlighting (`useInView`), and a continuous `useScroll` gold-petrol spine.
- **Controlled Chapter Height**: Each chapter spans `~85–95vh` on desktop so sticky pinning feels tactile without creating excessive scroll fatigue before `#projects`.

---

## Implementation Tasks

1. **Author Structured Bilingual 3-Beat Copy (`src/i18n/locales/en.ts`, `src/i18n/locales/ar.ts`)**
   - For each of the 4 solutions, define crisp `EN` and `AR` strings for:
     - **Header**: Title, subtitle badge, and 1-sentence client outcome.
     - **Beat 1 (Technologies)**: Categorized production tech stack tags & architecture layer summary.
     - **Beat 2 (Why These Standards)**: 3 sharp engineering rationale bullets explaining *why* those architectural choices protect uptime, speed, and ROI.
     - **Beat 3 (Shipped Proof)**: 1–2 real portfolio project links (`Mot7km`, `Noorak`, `StudySync`, `Donation API`) highlighting the specific architectural angle applied.

2. **Build Frameless Device & System Mockup Stage (`src/features/home/sections/SolutionStagePreview.tsx`)**
   - Compose clean, hardware-framed mockups tailored to each chapter without bulky outer card chrome:
     - `01 Apps`: Scaled composite stage pairing `NoorakDesktopMockup` + overlapping floating `NoorakPhoneMockup` bezel with a `1 Codebase → 3 OS` badge.
     - `02 Web`: Sleek macOS/Arc browser frame rendering `/assets/projectImages/noorak-web.jpg` (`noorak.vercel.app`) with an overlapping floating Conversion/CWV telemetry badge.
     - `03 Backend`: Clean dark API & SignalR Multi-Branch Sync terminal window mockup (`ASP.NET / NestJS · 4-Tier RBAC · 22ms Broadcast`).
     - `04 AI`: Floating app/tablet device mockup displaying a streamed bilingual RAG answer + highlighted `PDF Page Citation` card (`ChromaDB ONNX + BM25`).

3. **Build Alternating Sticky Chapter Component (`src/features/home/sections/SolutionEditorialChapter.tsx`)**
   - Implement a reusable single-responsibility chapter component accepting `reversed?: boolean` (`lg:order-1` / `lg:order-2` swap that mirrors naturally in `LTR` and `RTL`).
   - Left/Right **Sticky Column (`lg:col-span-6 lg:sticky lg:top-24`)**: Ghosted chapter number, live active-beat pill indicator (`01 Tech` · `02 Standards` · `03 Proof`), display headline, and `<SolutionStagePreview />`.
   - Opposite **Scrolling Narrative Column (`lg:col-span-6`)**: Vertical `useScroll` Champagne Gold beam linking the 3 hairline beats (`Tech Stack`, `Why These Standards`, `Production Examples`) with `useInView` opacity/accent focus as each beat enters center viewport.

4. **Assemble Section & Mobile/Tablet Adaptation (`src/features/home/sections/ServicesCapabilitiesSection.tsx`)**
   - Render the editorial section header (`// 01`) + quick 4-chapter anchor jump pills, followed by the 4 alternating `<SolutionEditorialChapter />` blocks separated by subtle full-width architectural hairlines.
   - On Mobile/Tablet (`< lg`), stack each chapter cleanly (Compact Header + Mockup + 3 concise beats) with comfortable touch spacing and zero horizontal overflow.

5. **Verification (`eslint` + `npm run build` + RTL/LTR Audit)**
   - Run `npx eslint` across all modified/new files in `src/features/home/sections/` and `src/i18n/locales/`.
   - Run `npm run build` (`18/18` static/SSG routes) and verify alternating sticky behavior, RTL mirroring, and mockup proportions across Mobile, `1080p`, and `2K`.
