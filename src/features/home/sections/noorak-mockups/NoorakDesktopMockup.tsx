"use client";

import React, { useState } from "react";
import {
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  Clock,
  Compass,
  Heart,
  MapPin,
  Minus,
  Moon,
  Plus,
  Settings,
  Square,
  X,
} from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";

function NoorakRubMark({ className = "h-3 w-3" }: { className?: string }) {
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
 * Interactive replica of the Noorak Windows Desktop Hero mockup from islamic_app_landing,
 * featuring the Sanctuary Dynamic Island bar, Hero Cockpit, HeroDayArc, and interactive prayer log.
 */
export const NoorakDesktopMockup = () => {
  const { locale } = useTranslation();
  const isAr = locale === "ar";
  const [islandExpanded, setIslandExpanded] = useState(false);
  const [salawatCount, setSalawatCount] = useState(0);
  const [loggedPrayers, setLoggedPrayers] = useState<Record<string, boolean>>({});

  const togglePrayer = (key: string) => {
    setLoggedPrayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const loggedCount = Object.values(loggedPrayers).filter(Boolean).length;

  const copy = isAr
    ? {
        brand: "نُورَك",
        beta: "تجريبي",
        tagline: "رفيقك اليومي في الذكر والصلاة والقرآن",
        navHome: "الرئيسية",
        quran: "القرآن",
        azkar: "الأذكار",
        hadith: "الأحاديث",
        settings: "الإعدادات",
        location: "الإسماعيلية، مصر",
        hijri: "١ رجب ١٤٤٨ هـ",
        nextPrayer: "الصلاة القادمة",
        timeOfDay: "نور الضحى والنهار",
        fajr: "الفجر",
        fajrTime: "٠٥:٠٩ ص",
        remaining: "يتبقى",
        todayPrayers: "صلوات اليوم",
        todayAzkar: "أذكار اليوم",
        salawat: "صلِّ على النبي ﷺ",
        weeklyLog: "سجل الأسبوع",
        khatma: "ختمة القرآن",
        khatmaSub: "الفاتحة • ج ١",
        dayArc: "قوس اليوم",
        lastThird: "الثلث الأخير: ٠١:٠٢ ص",
        countSuffix: "صلوات",
        sunriseBadge: "شروق",
        loggedBadge: "صُلّيت ✓",
        logAction: "سجّلها",
        qibla: "القبلة",
        mosques: "المساجد",
        log: "سجل الصلاة",
        tasbeeh: "التسبيح",
        eveningAzkar: "أذكار المساء",
        azkarDone: "أتممت هذه الأذكار بحمد الله",
        wirdTitle: "الوِرد اليومي",
        wirdPage: "ص ١ • الفاتحة",
        islandSub: "الجزيرة التفاعلية v3 · اضغط للتوسيع",
        prayers: [
          { key: "fajr", label: "الفجر", time: "٠٥:٠٨ ص", isSunrise: false },
          { key: "sunrise", label: "الشروق", time: "٠٦:٤١ ص", isSunrise: true },
          { key: "dhuhr", label: "الظهر", time: "١١:٤٨ ص", isSunrise: false },
          { key: "asr", label: "العصر", time: "٠٢:٣٤ م", isSunrise: false },
          { key: "maghrib", label: "المغرب", time: "٠٤:٥٢ م", isSunrise: false },
          { key: "isha", label: "العشاء", time: "٠٦:١٦ م", isSunrise: false },
        ],
      }
    : {
        brand: "Noorak",
        beta: "BETA",
        tagline: "Daily Worship Sanctuary",
        navHome: "Home",
        quran: "Quran",
        azkar: "Azkar",
        hadith: "Hadith",
        settings: "Settings",
        location: "Ismailia, Egypt",
        hijri: "1 Rajab 1448 AH",
        nextPrayer: "Next Prayer",
        timeOfDay: "Midday Radiance",
        fajr: "Fajr",
        fajrTime: "05:09 AM",
        remaining: "Remaining",
        todayPrayers: "Today's Prayers",
        todayAzkar: "Today's Azkar",
        salawat: "Salawat ﷺ",
        weeklyLog: "Weekly Log",
        khatma: "Quran Khatma",
        khatmaSub: "Al-Fatihah • J1",
        dayArc: "Day Arc",
        lastThird: "Last Third: 01:02 AM",
        countSuffix: "prayers",
        sunriseBadge: "Sunrise",
        loggedBadge: "Prayed ✓",
        logAction: "Log",
        qibla: "Qibla",
        mosques: "Mosques",
        log: "Log",
        tasbeeh: "Tasbeeh",
        eveningAzkar: "Evening Azkar",
        azkarDone: "Completed Alhamdulillah",
        wirdTitle: "Daily Wird",
        wirdPage: "P.1 • Al-Fatihah",
        islandSub: "Sanctuary Deck v3 · Click to expand",
        prayers: [
          { key: "fajr", label: "Fajr", time: "05:08 AM", isSunrise: false },
          { key: "sunrise", label: "Sunrise", time: "06:41 AM", isSunrise: true },
          { key: "dhuhr", label: "Dhuhr", time: "11:48 AM", isSunrise: false },
          { key: "asr", label: "Asr", time: "02:34 PM", isSunrise: false },
          { key: "maghrib", label: "Maghrib", time: "04:52 PM", isSunrise: false },
          { key: "isha", label: "Isha", time: "06:16 PM", isSunrise: false },
        ],
      };

  const weekdayChars = isAr ? ["ر", "ث", "ن", "ج", "س", "ج", "خ"] : ["W", "T", "M", "S", "S", "F", "T"];

  return (
    <div className="flex w-full flex-col items-center select-none">
      {/* Floating Dynamic Island Bar */}
      <div className="mb-2 flex w-full flex-col items-center">
        <div
          className={`w-full border border-[#D8B467]/50 bg-gradient-to-b from-[#0E261E] via-[#0B1E18] to-[#081511] shadow-xl transition-all duration-200 ${
            islandExpanded ? "max-w-[320px] rounded-2xl p-2" : "max-w-[250px] rounded-full px-2.5 py-1"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <NoorakRubMark className="h-3 w-3 text-[#E0B866] shrink-0" />
            <div className="flex items-center gap-1.5">
              <span className="text-[9px] font-bold text-[#F7F3EA]">
                {copy.fajr} • {copy.fajrTime}
              </span>
              <span className="rounded-full border border-[#D8B467]/45 bg-[#05100C] px-1.5 py-[1px] text-[8.5px] font-extrabold text-[#F5DFA4] tabular-nums">
                10:31:20
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIslandExpanded((v) => !v)}
              aria-label="Toggle Dynamic Island"
              className="flex h-4 w-4 items-center justify-center rounded-full border border-[#D8B467]/35 bg-[#0A1A14] text-[#D8B467] hover:border-[#D8B467] cursor-pointer"
            >
              {islandExpanded ? <ChevronUp className="h-2.5 w-2.5" /> : <ChevronDown className="h-2.5 w-2.5" />}
            </button>
          </div>
          {islandExpanded && (
            <div className="mt-1.5 border-t border-[#D8B467]/20 pt-1.5 text-center text-[8px] text-[#E5C67E]">
              {copy.islandSub}
            </div>
          )}
        </div>
      </div>

      {/* Main Windows Desktop Window */}
      <div className="w-full overflow-hidden rounded-xl border border-[#D8B467]/45 bg-[#07100D] shadow-[0_24px_60px_rgba(0,0,0,0.8)]">
        {/* 1. Basmala Top Frieze */}
        <div className="flex items-center justify-center gap-2 border-b border-[#D8B467]/15 bg-[#040A08] px-3 py-1">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D8B467]/35" />
          <p lang="ar" dir="rtl" className="text-[9px] text-[#E5C67E]/90">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D8B467]/35" />
        </div>

        {/* 2. Top Nav Bar */}
        <div className="relative border-b border-[#D8B467]/25 bg-[#060E0B] px-2.5 py-1.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <div className="flex h-5 w-5 items-center justify-center rounded-md border border-[#D8B467]/50 bg-[#0D1E18] text-[#E5C67E]">
                <NoorakRubMark className="h-3 w-3" />
              </div>
              <div className="flex items-center gap-1">
                <span className="text-[10.5px] font-bold text-[#F4EFE4]">{copy.brand}</span>
                <span className="rounded-sm border border-[#D8B467]/55 bg-[#20261D] px-1 py-[0.5px] text-[6.5px] font-extrabold text-[#F5DFA4]">
                  {copy.beta}
                </span>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-1 rounded-full border border-[#D8B467]/30 bg-[#0A1511] px-1.5 py-0.5 text-[7px]">
              <span className="rounded-full border border-[#D8B467]/35 bg-[#15352B] px-1.5 py-0.5 font-bold text-[#F5DFA4]">
                {copy.navHome}
              </span>
              <span className="text-[#9EB0A7] px-1">{copy.quran}</span>
              <span className="text-[#9EB0A7] px-1">{copy.azkar}</span>
              <span className="text-[#9EB0A7] px-1">{copy.hadith}</span>
            </div>

            <div className="flex items-center gap-1">
              <span className="inline-flex h-4 items-center gap-0.5 rounded-full border border-[#2A8772]/60 bg-[#154A3D] px-1.5 text-[7px] font-bold text-[#FBF7EE]">
                <Settings className="h-2 w-2 text-[#F2D184]" />
                <span>{copy.settings}</span>
              </span>
              <div dir="ltr" className="flex items-center gap-1 ps-1 text-[#8EA298]">
                <Minus className="h-2.5 w-2.5" />
                <Square className="h-2 w-2" />
                <X className="h-2.5 w-2.5" />
              </div>
            </div>
          </div>
        </div>

        {/* 3. Desktop Workspace Body */}
        <div className="space-y-2 p-2.5 text-start">
          {/* Hero Cockpit Card */}
          <div className="rounded-xl border border-[#D8B467]/35 bg-gradient-to-br from-[#191B26] via-[#242131] to-[#151822] p-2.5 space-y-2">
            <div className="grid grid-cols-12 items-center gap-2">
              <div className="col-span-5 space-y-1.5">
                <div className="flex flex-wrap items-center gap-1 text-[7px]">
                  <span className="inline-flex items-center gap-0.5 rounded-full border border-white/15 bg-black/25 px-1.5 py-0.5 text-[#E8ECEA]">
                    <MapPin className="h-2 w-2 text-[#E0B866]" />
                    <span>{copy.location}</span>
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="rounded-sm bg-[#D89A3C] px-1 text-[6.5px] font-extrabold text-[#121016]">
                      {copy.nextPrayer}
                    </span>
                  </div>
                  <div className="mt-0.5 flex items-baseline gap-1">
                    <span className="text-sm font-bold text-[#FBF7EE]">{copy.fajr}</span>
                    <span className="text-[10px] font-bold text-[#F5DFA4] tabular-nums">{copy.fajrTime}</span>
                  </div>
                  <div className="mt-1 inline-flex items-center gap-1 rounded-full border border-[#D8B467]/50 bg-[#141720] px-2 py-0.5 text-[7.5px]">
                    <Clock className="h-2 w-2 text-[#E0B866]" />
                    <span className="text-[#C8CED8]">{copy.remaining}</span>
                    <span className="font-extrabold text-[#F5DFA4] tabular-nums">10:36:08</span>
                  </div>
                </div>
              </div>

              <div className="col-span-7 space-y-1.5">
                <div className="grid grid-cols-3 gap-1">
                  <div className="rounded-lg border border-[#D8B467]/25 bg-black/25 p-1 text-center">
                    <p className="text-[6.5px] text-[#B8C4BE] truncate">{copy.todayPrayers}</p>
                    <p className="text-[9.5px] font-extrabold text-[#FBF7EE] tabular-nums">5 / {loggedCount}</p>
                  </div>
                  <div className="rounded-lg border border-[#D8B467]/25 bg-black/25 p-1 text-center">
                    <p className="text-[6.5px] text-[#B8C4BE] truncate">{copy.todayAzkar}</p>
                    <p className="text-[9.5px] font-extrabold text-[#6EE7B7] tabular-nums">7 / 7</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSalawatCount((c) => c + 1)}
                    className="rounded-lg border border-[#D8B467]/35 bg-black/30 p-1 text-center hover:border-[#D8B467] cursor-pointer"
                  >
                    <p className="truncate text-[6.5px] text-[#E5C67E]">{copy.salawat}</p>
                    <p className="text-[9.5px] font-extrabold text-[#F5DFA4] tabular-nums">
                      {salawatCount} <span className="text-[7.5px] text-[#E0B866]">+1</span>
                    </p>
                  </button>
                </div>

                <div className="grid grid-cols-12 gap-1">
                  <div className="col-span-7 rounded-lg border border-[#D8B467]/20 bg-black/25 p-1.5">
                    <div className="flex items-center justify-between text-[6.5px]">
                      <span className="text-[#D8E0DC] font-semibold">{copy.weeklyLog}</span>
                      <span className="text-[#E5C67E] tabular-nums">2/35</span>
                    </div>
                    <div className="mt-1 grid grid-cols-7 gap-0.5">
                      {weekdayChars.map((ch, idx) => (
                        <div key={`${ch}-${idx}`} className="flex flex-col items-center gap-0.5">
                          <div className="flex h-3 w-1.5 items-end rounded-full border border-white/15 bg-black/30 p-[0.5px]">
                            <div
                              className="w-full rounded-full bg-[#D8B467]"
                              style={{ height: idx === 0 ? "55%" : idx === 4 ? "80%" : "25%" }}
                            />
                          </div>
                          <span className="text-[5.5px] text-[#92A49B]">{ch}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="col-span-5 flex items-center justify-between gap-1 rounded-lg border border-[#D8B467]/20 bg-black/25 p-1.5">
                    <div>
                      <p className="text-[6.5px] font-bold text-[#F4EFE4]">{copy.khatma}</p>
                      <p className="text-[6px] text-[#92A49B]">{copy.khatmaSub}</p>
                    </div>
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-[#D8B467]/60 text-[6.5px] font-bold text-[#F5DFA4]">
                      0.1%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Day Arc Timeline */}
            <div className="border-t border-white/10 pt-1.5">
              <div className="flex items-center justify-between text-[6.5px] mb-1">
                <span className="text-[#C8CED8] font-semibold">{copy.dayArc}</span>
                <span className="inline-flex items-center gap-1 text-[#E5C67E]">
                  <Moon className="h-2 w-2" />
                  <span>{copy.lastThird}</span>
                </span>
              </div>
              <div className="relative flex items-center justify-between px-2">
                <span className="absolute inset-x-3 top-1 h-[1px] bg-gradient-to-r from-[#D8B467] via-[#E0B866] to-[#D8B467]/40" />
                {copy.prayers.map((p, idx) => (
                  <div key={p.key} className="relative flex flex-col items-center">
                    <span
                      className={`h-2 w-2 rounded-full border ${
                        idx === copy.prayers.length - 1
                          ? "border-[#FBF7EE] bg-[#E0B866]"
                          : "border-[#F5DFA4]/70 bg-[#D8B467]"
                      }`}
                    />
                    <span className="mt-0.5 text-[6px] text-[#D8E0DC]">{p.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 6-Card Prayer Row */}
          <div className="grid grid-cols-6 gap-1">
            {copy.prayers.map((p) => {
              const isLogged = Boolean(loggedPrayers[p.key]);
              return (
                <div
                  key={p.key}
                  className={`flex flex-col items-center justify-between rounded-lg border px-1 py-1 text-center ${
                    p.isSunrise
                      ? "border-[#D8B467]/45 bg-[#12201A]"
                      : isLogged
                        ? "border-[#2A8772]/65 bg-[#0F2A22]"
                        : "border-[#D8B467]/20 bg-[#0C1713]"
                  }`}
                >
                  <span className="text-[6.5px] font-semibold text-[#9EB0A7]">{p.label}</span>
                  <span className="text-[6.5px] font-bold text-[#F4EFE4] tabular-nums">{p.time}</span>
                  {p.isSunrise ? (
                    <span className="mt-0.5 w-full rounded-sm bg-[#272213] text-[5.5px] font-bold text-[#E5C67E]">
                      {copy.sunriseBadge}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => togglePrayer(p.key)}
                      className={`mt-0.5 flex w-full items-center justify-center gap-0.5 rounded-sm py-[1px] text-[5.5px] font-bold cursor-pointer ${
                        isLogged ? "bg-[#10B981]/20 text-[#6EE7B7]" : "bg-[#11241E] text-[#84D8BE]"
                      }`}
                    >
                      {isLogged ? <Check className="h-2 w-2" /> : <Plus className="h-2 w-2" />}
                      <span>{isLogged ? copy.loggedBadge : copy.logAction}</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Quick Shortcuts + Bottom Wird Row */}
          <div className="grid grid-cols-4 gap-1">
            {[
              { label: copy.qibla, icon: Compass },
              { label: copy.mosques, icon: MapPin },
              { label: copy.log, icon: Calendar },
              { label: copy.tasbeeh, icon: NoorakRubMark },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-md border border-[#D8B467]/20 bg-[#0B1612] px-1.5 py-1 text-[6.5px] text-[#E8ECEA]"
                >
                  <span className="inline-flex items-center gap-1 truncate">
                    <Icon className="h-2 w-2 shrink-0 text-[#D8B467]" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  <ChevronLeft className="h-2 w-2 text-[#8EA298]" />
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <div className="rounded-lg border-t-2 border-x border-b border-t-[#10B981]/75 border-x-[#D8B467]/20 border-b-[#D8B467]/20 bg-[#0B1914] p-1.5">
              <span className="inline-flex items-center gap-1 text-[7px] font-bold text-[#6EE7B7]">
                <Heart className="h-2 w-2" />
                <span>{copy.eveningAzkar}</span>
              </span>
              <p className="mt-0.5 text-[7px] font-bold text-[#6EE7B7]">✓ {copy.azkarDone}</p>
            </div>
            <div className="rounded-lg border border-[#D8B467]/25 bg-[#0A1511] p-1.5 text-center">
              <div className="flex items-center justify-between text-[6.5px]">
                <span className="font-bold text-[#E5C67E]">{copy.wirdTitle}</span>
                <span className="text-[#D8B467]">{copy.wirdPage}</span>
              </div>
              <p dir="rtl" className="mt-0.5 text-[8.5px] text-[#F4EFE4] truncate">
                اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
