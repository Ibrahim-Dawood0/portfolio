"use client";

import React from "react";
import { motion } from "framer-motion";
import { LUXURY_EASE } from "@/components/motion/SectionChoreography";

/**
 * Sticky-safe Luxury Editorial App Router page transition (`320ms`).
 * Uses pure opacity on the route container (zero ancestor CSS `transform` so `position: sticky`
 * remains 100% intact across all pages) paired with a crisp top Champagne Gold arrival sweep.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0.9 }}
        animate={{ scaleX: [0, 1, 1], opacity: [0.9, 1, 0] }}
        transition={{ duration: 0.55, times: [0, 0.55, 1], ease: LUXURY_EASE }}
        className="pointer-events-none fixed top-0 inset-x-0 z-[60] h-[2px] origin-left rtl:origin-right bg-gradient-to-r from-[#2A6F7D] via-[#DDA15E] to-[#E9B97E]"
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.32, ease: LUXURY_EASE }}
      >
        {children}
      </motion.div>
    </>
  );
}
