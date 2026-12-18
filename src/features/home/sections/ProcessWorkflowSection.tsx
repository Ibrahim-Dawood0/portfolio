"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useInView,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  SearchCheck,
  FileCode,
  Workflow,
  Rocket,
  CheckCircle2,
  ArrowUpRight,
  Clock,
} from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";
import { EditorialHeadingReveal } from "@/components/motion/SectionChoreography";

interface WorkflowStepData {
  step: string;
  title: string;
  description: string;
  duration: string;
  deliverable: string;
  checkpoints: string[];
  icon: React.ElementType;
}

interface TimelineStepCardProps {
  item: WorkflowStepData;
  index: number;
  isActive: boolean;
  onBecomeActive: (index: number) => void;
  setStepRef: (index: number, el: HTMLElement | null) => void;
}

/** Individual scroll-tracked phase node along the vertical timeline beam. */
function TimelineStepCard({
  item,
  index,
  isActive,
  onBecomeActive,
  setStepRef,
}: TimelineStepCardProps) {
  const { t } = useTranslation();
  const localRef = useRef<HTMLElement | null>(null);
  const inView = useInView(localRef, { margin: "-36% 0px -44% 0px" });
  const Icon = item.icon;

  useEffect(() => {
    if (inView) {
      onBecomeActive(index);
    }
  }, [inView, index, onBecomeActive]);

  return (
    <motion.article
      ref={(el) => {
        localRef.current = el;
        setStepRef(index, el);
      }}
      initial={{ opacity: 0, x: 16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.4, delay: 0.05 }}
      onClick={() => onBecomeActive(index)}
      className="relative ps-12 sm:ps-16 cursor-pointer group"
    >
      {/* Glowing Node Mounted Directly on the Vertical Scroll Beam */}
      <div
        aria-hidden="true"
        className={`absolute start-0 top-6 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full border-2 font-mono text-xs font-bold transition-all duration-300 z-10 ${
          isActive
            ? "bg-[#DDA15E] border-[#E9B97E] text-black scale-110 shadow-[0_0_24px_rgba(221, 161, 94,0.55)]"
            : "bg-[#10171D] border-white/20 text-gray-300 group-hover:border-[#DDA15E]/60"
        }`}
      >
        <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
      </div>

      {/* Phase Card */}
      <div
        className={`rounded-3xl p-6 sm:p-8 border transition-all duration-300 space-y-4 ${
          isActive
            ? "bg-[#10171D] border-[#DDA15E]/60 shadow-2xl shadow-[#DDA15E]/10"
            : "bg-[#10171D]/55 border-white/10 hover:border-white/25"
        }`}
      >
        {/* Top Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="font-bold text-[#DDA15E] uppercase tracking-widest">
              {t("common.step")} {item.step}
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#090D10] border border-white/10 font-mono text-[11px] font-semibold text-gray-300">
            <Clock className="w-3.5 h-3.5 text-[#DDA15E]" />
            <span>{item.duration}</span>
          </span>
        </div>

        {/* Title & Description */}
        <div className="space-y-2">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#DDA15E] transition-colors">
            {item.title}
          </h3>
          <p className="text-sm sm:text-base text-gray-300 font-light leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* Checkpoints */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
          {item.checkpoints.map((cp, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-xs sm:text-sm text-gray-300 font-light"
            >
              <CheckCircle2 className="w-4 h-4 text-[#DDA15E] shrink-0 mt-0.5" />
              <span>{cp}</span>
            </li>
          ))}
        </ul>

        {/* Concrete Deliverable Pill */}
        <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span className="text-gray-400">{t("workflow.outputPrefix")}</span>
          <span className="px-3 py-1 rounded-full bg-[#DDA15E]/15 border border-[#DDA15E]/30 text-[#DDA15E] font-bold">
            {item.deliverable}
          </span>
        </div>
      </div>
    </motion.article>
  );
}

/**
 * Scroll-driven "How I Work" section featuring a sticky summary/progress rail
 * alongside a vertical timeline beam animated directly by scroll progress.
 */
