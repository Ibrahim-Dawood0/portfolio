# Portfolio Restructure (5-Page Client-First Architecture)

## Goal
Consolidate the portfolio from 8 routes into 5 focused, non-redundant pages (`Home`, `Work`, `About`, `Blog`, `Contact`) prioritized for Freelance/Agency clients first and Tech Leads/Recruiters second.

## SEO & Cleanup Decision
- **Keep `/blog` (renamed from `/insights`)**: High SEO value via long-form articles with `generateMetadata` + Tech Lead authority.
- **Remove `/playground`, `/changelog`, `/stack`, `/recognition`**: `/playground` is `"use client"` with no SEO metadata or client-search intent; `/stack` and `/recognition` are absorbed into `Home` and `About` to eliminate duplication.

## Page & Section Map
- **`/` (`Home`)**: `#hero` → `#impact` → `#capabilities` → `#projects` (top 3) → `#engineering` (merged Architecture + Performance tabs) → `#testimonials` → `Footer` (`#contact`)
- **`/work` + `/project/[id]`**: `#projects` (all 6 filterable) → `#process` (`ProcessWorkflowSection`) → `Footer` (`#contact`)
- **`/about`**: `#about` → `#experience` → `#stack` (merged `SkillsSection` + `ToolsSetupSection`) → `#credentials` (`CertificatesSection`) → `Footer` (`#contact`)
- **`/blog` + `/blog/[slug]`**: `#featured` → `#articles` (search + category filter) → `Footer` (`#contact`) (+ permanent redirect from `/insights`)
- **`/contact`**: `#contact-form` (client scope/service inquiry form + direct channels) → `#faq` (engagement FAQ) → slim `Footer` (without duplicate contact card)

## Tasks
- [x] Task 1: Check `node_modules/next/dist/docs/` conventions, rename `src/app/insights` to `src/app/blog`, and add `/insights` → `/blog` redirects in `next.config.ts` → Verify: `/blog` and `/blog/clean-architecture-flutter` return 200; `/insights` redirects to `/blog`.
- [x] Task 2: Remove unused routes (`src/app/recognition`, `src/app/stack`, `src/app/changelog`, `src/app/playground`) → Verify: Only the 5 target page routes (+ dynamic `[id]` and `[slug]`) exist under `src/app/`.
- [x] Task 3: Merge `ArchitectureVisualizerSection` and `PerformanceMatrixSection` into `src/features/home/sections/EngineeringEdgeSection.tsx` with 2 interactive tabs (`Clean Architecture` / `60 FPS Performance`) → Verify: Both tabs switch cleanly on mobile and desktop with working code copy.
- [x] Task 4: Update `src/app/page.tsx` to render the 6 focused Home sections (`Hero`, `ImpactMetrics`, `ServicesCapabilities`, `FeaturedProjects`, `EngineeringEdge`, `Testimonials`) + `Footer` → Verify: Home renders 6 sections + `Footer` with no `About` or `ToolsSetup` duplication.
- [x] Task 5: Update `src/app/work/page.tsx` and `src/app/about/page.tsx` (remove duplicate `ContactSection`, merge `ToolsSetupSection` + `CertificatesSection` into `/about` cleanly) → Verify: Single `#contact` ID per page (on `Footer`) and `/about` displays `#about`, `#experience`, `#stack`, `#credentials`.
- [x] Task 6: Create `src/app/contact/page.tsx` with client project-inquiry form (project type, timeline, working submit/mailto fallback), direct channels, and engagement FAQ; support `hideContactCard` prop in `Footer.tsx` → Verify: `/contact` renders form + FAQ without duplicating the footer contact card.
- [x] Task 7: Simplify `Navbar.tsx` to 5 flat links (`Home`, `Work`, `About`, `Blog`, `Contact`, removing `More ▾`), align `RightSectionNav.tsx` section IDs for all 5 routes, and update `en.ts` / `ar.ts` keys → Verify: Nav shows 5 links on desktop/mobile and every `RightSectionNav` item scrolls to a matching ID.
- [x] Task 8: Run `npm run build` and audit accessibility/RTL/responsive layout across all 5 routes → Verify: `npm run build` exits 0 with zero TypeScript or static-generation errors.

## Done When
- [x] Exactly 5 top-level pages (`Home`, `Work`, `About`, `Blog`, `Contact`) are live with zero duplicate sections or duplicate `#contact` IDs.
- [x] `npm run build` passes cleanly in SSG/production build mode.
