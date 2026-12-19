"use client";

import React, { useActionState, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Award,
  Briefcase,
  CheckCircle2,
  Layers,
  MessageSquareQuote,
  Plus,
  Save,
  Sparkles,
  Trash2,
  UserCheck,
} from "lucide-react";
import type {
  CertificateModel,
  ExperienceItem,
  RecommendationModel,
  SkillCategoryModel,
} from "@/data/portfolioData";
import type { AdminVaultRecord } from "@/lib/cms/admin-queries";
import type { ProfileSettingsBundle } from "@/lib/cms/types";
import {
  BilingualSplitField,
  MediaUploadField,
  StudioPageHeader,
} from "@/features/admin/ui/StudioPrimitives";
import {
  deleteCareerEntryAction,
  saveProfileSettingsAction,
  upsertCareerEntryAction,
  type VaultActionState,
} from "./actions";

const INITIAL_VAULT_STATE: VaultActionState = { status: "idle" };

interface VaultWorkbenchProps {
  profile: ProfileSettingsBundle;
  experiences: AdminVaultRecord<ExperienceItem>[];
  skillCategories: AdminVaultRecord<SkillCategoryModel>[];
  certifications: AdminVaultRecord<CertificateModel>[];
  recommendations: AdminVaultRecord<RecommendationModel>[];
  fromFallback: boolean;
}

