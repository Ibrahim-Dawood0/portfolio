"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { ScrollProgressHorizon } from "./ScrollProgressHorizon";

/**
 * App-wide Framer Motion accessibility & scroll horizon provider.
 * Honors OS-level `prefers-reduced-motion` across every spring and scroll animation.
 */
export const MotionProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgressHorizon />
      {children}
    </MotionConfig>
  );
};
