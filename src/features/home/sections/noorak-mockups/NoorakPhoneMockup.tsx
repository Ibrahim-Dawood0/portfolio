"use client";

import React, { useState } from "react";
import {
  BookOpen,
  Calendar,
  Check,
  ChevronDown,
  CircleDot,
  CloudSun,
  Compass,
  HandHeart,
  Hourglass,
  Landmark,
  MapPin,
  ScrollText,
  Settings,
  Sun,
  Sunrise,
} from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";

/** Geometric 8-point Rub el-Hizb emblem used in Noorak UI. */
function NoorakRubMark({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="5" y="5" width="14" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect
        x="5"
        y="5"
        width="14"
        height="14"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.5"
        transform="rotate(45 12 12)"
      />
      <circle cx="12" cy="12" r="2.1" fill="currentColor" />
    </svg>
  );
}

/**
 * Interactive replica of the Noorak Mobile Hero phone mockup from islamic_app_landing,
 * featuring live +1 Salawat and interactive Dhuhr prayer check-in inside a titanium-emerald bezel.
 */
export const NoorakPhoneMockup = () => {
  const { locale } = useTranslation();
  const isAr = locale === "ar";
  const [dhuhrLogged, setDhuhrLogged] = useState(false);
  const [salawatCount, setSalawatCount] = useState(6);

  const loggedPrayers = dhuhrLogged ? 2 : 1;

  const copy = isAr
    ? {
        brand: "نُورَك",
        location: "الإسماعيلية، مصر",
        occasion: "غرة شهر رجب",
        hijri: "١ رجب ١٤٤٨ هـ",
        gregorian: "١٠ ديسمبر ٢٠٢٦",
        nextPrayer: "الصلاة القادمة",
        timeOfDay: "نور الضحى والنهار",
        dhuhrFull: "صلاة الظهر",
        dhuhrTime: "١١:٤٥ ص",
        sunriseMeta: "الشروق ٦:٣٧ ص",
        remaining: "يتبقى",
        progress: "الظهر • 75%",
        dockPrayers: "صلوات اليوم",
        dockSalawat: "صلِّ على النبي ﷺ",
        dockWird: "الوِرد اليومي",
        dockWirdVal: "5 آية",
        todayHeading: "صلوات اليوم",
        countSuffix: "صلوات",
        sunrise: "الشروق",
        sunriseBadge: "شروق",
        dhuhr: "الظهر",
        asr: "العصر",
        nextBadge: "القادمة",
        loggedBadge: "صُلّيت ✓",
        upcomingBadge: "قادمة",
        qibla: "القبلة",
        mosques: "المساجد",
        log: "سجل الصلاة",
        tasbeeh: "التسبيح",
        navHome: "الرئيسية",
      }
    : {
        brand: "Noorak",
        location: "Ismailia, Egypt",
        occasion: "1st of Rajab",
        hijri: "1 Rajab 1448 AH",
        gregorian: "10 Dec 2026",
        nextPrayer: "Next Prayer",
        timeOfDay: "Midday Radiance",
        dhuhrFull: "Dhuhr Prayer",
        dhuhrTime: "11:45 AM",
        sunriseMeta: "Sunrise 06:37 AM",
        remaining: "Remaining",
        progress: "Dhuhr • 75%",
        dockPrayers: "Today's Prayers",
        dockSalawat: "Salawat ﷺ",
        dockWird: "Daily Wird",
        dockWirdVal: "5 Ayahs",
        todayHeading: "Today's Prayers",
        countSuffix: "prayers",
        sunrise: "Sunrise",
        sunriseBadge: "Sunrise",
        dhuhr: "Dhuhr",
        asr: "Asr",
        nextBadge: "Next",
        loggedBadge: "Prayed ✓",
        upcomingBadge: "Upcoming",
        qibla: "Qibla",
        mosques: "Mosques",
        log: "Prayer Log",
        tasbeeh: "Tasbeeh",
        navHome: "Home",
      };

  const quickActions = [
    { id: "qibla", label: copy.qibla, icon: Compass },
    { id: "mosques", label: copy.mosques, icon: MapPin },
    { id: "log", label: copy.log, icon: ScrollText },
    { id: "tasbeeh", label: copy.tasbeeh, icon: CircleDot },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[272px] select-none">
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-[44px] bg-gradient-to-b from-[#1B5E4F]/30 via-[#D8B467]/10 to-transparent blur-xl"
      />

      {/* Side Hardware Keys */}
      <span aria-hidden="true" className="absolute -left-[2px] top-20 h-7 w-[2.5px] rounded-l-sm bg-[#3A4D45]" />
      <span aria-hidden="true" className="absolute -left-[2px] top-30 h-7 w-[2.5px] rounded-l-sm bg-[#3A4D45]" />
      <span aria-hidden="true" className="absolute -right-[2px] top-24 h-10 w-[2.5px] rounded-r-sm bg-[#44594F]" />

      {/* Outer Titanium-Emerald Chassis */}
      <div className="relative rounded-[36px] bg-gradient-to-b from-[#384B42] via-[#1C2823] to-[#27362F] p-[2px] shadow-[0_24px_60px_rgba(0,0,0,0.85),0_0_0_1px_rgba(216,180,103,0.18)]">
        <div className="rounded-[34px] bg-[#040706] p-[6px]">
          <div className="relative flex flex-col overflow-hidden rounded-[28px] border border-white/[0.06] bg-[#070E0C] text-white">
            {/* Minimal Status Bar + Punch-Hole */}
            <div
              dir="ltr"
              className="flex items-center justify-between px-4 pt-2 pb-1 text-[9px] font-semibold text-[#E5ECE8]/90"
            >
              <span>10:28</span>
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full border border-white/10 bg-[#020403]" />
              <div className="flex items-center gap-1">
                <div className="h-2 w-4 rounded-[2px] border border-white/55 p-[1px]">
                  <div className="h-full w-4/5 rounded-[1px] bg-[#E5ECE8]" />
                </div>
              </div>
            </div>

            {/* Screen Body */}
            <div className="px-3 pt-0.5 pb-1.5 space-y-2 text-start">
              {/* App Bar */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className="flex h-5 w-5 items-center justify-center rounded-md border border-[#D8B467]/50 bg-[#0E241E] text-[#E5C67E]">
                    <NoorakRubMark className="h-3 w-3" />
                  </div>
                  <span className="text-xs font-bold text-[#F4EFE4]">{copy.brand}</span>
                </div>
                <Settings className="h-3.5 w-3.5 text-[#D8B467]" />
              </div>

              {/* Kaaba Hero Card */}
              <div className="relative overflow-hidden rounded-xl border border-[#D8B467]/35 bg-gradient-to-br from-[#133A30] via-[#102E26] to-[#0B201A] p-2.5 space-y-2">
                <div className="flex items-start justify-between gap-1.5">
                  <div className="space-y-1">
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#D8B467]/30 bg-[#0A1D18]/80 px-1.5 py-0.5 text-[7.5px] font-semibold text-[#F2EFE9]">
                      <MapPin className="h-2 w-2 text-[#E0B866]" />
                      <span>{copy.location}</span>
                      <ChevronDown className="h-2 w-2 text-[#9BB0A6]" />
                    </span>
                    <div>
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#D8B467]/30 bg-[#0F2A22]/85 px-1.5 py-0.5 text-[7px] font-bold text-[#E5C67E]">
                        <NoorakRubMark className="h-2 w-2" />
                        <span>{copy.occasion}</span>
                      </span>
                    </div>
                  </div>
                  <div className="text-end">
                    <div className="inline-flex items-center gap-1 text-[7.5px] font-bold text-[#E5C67E]">
                      <span>{copy.hijri}</span>
                      <Calendar className="h-2 w-2" />
                    </div>
                    <p className="text-[7px] text-[#9BB0A6]">{copy.gregorian}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-1.5">
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#2A8772]/45 bg-[#194D3F]/80 px-1.5 py-0.5 text-[7px] font-bold text-[#DDF7EE]">
                        <span className="h-1 w-1 rounded-full bg-[#E5C67E]" />
                        <span>{copy.nextPrayer}</span>
                      </span>
                      <span className="text-[7px] text-[#B8CBC2]">{copy.timeOfDay}</span>
                    </div>
                    <div className="mt-0.5 flex items-baseline gap-1">
                      <span className="text-sm font-bold text-[#FBF7EE]">{copy.dhuhrFull}</span>
                      <span className="text-[11px] font-extrabold text-[#F5DFA4] tabular-nums">{copy.dhuhrTime}</span>
                    </div>
                    <p className="text-[7px] text-[#9EB3A9]">{copy.sunriseMeta}</p>
                  </div>

                  <div className="shrink-0 rounded-lg border border-[#D8B467]/35 bg-[#0A1E19]/85 px-2 py-1.5 text-center">
                    <div className="flex items-center justify-center gap-0.5 text-[7px] text-[#B8CBC2]">
                      <Hourglass className="h-2 w-2 text-[#E0B866]" />
                      <span>{copy.remaining}</span>
                    </div>
                    <span className="block text-[9.5px] font-extrabold text-[#F5DFA4] tabular-nums">01:16:56</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div>
                  <div className="mb-0.5 flex justify-end text-[7px] font-bold text-[#E5C67E]">
                    <span>{copy.progress}</span>
                  </div>
                  <div className="relative flex h-1 items-center rounded-full bg-black/35">
                    <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#C8A151] to-[#F5DFA4]" />
                    <span className="h-2 w-2 -ms-1 rounded-full border border-[#D8B467] bg-[#FBF7EE]" />
                  </div>
                </div>

                {/* 3-Column Dock */}
                <div className="grid grid-cols-3 divide-x rtl:divide-x-reverse divide-[#D8B467]/20 rounded-lg border border-[#D8B467]/25 bg-[#091A16]/80 py-1.5 text-center">
                  <div>
                    <span className="block text-[6.5px] text-[#A8BCB3]">{copy.dockPrayers}</span>
                    <span className="block text-[9.5px] font-extrabold text-[#FBF7EE] tabular-nums">
                      {loggedPrayers} / 5
                    </span>
                  </div>
                  <div>
                    <span className="block text-[6.5px] text-[#E5C67E]">{copy.dockSalawat}</span>
                    <div className="flex items-center justify-center gap-1">
                      <span className="text-[9.5px] font-extrabold text-[#F5DFA4] tabular-nums">{salawatCount}</span>
                      <button
                        type="button"
                        onClick={() => setSalawatCount((c) => c + 1)}
                        className="rounded border border-[#D8B467]/50 bg-[#D8B467]/20 px-1 text-[7px] font-extrabold text-[#F5DFA4] hover:bg-[#D8B467]/35 cursor-pointer"
                      >
                        +1
                      </button>
                    </div>
                  </div>
                  <div>
                    <span className="block text-[6.5px] text-[#A8BCB3]">{copy.dockWird}</span>
                    <span className="block text-[9px] font-bold text-[#FBF7EE]">{copy.dockWirdVal}</span>
                  </div>
                </div>
              </div>

              {/* Today's Prayers */}
              <div className="flex items-center justify-between pt-0.5">
                <div className="flex items-center gap-1">
                  <NoorakRubMark className="h-2.5 w-2.5 text-[#D8B467]" />
                  <span className="text-[10px] font-bold text-[#F4EFE4]">{copy.todayHeading}</span>
                </div>
                <span className="rounded-full border border-[#2A8772]/45 bg-[#0D211B] px-2 py-0.5 text-[7.5px] font-bold text-[#8FE3C4] tabular-nums">
                  {loggedPrayers} / 5 {copy.countSuffix}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-1.5">
                <div className="flex flex-col items-center rounded-xl border border-white/10 bg-[#0D1614] px-1.5 py-2 text-center">
                  <Sunrise className="h-3 w-3 text-[#D8B467]" />
                  <span className="mt-1 text-[8.5px] font-bold text-[#B8C7C0]">{copy.sunrise}</span>
                  <span className="text-[8px] text-[#92A49B] tabular-nums">06:37</span>
                  <span className="mt-1 w-full rounded-full bg-[#15211D] py-0.5 text-[7px] font-semibold text-[#D8B467]">
                    {copy.sunriseBadge}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setDhuhrLogged((v) => !v)}
                  className={`relative flex flex-col items-center overflow-hidden rounded-xl border px-1.5 py-2 text-center transition-all cursor-pointer ${
                    dhuhrLogged
                      ? "border-[#10B981]/65 bg-gradient-to-b from-[#14473A] to-[#0D2B23]"
                      : "border-[#E5C67E]/60 bg-gradient-to-b from-[#1D5E4E] to-[#123A30]"
                  }`}
                >
                  <span className="absolute inset-x-3 top-0 h-[2px] rounded-b-full bg-gradient-to-r from-[#C8A151] via-[#F6E2A8] to-[#C8A151]" />
                  {dhuhrLogged ? (
                    <Check className="h-3 w-3 text-[#6EE7B7]" />
                  ) : (
                    <Sun className="h-3 w-3 text-[#F5DFA4]" />
                  )}
                  <span className="mt-1 text-[8.5px] font-bold text-[#FBF7EE]">{copy.dhuhr}</span>
                  <span className="text-[8px] font-extrabold text-[#F5DFA4] tabular-nums">11:45</span>
                  <span
                    className={`mt-1 w-full rounded-full py-0.5 text-[7px] font-bold ${
                      dhuhrLogged
                        ? "bg-[#10B981]/25 text-[#A7F3D0]"
                        : "bg-white/15 text-[#FBF7EE]"
                    }`}
                  >
                    {dhuhrLogged ? copy.loggedBadge : `● ${copy.nextBadge}`}
                  </span>
                </button>

                <div className="flex flex-col items-center rounded-xl border border-white/10 bg-[#0D1614] px-1.5 py-2 text-center">
                  <CloudSun className="h-3 w-3 text-[#D8B467]" />
                  <span className="mt-1 text-[8.5px] font-bold text-[#B8C7C0]">{copy.asr}</span>
                  <span className="text-[8px] text-[#92A49B] tabular-nums">02:32</span>
                  <span className="mt-1 w-full rounded-full bg-white/[0.04] py-0.5 text-[7px] font-semibold text-[#8EA298]">
                    {copy.upcomingBadge}
                  </span>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-4 gap-1">
                {quickActions.map((qa) => {
                  const Icon = qa.icon;
                  return (
                    <div
                      key={qa.id}
                      className="flex flex-col items-center rounded-xl border border-white/10 bg-[#0D1714] px-1 py-1.5 text-center"
                    >
                      <Icon className="h-3 w-3 text-[#E5C67E]" />
                      <span className="mt-1 text-[7.5px] font-semibold text-[#C8D4CE] truncate max-w-full">
                        {qa.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Floating Morphing Nav Bar */}
              <div className="flex items-center justify-between rounded-full border border-[#D8B467]/30 bg-[#0B1714] px-2 py-1">
                <div className="inline-flex items-center gap-1 rounded-full border border-[#D8B467]/45 bg-gradient-to-b from-[#1E5D4E] to-[#123D33] px-2.5 py-1 text-[8.5px] font-bold text-[#F5DFA4]">
                  <Landmark className="h-2.5 w-2.5" />
                  <span>{copy.navHome}</span>
                </div>
                <BookOpen className="h-3 w-3 text-[#7F948A]" />
                <HandHeart className="h-3 w-3 text-[#7F948A]" />
                <NoorakRubMark className="me-1 h-3 w-3 text-[#7F948A]" />
              </div>
            </div>

            {/* Bottom Home Indicator */}
            <div className="flex justify-center pt-1 pb-1.5">
              <span aria-hidden="true" className="h-1 w-16 rounded-full bg-white/25" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
