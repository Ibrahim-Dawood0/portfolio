"use client";

import React, { useId } from "react";

interface BrandLogoProps {
  size?: number;
  variant?: "badge" | "mark";
  className?: string;
}

/**
 * Refined architectural 'ID' monogram for Ibrahim Dawood:
 * Ivory 'I' pillar paired with a sculpted Champagne Gold 'D' arc cradling
 * a Petrol Teal precision diamond core.
 * - `badge`: framed in an Obsidian capsule for Navbar/Footer.
 * - `mark`: borderless icon mark ideal for Marquee dividers and watermarks.
 */
export const BrandLogo = ({
  size = 34,
  variant = "badge",
  className = "",
}: BrandLogoProps) => {
  const uid = useId().replace(/:/g, "");
  const frameGrad = `idFrame-${uid}`;
  const goldGrad = `idGold-${uid}`;
  const tealGrad = `idTeal-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={frameGrad} x1="2" y1="2" x2="38" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2A6F7D" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#DDA15E" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#2A6F7D" stopOpacity="0.65" />
        </linearGradient>
        <linearGradient id={goldGrad} x1="15" y1="10" x2="34" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E9B97E" />
          <stop offset="100%" stopColor="#DDA15E" />
        </linearGradient>
        <linearGradient id={tealGrad} x1="15" y1="16" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#46A1B3" />
          <stop offset="100%" stopColor="#2A6F7D" />
        </linearGradient>
      </defs>

      {variant === "badge" && (
        <rect
          x="1.5"
          y="1.5"
          width="37"
          height="37"
          rx="10"
          fill="#0B1116"
          stroke={`url(#${frameGrad})`}
          strokeWidth="1.25"
        />
      )}

      {/* Architectural 'I' Pillar */}
      <rect
        x="7.5"
        y="10.5"
        width="4.2"
        height="19"
        rx="1.1"
        fill="#F3F5F6"
      />

      {/* Sculpted Open-Spine 'D' Arc in Champagne Gold */}
      <path
        d="M15.6 10.5H22.4C29.1 10.5 33.4 14.3 33.4 20C33.4 25.7 29.1 29.5 22.4 29.5H15.6V25.4H22C26.4 25.4 29 23.3 29 20C29 16.7 26.4 14.6 22 14.6H15.6V10.5Z"
        fill={`url(#${goldGrad})`}
      />

      {/* Precision Petrol-Teal Core Accent Inside 'D' Chamber */}
      <path
        d="M15.6 16.3H19.4L23.1 20L19.4 23.7H15.6V16.3Z"
        fill={`url(#${tealGrad})`}
      />
    </svg>
  );
};
