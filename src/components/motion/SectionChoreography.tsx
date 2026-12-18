"use client";

import React, { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

/** Signature Luxury Editorial easing curve: crisp arrival, silky deceleration, zero bounce. */
export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface EditorialHeadingRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Masked typographic curtain rise for major section headings (`// 01` .. `// 04` & Footer).
 * Observes the static, un-transformed outer mask container (`amount: "some"`) so headings
 * near the bottom edge of the document (like Footer) always trigger reliably.
 */
export const EditorialHeadingReveal = ({
  children,
  className = "",
  delay = 0.04,
}: EditorialHeadingRevealProps) => {
  const maskRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(maskRef, { once: true, amount: "some" });

  return (
    <div ref={maskRef} className={`overflow-hidden pb-1 ${className}`}>
      <motion.div
        initial={{ y: "65%", opacity: 0 }}
        animate={isInView ? { y: "0%", opacity: 1 } : { y: "65%", opacity: 0 }}
        transition={{ duration: 0.6, delay, ease: LUXURY_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
};

interface SectionDepthRevealProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Scroll-scrubbed Luxury Editorial depth entrance (`scale: 0.98 -> 1`, `y: 20 -> 0`, `opacity`).
 * Use ONLY on non-sticky sections (`FeaturedProjects`, `Testimonials`) so
 * ancestor `transform` never interferes with `position: sticky`.
 */
export const SectionDepthReveal = ({
  children,
  className = "",
}: SectionDepthRevealProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 98%", "start 62%"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.985, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [16, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.94, 1]);

  return (
    <motion.div
      ref={containerRef}
      style={{ scale, y, opacity }}
      className={`origin-top ${className}`}
    >
      {children}
    </motion.div>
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

  return (
    <div ref={containerRef}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.55, delay, ease: LUXURY_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
};
