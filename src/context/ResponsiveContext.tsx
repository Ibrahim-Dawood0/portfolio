"use client";

import React, { createContext, useContext, useEffect } from "react";
import {
  DEFAULT_VIEWPORT_SNAPSHOT,
  ViewportSnapshot,
} from "@/core/responsive/breakpoints";
import { useViewport } from "@/core/responsive/useViewport";

const ResponsiveContext = createContext<ViewportSnapshot>(DEFAULT_VIEWPORT_SNAPSHOT);

/**
 * Root responsive provider syncing device/tier attributes onto <html>
 * (`data-device`, `data-tier`, `data-device-scale`, `data-pointer`) for CSS & JS alignment.
 */
export const ResponsiveProvider = ({ children }: { children: React.ReactNode }) => {
  const viewport = useViewport();

  useEffect(() => {
    const html = document.documentElement;
    html.dataset.device = viewport.device;
    html.dataset.tier = viewport.tier;
    html.dataset.deviceScale = viewport.deviceScale;
    html.dataset.pointer = viewport.pointer;
    html.dataset.orientation = viewport.orientation;
    html.dataset.shortViewport = viewport.isShortViewport ? "true" : "false";
    html.dataset.stickyRunway = viewport.canUseStickyRunway ? "true" : "false";
  }, [
    viewport.device,
    viewport.tier,
    viewport.deviceScale,
    viewport.pointer,
    viewport.orientation,
    viewport.isShortViewport,
    viewport.canUseStickyRunway,
  ]);

  return (
    <ResponsiveContext.Provider value={viewport}>
      {children}
    </ResponsiveContext.Provider>
  );
};

export const useResponsiveContext = (): ViewportSnapshot => {
  return useContext(ResponsiveContext);
};
