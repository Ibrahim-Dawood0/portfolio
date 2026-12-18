"use client";

import React, { useState } from "react";
import { CheckCircle2, Smartphone, WifiOff, Zap } from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";
import { NoorakPhoneMockup } from "../noorak-mockups/NoorakPhoneMockup";

type MobileProfileId = "noorak" | "studysync" | "mot7km";

/**
 * Interactive Mobile Apps Showcase (`01`):
 * Pairs a clean, scaled phone frame with a live app selector highlighting
 * iOS & Android delivery metrics, offline readiness, and native-speed UX.
 */
export const MobileAppsPreview = () => {
  const { locale } = useTranslation();
  const isAr = locale === "ar";
  const [selected, setSelected] = useState<MobileProfileId>("noorak");

  const appProfiles: Record<
    MobileProfileId,
    {
      tab: string;
      badge: string;
      title: string;
      summary: string;
      highlights: string[];
      platforms: string;
    }
  > = {
    noorak: {
      tab: isAr ? "تطبيق نُورَك" : "Noorak App",
      badge: "Offline SQLite · iOS & Android",
      title: isAr ? "رفيق يومي يعمل 100% بدون نت" : "100% Offline Daily Companion",
      summary: isAr
        ? "بحث فوري في الآيات والأذكار بواجهة عربي وإنجليزي وسلاسة 60 FPS."
        : "Instant on-device search, crisp Arabic RTL & English UI, zero lag.",
      highlights: isAr
        ? ["حفظ محلي فوري", "إشعارات دقيقة", "أداء 60 FPS ثابت"]
        : ["Instant Local Search", "Exact Prayer Alerts", "Locked 60 FPS"],
      platforms: "iOS 17+ · Android 14",
    },
    studysync: {
      tab: "StudySync",
      badge: "Mobile + AI Tutor",
      title: isAr ? "تطبيق تنظيم دراسي ومذاكرة ذكي" : "Smart Student Companion App",
      summary: isAr
        ? "متابعة المواد والمهام الجامعية مع ردود فورية مرتبطة بمحاضرات الطالب."
        : "Course schedules, daily streaks, and quick instant PDF guidance on mobile.",
      highlights: isAr
        ? ["مزامنة سحابية", "وضع ليلي مريح", "تنبيهات المحاضرات"]
        : ["Cloud Streak Sync", "Calm Dark Mode", "Class Reminders"],
      platforms: "iOS · Android",
    },
    mot7km: {
      tab: isAr ? "تطبيق الموظفين" : "Mot7km Staff",
      badge: "Field & Kitchen Mobile",
      title: isAr ? "تطبيق طلبات المطاعم والكافيهات" : "Live Table & Kitchen Staff App",
      summary: isAr
        ? "الويتر يرسل الطلب من الصالة فيصل للمطبخ والكاشير خلال أجزاء من الثانية."
        : "Floor staff capture table orders right on phone—syncing live to POS.",
      highlights: isAr
        ? ["إدخال طلب بلمسة", "يعمل عند ضعف الشبكة", "مرتبط بالكاشير"]
        : ["2-Tap Table Order", "Wi-Fi Drop Safe", "Direct POS Sync"],
      platforms: "Android · iOS",
    },
  };

  const current = appProfiles[selected];

  return (
    <div className="relative rounded-2xl p-[1px] bg-gradient-to-b from-white/18 via-white/[0.06] to-[#2A6F7D]/35 shadow-xl shadow-black/45 select-none">
      <div className="rounded-[15px] bg-[#070C10] p-3.5 sm:p-4">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
          {/* Interactive Mobile Specs & Selector */}
          <div className="sm:col-span-7 space-y-3 order-2 sm:order-1">
            <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-[#0C1217] border border-white/10">
              {(["noorak", "studysync", "mot7km"] as const).map((id) => {
                const active = selected === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelected(id)}
                    className={`min-h-[38px] sm:min-h-[32px] px-2.5 py-1 rounded-full font-mono text-[10.5px] transition-colors cursor-pointer ${
                      active
                        ? "bg-[#152129] text-white font-bold border border-[#DDA15E]/50"
                        : "text-gray-400 hover:text-gray-200 border border-transparent"
                    }`}
                  >
                    {appProfiles[id].tab}
                  </button>
                );
              })}
            </div>

            <div className="space-y-1.5">
              <div
                dir="ltr"
                className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#DDA15E]"
              >
                <Smartphone className="w-3 h-3" />
                <span>{current.badge}</span>
              </div>
              <h4 className="font-display text-base sm:text-lg font-bold text-white leading-snug">
                {current.title}
              </h4>
              <p className="text-xs text-gray-300 font-light leading-relaxed">
                {current.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-1.5 pt-1">
              {current.highlights.map((item) => (
                <div
                  key={item}
                  className="inline-flex items-center gap-2 text-[11px] font-mono text-gray-200"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div
              dir="ltr"
              className="pt-2 border-t border-white/[0.06] flex flex-wrap items-center gap-3 font-mono text-[10px] text-[#98A8B3]"
            >
              <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                <Zap className="w-3 h-3" />
                <span>60 FPS Native</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <WifiOff className="w-3 h-3 text-[#DDA15E]" />
                <span>Offline Ready</span>
              </span>
              <span>{current.platforms}</span>
            </div>
          </div>

          {/* Crisp Framed Phone Viewport */}
          <div className="sm:col-span-5 order-1 sm:order-2 h-[290px] sm:h-[305px] xl:h-[325px] flex justify-center overflow-hidden">
            <div className="w-[264px] shrink-0 origin-top scale-[0.58] sm:scale-[0.61] xl:scale-[0.65]">
              <NoorakPhoneMockup />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
