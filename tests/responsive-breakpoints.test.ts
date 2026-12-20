import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  computeViewportSnapshot,
  pickByDevice,
  pickByScale,
  resolveDeviceSubScale,
  resolveDeviceType,
  resolveGlobalTier,
} from "../src/core/responsive/breakpoints.ts";

describe("Responsive Breakpoints & Adaptive Tier Matrix", () => {
  it("classifies global breakpoint tiers accurately across SM -> XXL", () => {
    assert.equal(resolveGlobalTier(375), "sm");
    assert.equal(resolveGlobalTier(768), "md");
    assert.equal(resolveGlobalTier(1024), "lg");
    assert.equal(resolveGlobalTier(1440), "xl");
    assert.equal(resolveGlobalTier(1920), "xxl");
  });

  it("classifies device types cleanly including hybrid coarse-pointer tablets", () => {
    assert.equal(resolveDeviceType(390, true), "mobile");
    assert.equal(resolveDeviceType(820, true), "tablet");
    assert.equal(resolveDeviceType(1280, true), "tablet");
    assert.equal(resolveDeviceType(1280, false), "desktop");
    assert.equal(resolveDeviceType(2560, false), "desktop");
  });

  it("resolves internal SM..XXL sub-scales per device category", () => {
    assert.equal(resolveDeviceSubScale("mobile", 320), "sm");
    assert.equal(resolveDeviceSubScale("mobile", 430), "lg");
    assert.equal(resolveDeviceSubScale("desktop", 1100), "sm");
    assert.equal(resolveDeviceSubScale("desktop", 1366), "lg");
    assert.equal(resolveDeviceSubScale("desktop", 2560), "xxl");
  });

  it("picks values proportionally with device/scale fallback", () => {
    const snap = computeViewportSnapshot(1920, 1080, false, false, true);
    assert.equal(snap.isDesktop, true);
    assert.equal(snap.deviceScale, "xxl");

    const pickedDevice = pickByDevice(snap.device, {
      fallback: "default",
      mobile: "compact",
      tablet: "medium",
      desktop: "expanded",
    });
    assert.equal(pickedDevice, "expanded");

    const pickedScale = pickByScale(snap.deviceScale, {
      base: 14,
      sm: 12,
      lg: 16,
      xxl: 22,
    });
    assert.equal(pickedScale, 22);

    const cascadeScale = pickByScale("md", { base: 14, sm: 12 });
    assert.equal(cascadeScale, 12);
  });

  it("computes height awareness and preserves sticky scroll runways on scaled 1080p Windows laptops", () => {
    const laptopShort = computeViewportSnapshot(1536, 760, false, false, true);
    assert.equal(laptopShort.isShortViewport, false);
    assert.equal(laptopShort.isCompactHeight, false);
    assert.equal(laptopShort.canUseStickyRunway, true);

    // 1920x1080 Windows display at 125% OS scaling (~720px browser innerHeight) keeps sticky scroll runways active
    const laptopScaled125 = computeViewportSnapshot(1536, 720, false, false, true);
    assert.equal(laptopScaled125.isShortViewport, false);
    assert.equal(laptopScaled125.isCompactHeight, false);
    assert.equal(laptopScaled125.canUseStickyRunway, true);

    // 1366x768 or 1920x1080 at 150% scaling (~600-660px innerHeight) still supports sticky runways
    const laptopScaled150 = computeViewportSnapshot(1280, 600, false, false, true);
    assert.equal(laptopScaled150.isShortViewport, true);
    assert.equal(laptopScaled150.isCompactHeight, false);
    assert.equal(laptopScaled150.canUseStickyRunway, true);

    // Ultra-short split-screen window (< 540px) disables tall sticky traps cleanly
    const ultraCompactWindow = computeViewportSnapshot(1280, 500, false, false, true);
    assert.equal(ultraCompactWindow.isShortViewport, true);
    assert.equal(ultraCompactWindow.isCompactHeight, true);
    assert.equal(ultraCompactWindow.canUseStickyRunway, false);

    const ipadLandscape = computeViewportSnapshot(1180, 820, true, true, true);
    assert.equal(ipadLandscape.device, "tablet");
    assert.equal(ipadLandscape.canUseStickyRunway, false);

    const fullHd = computeViewportSnapshot(1920, 1080, false, false, true);
    assert.equal(fullHd.isShortViewport, false);
    assert.equal(fullHd.canUseStickyRunway, true);

    const ssrSnap = computeViewportSnapshot(1280, 800, false, false, false);
    assert.equal(ssrSnap.canUseStickyRunway, false);
  });
});
