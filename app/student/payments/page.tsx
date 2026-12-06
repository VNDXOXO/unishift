"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  CreditCard,
  Info,
  Star,
} from "lucide-react";
import StudentShell from "../components/StudentShell";
import { useStudent } from "../components/StudentContext";

export default function StudentPaymentsPage() {
  const {
    applications,
    confirmPaymentReceived,
    disputePayment,
    submitRating,
  } = useStudent();

  const [ratingTargetId, setRatingTargetId] = useState<string | null>(null);
  const [stars, setStars] = useState(5);

  const completed = applications.filter((a) => a.status === "Completed");

  const totalConfirmedEarnings = completed
    .filter((a) => a.paymentStatus === "Confirmed Received")
    .reduce((sum, a) => sum + a.totalPayLkr, 0);

  return (
    <StudentShell
      title="Payments & Ratings"
      subtitle="Two-way payment confirmation (Cash, Bank Transfer, LankaQR) and blind mutual ratings (UC-009, UC-010)"
    >
      <div className="space-y-4">
        {/* Non-Escrow & Simulated Disclaimer (NFR16, AS3) */}
        <div className="flex items-start gap-2.5 rounded-2xl border border-[#171B60]/15 bg-white p-4 text-xs text-[#687086] shadow-xs">
          <Info size={16} className="mt-0.5 shrink-0 text-[#58BFA5]" />
          <div>
            <p className="font-bold text-[#171B60]">
              Simulated Payment Tracking Mode • UniShift Does Not Hold Money
            </p>
            <p className="mt-0.5 leading-5">
              Employers pay directly via Cash, Bank Transfer, or LankaQR. Both parties confirm
              payment status here to maintain an audit trail for dispute resolution.
            </p>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-[#E8EBF2] bg-white p-4 shadow-xs">
            <p className="text-xs font-semibold text-[#687086]">Confirmed Earnings</p>
            <p className="mt-1 text-xl font-extrabold text-[#171B60]">
              Rs. {totalConfirmedEarnings.toLocaleString()}
            </p>
          </div>
          <div className="rounded-2xl border border-[#E8EBF2] bg-white p-4 shadow-xs">
            <p className="text-xs font-semibold text-[#687086]">Completed Shifts</p>
            <p className="mt-1 text-xl font-extrabold text-[#27977E]">{completed.length}</p>
          </div>
        </div>

        {/* Completed Shifts Payment List */}
        <div className="space-y-3">
          {completed.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[#E8EBF2] bg-white p-4 shadow-xs"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F7F9FC] px-2.5 py-0.5 text-[11px] font-bold text-[#171B60]">
                      <CreditCard size={11} /> {item.paymentMethod}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        item.paymentStatus === "Confirmed Received"
                          ? "bg-[#EAF8F3] text-[#27977E]"
                          : item.paymentStatus === "Disputed"
                          ? "bg-rose-100 text-rose-700"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {item.paymentStatus}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base font-extrabold text-[#171B60]">
                    {item.gigTitle}
                  </h3>
                  <p className="text-xs text-[#687086]">
                    {item.employerName} • {item.dateLabel} ({item.checkedInAt} – {item.checkedOutAt})
                  </p>
                </div>

                <p className="text-base font-extrabold text-[#171B60]">
                  Rs. {item.totalPayLkr.toLocaleString()}
                </p>
              </div>

              {/* Two-way Confirmation Actions */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E8EBF2] pt-3">
                {item.paymentStatus === "Employer Marked Paid" && (
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => confirmPaymentReceived(item.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#58BFA5] px-4 py-2 text-xs font-bold text-[#171B60] hover:bg-[#27977E] hover:text-white"
                    >
                      <CheckCircle2 size={14} /> Confirm Payment Received
                    </button>
                    <button
                      type="button"
                      onClick={() => disputePayment(item.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-700"
                    >
                      <AlertTriangle size={14} /> Not Received (Dispute)
                    </button>
                  </div>
                )}

                {item.paymentStatus === "Confirmed Received" && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#27977E]">
                    <CheckCircle2 size={14} /> Payment Confirmed & Logged
                  </span>
                )}

                {item.paymentStatus === "Disputed" && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700">
                    <AlertTriangle size={14} /> Dispute Sent to Admin Queue
                  </span>
                )}

                {/* Mutual Rating */}
                <div>
                  {item.studentRated ? (
                    <span className="inline-flex items-center gap-1 rounded-xl bg-[#F7F9FC] px-3 py-1.5 text-xs font-bold text-[#171B60]">
                      <Star size={13} className="fill-amber-400 text-amber-400" />
                      You rated {item.studentRated}/5 • Employer rated {item.employerRated}/5
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setRatingTargetId(item.id);
                        setStars(5);
                      }}
                      className="rounded-xl bg-[#171B60] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#222875]"
                    >
                      Rate Employer
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Blind Mutual Rating Modal */}
        {ratingTargetId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl">
              <h3 className="text-base font-extrabold text-[#171B60]">Rate Employer</h3>
              <p className="mt-1 text-xs text-[#687086]">
                Ratings are blind: yours stays hidden until the employer submits theirs or the
                window closes (UC-010).
              </p>

              <div className="my-4 flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setStars(n)}
                    className="p-1"
                  >
                    <Star
                      size={28}
                      className={
                        n <= stars ? "fill-amber-400 text-amber-400" : "text-gray-300"
                      }
                    />
                  </button>
                ))}
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setRatingTargetId(null)}
                  className="rounded-xl px-4 py-2 text-xs font-bold text-[#687086]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    submitRating(ratingTargetId, stars);
                    setRatingTargetId(null);
                  }}
                  className="rounded-xl bg-[#58BFA5] px-4 py-2 text-xs font-bold text-[#171B60]"
                >
                  Submit Rating
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </StudentShell>
  );
}
