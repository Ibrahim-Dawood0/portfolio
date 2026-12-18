"use client";

import React, { useEffect, useState } from "react";
import { m, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useViewport } from "@/core/responsive/useViewport";
import { useTranslation } from "@/context/LanguageContext";

const INTERACTIVE_SELECTOR =
  "a, button, [role='button'], [role='tab'], [data-cursor='hover']";
const TEXT_INPUT_SELECTOR =
  "input, textarea, select, [contenteditable='true'], [data-cursor='text']";

/**
 * Architectural Studio Reticle Cursor (Desktop fine-pointer only):
 * - Instant precision Champagne Gold diamond center point (`6px` rotated 45deg).
 * - Trailing hairline reticle with 4 cardinal ticks that rotates/locks onto interactive targets.
 * - Contextual micro-pill for case studies, articles, and external links.
 * - Pure GPU transforms & opacity layers (zero non-composited color/border transitions).
 */
export const CustomCursor = () => {
  const { pointer, isDesktop, isHydrated } = useViewport();
  const { locale } = useTranslation();
  const prefersReducedMotion = useReducedMotion();
  const isAr = locale === "ar";

  const [isVisible, setIsVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState<"default" | "interactive" | "text">("default");
  const [isPressed, setIsPressed] = useState(false);
  const [hoverTag, setHoverTag] = useState<string | null>(null);

  const canRenderCursor =
    isHydrated && isDesktop && pointer === "fine" && !prefersReducedMotion;

  const rawCoreX = useMotionValue(-100);
  const rawCoreY = useMotionValue(-100);
  const rawReticleX = useMotionValue(-100);
  const rawReticleY = useMotionValue(-100);

  const coreX = useSpring(rawCoreX, { stiffness: 980, damping: 42, mass: 0.08 });
  const coreY = useSpring(rawCoreY, { stiffness: 980, damping: 42, mass: 0.08 });
  const reticleX = useSpring(rawReticleX, { stiffness: 420, damping: 28, mass: 0.18 });
  const reticleY = useSpring(rawReticleY, { stiffness: 420, damping: 28, mass: 0.18 });

  useEffect(() => {
    if (!canRenderCursor) return;

    const resolveCursorContext = (target: Element | null) => {
      if (target?.closest(TEXT_INPUT_SELECTOR)) {
        setCursorMode((prev) => (prev === "text" ? prev : "text"));
        setHoverTag((prev) => (prev === null ? prev : null));
        return;
      }

      const interactiveEl = target?.closest(INTERACTIVE_SELECTOR) as HTMLElement | null;
      if (!interactiveEl) {
        setCursorMode((prev) => (prev === "default" ? prev : "default"));
        setHoverTag((prev) => (prev === null ? prev : null));
        return;
      }

      setCursorMode((prev) => (prev === "interactive" ? prev : "interactive"));

      const explicitLabel = interactiveEl.getAttribute("data-cursor-label");
      if (explicitLabel) {
        setHoverTag((prev) => (prev === explicitLabel ? prev : explicitLabel));
        return;
      }

      const anchor = interactiveEl.tagName === "A" ? (interactiveEl as HTMLAnchorElement) : null;
      const hrefAttr = anchor?.getAttribute("href") ?? "";
      let nextTag: string | null = null;
      if (hrefAttr.startsWith("/project/")) {
        nextTag = isAr ? "دراسة الحالة" : "CASE";
      } else if (hrefAttr.startsWith("/blog/")) {
        nextTag = isAr ? "قراءة" : "READ";
      } else if (anchor?.getAttribute("target") === "_blank") {
        nextTag = isAr ? "فتح" : "OPEN";
      }
      setHoverTag((prev) => (prev === nextTag ? prev : nextTag));
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        setIsVisible(false);
        return;
      }

      rawCoreX.set(e.clientX - 4);
      rawCoreY.set(e.clientY - 4);
      rawReticleX.set(e.clientX - 15);
      rawReticleY.set(e.clientY - 15);
      setIsVisible((prev) => (prev ? prev : true));
      resolveCursorContext(e.target as Element | null);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        setIsPressed(true);
      }
    };

    const onPointerUp = () => {
      setIsPressed(false);
    };

    const onPointerLeave = () => {
      setIsVisible(false);
      setCursorMode("default");
      setIsPressed(false);
      setHoverTag(null);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("blur", onPointerLeave);
    document.addEventListener("pointerleave", onPointerLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("blur", onPointerLeave);
      document.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [canRenderCursor, isAr, rawCoreX, rawCoreY, rawReticleX, rawReticleY]);

  if (!canRenderCursor) return null;

  const isHovered = cursorMode === "interactive";
  const isTextField = cursorMode === "text";

  return (
    <>
      {/* Precision Architectural Diamond Center Point (8px rotated 45deg) */}
      <m.div
        aria-hidden="true"
        className="fixed top-0 left-0 w-2 h-2 pointer-events-none z-[999]"
        style={{ x: coreX, y: coreY }}
        animate={{
          opacity: isVisible && !isTextField ? 1 : 0,
          scale: isPressed ? 1.4 : isHovered ? 0.85 : 1,
          rotate: 45,
        }}
        transition={{ duration: 0.14, ease: "easeOut" }}
      >
        <span className="block w-full h-full bg-[#DDA15E] shadow-[0_0_10px_rgba(221,161,94,0.8)]" />
      </m.div>

      {/* Outer Trailing Studio Reticle + Dual-Layer Hover Frame + Contextual Tag */}
      <m.div
        aria-hidden="true"
        className="fixed top-0 left-0 w-[30px] h-[30px] pointer-events-none z-[998]"
        style={{ x: reticleX, y: reticleY }}
        animate={{
          opacity: isVisible && !isTextField ? 1 : 0,
        }}
        transition={{ duration: 0.16, ease: "easeOut" }}
      >
        {/* Resting Hairline Ring & Cardinal Crosshair Ticks */}
        <m.div
          className="absolute inset-0"
          animate={{
            scale: isPressed ? 0.78 : isHovered ? 1.28 : 1,
            rotate: isHovered ? 45 : 0,
          }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Resting subtle ring */}
          <m.div
            animate={{ opacity: isHovered ? 0 : 1 }}
            transition={{ duration: 0.16 }}
            className="absolute inset-0 rounded-full border border-white/[0.16]"
          />

          {/* Active Gold/Petrol lock ring (opacity toggle avoids non-composited borderColor animation) */}
          <m.div
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.16 }}
            className="absolute inset-0 rounded-full border border-[#DDA15E]/80 bg-[#2A6F7D]/[0.08]"
          />

          {/* 4 Cardinal Architectural Hairline Ticks */}
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-px h-1.5 bg-[#DDA15E]/75" />
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-px h-1.5 bg-[#DDA15E]/75" />
          <span className="absolute top-1/2 -left-1 -translate-y-1/2 h-px w-1.5 bg-[#DDA15E]/75" />
          <span className="absolute top-1/2 -right-1 -translate-y-1/2 h-px w-1.5 bg-[#DDA15E]/75" />
        </m.div>

        {/* Contextual Action Micro-Pill for Case Studies, Articles, & External Links */}
        <m.div
          animate={{
            opacity: hoverTag && !isTextField ? 1 : 0,
            y: hoverTag ? 0 : -4,
            scale: hoverTag ? 1 : 0.9,
          }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-[34px] left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-full bg-[#090D10]/95 border border-[#DDA15E]/50 text-[#E9B97E] font-mono text-[9px] font-bold tracking-[0.14em] rtl:tracking-normal shadow-lg"
        >
          {hoverTag}
        </m.div>
      </m.div>
    </>
  );
};
