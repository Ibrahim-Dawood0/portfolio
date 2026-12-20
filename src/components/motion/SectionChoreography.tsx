"use client";

import React, { createContext, useContext, useRef } from "react";
import {
  m,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

/** Signature Luxury Editorial easing curve: crisp arrival, silky deceleration, zero bounce. */
export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface StaggerContextValue {
  stagger: number;
  baseDelay: number;
}

const StaggerContext = createContext<StaggerContextValue>({
  stagger: 0.055,
  baseDelay: 0.04,
});

interface EditorialRuleRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
  withRule?: boolean;
}

/**
 * Draws the architectural champagne-gold hairline (`scaleX: 0 -> 1`) alongside a
 * quiet eyebrow reveal (`// 01 ...`). Supports `immediate` for above-the-fold LCP safety.
 */
export const EditorialRuleReveal = ({
  children,
  className = "",
  delay = 0,
  immediate = false,
  withRule = true,
}: EditorialRuleRevealProps) => {
  const ruleRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ruleRef, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();
  const skipMotion = immediate || Boolean(prefersReducedMotion);
  const visible = skipMotion || isInView;

  return (
    <div
      ref={ruleRef}
      className={`inline-flex items-center gap-3 text-[11px] font-mono uppercase rtl:normal-case tracking-[0.22em] rtl:tracking-normal text-[#DDA15E] ${className}`}
    >
      {withRule && (
        <m.span
          aria-hidden="true"
          initial={skipMotion ? false : { scaleX: 0, opacity: 0.2 }}
          animate={visible ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0.2 }}
          transition={{ duration: 0.45, delay, ease: LUXURY_EASE }}
          className="w-7 h-px shrink-0 origin-left rtl:origin-right bg-gradient-to-r rtl:bg-gradient-to-l from-[#DDA15E]/75 to-transparent"
        />
      )}
      <m.span
        initial={skipMotion ? false : { opacity: 0, y: 6 }}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
        transition={{ duration: 0.42, delay: delay + 0.04, ease: LUXURY_EASE }}
        className="inline-flex items-center gap-2"
      >
        {children}
      </m.span>
    </div>
  );
};

interface EditorialHeadingRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Masked typographic curtain rise for major section headings (`// 01` .. `// 04` & Footer).
 * Use `immediate` on above-the-fold `<h1>` headings so SSR/LCP renders immediately at `opacity: 1`.
 */
export const EditorialHeadingReveal = ({
  children,
  className = "",
  delay = 0.04,
  immediate = false,
}: EditorialHeadingRevealProps) => {
  const maskRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(maskRef, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();
  const skipMotion = immediate || Boolean(prefersReducedMotion);
  const visible = skipMotion || isInView;

  return (
    <div ref={maskRef} className={`overflow-hidden pb-1 ${className}`}>
      <m.div
        initial={skipMotion ? false : { y: "55%", opacity: 0 }}
        animate={visible ? { y: "0%", opacity: 1 } : { y: "55%", opacity: 0 }}
        transition={{ duration: 0.58, delay, ease: LUXURY_EASE }}
      >
        {children}
      </m.div>
    </div>
  );
};

interface SectionDepthRevealProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Scroll-scrubbed Luxury Editorial depth entrance (`scale: 0.985 -> 1`, `y: 18 -> 0`, `opacity`).
 * Use ONLY on non-sticky sections so ancestor `transform` never interferes with `position: sticky`.
 */
export const SectionDepthReveal = ({
  children,
  className = "",
}: SectionDepthRevealProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 98%", "start 62%"],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [0.985, 1]
  );
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [18, 0]
  );
  const opacity = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [0.94, 1]
  );

  return (
    <div ref={containerRef}>
      <m.div
        style={{ scale, y, opacity }}
        className={`origin-top ${className}`}
      >
        {children}
      </m.div>
    </div>
  );
};

interface SectionStageEntranceProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Sticky-safe GPU-only section stage entrance (`y: 20 -> 0`, `scale: 0.988 -> 1`, `opacity: 0 -> 1`).
 * Safe to place inside sticky runways because it never wraps the sticky container itself.
 */
