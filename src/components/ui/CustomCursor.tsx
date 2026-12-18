"use client";

import React, { useEffect, useState } from "react";
import { m, useMotionValue, useSpring } from "framer-motion";
import { useViewport } from "@/core/responsive/useViewport";

const INTERACTIVE_SELECTOR =
  "a, button, input, textarea, select, [role='button'], [data-cursor='hover']";

export const CustomCursor = () => {
  const { pointer, isDesktop, isHydrated } = useViewport();
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const canRenderCursor = isHydrated && isDesktop && pointer === "fine";

  const rawDotX = useMotionValue(-100);
  const rawDotY = useMotionValue(-100);
  const rawRingX = useMotionValue(-100);
  const rawRingY = useMotionValue(-100);

  const dotX = useSpring(rawDotX, { stiffness: 800, damping: 35, mass: 0.1 });
  const dotY = useSpring(rawDotY, { stiffness: 800, damping: 35, mass: 0.1 });
  const ringX = useSpring(rawRingX, { stiffness: 350, damping: 25, mass: 0.2 });
  const ringY = useSpring(rawRingY, { stiffness: 350, damping: 25, mass: 0.2 });

  useEffect(() => {
    if (!canRenderCursor) return;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        setIsVisible(false);
        return;
      }

      rawDotX.set(e.clientX - 5);
      rawDotY.set(e.clientY - 5);
      rawRingX.set(e.clientX - 18);
      rawRingY.set(e.clientY - 18);
      setIsVisible((prev) => (prev ? prev : true));

      const target = e.target as Element | null;
      const hitInteractive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      setIsHovered((prev) => (prev === hitInteractive ? prev : hitInteractive));
    };

    const onPointerLeave = () => {
      setIsVisible(false);
      setIsHovered(false);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [canRenderCursor, rawDotX, rawDotY, rawRingX, rawRingY]);

  if (!canRenderCursor) return null;

  return (
    <>
      {/* Small Glowing Center Dot (MotionValue-driven, zero 60Hz React re-renders) */}
      <m.div
        aria-hidden="true"
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-[#DDA15E] pointer-events-none z-[999] shadow-sm shadow-[#DDA15E]"
        style={{ x: dotX, y: dotY }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isHovered ? 1.5 : 1,
        }}
        transition={{ duration: 0.16, ease: "easeOut" }}
      />

      {/* Outer Spring Ring (GPU transform & opacity only) */}
      <m.div
        aria-hidden="true"
        className={`fixed top-0 left-0 w-9 h-9 rounded-full border pointer-events-none z-[998] backdrop-blur-[1px] ${
          isHovered
            ? "border-[#DDA15E]/80 bg-[#DDA15E]/10"
            : "border-[#DDA15E]/35 bg-transparent"
        }`}
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isHovered ? 1.8 : 1,
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      />
    </>
  );
};
