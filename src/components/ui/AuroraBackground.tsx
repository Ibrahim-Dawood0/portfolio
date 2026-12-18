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
  maxAlpha: number;
}

export const AuroraBackground = ({ children }: { children?: React.ReactNode }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let mouseX = -1000;
    let mouseY = -1000;
    let currentMouseX = -1000;
    let currentMouseY = -1000;
    let isTabActive = true;
    let frameCount = 0;

    const isTouchDevice =
      typeof window !== "undefined" &&
      (window.matchMedia("(pointer: coarse)").matches || window.innerWidth < BREAKPOINTS.md);

    const handleVisibilityChange = () => {
      isTabActive = !document.hidden;
      if (isTabActive) {
        render();
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (isTouchDevice) return;
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const particles: DustParticle[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles.length = 0;
      const w = window.innerWidth;
      const divider =
        w < BREAKPOINTS.md
          ? 36000 // Mobile: minimal particle count for 60fps battery efficiency
          : w < BREAKPOINTS.lg
          ? 20000 // Tablet: balanced ambient density
          : w >= BREAKPOINTS.xxl
          ? 12500 // XXL Wide monitors
          : 10000; // Standard Laptop/Desktop
      const count = Math.floor((canvas.width * canvas.height) / divider);

      for (let i = 0; i < count; i++) {
        const maxAlpha = Math.random() * 0.35 + 0.05;
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.12,
          vy: (Math.random() - 0.5) * 0.12,
          size: Math.random() * 1.1 + 0.4,
          alpha: maxAlpha,
          maxAlpha,
        });
      }
    };

    let tick = 0;

    const render = () => {
      if (document.hidden) return;

      frameCount++;
      // Frame throttling on touch/mobile devices to minimize main thread work
      if (isTouchDevice && frameCount % 2 !== 0) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      tick += 0.01;

      // Smooth mouse lerp (desktop only)
      if (!isTouchDevice) {
        currentMouseX += (mouseX - currentMouseX) * 0.08;
        currentMouseY += (mouseY - currentMouseY) * 0.08;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Deep Obsidian Petrol Base (#090D10)
      ctx.fillStyle = "#090D10";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // 2. Interactive Mouse Torch Spotlight (Desktop only)
      if (!isTouchDevice && currentMouseX > 0 && currentMouseY > 0) {
        ctx.save();
        ctx.globalCompositeOperation = "screen";

        const mouseGlow = ctx.createRadialGradient(
          currentMouseX,
          currentMouseY,
          0,
          currentMouseX,
          currentMouseY,
          350
        );
        mouseGlow.addColorStop(0, "rgba(221, 161, 94, 0.10)");
        mouseGlow.addColorStop(0.5, "rgba(42, 111, 125, 0.04)");
        mouseGlow.addColorStop(1, "rgba(9, 13, 16, 0)");

        ctx.fillStyle = mouseGlow;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.restore();
      }

      // 3. Micro Dust Particles (Sparse & Subtle)
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        const twinkle = Math.sin(tick + p.x) * 0.08;
        const alpha = Math.max(0.02, Math.min(0.5, p.alpha + twinkle));

        ctx.fillStyle = `rgba(240, 240, 245, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    window.addEventListener("resize", resize, { passive: true });
    if (!isTouchDevice) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
    }
    document.addEventListener("visibilitychange", handleVisibilityChange);
    resize();
    render();

    return () => {
      window.removeEventListener("resize", resize);
      if (!isTouchDevice) {
        window.removeEventListener("mousemove", handleMouseMove);
      }
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-[#090D10] text-[#F3F5F6] overflow-x-clip font-sans grain-overlay">
      {/* Canvas for interactive dust specks & mouse spotlight */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0"
      />

      {/* Top-Right Ambient Champagne Gold Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-[8%] top-[15%] z-0 h-[65vh] w-[65vh] rounded-full opacity-25 blur-[120px]"
        style={{
          background: "radial-gradient(circle, #DDA15E 0%, transparent 65%)",
        }}
      />

      {/* Bottom-Left Deep Petrol Teal Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-[5%] bottom-[10%] z-0 h-[55vh] w-[55vh] rounded-full opacity-20 blur-[120px]"
        style={{
          background: "radial-gradient(circle, #2A6F7D 0%, transparent 65%)",
        }}
      />

      {/* Main Page Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
