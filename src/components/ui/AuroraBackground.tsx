"use client";

import React, { useEffect, useRef } from "react";
import { BREAKPOINTS } from "@/core/responsive/breakpoints";

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  depth: number; // 0.35 (far) | 0.85 (near) for subtle 3D scroll parallax
  warm: boolean;
}

/**
 * Refined Obsidian Studio background preserving the calm starfield & Petrol/Gold glow
 * while replacing heavy `blur-[120px]` filters and per-frame canvas fills with
 * multi-stop pure CSS radial lighting, HiDPI particles, and 2-layer scroll parallax.
 */
export const AuroraBackground = ({ children }: { children?: React.ReactNode }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const torchRef = useRef<HTMLDivElement | null>(null);
  const goldOrbRef = useRef<HTMLDivElement | null>(null);
  const petrolOrbRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let scrollYPos = window.scrollY;
    let mouseX = -1000;
    let mouseY = -1000;
    let currentMouseX = -1000;
    let currentMouseY = -1000;
    let pointerActive = false;
    let frameCount = 0;
    let tick = 0;

    const isTouchDevice =
      window.matchMedia("(pointer: coarse)").matches || width < BREAKPOINTS.md;

    const particles: DustParticle[] = [];

    const initParticles = () => {
      particles.length = 0;
      const divider =
        width < BREAKPOINTS.md
          ? 38000
          : width < BREAKPOINTS.lg
          ? 22000
          : width >= BREAKPOINTS.xxl
          ? 14500
          : 11500;
      const count = Math.floor((width * height) / divider);

      for (let i = 0; i < count; i++) {
        const isNear = i % 3 === 0;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * (isNear ? 0.14 : 0.08),
          vy: (Math.random() - 0.5) * (isNear ? 0.14 : 0.08),
          size: isNear ? Math.random() * 1.15 + 0.6 : Math.random() * 0.8 + 0.35,
          alpha: isNear ? Math.random() * 0.28 + 0.08 : Math.random() * 0.18 + 0.04,
          depth: isNear ? 0.85 : 0.35,
          warm: i % 6 === 0, // ~16% subtle Champagne Gold specks
        });
      }
    };

    const resize = () => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      const shouldReseed =
        particles.length === 0 ||
        Math.abs(nextWidth - width) > 20 ||
        Math.abs(nextHeight - height) > 140;

      width = nextWidth;
      height = nextHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (shouldReseed) {
        initParticles();
      }
    };

    const updateScrollOrbs = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const ratio = Math.min(1, Math.max(0, scrollYPos / maxScroll));
      if (goldOrbRef.current) {
        goldOrbRef.current.style.transform = `translate3d(0, ${ratio * -36}px, 0)`;
      }
      if (petrolOrbRef.current) {
        petrolOrbRef.current.style.transform = `translate3d(0, ${ratio * 32}px, 0)`;
      }
    };

    const handleScroll = () => {
      scrollYPos = window.scrollY;
      updateScrollOrbs();
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (isTouchDevice) return;
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!pointerActive) {
        pointerActive = true;
        if (torchRef.current) torchRef.current.style.opacity = "1";
      }
      if (torchRef.current) {
        torchRef.current.style.background = `radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(221, 161, 94, 0.085) 0%, rgba(42, 111, 125, 0.035) 48%, transparent 78%)`;
      }
    };

    const handleMouseLeave = () => {
      pointerActive = false;
      if (torchRef.current) torchRef.current.style.opacity = "0";
    };

    const drawFrame = (animate: boolean) => {
      if (animate) tick += 0.01;

      if (!isTouchDevice && pointerActive && animate) {
        currentMouseX += (mouseX - currentMouseX) * 0.1;
        currentMouseY += (mouseY - currentMouseY) * 0.1;
      }

      // Transparent clear over the root #090D10 surface (avoids redundant 100vw fill)
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (animate) {
          p.x = (p.x + p.vx + width) % width;
          p.y = (p.y + p.vy + height) % height;
        }

        // Subtle vertical parallax drift tied cleanly to page scroll depth
        const pyRaw = p.y - scrollYPos * (p.depth * 0.075);
        const py = ((pyRaw % height) + height) % height;

        let alpha = p.alpha + Math.sin(tick + p.x * 0.02) * 0.06;

        // Soft proximity wake near cursor on desktop
        if (!isTouchDevice && pointerActive) {
          const dist = Math.hypot(p.x - currentMouseX, py - currentMouseY);
          if (dist < 140) {
            alpha += (1 - dist / 140) * 0.28;
          }
        }

        const clampedAlpha = Math.max(0.02, Math.min(0.65, alpha));
        ctx.fillStyle = p.warm
          ? `rgba(221, 161, 94, ${clampedAlpha})`
          : `rgba(226, 234, 240, ${clampedAlpha})`;

        ctx.beginPath();
        ctx.arc(p.x, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const render = () => {
      if (document.hidden || reduceMotion) return;

      frameCount++;
      if (isTouchDevice && frameCount % 2 !== 0) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      drawFrame(true);
      animationFrameId = requestAnimationFrame(render);
    };

    const handleVisibilityChange = () => {
      cancelAnimationFrame(animationFrameId);
      if (!document.hidden && !reduceMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches;
      cancelAnimationFrame(animationFrameId);
      if (reduceMotion) {
        drawFrame(false);
      } else if (!document.hidden) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    resize();
    updateScrollOrbs();

    if (reduceMotion) {
      drawFrame(false);
    } else {
      animationFrameId = requestAnimationFrame(render);
    }

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    if (!isTouchDevice) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      document.addEventListener("mouseleave", handleMouseLeave);
    }
    document.addEventListener("visibilitychange", handleVisibilityChange);
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", handleScroll);
      if (!isTouchDevice) {
        window.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseleave", handleMouseLeave);
      }
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="relative min-h-screen w-full bg-[#090D10] text-[#F3F5F6] overflow-x-clip font-sans grain-overlay"
    >
      {/* Pure CSS Multi-Stop Champagne Gold Studio Wash (Zero Heavy CSS Blur) */}
      <div
        ref={goldOrbRef}
        aria-hidden="true"
        className="pointer-events-none fixed right-[4%] top-[8%] z-0 h-[min(72vh,90vw)] w-[min(72vh,90vw)] will-change-transform"
        style={{
          background:
            "radial-gradient(circle closest-side at 50% 50%, rgba(221, 161, 94, 0.14) 0%, rgba(221, 161, 94, 0.05) 45%, transparent 100%)",
        }}
      />

      {/* Pure CSS Multi-Stop Deep Petrol Teal Studio Wash (Zero Heavy CSS Blur) */}
      <div
        ref={petrolOrbRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-[2%] bottom-[6%] z-0 h-[min(68vh,86vw)] w-[min(68vh,86vw)] will-change-transform"
        style={{
          background:
            "radial-gradient(circle closest-side at 50% 50%, rgba(42, 111, 125, 0.18) 0%, rgba(42, 111, 125, 0.06) 46%, transparent 100%)",
        }}
      />

      {/* Interactive Desktop Pointer Torch Overlay (Zero Canvas Gradient Allocation) */}
      <div
        ref={torchRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-0 transition-opacity duration-500"
      />

      {/* HiDPI 2-Layer Parallax Dust Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0"
      />

      {/* Main Page Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