export const SectionStageEntrance = ({
  children,
  className = "",
  delay = 0.06,
}: SectionStageEntranceProps) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(stageRef, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();
  const skipMotion = Boolean(prefersReducedMotion);
  const visible = skipMotion || isInView;

  return (
    <div ref={stageRef}>
      <m.div
        initial={skipMotion ? false : { opacity: 0, y: 20, scale: 0.988 }}
        animate={
          visible
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: 20, scale: 0.988 }
        }
        transition={{ duration: 0.6, delay, ease: LUXURY_EASE }}
        className={className}
      >
        {children}
      </m.div>
    </div>
  );
};

interface EditorialStaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}

/** Provides bounded luxury stagger cadence to nested `EditorialStaggerItem` elements. */
export const EditorialStaggerGroup = ({
  children,
  className = "",
  stagger = 0.055,
  delay = 0.04,
}: EditorialStaggerGroupProps) => {
  return (
    <StaggerContext.Provider value={{ stagger, baseDelay: delay }}>
      <div className={className}>{children}</div>
    </StaggerContext.Provider>
  );
};

interface EditorialStaggerItemProps {
  children: React.ReactNode;
  className?: string;
  index?: number;
  direction?: "up" | "start";
}

/**
 * Disciplined GPU-only staggered entrance with capped max delay (`240ms`) so fast
 * scrollers never stall waiting on off-screen cadence.
 */
export const EditorialStaggerItem = ({
  children,
  className = "",
  index = 0,
  direction = "up",
}: EditorialStaggerItemProps) => {
  const itemRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(itemRef, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();
  const { stagger, baseDelay } = useContext(StaggerContext);
  const skipMotion = Boolean(prefersReducedMotion);
  const visible = skipMotion || isInView;
  const computedDelay = baseDelay + Math.min(index * stagger, 0.24);

  const hiddenState =
    direction === "start"
      ? { opacity: 0, y: 10, x: -10 }
      : { opacity: 0, y: 16, x: 0 };

  return (
    <div ref={itemRef} className={className}>
      <m.div
        initial={skipMotion ? false : hiddenState}
        animate={visible ? { opacity: 1, y: 0, x: 0 } : hiddenState}
        transition={{ duration: 0.48, delay: computedDelay, ease: LUXURY_EASE }}
      >
        {children}
      </m.div>
    </div>
  );
};

interface VisualStageRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
  showSheen?: boolean;
}

/**
 * Dedicated showcase entrance for hardware mockups, portraits, code windows, and
 * editorial CTA panels (`y: 22 -> 0`, `scale: 0.975 -> 1`, with a subtle 1px top gold sweep).
 */
export const VisualStageReveal = ({
  children,
  className = "",
  delay = 0.08,
  immediate = false,
  showSheen = true,
}: VisualStageRevealProps) => {
  const visualRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(visualRef, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();
  const skipMotion = immediate || Boolean(prefersReducedMotion);
  const visible = skipMotion || isInView;

  return (
    <div ref={visualRef} className={`relative ${className}`}>
      {showSheen && !skipMotion && (
        <m.span
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={
            visible
              ? { scaleX: [0, 1, 1], opacity: [0, 0.85, 0] }
              : { scaleX: 0, opacity: 0 }
          }
          transition={{ duration: 0.85, delay: delay + 0.08, ease: LUXURY_EASE }}
          className="pointer-events-none absolute top-0 inset-x-6 z-20 h-px origin-center bg-gradient-to-r from-transparent via-[#DDA15E]/80 to-transparent"
        />
      )}
      <m.div
        initial={skipMotion ? false : { opacity: 0, y: 22, scale: 0.975 }}
        animate={
          visible
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: 22, scale: 0.975 }
        }
        transition={{ duration: 0.62, delay, ease: LUXURY_EASE }}
      >
        {children}
      </m.div>
    </div>
  );
};

interface EditorialFadeRiseProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Gentle GPU-only rise reveal for editorial items, Footer CTA bands, and sticky-safe beats.
 * Observes a static outer container (`amount: "some"`) to guarantee bottom-of-page visibility.
 */
export const EditorialFadeRise = ({
  children,
  className = "",
  delay = 0,
}: EditorialFadeRiseProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();
  const skipMotion = Boolean(prefersReducedMotion);
  const visible = skipMotion || isInView;

  return (
    <div ref={containerRef}>
      <m.div
        initial={skipMotion ? false : { opacity: 0, y: 16 }}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.55, delay, ease: LUXURY_EASE }}
        className={className}
      >
        {children}
      </m.div>
    </div>
  );
};