export const ProcessWorkflowSection = () => {
  const { t } = useTranslation();
  const [activeStep, setActiveStep] = useState(0);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const stepRefs = useRef<Array<HTMLElement | null>>([]);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 70%", "end 60%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const steps: WorkflowStepData[] = [
    {
      step: "01",
      title: t("workflow.step1Title"),
      description: t("workflow.step1Desc"),
      duration: t("workflow.step1Duration"),
      deliverable: t("workflow.step1Deliverable"),
      checkpoints: [t("workflow.step1C1"), t("workflow.step1C2")],
      icon: SearchCheck,
    },
    {
      step: "02",
      title: t("workflow.step2Title"),
      description: t("workflow.step2Desc"),
      duration: t("workflow.step2Duration"),
      deliverable: t("workflow.step2Deliverable"),
      checkpoints: [t("workflow.step2C1"), t("workflow.step2C2")],
      icon: FileCode,
    },
    {
      step: "03",
      title: t("workflow.step3Title"),
      description: t("workflow.step3Desc"),
      duration: t("workflow.step3Duration"),
      deliverable: t("workflow.step3Deliverable"),
      checkpoints: [t("workflow.step3C1"), t("workflow.step3C2")],
      icon: Workflow,
    },
    {
      step: "04",
      title: t("workflow.step4Title"),
      description: t("workflow.step4Desc"),
      duration: t("workflow.step4Duration"),
      deliverable: t("workflow.step4Deliverable"),
      checkpoints: [t("workflow.step4C1"), t("workflow.step4C2")],
      icon: Rocket,
    },
  ];

  const current = steps[activeStep];

  const handleJumpToStep = (idx: number) => {
    setActiveStep(idx);
    const el = stepRefs.current[idx];
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section
      id="process"
      className="section-spacing shell-container"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Sticky Left/Start Editorial Summary & Live Scroll Progress */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DDA15E]/10 border border-[#DDA15E]/20 text-[#DDA15E] text-xs font-mono font-semibold uppercase tracking-[0.2em]">
              <span className="text-[#94A3B8] font-mono font-bold">{"// 03"}</span>
              <span className="text-white/20">|</span>
              <span>{t("workflow.badge")}</span>
            </div>

            <EditorialHeadingReveal>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight text-balance">
                {t("workflow.title")}
              </h2>
            </EditorialHeadingReveal>

            <p className="text-gray-300 text-sm sm:text-base font-light leading-relaxed">
              {t("workflow.subtitle")}
            </p>
          </div>

          {/* Live Scroll Progress & Active Deliverable Card */}
          <div className="p-5 sm:p-6 rounded-3xl bg-[#10171D] border border-white/10 space-y-5 shadow-2xl">
            <div className="space-y-2">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-gray-400 uppercase tracking-wider">
                  {t("workflow.progressLabel")}
                </span>
                <span className="text-[#DDA15E] font-bold">
                  {current.step} / 0{steps.length}
                </span>
              </div>

              {/* Scroll-Driven Horizontal Progress Bar */}
              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  style={{ scaleX: smoothProgress }}
                  className="h-full w-full origin-left rtl:origin-right rounded-full bg-gradient-to-r from-[#DDA15E] to-[#E9B97E]"
                />
              </div>
            </div>

            {/* Interactive Stepper Pills */}
            <div className="grid grid-cols-4 gap-2">
              {steps.map((s, idx) => (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => handleJumpToStep(idx)}
                  className={`py-2 rounded-xl font-mono text-xs font-bold transition-all cursor-pointer ${
                    activeStep === idx
                      ? "bg-[#DDA15E] text-black shadow-md shadow-[#DDA15E]/25"
                      : "bg-[#090D10] border border-white/10 text-gray-400 hover:text-white"
                  }`}
                >
                  {s.step}
                </button>
              ))}
            </div>

            {/* Active Phase Deliverable Summary */}
            <div className="p-4 rounded-2xl bg-[#090D10] border border-[#DDA15E]/30 space-y-1.5">
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span className="text-[#DDA15E] font-bold uppercase tracking-wider">
                  {current.title}
                </span>
                <span className="text-gray-400">{current.duration}</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-white">
                {t("workflow.outputPrefix")} {current.deliverable}
              </p>
            </div>

            <Link
              href="/contact"
              className="w-full py-3 rounded-full bg-[#DDA15E] hover:bg-[#E9B97E] text-black font-mono text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#DDA15E]/20 group"
            >
              <span>{t("workflow.startPhaseCta")}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Right/End Scroll-Driven Vertical Timeline */}
        <div ref={timelineRef} className="lg:col-span-7 relative space-y-8">
          {/* Static Background Track Line */}
          <div
            aria-hidden="true"
            className="absolute start-[17px] sm:start-[21px] top-8 bottom-8 w-[2px] bg-white/10 rounded-full"
          />

          {/* Scroll-Driven Glowing Gold Beam */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: smoothProgress }}
            className="absolute start-[17px] sm:start-[21px] top-8 bottom-8 w-[2px] origin-top bg-gradient-to-b from-[#DDA15E] via-[#E9B97E] to-[#DDA15E] rounded-full shadow-[0_0_12px_rgba(221, 161, 94,0.6)]"
          />

          {steps.map((item, idx) => (
            <TimelineStepCard
              key={item.step}
              item={item}
              index={idx}
              isActive={activeStep === idx}
              onBecomeActive={setActiveStep}
              setStepRef={(i, el) => {
                stepRefs.current[i] = el;
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
