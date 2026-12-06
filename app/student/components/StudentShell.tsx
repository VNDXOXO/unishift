"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  CalendarDays,
  CheckCircle2,
  Clock,
  CreditCard,
  GraduationCap,
  MessageSquare,
  ShieldAlert,
  Smartphone,
  Sparkles,
  User,
  Monitor,
  SlidersHorizontal,
} from "lucide-react";
import { useStudent } from "./StudentContext";
import { PersonaId } from "../data/mockData";

const NAV_ITEMS = [
  { href: "/student/gigs", label: "Gigs", icon: Briefcase },
  { href: "/student/timetable", label: "Timetable", icon: CalendarDays },
  { href: "/student/shifts", label: "Shifts", icon: Clock },
  { href: "/student/messages", label: "Messages", icon: MessageSquare },
  { href: "/student/profile", label: "Profile", icon: User },
];

const EXTRA_NAV = [
  { href: "/student/payments", label: "Payments & Ratings", icon: CreditCard },
  { href: "/student/planner", label: "Weekly Planner", icon: Sparkles },
  { href: "/student/onboarding", label: "Verification Screen", icon: GraduationCap },
];

export default function StudentShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const {
    persona,
    personaId,
    setPersonaId,
    verificationStatus,
    setVerificationStatus,
    examSeasonMode,
    setExamSeasonMode,
    effectiveHourLimit,
    confirmedHoursThisWeek,
    applications,
    mobileFrameMode,
    setMobileFrameMode,
  } = useStudent();

  const isFigmaClean = useSyncExternalStore(
    () => () => {},
    () => new URLSearchParams(window.location.search).get("figma") === "1",
    () => false
  );
  const [showDemoBar, setShowDemoBar] = useState(true);

  const offersCount = applications.filter((a) => a.status === "Offered").length;
  const pendingPaymentsCount = applications.filter(
    (a) => a.paymentStatus === "Employer Marked Paid"
  ).length;

  const content = (
    <div
      className={`min-h-screen bg-[#F7F9FC] text-[#20243A] ${
        mobileFrameMode
          ? "mx-auto my-6 max-w-[390px] overflow-hidden rounded-[36px] border-[6px] border-[#171B60] shadow-2xl min-h-[844px] flex flex-col"
          : "flex flex-col"
      }`}
    >
      {/* Top App Bar */}
      <header className="sticky top-0 z-30 border-b border-[#E8EBF2] bg-white/95 backdrop-blur">
        <div
          className={`mx-auto flex items-center justify-between px-4 py-3 ${
            mobileFrameMode ? "max-w-[390px]" : "max-w-7xl lg:px-6"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <Link href="/student/gigs" className="text-xl font-extrabold tracking-tight text-[#171B60]">
              Uni<span className="text-[#58BFA5]">Shift</span>
            </Link>
            <span className="rounded-full bg-[#EAF8F3] px-2.5 py-0.5 text-[11px] font-bold text-[#27977E]">
              Student
            </span>
          </div>

          <div className="flex items-center gap-2">
            {examSeasonMode && (
              <Link
                href="/student/timetable"
                className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-amber-800"
              >
                <ShieldAlert size={12} />
                Exam Mode
              </Link>
            )}

            <Link
              href="/student/onboarding"
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                verificationStatus === "verified"
                  ? "bg-[#EAF8F3] text-[#27977E]"
                  : "bg-amber-50 text-amber-700 border border-amber-200"
              }`}
            >
              <CheckCircle2 size={12} />
              {verificationStatus === "verified" ? "Verified" : "Pending"}
            </Link>

            {!isFigmaClean && (
              <button
                type="button"
                onClick={() => setShowDemoBar((v) => !v)}
                className="rounded-lg border border-[#E8EBF2] p-1.5 text-[#687086] hover:bg-[#F7F9FC] hover:text-[#171B60]"
                title="Toggle Prototype Controls"
              >
                <SlidersHorizontal size={15} />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div
        className={`mx-auto flex w-full flex-1 ${
          mobileFrameMode ? "flex-col px-4 pb-24 pt-4" : "max-w-7xl gap-6 px-4 pb-24 pt-5 lg:px-6 lg:pb-10"
        }`}
      >
        {/* Desktop Sidebar (hidden in mobileFrameMode or < lg) */}
        {!mobileFrameMode && (
          <aside className="hidden w-64 shrink-0 lg:block">
            <div className="sticky top-20 space-y-4">
              {/* Student Mini Card */}
              <div className="rounded-2xl border border-[#E8EBF2] bg-white p-4 shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#171B60] text-sm font-bold text-white">
                    {persona.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#171B60]">{persona.name}</p>
                    <p className="truncate text-xs text-[#687086]">{persona.university}</p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between rounded-xl bg-[#F7F9FC] px-3 py-2 text-xs">
                  <span className="text-[#687086]">Weekly Hours</span>
                  <span className="font-bold text-[#171B60]">
                    {confirmedHoursThisWeek}h / {effectiveHourLimit}h
                  </span>
                </div>
              </div>

              {/* Primary Nav */}
              <nav className="space-y-1 rounded-2xl border border-[#E8EBF2] bg-white p-2 shadow-xs">
                {[...NAV_ITEMS, ...EXTRA_NAV].map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href || pathname?.startsWith(`${item.href}/`);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                        active
                          ? "bg-[#171B60] text-white"
                          : "text-[#687086] hover:bg-[#F7F9FC] hover:text-[#171B60]"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon size={17} />
                        {item.label}
                      </span>
                      {item.href === "/student/shifts" && offersCount > 0 && (
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                            active ? "bg-[#58BFA5] text-[#171B60]" : "bg-[#EAF8F3] text-[#27977E]"
                          }`}
                        >
                          {offersCount}
                        </span>
                      )}
                      {item.href === "/student/payments" && pendingPaymentsCount > 0 && (
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                            active ? "bg-amber-400 text-[#171B60]" : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {pendingPaymentsCount}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </aside>
        )}

        {/* Main Content Area */}
        <main className="min-w-0 flex-1">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-[#171B60] sm:text-2xl">
                {title}
              </h1>
              {subtitle && <p className="mt-0.5 text-xs text-[#687086] sm:text-sm">{subtitle}</p>}
            </div>

            {mobileFrameMode && (
              <div className="flex items-center gap-1.5">
                <Link
                  href="/student/payments"
                  className="rounded-lg border border-[#E8EBF2] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#171B60]"
                >
                  Payments
                </Link>
                <Link
                  href="/student/planner"
                  className="rounded-lg border border-[#E8EBF2] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#27977E]"
                >
                  Planner
                </Link>
              </div>
            )}
          </div>

          {children}
        </main>
      </div>

      {/* Bottom Tab Bar (Mobile or mobileFrameMode) */}
      <nav
        className={`fixed bottom-0 left-0 right-0 z-30 border-t border-[#E8EBF2] bg-white/95 backdrop-blur ${
          mobileFrameMode ? "sticky bottom-0 left-auto right-auto" : "lg:hidden"
        }`}
      >
        <div className="mx-auto flex max-w-md items-center justify-around px-2 py-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || pathname?.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative flex flex-col items-center gap-0.5 rounded-xl px-3 py-1 text-[11px] font-semibold ${
                  active ? "text-[#171B60]" : "text-[#687086]"
                }`}
              >
                <Icon size={19} className={active ? "text-[#58BFA5]" : ""} />
                <span>{item.label}</span>
                {item.href === "/student/shifts" && offersCount > 0 && (
                  <span className="absolute right-1.5 top-0.5 h-2 w-2 rounded-full bg-[#58BFA5]" />
                )}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#EEF2F7]">
      {/* Prototype Control Bar for Figma & Viva Demo (hidden when ?figma=1) */}
      {!isFigmaClean && showDemoBar && (
        <div className="border-b border-[#171B60]/15 bg-[#171B60] px-4 py-2 text-xs text-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-[#58BFA5] px-2 py-0.5 font-bold text-[#171B60]">
                FIGMA PROTOTYPE CONTROLS
              </span>
              <label className="flex items-center gap-1.5">
                <span className="text-white/75">Persona:</span>
                <select
                  value={personaId}
                  onChange={(e) => setPersonaId(e.target.value as PersonaId)}
                  className="rounded bg-white/10 px-2 py-1 text-xs font-semibold text-white outline-none"
                >
                  <option value="akash" className="text-[#171B60]">
                    Akash (State Uni • Verified)
                  </option>
                  <option value="senuth" className="text-[#171B60]">
                    Senuth (Private IT • High Skill)
                  </option>
                  <option value="ishara" className="text-[#171B60]">
                    Ishara (1st Year • Insufficient History)
                  </option>
                </select>
              </label>

              <button
                type="button"
                onClick={() =>
                  setVerificationStatus(verificationStatus === "verified" ? "pending" : "verified")
                }
                className="rounded bg-white/10 px-2.5 py-1 font-semibold hover:bg-white/20"
              >
                Status: {verificationStatus === "verified" ? "Verified" : "Pending Review"}
              </button>

              <button
                type="button"
                onClick={() => setExamSeasonMode(!examSeasonMode)}
                className={`rounded px-2.5 py-1 font-semibold ${
                  examSeasonMode ? "bg-amber-400 text-[#171B60]" : "bg-white/10 hover:bg-white/20"
                }`}
              >
                Exam-Season Mode: {examSeasonMode ? "ON" : "OFF"}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileFrameMode(!mobileFrameMode)}
                className="inline-flex items-center gap-1.5 rounded bg-white/15 px-2.5 py-1 font-semibold hover:bg-white/25"
              >
                {mobileFrameMode ? <Monitor size={13} /> : <Smartphone size={13} />}
                {mobileFrameMode ? "Desktop View" : "390px Mobile Frame"}
              </button>
              <Link
                href="/"
                className="rounded border border-white/20 px-2.5 py-1 font-semibold text-white/90 hover:bg-white/10"
              >
                Landing Page
              </Link>
            </div>
          </div>
        </div>
      )}

      {content}
    </div>
  );
}
