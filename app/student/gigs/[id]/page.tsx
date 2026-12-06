"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  BadgeCheck,
  CheckCircle2,
  Clock,
  Lock,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
  Wallet,
} from "lucide-react";
import StudentShell from "../../components/StudentShell";
import { useStudent } from "../../components/StudentContext";
import { formatHour, MOCK_GIGS } from "../../data/mockData";

export default function GigDetailPage() {
  const params = useParams<{ id: string }>();
  const { applyToGig, applications, confirmedHoursThisWeek, effectiveHourLimit } = useStudent();
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const gig = MOCK_GIGS.find((g) => g.id === params.id) ?? MOCK_GIGS[0];
  const existingApp = applications.find((a) => a.gigId === gig.id && a.status !== "Withdrawn");
  const exceedsLimit = confirmedHoursThisWeek + gig.hours > effectiveHourLimit;

  const handleApply = () => {
    const res = applyToGig(gig.id);
    setFeedback(res);
  };

  return (
    <StudentShell title="Shift Details" subtitle="Review timetable fit, pay, and safety details">
      <div className="space-y-4">
        <Link
          href="/student/gigs"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#687086] hover:text-[#171B60]"
        >
          <ArrowLeft size={14} /> Back to Ranked Gigs
        </Link>

        {/* Main Card */}
        <div className="rounded-2xl border border-[#E8EBF2] bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#687086]">{gig.employerName}</span>
                {gig.employerVerified && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF8F3] px-2.5 py-0.5 text-[11px] font-bold text-[#27977E]">
                    <BadgeCheck size={12} /> Verified Employer
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#687086]">
                  <Star size={12} className="fill-amber-400 text-amber-400" />
                  {gig.employerRating} ({gig.employerReviewCount} reviews)
                </span>
              </div>
              <h2 className="mt-1.5 text-xl font-extrabold text-[#171B60]">{gig.title}</h2>
            </div>

            <div className="rounded-2xl bg-[#F7F9FC] px-4 py-2.5 text-right">
              <p className="text-lg font-extrabold text-[#171B60]">
                Rs. {gig.totalPayLkr.toLocaleString()}
              </p>
              <p className="text-[11px] text-[#687086]">
                Rs. {gig.hourlyRateLkr}/hr • {gig.hours} hours
              </p>
            </div>
          </div>

          {/* Key Grid */}
          <div className="mt-4 grid gap-3 rounded-2xl bg-[#F7F9FC] p-4 sm:grid-cols-3">
            <div className="flex items-center gap-2.5 text-xs">
              <Clock size={16} className="text-[#58BFA5]" />
              <div>
                <p className="font-bold text-[#171B60]">{gig.dateLabel}</p>
                <p className="text-[#687086]">
                  {formatHour(gig.startHour)} – {formatHour(gig.endHour)}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 text-xs">
              <MapPin size={16} className="text-[#58BFA5]" />
              <div>
                <p className="font-bold text-[#171B60]">{gig.location}</p>
                <p className="text-[#687086]">{gig.distanceKm} km from you</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 text-xs">
              <Wallet size={16} className="text-[#58BFA5]" />
              <div>
                <p className="font-bold text-[#171B60]">{gig.paymentMethod}</p>
                <p className="text-[#687086]">Two-way confirmation (No escrow)</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mt-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#687086]">
              Role Description
            </h3>
            <p className="mt-1.5 text-sm leading-6 text-[#20243A]">{gig.description}</p>
          </div>

          {/* Required Skills */}
          <div className="mt-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#687086]">
              Skills & Fit Reasons
            </h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {gig.fitLabels.map((label) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1 rounded-full bg-[#EAF8F3] px-3 py-1 text-xs font-bold text-[#27977E]"
                >
                  <Sparkles size={12} /> {label}
                </span>
              ))}
              {gig.requiredSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-[#E8EBF2] bg-white px-3 py-1 text-xs font-semibold text-[#687086]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Warnings */}
          {(gig.nearExamWarning || gig.lateNightWarning || exceedsLimit || gig.clashesWithClass) && (
            <div className="mt-4 space-y-2">
              {gig.clashesWithClass && (
                <div className="flex items-center gap-2 rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-800 ring-1 ring-rose-200">
                  <AlertTriangle size={15} /> Clash Detected: {gig.clashesWithClass}
                </div>
              )}
              {gig.nearExamWarning && (
                <div className="flex items-center gap-2 rounded-xl bg-amber-50 px-3.5 py-2.5 text-xs font-semibold text-amber-800 ring-1 ring-amber-200">
                  <AlertTriangle size={15} /> Exam Proximity: {gig.nearExamWarning}
                </div>
              )}
              {gig.lateNightWarning && (
                <div className="flex items-center gap-2 rounded-xl bg-indigo-50 px-3.5 py-2.5 text-xs font-semibold text-indigo-900 ring-1 ring-indigo-200">
                  <ShieldCheck size={15} /> {gig.lateNightWarning}
                </div>
              )}
              {exceedsLimit && (
                <div className="flex items-center gap-2 rounded-xl bg-amber-50 px-3.5 py-2.5 text-xs font-semibold text-amber-800 ring-1 ring-amber-200">
                  <AlertTriangle size={15} /> Exceeds weekly limit ({confirmedHoursThisWeek + gig.hours}h / {effectiveHourLimit}h).
                </div>
              )}
            </div>
          )}

          {/* Privacy Note */}
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#F7F9FC] px-3.5 py-2.5 text-xs text-[#687086]">
            <Lock size={14} className="shrink-0 text-[#58BFA5]" />
            <span>
              Your phone number and class timetable stay hidden. Only your free-time fit and
              reliability indicator are shared when you apply.
            </span>
          </div>

          {feedback && (
            <div
              className={`mt-4 flex items-center justify-between rounded-xl px-4 py-3 text-xs font-bold ${
                feedback.ok
                  ? "bg-[#EAF8F3] text-[#27977E]"
                  : "bg-rose-50 text-rose-700"
              }`}
            >
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} /> {feedback.message}
              </span>
              {feedback.ok && (
                <Link href="/student/shifts" className="underline">
                  View in Shifts →
                </Link>
              )}
            </div>
          )}

          {/* Action Bar */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8EBF2] pt-4">
            <p className="text-xs text-[#687086]">
              {gig.vacanciesLeft} vacancy remaining • {gig.deadlineLabel}
            </p>
            {existingApp ? (
              <Link
                href="/student/shifts"
                className="rounded-xl bg-[#EAF8F3] px-5 py-2.5 text-xs font-bold text-[#27977E]"
              >
                Already Applied ({existingApp.status}) →
              </Link>
            ) : (
              <button
                type="button"
                onClick={handleApply}
                className="rounded-xl bg-[#171B60] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#222875]"
              >
                Apply for Shift
              </button>
            )}
          </div>
        </div>
      </div>
    </StudentShell>
  );
}
