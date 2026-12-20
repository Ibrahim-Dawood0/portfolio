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

    // Refresh Framer Motion useScroll({ target }) cached coordinates after runway height toggles
    const rafId = window.requestAnimationFrame(() => {
      window.dispatchEvent(new Event("resize"));
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [
    viewport.device,
    viewport.tier,
    viewport.deviceScale,
    viewport.pointer,
    viewport.orientation,
    viewport.isShortViewport,
    viewport.canUseStickyRunway,
  ]);

  // Re-sync scroll target offsets whenever lazy below-the-fold sections mount and expand document height
  useEffect(() => {
    if (typeof ResizeObserver === "undefined") return;
    const body = document.body;
    let lastScrollHeight = document.documentElement.scrollHeight;
    let rafId = 0;

    const observer = new ResizeObserver(() => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        const nextScrollHeight = document.documentElement.scrollHeight;
        if (Math.abs(nextScrollHeight - lastScrollHeight) > 2) {
          lastScrollHeight = nextScrollHeight;
          window.dispatchEvent(new Event("resize"));
        }
      });
    });

    observer.observe(body);
    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return (
    <ResponsiveContext.Provider value={viewport}>
      {children}
    </ResponsiveContext.Provider>
  );
};

export const useResponsiveContext = (): ViewportSnapshot => {
  return useContext(ResponsiveContext);
};
