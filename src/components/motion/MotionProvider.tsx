"use client";

import React from "react";
import { LazyMotion, MotionConfig } from "framer-motion";
import { ScrollProgressHorizon } from "./ScrollProgressHorizon";

const loadMotionFeatures = () =>
  import("framer-motion").then((mod) => mod.domMax);

/**
 * App-wide Framer Motion accessibility & scroll horizon provider.
 * Uses `LazyMotion` with deferred `domMax` bundle loading so initial paint stays lean,
 * while honoring OS-level `prefers-reduced-motion`.
 */
export const MotionProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <LazyMotion features={loadMotionFeatures}>
      <MotionConfig reducedMotion="user">
        <ScrollProgressHorizon />
        {children}
      </MotionConfig>
    </LazyMotion>
  );
};