export function VaultWorkbench({
  profile,
  experiences,
  skillCategories,
  certifications,
  recommendations,
  fromFallback,
}: VaultWorkbenchProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<
    "profile" | "experience" | "skills" | "certificates" | "reviews"
  >("profile");
  const [profileState, profileAction, isSavingProfile] = useActionState(
    saveProfileSettingsAction,
    INITIAL_VAULT_STATE
  );
  const [isPending, startTransition] = useTransition();
  const [toast, setToast] = useState<string | null>(null);

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  // Local drafts for inline collection editors
  const [expList, setExpList] = useState(experiences);
  const [skillList, setSkillList] = useState(skillCategories);
  const [certList, setCertList] = useState(certifications);
  const [recList, setRecList] = useState(recommendations);

  const handleSaveEntry = <
    T extends
      | ExperienceItem
      | SkillCategoryModel
      | CertificateModel
      | RecommendationModel,
  >(
    rec: AdminVaultRecord<T>
  ) => {
    startTransition(async () => {
      const res = await upsertCareerEntryAction({
        id: rec.id,
        kind: rec.kind,
        sortOrder: rec.sortOrder,
        isPublished: rec.isPublished,
        payload: rec.payload,
      });
      if (!res.ok) {
        flash(res.error ?? "Failed to save entry");
      } else {
        router.refresh();
        flash(`Saved ${rec.kind} (${rec.id}) & revalidated live cache.`);
      }
    });
  };

  const handleDeleteEntry = (
    id: string,
    removeLocal: () => void
  ) => {
    if (!window.confirm(`Delete entry "${id}"?`)) return;
    startTransition(async () => {
      const res = await deleteCareerEntryAction(id);
      if (res.ok) {
        removeLocal();
        router.refresh();
        flash(`Deleted ${id}.`);
      } else {
        flash(res.error ?? "Delete failed");
      }
    });
  };

  const info = profile.personalInfo;

  return (
    <div className="space-y-7">
      <StudioPageHeader
        trackNumber="05"
        eyebrow="IDENTITY, CAREER & SOCIAL PROOF"
        title="Profile & Credibility"
        accent="Vault."
        subtitle="Manage Hero availability status, CV PDF uploads, career timeline milestones, technical domains, certifications, and verified client/LinkedIn endorsements."
      />

      {fromFallback && (
        <div className="p-4 border border-[#DDA15E]/40 bg-[#10171D] flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs text-gray-200">
            Currently previewing static defaults from{" "}
            <span className="text-[#E9B97E]">src/data/portfolioData.ts</span>.
            Run 1-Click Seed to populate all entries in Supabase at once.
          </p>
          <Link
            href="/admin/settings"
            className="px-3.5 py-1.5 bg-[#090D10] border border-[#DDA15E] font-mono text-xs text-[#E9B97E] hover:bg-[#DDA15E] hover:text-[#090D10] inline-flex items-center gap-1.5 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>1-Click Seed</span>
          </Link>
        </div>
      )}

      {toast && (
        <div className="px-4 py-2.5 bg-[#10171D] border border-[#DDA15E]/40 font-mono text-xs text-[#E9B97E]">
          ✦ {toast}
        </div>
      )}

      {/* Vault Tab Navigation */}
      <div className="flex flex-wrap border-b border-white/10 font-mono text-xs">
        {[
          { id: "profile" as const, label: "Profile, Badge & CV", icon: UserCheck },
          {
            id: "experience" as const,
            label: `Experience (${expList.length})`,
            icon: Briefcase,
          },
          {
            id: "skills" as const,
            label: `Skill Domains (${skillList.length})`,
            icon: Layers,
          },
          {
            id: "certificates" as const,
            label: `Certificates (${certList.length})`,
            icon: Award,
          },
          {
            id: "reviews" as const,
            label: `Endorsements (${recList.length})`,
            icon: MessageSquareQuote,
          },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 border-b-2 inline-flex items-center gap-2 transition-colors cursor-pointer ${
                active
                  ? "border-b-[#DDA15E] bg-[#10171D] text-[#E9B97E] font-bold"
                  : "border-b-transparent text-gray-400 hover:text-white"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: PROFILE, AVAILABILITY & CV */}
      {activeTab === "profile" && (
        <form action={profileAction} className="space-y-6">
          {profileState.status !== "idle" && profileState.message && (
            <div
              role="status"
              className={`p-3.5 border font-mono text-xs flex items-center gap-2 ${
                profileState.status === "saved"
                  ? "border-emerald-500/40 bg-emerald-950/35 text-emerald-200"
                  : "border-red-500/40 bg-red-950/35 text-red-200"
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{profileState.message}</span>
            </div>
          )}

          {/* Hero Availability Banner Controls */}
          <div className="p-5 border border-[#DDA15E]/35 bg-[#10171D] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-mono text-xs font-bold text-[#E9B97E]">
                  HERO AVAILABILITY STATUS PILL
                </div>
                <p className="text-xs text-gray-400">
                  Controls the live pulsing emerald dot and bilingual status pill
                  on the Homepage Hero.
                </p>
              </div>
              <label className="inline-flex items-center gap-2.5 px-3.5 py-2 bg-[#090D10] border border-white/15 font-mono text-xs text-white cursor-pointer">
                <input
                  type="checkbox"
                  name="isAvailable"
                  defaultChecked={profile.isAvailable}
                  className="accent-[#DDA15E]"
                />
                <span>Available (Pulsing Emerald Dot)</span>
              </label>
            </div>

            <BilingualSplitField
              label="Hero Availability Status Text"
              nameEn="availabilityTextEn"
              nameAr="availabilityTextAr"
              defaultValueEn={profile.availabilityTextEn}
              defaultValueAr={profile.availabilityTextAr}
              mono
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <MediaUploadField
              label="Resume / CV PDF Document (portfolio-documents bucket)"
              name="cvUrl"
              defaultValue={profile.cvUrl}
              bucket="portfolio-documents"
              folder="cv"
              accept="application/pdf"
            />
            <MediaUploadField
              label="About Page Studio Portrait"
              name="profileImage"
              defaultValue={info.profileImage}
              bucket="portfolio-media"
              folder="profile"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-5 border border-white/[0.08] bg-[#10171D]/75 font-mono text-xs">
            <div className="space-y-1.5">
              <label className="block text-[10.5px] uppercase text-gray-300">
                Brand Name
              </label>
              <input
                type="text"
                name="name"
                defaultValue={info.name}
                className="w-full h-10 px-3 bg-[#090D10] border border-white/15 text-white"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-[10.5px] uppercase text-gray-300">
                Full Legal Name
              </label>
              <input
                type="text"
                name="fullName"
                defaultValue={info.fullName}
                className="w-full h-10 px-3 bg-[#090D10] border border-white/15 text-white"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-[10.5px] uppercase text-gray-300">
                Public Contact Email
              </label>
              <input
                type="email"
                name="email"
                defaultValue={info.email}
                className="w-full h-10 px-3 bg-[#090D10] border border-white/15 text-white"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-[10.5px] uppercase text-gray-300">
                WhatsApp / Phone
              </label>
              <input
                type="text"
                name="phone"
                defaultValue={info.phone}
                className="w-full h-10 px-3 bg-[#090D10] border border-white/15 text-white"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-[10.5px] uppercase text-gray-300">
                LinkedIn Profile URL
              </label>
              <input
                type="text"
                name="linkedinUrl"
                defaultValue={info.linkedinUrl}
                className="w-full h-10 px-3 bg-[#090D10] border border-white/15 text-white"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-[10.5px] uppercase text-gray-300">
                GitHub Profile URL
              </label>
              <input
                type="text"
                name="githubUrl"
                defaultValue={info.githubUrl}
                className="w-full h-10 px-3 bg-[#090D10] border border-white/15 text-white"
              />
            </div>
          </div>

          <BilingualSplitField
            label="Professional Title"
            nameEn="title"
            nameAr="titleAr"
            defaultValueEn={info.title}
            defaultValueAr={info.titleAr ?? ""}
          />

          <BilingualSplitField
            label="Location"
            nameEn="location"
            nameAr="locationAr"
            defaultValueEn={info.location}
            defaultValueAr={info.locationAr ?? ""}
          />

          <BilingualSplitField
            label="Bio Summary Headline"
            nameEn="summaryHeadline"
            nameAr="summaryHeadlineAr"
            defaultValueEn={info.summaryHeadline}
            defaultValueAr={info.summaryHeadlineAr ?? ""}
          />

          <BilingualSplitField
            label="Detailed Executive Bio"
            nameEn="summaryDetails"
            nameAr="summaryDetailsAr"
            defaultValueEn={info.summaryDetails}
            defaultValueAr={info.summaryDetailsAr ?? ""}
            multiline
            rows={4}
          />

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSavingProfile}
              className="min-h-[44px] px-6 py-2.5 bg-[#DDA15E] hover:bg-[#E9B97E] text-[#090D10] font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#DDA15E]/15"
            >
              <Save className="w-4 h-4" />
              <span>
                {isSavingProfile ? "Saving Profile..." : "Save Profile & Badge"}
              </span>
            </button>
          </div>
        </form>
      )}

      {/* TAB 2: EXPERIENCE TIMELINE */}
      {activeTab === "experience" && (
        <div className="space-y-5">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() =>
                setExpList((prev) => [
                  {
                    id: `exp-${Date.now()}`,
                    kind: "experience",
                    sortOrder: 0,
                    isPublished: true,
                    payload: {
                      title: "Senior Software Engineer",
                      titleAr: "مهندس برمجيات أول",
                      company: "Venture / Studio",
                      companyAr: "اسم الشركة",
                      date: "2026 – Present",
                      dateAr: "2026 – الآن",
                      startDate: "2026-11",
                      descriptionPoints: ["Key engineering achievement."],
                      descriptionPointsAr: ["إنجاز هندسي رئيسي."],
                    },
                  },
                  ...prev,
                ])
              }
              className="min-h-[40px] px-4 py-2 bg-[#DDA15E] text-[#090D10] font-mono text-xs font-bold uppercase inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Role Milestone</span>
            </button>
          </div>

          {expList.map((rec, idx) => (
            <div
              key={rec.id}
              className="p-5 border border-white/[0.08] bg-[#10171D]/85 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.08]">
                <span className="font-mono text-xs text-[#DDA15E] font-bold">
                  ROLE 0{idx + 1} · {rec.id}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => handleSaveEntry(rec)}
                    className="px-3.5 py-1.5 bg-[#DDA15E] hover:bg-[#E9B97E] text-[#090D10] font-mono text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save Role</span>
                  </button>
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() =>
                      handleDeleteEntry(rec.id, () =>
                        setExpList((p) => p.filter((x) => x.id !== rec.id))
                      )
                    }
                    className="p-1.5 bg-[#090D10] border border-white/10 text-gray-400 hover:text-red-300 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={rec.payload.title}
                  onChange={(e) => {
                    const v = e.target.value;
                    setExpList((p) =>
                      p.map((x, i) =>
                        i === idx
                          ? { ...x, payload: { ...x.payload, title: v } }
                          : x
                      )
                    );
                  }}
                  placeholder="Role Title EN"
                  className="h-9 px-3 bg-[#090D10] border border-white/12 text-xs text-white"
                />
                <input
                  type="text"
                  dir="rtl"
                  value={rec.payload.titleAr ?? ""}
                  onChange={(e) => {
                    const v = e.target.value;
                    setExpList((p) =>
                      p.map((x, i) =>
                        i === idx
                          ? { ...x, payload: { ...x.payload, titleAr: v } }
                          : x
                      )
                    );
                  }}
                  placeholder="المسمى الوظيفي AR"
                  className="h-9 px-3 bg-[#090D10] border border-white/12 text-xs text-white"
                />
                <input
                  type="text"
                  value={rec.payload.company}
                  onChange={(e) => {
                    const v = e.target.value;
                    setExpList((p) =>
                      p.map((x, i) =>
                        i === idx
                          ? { ...x, payload: { ...x.payload, company: v } }
                          : x
                      )
                    );
                  }}
                  placeholder="Company / Venture EN"
                  className="h-9 px-3 bg-[#090D10] border border-white/12 text-xs text-white"
                />
                <input
                  type="text"
                  dir="rtl"
                  value={rec.payload.companyAr ?? ""}
                  onChange={(e) => {
                    const v = e.target.value;
                    setExpList((p) =>
                      p.map((x, i) =>
                        i === idx
                          ? { ...x, payload: { ...x.payload, companyAr: v } }
                          : x
                      )
                    );
                  }}
                  placeholder="الشركة / المشروع AR"
                  className="h-9 px-3 bg-[#090D10] border border-white/12 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 font-mono text-xs">
                <input
                  type="text"
                  value={rec.payload.date}
                  onChange={(e) => {
                    const v = e.target.value;
                    setExpList((p) =>
                      p.map((x, i) =>
                        i === idx
                          ? { ...x, payload: { ...x.payload, date: v } }
                          : x
                      )
                    );
                  }}
                  placeholder="Display Date EN"
                  className="h-9 px-3 bg-[#090D10] border border-white/12 text-white"
                />
                <input
                  type="text"
                  dir="rtl"
                  value={rec.payload.dateAr ?? ""}
                  onChange={(e) => {
                    const v = e.target.value;
                    setExpList((p) =>
                      p.map((x, i) =>
                        i === idx
                          ? { ...x, payload: { ...x.payload, dateAr: v } }
                          : x
                      )
                    );
                  }}
                  placeholder="التاريخ بالعربية"
                  className="h-9 px-3 bg-[#090D10] border border-white/12 text-white"
                />
                <input
                  type="text"
                  value={rec.payload.startDate}
                  onChange={(e) => {
                    const v = e.target.value;
                    setExpList((p) =>
                      p.map((x, i) =>
                        i === idx
                          ? { ...x, payload: { ...x.payload, startDate: v } }
                          : x
                      )
                    );
                  }}
                  placeholder="Start YYYY-MM"
                  className="h-9 px-3 bg-[#090D10] border border-white/12 text-white"
                />
                <input
                  type="text"
                  value={rec.payload.endDate ?? ""}
                  onChange={(e) => {
                    const v = e.target.value;
                    setExpList((p) =>
                      p.map((x, i) =>
                        i === idx
                          ? {
                              ...x,
                              payload: {
                                ...x.payload,
                                endDate: v || undefined,
                              },
                            }
                          : x
                      )
                    );
                  }}
                  placeholder="End YYYY-MM (blank = Present)"
                  className="h-9 px-3 bg-[#090D10] border border-white/12 text-white"
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                <textarea
                  rows={4}
                  value={rec.payload.descriptionPoints.join("\n")}
                  onChange={(e) => {
                    const pts = e.target.value.split(/\r?\n/).filter(Boolean);
                    setExpList((p) =>
                      p.map((x, i) =>
                        i === idx
                          ? {
                              ...x,
                              payload: { ...x.payload, descriptionPoints: pts },
                            }
                          : x
                      )
                    );
                  }}
                  placeholder="Impact bullets EN (1 per line)"
                  className="p-3 bg-[#090D10] border border-white/12 text-xs text-white"
                />
                <textarea
                  rows={4}
                  dir="rtl"
                  value={(rec.payload.descriptionPointsAr ?? []).join("\n")}
                  onChange={(e) => {
                    const pts = e.target.value.split(/\r?\n/).filter(Boolean);
                    setExpList((p) =>
                      p.map((x, i) =>
                        i === idx
                          ? {
                              ...x,
                              payload: {
                                ...x.payload,
                                descriptionPointsAr: pts,
                              },
                            }
                          : x
                      )
                    );
                  }}
                  placeholder="نقاط الإنجاز بالعربية (نقطة في كل سطر)"
                  className="p-3 bg-[#090D10] border border-white/12 text-xs text-white"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: SKILL DOMAINS */}
      {activeTab === "skills" && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() =>
                setSkillList((prev) => [
                  ...prev,
                  {
                    id: `skill-cat-${Date.now()}`,
                    kind: "skill_category",
                    sortOrder: prev.length,
                    isPublished: true,
                    payload: {
                      title: "New Engineering Domain",
                      titleAr: "مجال تقني جديد",
                      summary: "Domain overview",
                      summaryAr: "ملخص المجال",
                      iconName: "Smartphone",
                      skills: ["Flutter", "Clean Architecture"],
                    },
                  },
                ])
              }
              className="min-h-[40px] px-4 py-2 bg-[#DDA15E] text-[#090D10] font-mono text-xs font-bold uppercase inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Skill Domain</span>
            </button>
          </div>

          {skillList.map((rec, idx) => (
            <div
              key={rec.id}
              className="p-5 border border-white/[0.08] bg-[#10171D]/85 space-y-3"
            >
              <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
                <span className="font-mono text-xs text-[#DDA15E] font-bold">
                  0{idx + 1} · {rec.payload.title}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => handleSaveEntry(rec)}
                    className="px-3 py-1 bg-[#DDA15E] text-[#090D10] font-mono text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleDeleteEntry(rec.id, () =>
                        setSkillList((p) => p.filter((x) => x.id !== rec.id))
                      )
                    }
                    className="p-1.5 bg-[#090D10] border border-white/10 text-gray-400 hover:text-red-300 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={rec.payload.title}
                  onChange={(e) => {
                    const v = e.target.value;
                    setSkillList((p) =>
                      p.map((x, i) =>
                        i === idx
                          ? { ...x, payload: { ...x.payload, title: v } }
                          : x
                      )
                    );
                  }}
                  className="h-9 px-3 bg-[#090D10] border border-white/12 text-xs text-white"
                />
                <input
                  type="text"
                  dir="rtl"
                  value={rec.payload.titleAr ?? ""}
                  onChange={(e) => {
                    const v = e.target.value;
                    setSkillList((p) =>
                      p.map((x, i) =>
                        i === idx
                          ? { ...x, payload: { ...x.payload, titleAr: v } }
                          : x
                      )
                    );
                  }}
                  className="h-9 px-3 bg-[#090D10] border border-white/12 text-xs text-white"
                />
              </div>

              <input
                type="text"
                value={rec.payload.skills.join(", ")}
                onChange={(e) => {
                  const arr = e.target.value
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean);
                  setSkillList((p) =>
                    p.map((x, i) =>
                      i === idx
                        ? { ...x, payload: { ...x.payload, skills: arr } }
                        : x
                    )
                  );
                }}
                placeholder="Comma-separated skills (e.g. Flutter, BLoC, Drift SQLite)"
                className="w-full h-10 px-3 bg-[#090D10] border border-white/12 font-mono text-xs text-gray-100"
              />
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: CERTIFICATES */}
      {activeTab === "certificates" && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                const newId = `cert-${Date.now()}`;
                setCertList((prev) => [
                  {
                    id: newId,
                    kind: "certificate",
                    sortOrder: 0,
                    isPublished: true,
                    payload: {
                      id: newId,
                      title: "Certificate Title",
                      issuer: "Issuing Academy",
                      date: "2026",
                      category: "Mobile",
                      imageUrl: "",
                      skillsAcquired: ["Flutter"],
                    },
                  },
                  ...prev,
                ]);
              }}
              className="min-h-[40px] px-4 py-2 bg-[#DDA15E] text-[#090D10] font-mono text-xs font-bold uppercase inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Certificate</span>
            </button>
          </div>

          {certList.map((rec, idx) => (
            <div
              key={rec.id}
              className="p-5 border border-white/[0.08] bg-[#10171D]/85 space-y-3"
            >
              <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
                <span className="font-mono text-xs text-[#DDA15E] font-bold">
                  {rec.payload.title} · {rec.payload.issuer}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => handleSaveEntry(rec)}
                    className="px-3 py-1 bg-[#DDA15E] text-[#090D10] font-mono text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleDeleteEntry(rec.id, () =>
                        setCertList((p) => p.filter((x) => x.id !== rec.id))
                      )
                    }
                    className="p-1.5 bg-[#090D10] border border-white/10 text-gray-400 hover:text-red-300 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 font-mono text-xs">
                <input
                  type="text"
                  value={rec.payload.title}
                  onChange={(e) => {
                    const v = e.target.value;
                    setCertList((p) =>
                      p.map((x, i) =>
                        i === idx
                          ? { ...x, payload: { ...x.payload, title: v } }
                          : x
                      )
                    );
                  }}
                  placeholder="Certificate Title"
                  className="md:col-span-2 h-9 px-3 bg-[#090D10] border border-white/12 text-white"
                />
                <input
                  type="text"
                  value={rec.payload.issuer}
                  onChange={(e) => {
                    const v = e.target.value;
                    setCertList((p) =>
                      p.map((x, i) =>
                        i === idx
                          ? { ...x, payload: { ...x.payload, issuer: v } }
                          : x
                      )
                    );
                  }}
                  placeholder="Issuer"
                  className="h-9 px-3 bg-[#090D10] border border-white/12 text-white"
                />
                <select
                  value={rec.payload.category}
                  onChange={(e) => {
                    const v = e.target.value as CertificateModel["category"];
                    setCertList((p) =>
                      p.map((x, i) =>
                        i === idx
                          ? { ...x, payload: { ...x.payload, category: v } }
                          : x
                      )
                    );
                  }}
                  className="h-9 px-3 bg-[#090D10] border border-white/12 text-white"
                >
                  <option value="Mobile">Mobile</option>
                  <option value="Backend">Backend</option>
                  <option value="UI/UX">UI/UX</option>
                  <option value="Tools & Core">Tools & Core</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs">
                <input
                  type="text"
                  value={rec.payload.imageUrl}
                  onChange={(e) => {
                    const v = e.target.value;
                    setCertList((p) =>
                      p.map((x, i) =>
                        i === idx
                          ? { ...x, payload: { ...x.payload, imageUrl: v } }
                          : x
                      )
                    );
                  }}
                  placeholder="Certificate Image URL (/assets/... or Supabase Storage URL)"
                  className="h-9 px-3 bg-[#090D10] border border-white/12 text-white"
                />
                <input
                  type="text"
                  value={rec.payload.skillsAcquired.join(", ")}
                  onChange={(e) => {
                    const arr = e.target.value
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean);
                    setCertList((p) =>
                      p.map((x, i) =>
                        i === idx
                          ? {
                              ...x,
                              payload: { ...x.payload, skillsAcquired: arr },
                            }
                          : x
                      )
                    );
                  }}
                  placeholder="Skills acquired (comma-separated)"
                  className="h-9 px-3 bg-[#090D10] border border-white/12 text-white"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 5: ENDORSEMENTS & PROJECT REVIEWS */}
      {activeTab === "reviews" && (
        <div className="space-y-5">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                const newId = `review-${Date.now()}`;
                setRecList((prev) => [
                  {
                    id: newId,
                    kind: "recommendation",
                    sortOrder: 0,
                    isPublished: true,
                    payload: {
                      id: newId,
                      kind: "project-review",
                      name: "Client Name",
                      nameAr: "اسم العميل",
                      date: "Dec 2026",
                      dateAr: "ديسمبر ٢٠٢٦",
                      rating: 5,
                      avatarInitials: "CN",
                      relationship: "Client · Production Delivery",
                      relationshipAr: "عميل · مشروع إنتاجي",
                      headline: "Founder & Product Owner",
                      headlineAr: "مؤسس ومدير المنتج",
                      pullQuote: "Delivered clean offline-first architecture ahead of schedule.",
                      pullQuoteAr: "تسليم معمارية نظيفة تعمل بدون إنترنت قبل الموعد المحدد.",
                      text: "Full endorsement testimony...",
                      textAr: "نص التوصية الكامل بالعربية...",
                      dossierMetric: "100%",
                      dossierMetricLabel: "On-Time Milestone Delivery",
                      dossierMetricLabelAr: "التزام كامل بمواعيد التسليم",
                    },
                  },
                  ...prev,
                ]);
              }}
              className="min-h-[40px] px-4 py-2 bg-[#DDA15E] text-[#090D10] font-mono text-xs font-bold uppercase inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Endorsement / Review</span>
            </button>
          </div>

          {recList.map((rec, idx) => (
            <div
              key={rec.id}
              className="p-5 border border-white/[0.08] bg-[#10171D]/85 space-y-3"
            >
              <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
                <span className="font-mono text-xs text-[#DDA15E] font-bold">
                  {rec.payload.name} ({rec.payload.kind})
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => handleSaveEntry(rec)}
                    className="px-3.5 py-1 bg-[#DDA15E] text-[#090D10] font-mono text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save Review</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleDeleteEntry(rec.id, () =>
                        setRecList((p) => p.filter((x) => x.id !== rec.id))
                      )
                    }
                    className="p-1.5 bg-[#090D10] border border-white/10 text-gray-400 hover:text-red-300 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 font-mono text-xs">
                <input
                  type="text"
                  value={rec.payload.name}
                  onChange={(e) => {
                    const v = e.target.value;
                    setRecList((p) =>
                      p.map((x, i) =>
                        i === idx
                          ? { ...x, payload: { ...x.payload, name: v } }
                          : x
                      )
                    );
                  }}
                  placeholder="Reviewer Name EN"
                  className="h-9 px-3 bg-[#090D10] border border-white/12 text-white"
                />
                <input
                  type="text"
                  dir="rtl"
                  value={rec.payload.nameAr ?? ""}
                  onChange={(e) => {
                    const v = e.target.value;
                    setRecList((p) =>
                      p.map((x, i) =>
                        i === idx
                          ? { ...x, payload: { ...x.payload, nameAr: v } }
                          : x
                      )
                    );
                  }}
                  placeholder="الاسم بالعربية"
                  className="h-9 px-3 bg-[#090D10] border border-white/12 text-white"
                />
                <select
                  value={rec.payload.kind}
                  onChange={(e) => {
                    const v = e.target.value as RecommendationModel["kind"];
                    setRecList((p) =>
                      p.map((x, i) =>
                        i === idx
                          ? { ...x, payload: { ...x.payload, kind: v } }
                          : x
                      )
                    );
                  }}
                  className="h-9 px-3 bg-[#090D10] border border-white/12 text-white"
                >
                  <option value="project-review">Project Review</option>
                  <option value="linkedin">LinkedIn Verified</option>
                </select>
                <input
                  type="text"
                  value={rec.payload.dossierMetric ?? ""}
                  onChange={(e) => {
                    const v = e.target.value;
                    setRecList((p) =>
                      p.map((x, i) =>
                        i === idx
                          ? {
                              ...x,
                              payload: { ...x.payload, dossierMetric: v },
                            }
                          : x
                      )
                    );
                  }}
                  placeholder="Dossier Metric (e.g. 60 FPS)"
                  className="h-9 px-3 bg-[#090D10] border border-white/12 text-white"
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={rec.payload.pullQuote ?? ""}
                  onChange={(e) => {
                    const v = e.target.value;
                    setRecList((p) =>
                      p.map((x, i) =>
                        i === idx
                          ? { ...x, payload: { ...x.payload, pullQuote: v } }
                          : x
                      )
                    );
                  }}
                  placeholder="Pull Quote EN"
                  className="h-9 px-3 bg-[#090D10] border border-white/12 text-xs text-white"
                />
                <input
                  type="text"
                  dir="rtl"
                  value={rec.payload.pullQuoteAr ?? ""}
                  onChange={(e) => {
                    const v = e.target.value;
                    setRecList((p) =>
                      p.map((x, i) =>
                        i === idx
                          ? {
                              ...x,
                              payload: { ...x.payload, pullQuoteAr: v },
                            }
                          : x
                      )
                    );
                  }}
                  placeholder="الاقتباس البارز AR"
                  className="h-9 px-3 bg-[#090D10] border border-white/12 text-xs text-white"
                />
                <textarea
                  rows={3}
                  value={rec.payload.text ?? ""}
                  onChange={(e) => {
                    const v = e.target.value;
                    setRecList((p) =>
                      p.map((x, i) =>
                        i === idx
                          ? { ...x, payload: { ...x.payload, text: v } }
                          : x
                      )
                    );
                  }}
                  placeholder="Full Testimony EN"
                  className="p-3 bg-[#090D10] border border-white/12 text-xs text-white"
                />
                <textarea
                  rows={3}
                  dir="rtl"
                  value={rec.payload.textAr ?? ""}
                  onChange={(e) => {
                    const v = e.target.value;
                    setRecList((p) =>
                      p.map((x, i) =>
                        i === idx
                          ? { ...x, payload: { ...x.payload, textAr: v } }
                          : x
                      )
                    );
                  }}
                  placeholder="نص التوصية الكامل AR"
                  className="p-3 bg-[#090D10] border border-white/12 text-xs text-white"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
