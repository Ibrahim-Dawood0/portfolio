"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Global top 2px architectural scroll reading horizon (`#2A6F7D -> #DDA15E -> #E9B97E`).
 * GPU-composited (`scaleX` only), automatically mirrored for RTL Arabic via `rtl:origin-right`.
 */
export const ScrollProgressHorizon = () => {
  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 inset-x-0 z-50 h-[2px] bg-white/[0.04]"
    >
      <motion.div
        style={{ scaleX: smoothScaleX }}
        className="h-full w-full origin-left rtl:origin-right bg-gradient-to-r from-[#2A6F7D] via-[#DDA15E] to-[#E9B97E] shadow-[0_0_10px_rgba(221,161,94,0.45)]"
      />
    </div>
  );
};
