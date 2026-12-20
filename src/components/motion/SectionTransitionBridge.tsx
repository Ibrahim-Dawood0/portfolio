"use client";

import React, { useRef } from "react";
import { m, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * Luxury Editorial architectural horizon divider placed between major sections.
 * Scrubs a center-out 1px Champagne Gold / Petrol Teal beam (`scaleX`) alongside
 * a softly rotating geometric diamond emblem as the viewport crosses the boundary.
 */
export const SectionTransitionBridge = () => {
  const bridgeRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: bridgeRef,
    offset: ["start 92%", "end 25%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  // Peaks gracefully near center-screen, then settles cleanly
  const lineScaleX = useTransform(smoothProgress, [0, 0.45, 1], [0.06, 1, 0.72]);
  const lineOpacity = useTransform(smoothProgress, [0, 0.4, 1], [0.2, 0.95, 0.45]);
  const diamondRotate = useTransform(smoothProgress, [0, 1], [45, 90]);
  const diamondScale = useTransform(smoothProgress, [0, 0.45, 1], [0.65, 1, 0.8]);
  const diamondOpacity = useTransform(smoothProgress, [0, 0.35, 1], [0.25, 1, 0.55]);
  const washOpacity = useTransform(smoothProgress, [0, 0.5, 1], [0, 0.38, 0.08]);

  return (
    <div
      ref={bridgeRef}
      aria-hidden="true"
      className="relative w-full my-2 sm:my-3 h-9 sm:h-10 flex items-center justify-center overflow-hidden pointer-events-none select-none"
    >
      {prefersReducedMotion ? (
        <>
          <div className="w-full max-w-[92%] h-px opacity-55 bg-gradient-to-r from-transparent via-[#DDA15E]/80 to-transparent" />
          <div className="absolute flex items-center justify-center w-3 h-3 rotate-45 border border-[#DDA15E]/70 bg-[#090D10]">
            <span className="w-1 h-1 bg-[#DDA15E]" />
          </div>
        </>
      ) : (
        <>
          {/* Subtle Petrol-Gold Threshold Atmospheric Wash */}
          <m.div
            style={{ opacity: washOpacity }}
            className="absolute inset-0"
            initial={false}
          >
            <div
              className="h-full w-full"
              style={{
                background:
                  "radial-gradient(ellipse 48% 100% at 50% 50%, rgba(221,161,94,0.16) 0%, rgba(42,111,125,0.09) 55%, transparent 82%)",
              }}
            />
          </m.div>

          {/* Center-Out 1px Architectural Horizon Hairline */}
          <m.div
            style={{ scaleX: lineScaleX, opacity: lineOpacity }}
            className="w-full max-w-[92%] h-px bg-gradient-to-r from-transparent via-[#DDA15E]/80 to-transparent"
          />

          {/* Precision Geometric Diamond Emblem */}
          <m.div
            style={{
              rotate: diamondRotate,
              scale: diamondScale,
              opacity: diamondOpacity,
            }}
            className="absolute flex items-center justify-center w-3 h-3 border border-[#DDA15E]/85 bg-[#090D10]"
          >
            <span className="w-1 h-1 bg-[#DDA15E]" />
          </m.div>
        </>
      )}
    </div>
  );
};
