"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  BadgeCheck,
  Clock,
  MapPin,
  Moon,
  Search,
  ShieldAlert,
  Sparkles,
  Star,
  Wallet,
} from "lucide-react";
import StudentShell from "../components/StudentShell";
import { useStudent } from "../components/StudentContext";
import { DurationType, formatHour, MOCK_GIGS } from "../data/mockData";

const CATEGORIES = [
  "All",
  "Café & Hospitality",
  "Retail",
  "Events & Ushering",
  "Tutoring & Tech",
] as const;

export default function StudentGigsPage() {
  const {
    examSeasonMode,
    effectiveHourLimit,
    confirmedHoursThisWeek,
    applications,
    verificationStatus,
  } = useStudent();

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [durationFilter, setDurationFilter] = useState<"all" | DurationType>("all");
  const [showClashing, setShowClashing] = useState(false);

  const filteredGigs = useMemo(() => {
    return MOCK_GIGS.filter((gig) => {
      if (!showClashing && gig.clashesWithClass) return false;
      if (examSeasonMode && gig.nearExamWarning) return false;
      if (category !== "All" && gig.category !== category) return false;
      if (durationFilter !== "all" && gig.durationType !== durationFilter) return false;
      if (
        query.trim() &&
        !`${gig.title} ${gig.employerName} ${gig.location} ${gig.requiredSkills.join(" ")}`
          .toLowerCase()
          .includes(query.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [category, durationFilter, examSeasonMode, query, showClashing]);

  return (
    <StudentShell
      title="Ranked Gigs for You"
      subtitle="Automatically filtered against your timetable, exam dates, and weekly hour limit (UC-003)"
    >
      <div className="space-y-4">
        {/* Verification Warning if Pending */}
        {verificationStatus !== "verified" && (
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
            <span>
              <strong>Verification Pending:</strong> You can browse gigs, but applying is disabled
              until your student status is verified.
            </span>
            <Link
              href="/student/onboarding"
              className="shrink-0 rounded-lg bg-amber-600 px-3 py-1.5 font-bold text-white"
            >
              Verify Now
            </Link>
          </div>
        )}

        {/* Exam-Season Mode Active Banner */}
        {examSeasonMode && (
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-900">
            <div className="flex items-center gap-2">
              <ShieldAlert size={16} className="shrink-0 text-amber-600" />
              <span>
                <strong>Exam-Season Mode Active:</strong> Gigs near exam dates are hidden and your
                weekly cap is lowered to <strong>{effectiveHourLimit}h</strong>.
              </span>
            </div>
            <Link
              href="/student/timetable"
              className="shrink-0 font-bold text-[#171B60] underline"
            >
              Settings
            </Link>
          </div>
        )}

        {/* Search & Filters */}
        <div className="space-y-3 rounded-2xl border border-[#E8EBF2] bg-white p-4 shadow-xs">
          <div className="flex flex-wrap gap-2">
            <div className="relative min-w-[200px] flex-1">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#687086]"
              />
              <input
                type="text"
                placeholder="Search barista, tutoring, Nugegoda..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-xl border border-[#E8EBF2] bg-[#F7F9FC] py-2.5 pl-9 pr-3 text-xs font-medium text-[#20243A] outline-none focus:border-[#58BFA5] focus:bg-white"
              />
            </div>

            <select
              value={durationFilter}
              onChange={(e) => setDurationFilter(e.target.value as "all" | DurationType)}
              className="rounded-xl border border-[#E8EBF2] bg-[#F7F9FC] px-3 py-2.5 text-xs font-semibold text-[#171B60] outline-none"
            >
              <option value="all">All Shift Types</option>
              <option value="hourly">Hourly Shift</option>
              <option value="multi-month">Multi-Month</option>
              <option value="night-shift">Night Shift</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                    category === cat
                      ? "bg-[#171B60] text-white"
                      : "bg-[#F7F9FC] text-[#687086] hover:bg-[#EAF8F3] hover:text-[#171B60]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <label className="flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold text-[#687086]">
              <input
                type="checkbox"
                checked={showClashing}
                onChange={(e) => setShowClashing(e.target.checked)}
                className="accent-[#171B60]"
              />
              Show excluded timetable clashes
            </label>
          </div>
        </div>

        {/* Weekly Hour Summary Strip */}
        <div className="flex items-center justify-between rounded-2xl border border-[#E8EBF2] bg-white px-4 py-2.5 text-xs">
          <span className="text-[#687086]">
            Showing <strong className="text-[#171B60]">{filteredGigs.length}</strong> ranked
            opportunities
          </span>
          <span className="font-semibold text-[#171B60]">
            Booked this week: {confirmedHoursThisWeek}h / {effectiveHourLimit}h limit
          </span>
        </div>

        {/* Gig Cards */}
        {filteredGigs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#E8EBF2] bg-white py-12 text-center">
            <p className="text-sm font-bold text-[#171B60]">No eligible gigs match these filters</p>
            <p className="mt-1 text-xs text-[#687086]">
              Try clearing your search or turning off Exam-Season Mode in Timetable.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredGigs.map((gig) => {
              const applied = applications.find(
                (a) => a.gigId === gig.id && a.status !== "Withdrawn"
              );
              const exceedsWeeklyLimit = confirmedHoursThisWeek + gig.hours > effectiveHourLimit;

              return (
                <div
                  key={gig.id}
                  className={`rounded-2xl border bg-white p-4 shadow-xs transition hover:border-[#58BFA5] ${
                    gig.clashesWithClass ? "border-rose-200 bg-rose-50/30 opacity-85" : "border-[#E8EBF2]"
                  }`}
                >
                  {/* Top Row: Employer & Pay */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-bold text-[#687086]">
                          {gig.employerName}
                        </span>
                        {gig.employerVerified ? (
                          <span className="inline-flex items-center gap-0.5 rounded-full bg-[#EAF8F3] px-2 py-0.5 text-[10px] font-bold text-[#27977E]">
                            <BadgeCheck size={11} /> Verified
                          </span>
                        ) : (
                          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                            New Employer
                          </span>
                        )}
                        <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#687086]">
                          <Star size={11} className="fill-amber-400 text-amber-400" />
                          {gig.employerRating} ({gig.employerReviewCount})
                        </span>
                      </div>
                      <Link
                        href={`/student/gigs/${gig.id}`}
                        className="mt-1 block text-base font-extrabold text-[#171B60] hover:text-[#27977E]"
                      >
                        {gig.title}
                      </Link>
                    </div>

                    <div className="shrink-0 text-right">
                      <p className="text-base font-extrabold text-[#171B60]">
                        Rs. {gig.totalPayLkr.toLocaleString()}
                      </p>
                      <p className="text-[11px] text-[#687086]">
                        Rs. {gig.hourlyRateLkr}/hr • {gig.hours}h
                      </p>
                    </div>
                  </div>

                  {/* Metadata Row */}
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#687086]">
                    <span className="inline-flex items-center gap-1">
                      <Clock size={13} className="text-[#58BFA5]" />
                      {gig.dateLabel} • {formatHour(gig.startHour)} – {formatHour(gig.endHour)}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={13} className="text-[#58BFA5]" />
                      {gig.location} ({gig.distanceKm} km)
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Wallet size={13} className="text-[#58BFA5]" />
                      {gig.paymentMethod}
                    </span>
                    {gig.durationType === "night-shift" && (
                      <span className="inline-flex items-center gap-1 font-semibold text-indigo-700">
                        <Moon size={12} /> Night Shift
                      </span>
                    )}
                  </div>

                  {/* Explanation Labels */}
                  {gig.fitLabels.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {gig.fitLabels.map((label) => (
                        <span
                          key={label}
                          className="inline-flex items-center gap-1 rounded-full bg-[#EAF8F3] px-2.5 py-1 text-[11px] font-bold text-[#27977E]"
                        >
                          <Sparkles size={11} />
                          {label}
                        </span>
                      ))}
                      {gig.fairPayVerified && (
                        <span className="rounded-full bg-[#F7F9FC] px-2.5 py-1 text-[11px] font-semibold text-[#171B60] ring-1 ring-[#E8EBF2]">
                          Fair-Pay Indicator
                        </span>
                      )}
                    </div>
                  )}

                  {/* Warnings (Clashes, Exam Proximity, Weekly Limit, Late Night) */}
                  {gig.clashesWithClass && (
                    <div className="mt-2.5 flex items-center gap-2 rounded-xl bg-rose-100 px-3 py-2 text-xs font-semibold text-rose-800">
                      <AlertTriangle size={14} className="shrink-0" />
                      Excluded by Rule Engine: Clashes with {gig.clashesWithClass}
                    </div>
                  )}
                  {gig.nearExamWarning && (
                    <div className="mt-2.5 flex items-center gap-2 rounded-xl bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800 ring-1 ring-amber-200">
                      <AlertTriangle size={14} className="shrink-0 text-amber-600" />
                      Exam Warning: {gig.nearExamWarning}
                    </div>
                  )}
                  {gig.lateNightWarning && (
                    <div className="mt-2.5 flex items-center gap-2 rounded-xl bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-900 ring-1 ring-indigo-200">
                      <Moon size={14} className="shrink-0 text-indigo-600" />
                      Safety Notice: {gig.lateNightWarning}
                    </div>
                  )}
                  {exceedsWeeklyLimit && !gig.clashesWithClass && (
                    <div className="mt-2.5 flex items-center gap-2 rounded-xl bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800 ring-1 ring-amber-200">
                      <AlertTriangle size={14} className="shrink-0 text-amber-600" />
                      Hour Limit Warning: Accepting this puts you at{" "}
                      {confirmedHoursThisWeek + gig.hours}h / {effectiveHourLimit}h weekly cap.
                    </div>
                  )}

                  {/* Footer CTA */}
                  <div className="mt-3.5 flex items-center justify-between border-t border-[#E8EBF2] pt-3">
                    <span className="text-[11px] font-medium text-[#687086]">
                      {gig.vacanciesLeft} {gig.vacanciesLeft === 1 ? "vacancy" : "vacancies"} left •{" "}
                      {gig.deadlineLabel}
                    </span>

                    <div className="flex items-center gap-2">
                      {applied ? (
                        <Link
                          href="/student/shifts"
                          className="rounded-xl bg-[#EAF8F3] px-3.5 py-2 text-xs font-bold text-[#27977E]"
                        >
                          Status: {applied.status}
                        </Link>
                      ) : (
                        <Link
                          href={`/student/gigs/${gig.id}`}
                          className="rounded-xl bg-[#171B60] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#222875]"
                        >
                          View & Apply →
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </StudentShell>
  );
}
