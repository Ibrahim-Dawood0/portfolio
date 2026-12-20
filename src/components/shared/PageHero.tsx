"use client";

import React, { createContext, useContext, useRef } from "react";
import {
  m,
  MotionValue,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";

interface HeroParallaxValue {
  progress: MotionValue<number>;
  reduced: boolean;
}

const HeroParallaxContext = createContext<HeroParallaxValue | null>(null);

/** Exposes parent `PageHeroShell` scroll progress & reduced-motion state to bespoke parallax planes. */
export const usePageHeroParallax = (): HeroParallaxValue => {
  const ctx = useContext(HeroParallaxContext);
  const fallback = useMotionValue(0);
  const reduced = Boolean(useReducedMotion());
  return ctx ?? { progress: fallback, reduced };
};

interface PageHorizonBackdropProps {
  progress: MotionValue<number>;
}

/**
 * Shared Studio atmosphere for every page hero: edge-faded horizon crescent, orbital dial and
 * petrol/gold key lights. GPU-only transforms, scroll-scrubbed by `progress`, static under reduced motion.
 */
export const PageHorizonBackdrop = ({ progress }: PageHorizonBackdropProps) => {
  const reduced = Boolean(useReducedMotion());
  const horizonY = useTransform(progress, [0, 1], reduced ? [0, 0] : [0, -14]);
  const horizonScaleX = useTransform(progress, [0, 1], reduced ? [1, 1] : [1, 1.04]);
  const ringRotate = useTransform(progress, [0, 1], reduced ? [0, 0] : [0, 24]);
  const ringScale = useTransform(progress, [0, 1], reduced ? [1, 1] : [1, 1.07]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      <m.div
        style={{ rotate: ringRotate, scale: ringScale }}
        className="absolute left-1/2 -translate-x-1/2 bottom-[6%] w-[440px] sm:w-[580px] xl:w-[680px] 2xl:w-[840px] aspect-square"
      >
        <div className="w-full h-full rounded-full border border-white/[0.045] flex items-center justify-center">
          <div className="w-[82%] h-[82%] rounded-full border border-dashed border-[#DDA15E]/[0.07] animate-[spin_56s_linear_infinite_reverse] motion-reduce:animate-none" />
        </div>
      </m.div>

      <div
        className="absolute left-1/2 -translate-x-[70%] bottom-16 w-[360px] 2xl:w-[520px] aspect-square rounded-full opacity-40"
        style={{
          background:
            "radial-gradient(circle closest-side at 50% 50%, rgba(42,111,125,0.34) 0%, transparent 100%)",
        }}
      />
      <div
        className="absolute left-1/2 -translate-x-[30%] bottom-16 w-[360px] 2xl:w-[520px] aspect-square rounded-full opacity-40"
        style={{
          background:
            "radial-gradient(circle closest-side at 50% 50%, rgba(221,161,94,0.28) 0%, transparent 100%)",
        }}
      />

      <m.div
        style={{ y: horizonY, scaleX: horizonScaleX }}
        className="absolute left-1/2 -translate-x-1/2 -bottom-[230px] lg:-bottom-[360px] 2xl:-bottom-[445px] w-[170vw] lg:w-[145vw] max-w-[2400px] h-[340px] lg:h-[515px] 2xl:h-[645px]"
      >
        <div
          className="relative w-full h-full rounded-[100%] border-t border-[#DDA15E]/40 overflow-hidden [mask-image:linear-gradient(to_right,transparent_2%,black_18%,black_82%,transparent_98%)] [-webkit-mask-image:linear-gradient(to_right,transparent_2%,black_18%,black_82%,transparent_98%)]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(221,161,94,0.16) 0%, rgba(42,111,125,0.10) 38%, rgba(9,13,16,0) 72%)",
          }}
        />
      </m.div>
    </div>
  );
};

interface HeroLayerProps {
  kind: "header" | "stage";
  className?: string;
  children: React.ReactNode;
}

/**
 * Depth plane inside a `PageHeroShell`: `header` recedes upward and fades on scroll, while
 * `stage` drifts down and settles slightly smaller (multi-plane GPU parallax).
 */
export const HeroLayer = ({ kind, className = "", children }: HeroLayerProps) => {
  const ctx = useContext(HeroParallaxContext);
  const fallback = useMotionValue(0);
  const progress = ctx?.progress ?? fallback;
  const reduced = ctx?.reduced ?? true;

  const y = useTransform(
    progress,
    [0, 1],
    reduced ? [0, 0] : kind === "header" ? [0, -30] : [0, 24]
  );
  const opacity = useTransform(
    progress,
    [0, 0.85],
    reduced ? [1, 1] : kind === "header" ? [1, 0.25] : [1, 0.45]
  );
  const scale = useTransform(
    progress,
    [0, 1],
    reduced || kind === "header" ? [1, 1] : [1, 0.975]
  );

  return (
    <m.div style={{ y, opacity, scale }} className={className}>
      {children}
    </m.div>
  );
};

interface PageHeroShellProps {
  id: string;
  /** Element id the bottom scroll cue smooth-scrolls to. */
  cueTarget?: string;
  cueLabel?: string;
  align?: "center" | "end";
  cuePosition?: "center" | "end";
  className?: string;
  contentClassName?: string;
  children: React.ReactNode;
}

/**
 * Full-viewport (`100svh`) page hero frame with Navbar clearance, shared horizon atmosphere,
 * scroll-scrubbed parallax context for `HeroLayer`, and a bottom scroll cue.
 */
export const PageHeroShell = ({
  id,
  cueTarget,
  cueLabel,
  align = "center",
  cuePosition = "center",
  className = "",
  contentClassName = "",
  children,
}: PageHeroShellProps) => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduced = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const handleCue = () => {
    if (!cueTarget) return;
    const el = document.getElementById(cueTarget);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  const alignClasses =
    align === "end"
      ? "justify-start lg:justify-end pb-14 lg:pb-0"
      : "justify-center pb-24";

  const cueClasses =
    cuePosition === "end"
      ? "bottom-3 sm:bottom-5 inset-x-0 mx-auto lg:inset-x-auto lg:end-8 xl:end-12 lg:mx-0"
      : "bottom-3 sm:bottom-5 inset-x-0 mx-auto";

  return (
    <HeroParallaxContext.Provider value={{ progress: scrollYProgress, reduced }}>
      <section
        ref={sectionRef}
        id={id}
        className={`relative w-full overflow-x-clip min-h-[100svh] flex flex-col pt-24 sm:pt-28 ${className}`}
      >
        <PageHorizonBackdrop progress={scrollYProgress} />

        <div
          className={`shell-container relative z-10 flex-1 flex flex-col ${alignClasses} ${contentClassName}`}
        >
          {children}
        </div>

        {cueTarget && (
          <button
            type="button"
            onClick={handleCue}
            className={`absolute ${cueClasses} w-fit z-30 inline-flex items-center gap-2 min-h-[44px] px-4 font-mono text-[11px] text-[#98A8B3] hover:text-[#E9B97E] transition-colors cursor-pointer`}
          >
            <span>{cueLabel ?? t("pageHero.scrollCue")}</span>
            <ArrowDown
              className="w-3.5 h-3.5 text-[#DDA15E] animate-bounce motion-reduce:animate-none"
              aria-hidden="true"
            />
          </button>
        )}
      </section>
    </HeroParallaxContext.Provider>
  );
};
