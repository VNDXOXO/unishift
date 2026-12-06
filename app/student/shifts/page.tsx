"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Bell,
  CheckCircle2,
  Clock,
  LogIn,
  LogOut,
  MapPin,
  MessageSquare,
  XCircle,
} from "lucide-react";
import StudentShell from "../components/StudentShell";
import { useStudent } from "../components/StudentContext";

type Tab = "offers" | "confirmed" | "applications";

export default function StudentShiftsPage() {
  const {
    applications,
    acceptOffer,
    declineOffer,
    withdrawApplication,
    cancelShift,
    checkInShift,
    checkOutShift,
  } = useStudent();

  const [tab, setTab] = useState<Tab>("offers");
  const [cancelModalId, setCancelModalId] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState("Academic schedule conflict");

  const offers = applications.filter((a) => a.status === "Offered");
  const confirmed = applications.filter((a) => a.status === "Confirmed");
  const pendingOrOther = applications.filter(
    (a) =>
      a.status === "Pending" ||
      a.status === "Shortlisted" ||
      a.status === "Standby" ||
      a.status === "Withdrawn"
  );

  return (
    <StudentShell
      title="Offers, Applications & Shifts"
      subtitle="Track applications, accept offers, check in on-site, or cancel 24h+ penalty-free (UC-004, UC-008)"
    >
      <div className="space-y-4">
        {/* Segmented Tabs */}
        <div className="grid grid-cols-3 gap-1.5 rounded-2xl border border-[#E8EBF2] bg-white p-1.5">
          <button
            type="button"
            onClick={() => setTab("offers")}
            className={`rounded-xl py-2.5 text-xs font-bold transition ${
              tab === "offers"
                ? "bg-[#171B60] text-white"
                : "text-[#687086] hover:text-[#171B60]"
            }`}
          >
            Offers ({offers.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("confirmed")}
            className={`rounded-xl py-2.5 text-xs font-bold transition ${
              tab === "confirmed"
                ? "bg-[#171B60] text-white"
                : "text-[#687086] hover:text-[#171B60]"
            }`}
          >
            Confirmed ({confirmed.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("applications")}
            className={`rounded-xl py-2.5 text-xs font-bold transition ${
              tab === "applications"
                ? "bg-[#171B60] text-white"
                : "text-[#687086] hover:text-[#171B60]"
            }`}
          >
            Applied ({pendingOrOther.length})
          </button>
        </div>

        {/* Active Offers */}
        {tab === "offers" && (
          <div className="space-y-3">
            {offers.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#E8EBF2] bg-white py-10 text-center">
                <p className="text-sm font-bold text-[#171B60]">No pending offers right now</p>
                <p className="mt-1 text-xs text-[#687086]">
                  Check Confirmed shifts or browse new gigs.
                </p>
              </div>
            ) : (
              offers.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border-2 border-[#58BFA5] bg-white p-4 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-block rounded-full bg-[#EAF8F3] px-2.5 py-0.5 text-[11px] font-bold text-[#27977E]">
                        Offer Received • {item.offerExpiresIn ?? "Expires soon"}
                      </span>
                      <h3 className="mt-1.5 text-base font-extrabold text-[#171B60]">
                        {item.gigTitle}
                      </h3>
                      <p className="text-xs font-semibold text-[#687086]">{item.employerName}</p>
                    </div>
                    <p className="text-base font-extrabold text-[#171B60]">
                      Rs. {item.totalPayLkr.toLocaleString()}
                    </p>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-3 text-xs text-[#687086]">
                    <span className="inline-flex items-center gap-1">
                      <Clock size={13} className="text-[#58BFA5]" />
                      {item.dateLabel} • {item.timeLabel}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={13} className="text-[#58BFA5]" />
                      {item.location}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E8EBF2] pt-3">
                    <Link
                      href="/student/messages"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#171B60] hover:text-[#27977E]"
                    >
                      <MessageSquare size={14} /> Message Employer
                    </Link>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => declineOffer(item.id)}
                        className="rounded-xl border border-[#E8EBF2] px-3.5 py-2 text-xs font-bold text-[#687086] hover:bg-rose-50 hover:text-rose-600"
                      >
                        Decline
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          acceptOffer(item.id);
                          setTab("confirmed");
                        }}
                        className="rounded-xl bg-[#58BFA5] px-4 py-2 text-xs font-bold text-[#171B60] hover:bg-[#27977E] hover:text-white"
                      >
                        Accept & Confirm Shift
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Confirmed Shifts */}
        {tab === "confirmed" && (
          <div className="space-y-3">
            {confirmed.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#E8EBF2] bg-white py-10 text-center">
                <p className="text-sm font-bold text-[#171B60]">No upcoming confirmed shifts</p>
              </div>
            ) : (
              confirmed.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#E8EBF2] bg-white p-4 shadow-xs"
                >
                  {item.reminderBanner && (
                    <div className="mb-3 flex items-center gap-2 rounded-xl bg-[#EAF8F3] px-3 py-2 text-xs font-bold text-[#27977E]">
                      <Bell size={14} /> {item.reminderBanner}
                    </div>
                  )}

                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-extrabold text-[#171B60]">{item.gigTitle}</h3>
                      <p className="text-xs font-semibold text-[#687086]">
                        {item.employerName} • {item.paymentMethod}
                      </p>
                    </div>
                    <span className="rounded-full bg-[#171B60] px-2.5 py-1 text-[11px] font-bold text-white">
                      Confirmed
                    </span>
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-3 text-xs text-[#687086]">
                    <span className="inline-flex items-center gap-1">
                      <Clock size={13} className="text-[#58BFA5]" />
                      {item.dateLabel} • {item.timeLabel}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={13} className="text-[#58BFA5]" />
                      {item.location}
                    </span>
                  </div>

                  {/* Check-In / Check-Out Controls */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E8EBF2] pt-3">
                    <div className="flex items-center gap-2">
                      {!item.checkedInAt ? (
                        <button
                          type="button"
                          onClick={() => checkInShift(item.id)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#171B60] px-4 py-2 text-xs font-bold text-white hover:bg-[#222875]"
                        >
                          <LogIn size={14} /> Check In
                        </button>
                      ) : (
                        <>
                          <span className="inline-flex items-center gap-1 rounded-xl bg-[#EAF8F3] px-3 py-2 text-xs font-bold text-[#27977E]">
                            <CheckCircle2 size={14} /> Checked In at {item.checkedInAt}
                          </span>
                          <button
                            type="button"
                            onClick={() => checkOutShift(item.id)}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#58BFA5] px-4 py-2 text-xs font-bold text-[#171B60] hover:bg-[#27977E] hover:text-white"
                          >
                            <LogOut size={14} /> Check Out & Complete
                          </button>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setCancelModalId(item.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#687086] hover:text-rose-600"
                    >
                      <XCircle size={14} /> Cancel (24h+ free)
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Applications List */}
        {tab === "applications" && (
          <div className="space-y-3">
            {pendingOrOther.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8EBF2] bg-white p-4 shadow-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        item.status === "Withdrawn"
                          ? "bg-gray-100 text-gray-600"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {item.status}
                    </span>
                    <span className="text-xs text-[#687086]">{item.dateLabel}</span>
                  </div>
                  <h3 className="mt-1 text-sm font-extrabold text-[#171B60]">{item.gigTitle}</h3>
                  <p className="text-xs text-[#687086]">
                    {item.employerName} • Rs. {item.totalPayLkr.toLocaleString()}
                  </p>
                </div>

                {item.status !== "Withdrawn" && (
                  <button
                    type="button"
                    onClick={() => withdrawApplication(item.id)}
                    className="rounded-xl border border-[#E8EBF2] px-3 py-1.5 text-xs font-bold text-[#687086] hover:bg-rose-50 hover:text-rose-600"
                  >
                    Withdraw
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Cancel Shift Modal */}
        {cancelModalId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl">
              <h3 className="text-base font-extrabold text-[#171B60]">Cancel Confirmed Shift</h3>
              <p className="mt-1 text-xs leading-5 text-[#687086]">
                Cancelling at least 24 hours ahead records no reliability penalty (FR23) and
                automatically offers the slot to a standby applicant.
              </p>
              <label className="mt-3 block text-xs font-bold text-[#171B60]">Reason</label>
              <select
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#E8EBF2] bg-[#F7F9FC] px-3 py-2 text-xs"
              >
                <option>Academic schedule conflict</option>
                <option>Medical / family emergency</option>
                <option>Transport unavailable</option>
              </select>
              <div className="mt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setCancelModalId(null)}
                  className="rounded-xl px-4 py-2 text-xs font-bold text-[#687086]"
                >
                  Keep Shift
                </button>
                <button
                  type="button"
                  onClick={() => {
                    cancelShift(cancelModalId, cancelReason);
                    setCancelModalId(null);
                  }}
                  className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white"
                >
                  Confirm Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </StudentShell>
  );
}
