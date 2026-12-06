"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  FileText,
  Mail,
  ShieldCheck,
  Smartphone,
  UploadCloud,
  AlertCircle,
} from "lucide-react";
import StudentShell from "../components/StudentShell";
import { useStudent } from "../components/StudentContext";

export default function StudentOnboardingMockupPage() {
  const { persona, verificationStatus, setVerificationStatus } = useStudent();
  const [method, setMethod] = useState<"email" | "document">("email");
  const [otpEntered, setOtpEntered] = useState("482910");
  const [consentChecked, setConsentChecked] = useState(true);

  return (
    <StudentShell
      title="Student Verification"
      subtitle="Prototype UI mockup of student status verification (UC-001 • No live auth)"
    >
      <div className="space-y-4">
        {/* Current Status Banner */}
        <div
          className={`rounded-2xl border p-4 ${
            verificationStatus === "verified"
              ? "border-[#58BFA5]/40 bg-[#EAF8F3]"
              : "border-amber-200 bg-amber-50"
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              {verificationStatus === "verified" ? (
                <CheckCircle2 className="mt-0.5 shrink-0 text-[#27977E]" size={20} />
              ) : (
                <Clock className="mt-0.5 shrink-0 text-amber-600" size={20} />
              )}
              <div>
                <h2 className="text-sm font-bold text-[#171B60]">
                  {verificationStatus === "verified"
                    ? "Verified Student Account"
                    : "Pending Administrator Review"}
                </h2>
                <p className="mt-1 text-xs leading-5 text-[#687086]">
                  {verificationStatus === "verified"
                    ? `${persona.name} is verified to apply for shifts and receive offers.`
                    : "Unverified students cannot apply for gigs yet (FR4). Evidence is deleted within 30 days after review (NFR8)."}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                setVerificationStatus(verificationStatus === "verified" ? "pending" : "verified")
              }
              className="shrink-0 rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-[#171B60] shadow-xs ring-1 ring-[#E8EBF2] hover:bg-[#F7F9FC]"
            >
              Toggle State
            </button>
          </div>
        </div>

        {/* Mock Step 1: Age & Phone OTP */}
        <div className="rounded-2xl border border-[#E8EBF2] bg-white p-5 shadow-xs">
          <div className="mb-3 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#27977E]">
              <Smartphone size={14} /> Step 1 • Phone OTP & Age Check
            </span>
            <span className="rounded-full bg-[#EAF8F3] px-2.5 py-0.5 text-[11px] font-bold text-[#27977E]">
              Confirmed (18+)
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#687086]">
                Mobile Number (Synthetic Demo)
              </label>
              <input
                type="text"
                readOnly
                value="+94 77 000 1234"
                className="w-full rounded-xl border border-[#E8EBF2] bg-[#F7F9FC] px-3 py-2.5 text-sm font-medium text-[#20243A]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#687086]">
                6-Digit OTP Code
              </label>
              <input
                type="text"
                value={otpEntered}
                onChange={(e) => setOtpEntered(e.target.value)}
                className="w-full rounded-xl border border-[#E8EBF2] px-3 py-2.5 text-sm font-bold tracking-widest text-[#171B60] focus:border-[#58BFA5] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Mock Step 2: Student Status Evidence */}
        <div className="rounded-2xl border border-[#E8EBF2] bg-white p-5 shadow-xs">
          <div className="mb-3 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#171B60]">
              <ShieldCheck size={14} /> Step 2 • Student Status Verification
            </span>
          </div>

          <div className="mb-4 grid grid-cols-2 gap-2 rounded-xl bg-[#F7F9FC] p-1">
            <button
              type="button"
              onClick={() => setMethod("email")}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
                method === "email"
                  ? "bg-white text-[#171B60] shadow-xs"
                  : "text-[#687086] hover:text-[#171B60]"
              }`}
            >
              <Mail size={14} /> Institutional Email
            </button>
            <button
              type="button"
              onClick={() => setMethod("document")}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
                method === "document"
                  ? "bg-white text-[#171B60] shadow-xs"
                  : "text-[#687086] hover:text-[#171B60]"
              }`}
            >
              <FileText size={14} /> Enrollment Evidence
            </button>
          </div>

          {method === "email" ? (
            <div className="space-y-3">
              <label className="block text-xs font-semibold text-[#687086]">
                University Email Address
              </label>
              <div className="flex gap-2">
                <input
                  type="email"
                  readOnly
                  value="student.demo@uni.ac.lk"
                  className="flex-1 rounded-xl border border-[#E8EBF2] bg-[#F7F9FC] px-3 py-2.5 text-sm text-[#20243A]"
                />
                <button
                  type="button"
                  onClick={() => setVerificationStatus("verified")}
                  className="rounded-xl bg-[#171B60] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#222875]"
                >
                  Simulate Verify
                </button>
              </div>
              <p className="text-[11px] text-[#687086]">
                Supports instant verification link when an institutional `.ac.lk` email is available
                (UC-001 Alternate Flow A1).
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#E8EBF2] bg-[#F7F9FC] px-4 py-6 text-center">
                <UploadCloud className="mb-2 text-[#58BFA5]" size={28} />
                <p className="text-xs font-bold text-[#171B60]">
                  Upload Student ID or Semester Registration Letter
                </p>
                <p className="mt-1 text-[11px] text-[#687086]">
                  Reviewed manually by UniShift Admin • Deleted within 30 days after approval
                </p>
                <button
                  type="button"
                  onClick={() => setVerificationStatus("pending")}
                  className="mt-3 rounded-xl border border-[#171B60]/20 bg-white px-4 py-2 text-xs font-bold text-[#171B60] hover:bg-[#EAF8F3]"
                >
                  Simulate Upload (Pending Review)
                </button>
              </div>
            </div>
          )}

          {/* Data Protection Consent */}
          <label className="mt-4 flex items-start gap-2.5 rounded-xl bg-[#F7F9FC] p-3 text-xs text-[#687086]">
            <input
              type="checkbox"
              checked={consentChecked}
              onChange={(e) => setConsentChecked(e.target.checked)}
              className="mt-0.5 accent-[#27977E]"
            />
            <span>
              I consent to UniShift verifying my student status under the Personal Data Protection
              Act No. 9 of 2022. Employers never see my class timetable or exam dates.
            </span>
          </label>
        </div>

        {/* Next CTA */}
        <div className="flex items-center justify-between rounded-2xl border border-[#E8EBF2] bg-white p-4">
          <div className="flex items-center gap-2 text-xs text-[#687086]">
            <AlertCircle size={15} className="text-[#58BFA5]" />
            <span>Prototype flow continues to Timetable Setup or Ranked Gigs</span>
          </div>
          <div className="flex gap-2">
            <Link
              href="/student/timetable"
              className="rounded-xl border border-[#E8EBF2] px-3.5 py-2 text-xs font-bold text-[#171B60] hover:bg-[#F7F9FC]"
            >
              Set Timetable
            </Link>
            <Link
              href="/student/gigs"
              className="rounded-xl bg-[#58BFA5] px-4 py-2 text-xs font-bold text-[#171B60] hover:bg-[#27977E] hover:text-white"
            >
              Browse Gigs →
            </Link>
          </div>
        </div>
      </div>
    </StudentShell>
  );
}
