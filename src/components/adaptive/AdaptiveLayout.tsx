"use client";

import React from "react";
import { DeviceType, SizeScale } from "@/core/responsive/breakpoints";
import { useResponsiveContext } from "@/context/ResponsiveContext";

interface AdaptiveSlotProps {
  mobile?: React.ReactNode;
  tablet?: React.ReactNode;
  desktop?: React.ReactNode;
  /** Optional fallback when no matching slot is provided; defaults to closest larger slot. */
  fallback?: React.ReactNode;
  /** When true, waits for client hydration before swapping structural DOM trees (prevents SSR mismatch). */
  clientOnly?: boolean;
}

/**
 * Renders structural layout variants tailored to Mobile, Tablet, or Desktop devices.
 * Hydration-safe by default when `clientOnly` is enabled.
 */
export const AdaptiveSlot = ({
  mobile,
  tablet,
  desktop,
  fallback = null,
  clientOnly = true,
}: AdaptiveSlotProps) => {
  const { device, isHydrated } = useResponsiveContext();

  if (clientOnly && !isHydrated) {
    return <>{fallback}</>;
  }

  if (device === "mobile") {
    return <>{mobile ?? tablet ?? desktop ?? fallback}</>;
  }
  if (device === "tablet") {
    return <>{tablet ?? desktop ?? mobile ?? fallback}</>;
  }
  return <>{desktop ?? tablet ?? mobile ?? fallback}</>;
};

interface BreakpointOnlyProps {
  tiers: SizeScale[];
  mode?: "global" | "device";
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

/** Conditionally renders children only on specified SM..XXL breakpoint tiers. */
export const BreakpointOnly = ({
  tiers,
  mode = "global",
  children,
  fallback = null,
}: BreakpointOnlyProps) => {
  const { tier, deviceScale, isHydrated } = useResponsiveContext();
  if (!isHydrated) return <>{fallback}</>;
  const active = mode === "device" ? deviceScale : tier;
  return tiers.includes(active) ? <>{children}</> : <>{fallback}</>;
};

interface DeviceOnlyProps {
  devices: DeviceType[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

/** Conditionally renders children only for matching DeviceType ("mobile" | "tablet" | "desktop"). */
export const DeviceOnly = ({
  devices,
  children,
  fallback = null,
}: DeviceOnlyProps) => {
  const { device, isHydrated } = useResponsiveContext();
  if (!isHydrated) return <>{fallback}</>;
  return devices.includes(device) ? <>{children}</> : <>{fallback}</>;
};

interface ResponsiveShellProps {
  id?: string;
  as?: "section" | "div" | "article" | "main";
  className?: string;
  spacing?: boolean;
  children: React.ReactNode;
}

/**
 * Standard adaptive page container backed by CSS `.shell-container` (SM..XXL fluid widths up to 1440px).
 */
export const ResponsiveShell = ({
  id,
  as: Component = "section",
  className = "",
  spacing = true,
  children,
}: ResponsiveShellProps) => {
  return (
    <Component
      id={id}
      className={`shell-container ${spacing ? "section-spacing" : ""} ${className}`.trim()}
    >
      {children}
    </Component>
  );
};

/** Optional development-only HUD badge showing live device class & SM..XXL sub-scale. */
export const ResponsiveInspector = () => {
  const { device, tier, deviceScale, width, height, orientation, isHydrated } =
    useResponsiveContext();

  if (process.env.NODE_ENV !== "development" || !isHydrated) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="fixed bottom-4 end-4 z-[90] px-3 py-1.5 rounded-full bg-[#10171D]/95 border border-[#DDA15E]/40 text-[11px] font-mono text-gray-200 shadow-lg backdrop-blur-md pointer-events-none select-none flex items-center gap-2"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#DDA15E]" />
      <span className="uppercase font-bold text-[#DDA15E]">{device}</span>
      <span className="text-white/25">|</span>
      <span className="uppercase">
        Tier: {tier} · Scale: {deviceScale}
      </span>
      <span className="text-white/25 hidden sm:inline">|</span>
      <span className="text-gray-400 hidden sm:inline">
        {width}×{height} ({orientation})
      </span>
    </div>
  );
};
