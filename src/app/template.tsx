"use client";

import React from "react";
import { m } from "framer-motion";
import { LUXURY_EASE } from "@/components/motion/SectionChoreography";

/**
 * Sticky-safe Luxury Editorial App Router arrival indicator.
 * Renders `{children}` at `opacity: 1` immediately for zero SSR/LCP render delay
 * and keeps zero ancestor CSS `transform` so `position: sticky` works everywhere.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <m.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0.9 }}
        animate={{ scaleX: [0, 1, 1], opacity: [0.9, 1, 0] }}
        transition={{ duration: 0.55, times: [0, 0.55, 1], ease: LUXURY_EASE }}
        className="pointer-events-none fixed top-0 inset-x-0 z-[60] h-[2px] origin-left rtl:origin-right bg-gradient-to-r from-[#2A6F7D] via-[#DDA15E] to-[#E9B97E]"
      />

      {children}
    </>
  );
}
