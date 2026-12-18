# Workspace Customization & Engineering Guidelines

This document specifies the design guidelines, architectural rules, and UI/UX standards for Ibrahim Nasser's Next.js portfolio repository.

## Design System & Aesthetics
- **Style Reference**: Inspired by `https://www.surendarselvaraj.com/`.
- **Primary Canvas Background**: Deep Obsidian Petrol `#090D10`.
- **Card Surfaces**: Deep Petrol Slate `#10171D` (Hover: `#152129`) with subtle glassmorphism borders (`border border-white/10`).
- **Primary Accent Color**: Champagne Gold `#DDA15E` (Hover: `#E9B97E`).
- **Secondary Accent Color**: Deep Petrol Teal `#2A6F7D` (Supporting glows, borders, and suit-harmonized studio surfaces).
- **Typography System**:
  - Display Headings: `Fraunces` (English Serif Display) & `Reem Kufi` (Arabic Kufic Display).
  - Body Text: `Plus Jakarta Sans` (English) & `Readex Pro` (Arabic).
  - Code & Eyebrows: `JetBrains Mono` (Monospace font).
- **Background Effects**: Noise grain texture (`.grain-overlay`), top-right champagne gold (`#DDA15E`) + bottom-left petrol teal (`#2A6F7D`) radial glows (`blur(120px)`), and micro dust specks.

## Navigation & Floating Controls
- **Dynamic Right Section Navigation (`RightSectionNav.tsx`)**:
  - Floating section indicator rendered on the right side of all pages.
  - Displays uppercase labels with horizontal dash lines (e.g. `WORK ―――`, `ABOUT ―――`).
  - Dynamically adapts section shortcuts based on the current page route (`/`, `/work`, `/about`, `/blog`, `/contact`).

## Mobile & Cross-Platform Architecture Standards
- **Clean Architecture Principles**: Layer separation between Presentation (BLoC/Cubit), Domain (Entities/Use Cases), and Data (Dio API & Hive Local Caching).
- **SOLID Design Principles**: Single responsibility, open/closed, dependency inversion across all project modules.
- **Zero Static Build Errors**: Every page route must compile cleanly in pre-rendered SSG mode (`npm run build`).
