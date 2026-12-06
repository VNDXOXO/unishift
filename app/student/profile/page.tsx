"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BadgeCheck,
  Download,
  MapPin,
  Shield,
  Sparkles,
  Trash2,
} from "lucide-react";
import StudentShell from "../components/StudentShell";
import { useStudent } from "../components/StudentContext";

export default function StudentProfilePage() {
  const { persona, verificationStatus } = useStudent();
  const [exportMessage, setExportMessage] = useState("");

  return (
    <StudentShell
      title="Student Profile & Privacy"
      subtitle="Manage skills, reliability indicator, and Personal Data Protection rights (FR5, FR26, FR36)"
    >
      <div className="space-y-4">
        {/* Identity & Reliability Card */}
        <div className="rounded-2xl border border-[#E8EBF2] bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#171B60] text-lg font-extrabold text-white">
                {persona.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-extrabold text-[#171B60]">{persona.name}</h2>
                  {verificationStatus === "verified" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF8F3] px-2.5 py-0.5 text-[11px] font-bold text-[#27977E]">
                      <BadgeCheck size={12} /> Verified Student
                    </span>
                  )}
                </div>
                <p className="text-xs font-medium text-[#687086]">
                  {persona.university} • {persona.year}
                </p>
                <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#687086]">
                  <MapPin size={12} className="text-[#58BFA5]" /> {persona.location}
                </p>
              </div>
            </div>

            {/* Reliability Indicator (FR26) */}
            <div className="rounded-2xl bg-[#F7F9FC] px-4 py-3 text-right">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#687086]">
                Reliability Indicator
              </p>
              <p
                className={`mt-0.5 text-sm font-extrabold ${
                  persona.reliabilityScore === null ? "text-[#27977E]" : "text-[#171B60]"
                }`}
              >
                {persona.reliabilityLabel}
              </p>
              <p className="text-[11px] text-[#687086]">
                {persona.completedShiftsCount === 0
                  ? "New user neutral label (fairness rule)"
                  : `${persona.completedShiftsCount} completed shifts`}
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs leading-5 text-[#687086]">{persona.bio}</p>
        </div>

        {/* Skills & Preferred Categories */}
        <div className="rounded-2xl border border-[#E8EBF2] bg-white p-5 shadow-xs">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#687086]">
            Skills & Preferred Categories
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {persona.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-[#EAF8F3] px-3 py-1 text-xs font-bold text-[#27977E]"
              >
                {skill}
              </span>
            ))}
            {persona.preferredCategories.map((cat) => (
              <span
                key={cat}
                className="rounded-full border border-[#E8EBF2] bg-[#F7F9FC] px-3 py-1 text-xs font-semibold text-[#171B60]"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>

        {/* Stretch Feature Link */}
        <div className="flex items-center justify-between rounded-2xl border border-[#58BFA5]/40 bg-[#EAF8F3] p-4">
          <div className="flex items-center gap-2.5">
            <Sparkles size={18} className="text-[#27977E]" />
            <div>
              <p className="text-sm font-extrabold text-[#171B60]">Weekly Gig Planner (Preview)</p>
              <p className="text-xs text-[#687086]">
                Optimize non-overlapping gigs to maximize weekly earnings within your hour cap.
              </p>
            </div>
          </div>
          <Link
            href="/student/planner"
            className="shrink-0 rounded-xl bg-[#171B60] px-4 py-2 text-xs font-bold text-white"
          >
            Open Planner
          </Link>
        </div>

        {/* Data Protection & Privacy Controls (FR36, PDPA 2022) */}
        <div className="rounded-2xl border border-[#E8EBF2] bg-white p-5 shadow-xs">
          <div className="flex items-center gap-2">
            <Shield size={16} className="text-[#171B60]" />
            <h3 className="text-sm font-extrabold text-[#171B60]">
              Data Protection & Consent (PDPA No. 9 of 2022)
            </h3>
          </div>
          <p className="mt-1 text-xs leading-5 text-[#687086]">
            You can export your timetable, shift history, and payment confirmation records or
            request account deletion at any time.
          </p>

          {exportMessage && (
            <div className="mt-3 rounded-xl bg-[#EAF8F3] px-3 py-2 text-xs font-bold text-[#27977E]">
              {exportMessage}
            </div>
          )}

          <div className="mt-4 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setExportMessage("Synthetic data export JSON prepared (demo).")}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8EBF2] px-4 py-2 text-xs font-bold text-[#171B60] hover:bg-[#F7F9FC]"
            >
              <Download size={14} /> Export My Data
            </button>
            <button
              type="button"
              onClick={() =>
                setExportMessage("Account deletion request simulated — no real data stored.")
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-700"
            >
              <Trash2 size={14} /> Request Account Deletion
            </button>
          </div>
        </div>
      </div>
    </StudentShell>
  );
}
