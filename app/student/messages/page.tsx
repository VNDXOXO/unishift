"use client";

import React, { useState } from "react";
import {
  BadgeCheck,
  Ban,
  Flag,
  Lock,
  Phone,
  Send,
} from "lucide-react";
import StudentShell from "../components/StudentShell";
import { useStudent } from "../components/StudentContext";

const QUICK_REPLIES = [
  "On my way!",
  "Running 10 mins late",
  "Arrived at venue",
  "Thank you!",
];

export default function StudentMessagesPage() {
  const { threads, sendMessage, toggleBlockThread } = useStudent();
  const [selectedId, setSelectedId] = useState(threads[0]?.id ?? "");
  const [draft, setDraft] = useState("");
  const [reportNotice, setReportNotice] = useState(false);

  const activeThread = threads.find((t) => t.id === selectedId) ?? threads[0];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeThread || activeThread.isBlocked) return;
    sendMessage(activeThread.id, draft);
    setDraft("");
  };

  return (
    <StudentShell
      title="In-App Messages"
      subtitle="Application-linked text messaging with contact masking until offer acceptance (UC-007, FR29)"
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {/* Thread List */}
        <div className="space-y-2 rounded-2xl border border-[#E8EBF2] bg-white p-3 shadow-xs">
          <h2 className="px-2 py-1 text-xs font-bold uppercase tracking-wider text-[#687086]">
            Active Conversations
          </h2>
          {threads.map((t) => {
            const active = t.id === activeThread?.id;
            const last = t.messages[t.messages.length - 1];
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedId(t.id)}
                className={`w-full rounded-xl p-3 text-left transition ${
                  active ? "bg-[#171B60] text-white" : "bg-[#F7F9FC] hover:bg-[#EAF8F3]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-xs font-extrabold">{t.employerName}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      t.offerAccepted
                        ? active
                          ? "bg-[#58BFA5] text-[#171B60]"
                          : "bg-[#EAF8F3] text-[#27977E]"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {t.offerAccepted ? "Confirmed" : "Masked"}
                  </span>
                </div>
                <p
                  className={`mt-0.5 truncate text-[11px] font-semibold ${
                    active ? "text-white/80" : "text-[#687086]"
                  }`}
                >
                  {t.gigTitle}
                </p>
                {last && (
                  <p
                    className={`mt-1 truncate text-[11px] ${
                      active ? "text-white/65" : "text-[#687086]"
                    }`}
                  >
                    {last.text}
                  </p>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Chat Window */}
        {activeThread && (
          <div className="flex flex-col rounded-2xl border border-[#E8EBF2] bg-white shadow-xs lg:col-span-2">
            {/* Chat Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8EBF2] px-4 py-3">
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-extrabold text-[#171B60]">
                    {activeThread.employerName}
                  </h3>
                  {activeThread.employerVerified && (
                    <BadgeCheck size={14} className="text-[#27977E]" />
                  )}
                </div>
                <p className="text-xs text-[#687086]">{activeThread.gigTitle}</p>
              </div>

              <div className="flex items-center gap-2">
                {activeThread.offerAccepted && activeThread.revealedPhone && (
                  <span className="inline-flex items-center gap-1 rounded-xl bg-[#EAF8F3] px-2.5 py-1.5 text-[11px] font-bold text-[#27977E]">
                    <Phone size={12} /> {activeThread.revealedPhone}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setReportNotice(true);
                    setTimeout(() => setReportNotice(false), 3000);
                  }}
                  className="rounded-lg border border-[#E8EBF2] p-1.5 text-[#687086] hover:bg-amber-50 hover:text-amber-700"
                  title="Report message/user"
                >
                  <Flag size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => toggleBlockThread(activeThread.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-bold ${
                    activeThread.isBlocked
                      ? "border-rose-200 bg-rose-50 text-rose-700"
                      : "border-[#E8EBF2] text-[#687086] hover:bg-rose-50 hover:text-rose-600"
                  }`}
                >
                  <Ban size={12} className="mr-1 inline" />
                  {activeThread.isBlocked ? "Blocked" : "Block"}
                </button>
              </div>
            </div>

            {/* Privacy / Masking Banner */}
            <div className="flex items-center gap-2 border-b border-[#E8EBF2] bg-[#F7F9FC] px-4 py-2 text-[11px] font-medium text-[#687086]">
              <Lock size={13} className="shrink-0 text-[#58BFA5]" />
              <span>{activeThread.maskedContactNotice} (Text only • No attachments)</span>
            </div>

            {reportNotice && (
              <div className="bg-amber-50 px-4 py-2 text-xs font-bold text-amber-800">
                Thread flagged and logged for Administrator review (UC-012).
              </div>
            )}

            {/* Messages */}
            <div className="flex-1 space-y-3 p-4 min-h-[260px]">
              {activeThread.messages.map((msg) => {
                if (msg.sender === "system") {
                  return (
                    <div
                      key={msg.id}
                      className="mx-auto max-w-md rounded-xl bg-[#F7F9FC] px-3 py-2 text-center text-[11px] text-[#687086]"
                    >
                      {msg.text}
                    </div>
                  );
                }
                const isStudent = msg.sender === "student";
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isStudent ? "items-end" : "items-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-xs leading-5 ${
                        isStudent
                          ? "bg-[#171B60] text-white"
                          : "bg-[#F7F9FC] text-[#20243A] ring-1 ring-[#E8EBF2]"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="mt-1 text-[10px] text-[#687086]">{msg.timestamp}</span>
                  </div>
                );
              })}
            </div>

            {/* Quick Replies + Input */}
            <div className="border-t border-[#E8EBF2] p-3">
              <div className="mb-2 flex flex-wrap gap-1.5">
                {QUICK_REPLIES.map((qr) => (
                  <button
                    key={qr}
                    type="button"
                    disabled={activeThread.isBlocked}
                    onClick={() => sendMessage(activeThread.id, qr)}
                    className="rounded-full border border-[#E8EBF2] bg-[#F7F9FC] px-2.5 py-1 text-[11px] font-semibold text-[#171B60] hover:bg-[#EAF8F3] disabled:opacity-50"
                  >
                    {qr}
                  </button>
                ))}
              </div>
              <form onSubmit={handleSend} className="flex gap-2">
                <input
                  type="text"
                  disabled={activeThread.isBlocked}
                  placeholder={
                    activeThread.isBlocked
                      ? "Conversation is read-only because user is blocked"
                      : "Type a message (try typing a phone number to test masking)..."
                  }
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  className="flex-1 rounded-xl border border-[#E8EBF2] bg-[#F7F9FC] px-3 py-2.5 text-xs outline-none focus:border-[#58BFA5] focus:bg-white"
                />
                <button
                  type="submit"
                  disabled={activeThread.isBlocked}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#58BFA5] px-4 py-2.5 text-xs font-bold text-[#171B60] hover:bg-[#27977E] hover:text-white disabled:opacity-50"
                >
                  <Send size={14} /> Send
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </StudentShell>
  );
}
