"use client";

import { useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";
import {
  computeViewportSnapshot,
  DEFAULT_VIEWPORT_SNAPSHOT,
  DeviceType,
  pickByDevice,
  pickByScale,
  ResponsiveDeviceMap,
  ResponsiveScaleMap,
  SizeScale,
  ViewportSnapshot,
} from "./breakpoints";

const BOUNDARY_WIDTHS = [
  360, 400, 480, 640, 768, 820, 900, 1024, 1180, 1200, 1280, 1440, 1536, 1600,
] as const;

let cachedSnapshot: ViewportSnapshot = DEFAULT_VIEWPORT_SNAPSHOT;
const listeners = new Set<() => void>();
let cleanupMediaListeners: (() => void) | null = null;

function readBrowserSnapshot(): ViewportSnapshot {
  if (typeof window === "undefined") {
    return DEFAULT_VIEWPORT_SNAPSHOT;
  }

  const width = window.innerWidth;
  const height = window.innerHeight;
  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const hasTouch =
    isCoarsePointer ||
    "ontouchstart" in window ||
    (typeof navigator !== "undefined" && navigator.maxTouchPoints > 0);

  return computeViewportSnapshot(width, height, isCoarsePointer, hasTouch, true);
}

function snapshotsEqual(a: ViewportSnapshot, b: ViewportSnapshot): boolean {
  return (
    a.device === b.device &&
    a.tier === b.tier &&
    a.deviceScale === b.deviceScale &&
    a.orientation === b.orientation &&
    a.pointer === b.pointer &&
    a.hasTouch === b.hasTouch &&
    a.isCompactPhone === b.isCompactPhone &&
    a.isShortViewport === b.isShortViewport &&
    a.isCompactHeight === b.isCompactHeight &&
    a.canUseStickyRunway === b.canUseStickyRunway &&
    a.isHydrated === b.isHydrated
  );
}

function notifyIfThresholdCrossed() {
  const next = readBrowserSnapshot();
  if (!snapshotsEqual(cachedSnapshot, next)) {
    cachedSnapshot = next;
    listeners.forEach((cb) => cb());
  }
}

function ensureStoreAttached() {
  if (typeof window === "undefined" || cleanupMediaListeners) return;

  // Prime cache immediately once on client without firing redundant re-renders
  cachedSnapshot = readBrowserSnapshot();

  const mqls: MediaQueryList[] = [
    ...BOUNDARY_WIDTHS.map((px) => window.matchMedia(`(min-width: ${px}px)`)),
    window.matchMedia("(max-height: 759px)"),
    window.matchMedia("(max-height: 679px)"),
    window.matchMedia("(pointer: coarse)"),
    window.matchMedia("(orientation: portrait)"),
  ];

  mqls.forEach((mql) => mql.addEventListener("change", notifyIfThresholdCrossed));
  window.addEventListener("orientationchange", notifyIfThresholdCrossed, { passive: true });

  cleanupMediaListeners = () => {
    mqls.forEach((mql) => mql.removeEventListener("change", notifyIfThresholdCrossed));
    window.removeEventListener("orientationchange", notifyIfThresholdCrossed);
    cleanupMediaListeners = null;
  };
}

function subscribe(callback: () => void): () => void {
  ensureStoreAttached();
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
    if (listeners.size === 0 && cleanupMediaListeners) {
      cleanupMediaListeners();
    }
  };
}

function getClientSnapshot(): ViewportSnapshot {
  ensureStoreAttached();
  return cachedSnapshot;
}

function getServerSnapshot(): ViewportSnapshot {
  return DEFAULT_VIEWPORT_SNAPSHOT;
}

/**
 * Hydration-safe adaptive viewport hook backed by matchMedia boundary listeners.
 * Zero per-pixel resize re-renders; updates only when crossing SM..XXL or device boundaries.
 */
export function useViewport(): ViewportSnapshot {
  return useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
}

/** Returns the active DeviceType ("mobile" | "tablet" | "desktop"). */
export function useDeviceType(): DeviceType {
  return useViewport().device;
}

/** Returns active tier and scale helpers cleanly. */
export function useBreakpointTier() {
  const { tier, deviceScale, device, isMobile, isTablet, isDesktop, isCompactPhone } =
    useViewport();
  return { tier, deviceScale, device, isMobile, isTablet, isDesktop, isCompactPhone };
}

/** Resolves responsive values for either SM..XXL tiers or Device categories. */
export function useResponsiveScaleValue<T>(
  map: ResponsiveScaleMap<T>,
  mode: "global" | "device" = "global"
): T {
  const { tier, deviceScale } = useViewport();
  return pickByScale(mode === "device" ? deviceScale : tier, map);
}

export function useAdaptiveDeviceValue<T>(map: ResponsiveDeviceMap<T>): T {
  const { device } = useViewport();
  return pickByDevice(device, map);
}

/**
 * Single source of truth for enabling tall sticky scroll runways.
 * Disabled on mobile, coarse-pointer tablets, short-height laptops (<760px),
 * SSR pre-hydration, and users requesting reduced motion.
 */
export function useStickyRunwayEnabled(): boolean {
  const { canUseStickyRunway } = useViewport();
  const prefersReducedMotion = useReducedMotion();
  return canUseStickyRunway && !prefersReducedMotion;
}

export type { SizeScale, DeviceType, ViewportSnapshot };
