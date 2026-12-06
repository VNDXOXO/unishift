"use client";

import React, { useState } from "react";
import {
  Calendar,
  Copy,
  Lock,
  Plus,
  ShieldAlert,
  Trash2,
  Clock,
} from "lucide-react";
import StudentShell from "../components/StudentShell";
import { useStudent } from "../components/StudentContext";
import { formatHour, TimetableSlot } from "../data/mockData";

const DAYS: TimetableSlot["day"][] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function StudentTimetablePage() {
  const {
    timetable,
    addTimetableSlot,
    removeTimetableSlot,
    exams,
    addExam,
    removeExam,
    weeklyHourLimit,
    setWeeklyHourLimit,
    examSeasonMode,
    setExamSeasonMode,
    effectiveHourLimit,
    confirmedHoursThisWeek,
    persona,
  } = useStudent();

  const [selectedDay, setSelectedDay] = useState<TimetableSlot["day"]>("Mon");
  const [showAddClass, setShowAddClass] = useState(false);
  const [classTitle, setClassTitle] = useState("");
  const [classCode, setClassCode] = useState("");
  const [startHour, setStartHour] = useState(14);
  const [endHour, setEndHour] = useState(16);
  const [classLocation, setClassLocation] = useState("Hall B2");
  const [isException, setIsException] = useState(false);
  const [slotError, setSlotError] = useState("");

  const [showAddExam, setShowAddExam] = useState(false);
  const [examSubject, setExamSubject] = useState("");
  const [examDate, setExamDate] = useState("2026-12-20");
  const examTime = "09:00 – 12:00";
  const [copiedBanner, setCopiedBanner] = useState(false);

  const handleAddClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!classTitle.trim()) {
      setSlotError("Please enter a subject or class title.");
      return;
    }
    if (endHour <= startHour) {
      setSlotError("End time must be after start time (UC-002 Exception E1).");
      return;
    }
    addTimetableSlot({
      day: selectedDay,
      title: classTitle.trim(),
      code: classCode.trim() || "UNI",
      startHour,
      endHour,
      location: classLocation.trim() || "Campus",
      isException,
    });
    setClassTitle("");
    setClassCode("");
    setSlotError("");
    setShowAddClass(false);
  };

  const handleAddExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!examSubject.trim()) return;
    addExam({
      subject: examSubject.trim(),
      date: examDate,
      timeWindow: examTime,
      venue: "Main Exam Hall",
    });
    setExamSubject("");
    setShowAddExam(false);
  };

  const daySlots = timetable
    .filter((s) => s.day === selectedDay)
    .sort((a, b) => a.startHour - b.startHour);

  return (
    <StudentShell
      title="Timetable & Exam Protection"
      subtitle="Manage recurring classes, exam dates, and weekly hour limits (UC-002)"
    >
      <div className="space-y-4">
        {/* Privacy Guarantee Pill */}
        <div className="flex items-center gap-2.5 rounded-2xl border border-[#58BFA5]/30 bg-[#EAF8F3] px-4 py-3 text-xs text-[#171B60]">
          <Lock size={16} className="shrink-0 text-[#27977E]" />
          <span>
            <strong>Privacy Protected (NFR9):</strong> Employers only see your free time windows and
            conflict status — never your class names, lecture halls, or exam dates.
          </span>
        </div>

        {/* Weekly Hour Limit & Exam-Season Mode */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-[#E8EBF2] bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-[#171B60]" />
                <h2 className="text-sm font-bold text-[#171B60]">Weekly Working-Hour Limit</h2>
              </div>
              <span className="rounded-full bg-[#F7F9FC] px-2.5 py-1 text-xs font-extrabold text-[#171B60]">
                {confirmedHoursThisWeek}h booked / {effectiveHourLimit}h cap
              </span>
            </div>

            <input
              type="range"
              min={4}
              max={28}
              step={1}
              value={weeklyHourLimit}
              onChange={(e) => setWeeklyHourLimit(Number(e.target.value))}
              className="mt-4 w-full accent-[#58BFA5]"
            />
            <div className="mt-1 flex justify-between text-[11px] text-[#687086]">
              <span>4h / wk</span>
              <span>Selected: {weeklyHourLimit}h / wk</span>
              <span>28h / wk</span>
            </div>
          </div>

          <div
            className={`rounded-2xl border p-4 shadow-xs transition ${
              examSeasonMode
                ? "border-amber-300 bg-amber-50"
                : "border-[#E8EBF2] bg-white"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <ShieldAlert
                    size={16}
                    className={examSeasonMode ? "text-amber-600" : "text-[#687086]"}
                  />
                  <h2 className="text-sm font-bold text-[#171B60]">Exam-Season Mode</h2>
                </div>
                <p className="mt-1 text-xs leading-5 text-[#687086]">
                  Lowers your weekly cap to <strong>{persona.examSeasonCap}h</strong> and hides
                  gigs inside exam windows to protect your 80% attendance & grades.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExamSeasonMode(!examSeasonMode)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                  examSeasonMode ? "bg-amber-500" : "bg-gray-200"
                }`}
                aria-label="Toggle Exam-Season Mode"
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                    examSeasonMode ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Weekly Recurring Grid */}
        <div className="rounded-2xl border border-[#E8EBF2] bg-white p-4 shadow-xs">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold text-[#171B60]">
                Weekly Class Timetable (Semester 1, 2026)
              </h2>
              <p className="text-xs text-[#687086]">
                Select a day to view, add, or mark one-off exceptions
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setCopiedBanner(true);
                  setTimeout(() => setCopiedBanner(false), 2500);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8EBF2] px-3 py-1.5 text-xs font-semibold text-[#687086] hover:bg-[#F7F9FC] hover:text-[#171B60]"
              >
                <Copy size={13} /> Copy Last Sem
              </button>
              <button
                type="button"
                onClick={() => setShowAddClass((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#171B60] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#222875]"
              >
                <Plus size={14} /> Add Slot
              </button>
            </div>
          </div>

          {copiedBanner && (
            <div className="mb-3 rounded-xl bg-[#EAF8F3] px-3 py-2 text-xs font-semibold text-[#27977E]">
              Copied recurring slots from previous semester for editing.
            </div>
          )}

          {/* Day Selector Pills */}
          <div className="mb-4 grid grid-cols-7 gap-1.5">
            {DAYS.map((day) => {
              const count = timetable.filter((s) => s.day === day).length;
              const active = selectedDay === day;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className={`flex flex-col items-center rounded-xl py-2 text-xs font-bold transition ${
                    active
                      ? "bg-[#171B60] text-white"
                      : "bg-[#F7F9FC] text-[#687086] hover:bg-[#EAF8F3] hover:text-[#171B60]"
                  }`}
                >
                  <span>{day}</span>
                  <span
                    className={`mt-0.5 text-[10px] ${
                      active ? "text-[#58BFA5]" : "text-[#687086]/80"
                    }`}
                  >
                    {count > 0 ? `${count} cls` : "Free"}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Add Slot Form */}
          {showAddClass && (
            <form
              onSubmit={handleAddClass}
              className="mb-4 space-y-3 rounded-2xl border border-[#E8EBF2] bg-[#F7F9FC] p-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#171B60]">
                  New Class Slot ({selectedDay})
                </h3>
              </div>
              {slotError && <p className="text-xs font-semibold text-rose-600">{slotError}</p>}
              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  placeholder="Module name (e.g., Data Structures)"
                  value={classTitle}
                  onChange={(e) => setClassTitle(e.target.value)}
                  className="rounded-xl border border-[#E8EBF2] bg-white px-3 py-2 text-xs outline-none focus:border-[#58BFA5] sm:col-span-2"
                />
                <input
                  type="text"
                  placeholder="Code (e.g., CS202)"
                  value={classCode}
                  onChange={(e) => setClassCode(e.target.value)}
                  className="rounded-xl border border-[#E8EBF2] bg-white px-3 py-2 text-xs outline-none focus:border-[#58BFA5]"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#687086]">
                    Start Hour
                  </label>
                  <select
                    value={startHour}
                    onChange={(e) => setStartHour(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#E8EBF2] bg-white px-3 py-2 text-xs"
                  >
                    {Array.from({ length: 13 }, (_, i) => i + 8).map((h) => (
                      <option key={h} value={h}>
                        {formatHour(h)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#687086]">
                    End Hour
                  </label>
                  <select
                    value={endHour}
                    onChange={(e) => setEndHour(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#E8EBF2] bg-white px-3 py-2 text-xs"
                  >
                    {Array.from({ length: 13 }, (_, i) => i + 9).map((h) => (
                      <option key={h} value={h}>
                        {formatHour(h)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#687086]">
                    Venue
                  </label>
                  <input
                    type="text"
                    value={classLocation}
                    onChange={(e) => setClassLocation(e.target.value)}
                    className="w-full rounded-xl border border-[#E8EBF2] bg-white px-3 py-2 text-xs"
                  />
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="flex items-center gap-2 text-xs text-[#687086]">
                  <input
                    type="checkbox"
                    checked={isException}
                    onChange={(e) => setIsException(e.target.checked)}
                    className="accent-[#27977E]"
                  />
                  Mark as one-off exception for this week only
                </label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddClass(false)}
                    className="rounded-xl px-3 py-1.5 text-xs font-semibold text-[#687086]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-[#58BFA5] px-4 py-1.5 text-xs font-bold text-[#171B60]"
                  >
                    Save Slot
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* Day Slots List */}
          {daySlots.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#E8EBF2] bg-[#F7F9FC] py-8 text-center">
              <p className="text-sm font-bold text-[#171B60]">No classes on {selectedDay}!</p>
              <p className="mt-1 text-xs text-[#687086]">
                You are marked available for matching shifts on {selectedDay}.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {daySlots.map((slot) => (
                <div
                  key={slot.id}
                  className="flex items-center justify-between rounded-xl border border-[#E8EBF2] bg-[#F7F9FC] px-3.5 py-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-[#171B60] px-2 py-0.5 text-[10px] font-bold text-white">
                        {slot.code}
                      </span>
                      <span className="text-sm font-bold text-[#171B60]">{slot.title}</span>
                      {slot.isException && (
                        <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                          One-off
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-[#687086]">
                      {formatHour(slot.startHour)} – {formatHour(slot.endHour)} • {slot.location}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeTimetableSlot(slot.id)}
                    className="rounded-lg p-1.5 text-[#687086] hover:bg-rose-50 hover:text-rose-600"
                    aria-label="Remove slot"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Exam Dates Section */}
        <div className="rounded-2xl border border-[#E8EBF2] bg-white p-4 shadow-xs">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-[#171B60]" />
              <h2 className="text-sm font-bold text-[#171B60]">Examination Dates</h2>
            </div>
            <button
              type="button"
              onClick={() => setShowAddExam((v) => !v)}
              className="inline-flex items-center gap-1 rounded-xl border border-[#E8EBF2] px-3 py-1.5 text-xs font-bold text-[#171B60] hover:bg-[#F7F9FC]"
            >
              <Plus size={13} /> Add Exam
            </button>
          </div>

          {showAddExam && (
            <form
              onSubmit={handleAddExam}
              className="mb-3 grid gap-2.5 rounded-xl bg-[#F7F9FC] p-3 sm:grid-cols-4"
            >
              <input
                type="text"
                placeholder="Subject name"
                value={examSubject}
                onChange={(e) => setExamSubject(e.target.value)}
                className="rounded-lg border border-[#E8EBF2] bg-white px-2.5 py-2 text-xs sm:col-span-2"
              />
              <input
                type="date"
                value={examDate}
                onChange={(e) => setExamDate(e.target.value)}
                className="rounded-lg border border-[#E8EBF2] bg-white px-2.5 py-2 text-xs"
              />
              <button
                type="submit"
                className="rounded-lg bg-[#171B60] px-3 py-2 text-xs font-bold text-white"
              >
                Save Exam
              </button>
            </form>
          )}

          <div className="space-y-2">
            {exams.map((exam) => (
              <div
                key={exam.id}
                className="flex items-center justify-between rounded-xl border border-[#E8EBF2] px-3.5 py-2.5"
              >
                <div>
                  <p className="text-xs font-bold text-[#171B60]">{exam.subject}</p>
                  <p className="text-[11px] text-[#687086]">
                    {exam.date} • {exam.timeWindow} • {exam.venue}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removeExam(exam.id)}
                  className="rounded-lg p-1.5 text-[#687086] hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </StudentShell>
  );
}
