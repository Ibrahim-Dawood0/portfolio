export type DeviceType = "mobile" | "tablet" | "desktop";

export type SizeScale = "sm" | "md" | "lg" | "xl" | "xxl";

export type OrientationType = "portrait" | "landscape";

export type PointerType = "fine" | "coarse";

/** Global viewport thresholds aligned with CSS @theme breakpoints in globals.css. */
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  xxl: 1536,
} as const;

/** Viewport height thresholds for gating tall sticky scroll runways. */
export const HEIGHT_BREAKPOINTS = {
  compact: 540,
  short: 620,
} as const;

/** Per-device internal sub-scale thresholds (SM / MD / LG / XL / XXL inside each device). */
export const DEVICE_SUB_SCALES: Record<
  DeviceType,
  Record<SizeScale, { min: number; max: number }>
> = {
  mobile: {
    sm: { min: 0, max: 359 },
    md: { min: 360, max: 399 },
    lg: { min: 400, max: 479 },
    xl: { min: 480, max: 639 },
    xxl: { min: 640, max: 767 },
  },
  tablet: {
    sm: { min: 768, max: 819 },
    md: { min: 820, max: 899 },
    lg: { min: 900, max: 1023 },
    xl: { min: 1024, max: 1179 },
    xxl: { min: 1180, max: 1365 },
  },
  desktop: {
    sm: { min: 1024, max: 1199 },
    md: { min: 1200, max: 1279 },
    lg: { min: 1280, max: 1439 },
    xl: { min: 1440, max: 1599 },
    xxl: { min: 1600, max: Infinity },
  },
};

export interface ViewportSnapshot {
  width: number;
  height: number;
  device: DeviceType;
  /** Global breakpoint tier: sm (<768), md (768-1023), lg (1024-1279), xl (1280-1535), xxl (>=1536). */
  tier: SizeScale;
  /** Granular SM..XXL scale within the active device type (mobile, tablet, or desktop). */
  deviceScale: SizeScale;
  orientation: OrientationType;
  pointer: PointerType;
  hasTouch: boolean;
  isCompactPhone: boolean;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isShortViewport: boolean;
  isCompactHeight: boolean;
  canUseStickyRunway: boolean;
  isHydrated: boolean;
}

/** Deterministic SSR fallback preventing hydration mismatches during SSG pre-rendering. */
export const DEFAULT_VIEWPORT_SNAPSHOT: ViewportSnapshot = {
  width: 1280,
  height: 800,
  device: "desktop",
  tier: "xl",
  deviceScale: "lg",
  orientation: "landscape",
  pointer: "fine",
  hasTouch: false,
  isCompactPhone: false,
  isMobile: false,
  isTablet: false,
  isDesktop: true,
  isShortViewport: false,
  isCompactHeight: false,
  canUseStickyRunway: false,
  isHydrated: false,
};

/** Resolves global tier aligned with CSS @theme breakpoints. */
export function resolveGlobalTier(width: number): SizeScale {
  if (width >= BREAKPOINTS.xxl) return "xxl";
  if (width >= BREAKPOINTS.xl) return "xl";
  if (width >= BREAKPOINTS.lg) return "lg";
  if (width >= BREAKPOINTS.md) return "md";
  return "sm";
}

/** Resolves device form factor considering both width and touch pointer ergonomics. */
export function resolveDeviceType(width: number, isCoarsePointer: boolean): DeviceType {
  if (width < BREAKPOINTS.md) return "mobile";
  if (width < BREAKPOINTS.lg) return "tablet";
  if (isCoarsePointer && width <= 1365) return "tablet";
  return "desktop";
}

/** Resolves SM..XXL sub-scale inside the active device category. */
export function resolveDeviceSubScale(device: DeviceType, width: number): SizeScale {
  const ranges = DEVICE_SUB_SCALES[device];
  const order: SizeScale[] = ["xxl", "xl", "lg", "md", "sm"];
  for (const scale of order) {
    if (width >= ranges[scale].min) {
      return scale;
    }
  }
  return "sm";
}

/** Computes a complete ViewportSnapshot from raw browser metrics. */
export function computeViewportSnapshot(
  width: number,
  height: number,
  isCoarsePointer: boolean,
  hasTouch: boolean,
  isHydrated: boolean
): ViewportSnapshot {
  const device = resolveDeviceType(width, isCoarsePointer);
  const tier = resolveGlobalTier(width);
  const deviceScale = resolveDeviceSubScale(device, width);
  const orientation: OrientationType = height >= width ? "portrait" : "landscape";
  const isShortViewport = height < HEIGHT_BREAKPOINTS.short;
  const isCompactHeight = height < HEIGHT_BREAKPOINTS.compact;
  const canUseStickyRunway = isHydrated && device === "desktop" && !isCompactHeight;

  return {
    width,
    height,
    device,
    tier,
    deviceScale,
    orientation,
    pointer: isCoarsePointer ? "coarse" : "fine",
    hasTouch,
    isCompactPhone: width < 480,
    isMobile: device === "mobile",
    isTablet: device === "tablet",
    isDesktop: device === "desktop",
    isShortViewport,
    isCompactHeight,
    canUseStickyRunway,
    isHydrated,
  };
}

export type ResponsiveScaleMap<T> = Partial<Record<SizeScale, T>> & { base: T };
export type ResponsiveDeviceMap<T> = Partial<Record<DeviceType, T>> & { fallback: T };

/** Selects a value based on active SM..XXL tier (with graceful downward cascade). */
export function pickByScale<T>(scale: SizeScale, map: ResponsiveScaleMap<T>): T {
  const cascade: Record<SizeScale, SizeScale[]> = {
    xxl: ["xxl", "xl", "lg", "md", "sm"],
    xl: ["xl", "lg", "md", "sm"],
    lg: ["lg", "md", "sm"],
    md: ["md", "sm"],
    sm: ["sm"],
  };

  for (const key of cascade[scale]) {
    if (map[key] !== undefined) return map[key] as T;
  }
  return map.base;
}

/** Selects a value based on active device category (mobile / tablet / desktop). */
export function pickByDevice<T>(device: DeviceType, map: ResponsiveDeviceMap<T>): T {
  return map[device] ?? map.fallback;
}
