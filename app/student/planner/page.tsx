"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, Clock, Sparkles, TrendingUp } from "lucide-react";
import StudentShell from "../components/StudentShell";
import { useStudent } from "../components/StudentContext";
import { formatHour, MOCK_GIGS } from "../data/mockData";

export default function StudentWeeklyPlannerPage() {
  const { effectiveHourLimit, examSeasonMode, applyToGig, applications } = useStudent();

  // Select non-overlapping eligible gigs that fit within effectiveHourLimit
  const eligible = MOCK_GIGS.filter(
    (g) => !g.clashesWithClass && (!examSeasonMode || !g.nearExamWarning)
  ).sort((a, b) => b.hourlyRateLkr - a.hourlyRateLkr);

  const selectedPlan: typeof eligible = [];
  let runningHours = 0;

  for (const gig of eligible) {
    const overlapsSelected = selectedPlan.some(
      (s) =>
        s.day === gig.day &&
        Math.max(s.startHour, gig.startHour) < Math.min(s.endHour, gig.endHour)
    );
    if (!overlapsSelected && runningHours + gig.hours <= effectiveHourLimit) {
      selectedPlan.push(gig);
      runningHours += gig.hours;
    }
  }

  const totalEarnings = selectedPlan.reduce((sum, g) => sum + g.totalPayLkr, 0);

  return (
    <StudentShell
      title="Weekly Gig Planner (Stretch)"
      subtitle="Recommended non-overlapping shift combination maximizing earnings within your hour cap (US21, FR37)"
    >
      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#E8EBF2] bg-white p-4 shadow-xs">
            <p className="text-xs font-semibold text-[#687086]">Projected Weekly Pay</p>
            <p className="mt-1 text-xl font-extrabold text-[#171B60]">
              Rs. {totalEarnings.toLocaleString()}
            </p>
          </div>
          <div className="rounded-2xl border border-[#E8EBF2] bg-white p-4 shadow-xs">
            <p className="text-xs font-semibold text-[#687086]">Planned Hours</p>
            <p className="mt-1 text-xl font-extrabold text-[#27977E]">
              {runningHours}h / {effectiveHourLimit}h cap
            </p>
          </div>
          <div className="rounded-2xl border border-[#E8EBF2] bg-white p-4 shadow-xs">
            <p className="text-xs font-semibold text-[#687086]">Clashes</p>
            <p className="mt-1 inline-flex items-center gap-1 text-sm font-extrabold text-[#27977E]">
              <CheckCircle2 size={16} /> 0 Timetable Clashes
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E8EBF2] bg-white p-4 shadow-xs">
          <div className="mb-3 flex items-center gap-2">
            <TrendingUp size={16} className="text-[#58BFA5]" />
            <h2 className="text-sm font-extrabold text-[#171B60]">
              Recommended Weekly Combination
            </h2>
          </div>

          <div className="space-y-3">
            {selectedPlan.map((gig) => {
              const applied = applications.some(
                (a) => a.gigId === gig.id && a.status !== "Withdrawn"
              );
              return (
                <div
                  key={gig.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E8EBF2] bg-[#F7F9FC] p-3.5"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-[#171B60] px-2 py-0.5 text-[10px] font-bold text-white">
                        {gig.day}
                      </span>
                      <span className="text-xs font-bold text-[#27977E] inline-flex items-center gap-1">
                        <Sparkles size={11} /> Optimal Fit
                      </span>
                    </div>
                    <Link
                      href={`/student/gigs/${gig.id}`}
                      className="mt-1 block text-sm font-extrabold text-[#171B60] hover:underline"
                    >
                      {gig.title}
                    </Link>
                    <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-[#687086]">
                      <Clock size={12} /> {gig.dateLabel} • {formatHour(gig.startHour)} –{" "}
                      {formatHour(gig.endHour)} ({gig.hours}h)
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="text-sm font-extrabold text-[#171B60]">
                        Rs. {gig.totalPayLkr.toLocaleString()}
                      </p>
                      <p className="text-[11px] text-[#687086]">Rs. {gig.hourlyRateLkr}/hr</p>
                    </div>
                    {applied ? (
                      <span className="rounded-xl bg-[#EAF8F3] px-3 py-2 text-xs font-bold text-[#27977E]">
                        Applied
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => applyToGig(gig.id)}
                        className="rounded-xl bg-[#58BFA5] px-3.5 py-2 text-xs font-bold text-[#171B60] hover:bg-[#27977E] hover:text-white"
                      >
                        Apply
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </StudentShell>
  );
}
