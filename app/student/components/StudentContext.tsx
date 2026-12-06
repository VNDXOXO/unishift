"use client";

import React, { createContext, useContext, useState } from "react";
import {
  ChatThread,
  ExamDate,
  INITIAL_APPLICATIONS,
  INITIAL_EXAMS,
  INITIAL_THREADS,
  INITIAL_TIMETABLE,
  MOCK_GIGS,
  PERSONAS,
  PersonaId,
  StudentApplication,
  StudentPersona,
  TimetableSlot,
  VerificationStatus,
} from "../data/mockData";

interface StudentContextValue {
  persona: StudentPersona;
  personaId: PersonaId;
  setPersonaId: (id: PersonaId) => void;
  verificationStatus: VerificationStatus;
  setVerificationStatus: (status: VerificationStatus) => void;
  examSeasonMode: boolean;
  setExamSeasonMode: (on: boolean) => void;
  weeklyHourLimit: number;
  setWeeklyHourLimit: (hours: number) => void;
  effectiveHourLimit: number;
  confirmedHoursThisWeek: number;
  timetable: TimetableSlot[];
  addTimetableSlot: (slot: Omit<TimetableSlot, "id">) => void;
  removeTimetableSlot: (id: string) => void;
  exams: ExamDate[];
  addExam: (exam: Omit<ExamDate, "id">) => void;
  removeExam: (id: string) => void;
  applications: StudentApplication[];
  applyToGig: (gigId: string) => { ok: boolean; message: string };
  acceptOffer: (appId: string) => void;
  declineOffer: (appId: string) => void;
  withdrawApplication: (appId: string) => void;
  cancelShift: (appId: string, reason: string) => void;
  checkInShift: (appId: string) => void;
  checkOutShift: (appId: string) => void;
  confirmPaymentReceived: (appId: string) => void;
  disputePayment: (appId: string) => void;
  submitRating: (appId: string, stars: number) => void;
  threads: ChatThread[];
  sendMessage: (threadId: string, text: string) => void;
  toggleBlockThread: (threadId: string) => void;
  mobileFrameMode: boolean;
  setMobileFrameMode: (on: boolean) => void;
}

const StudentContext = createContext<StudentContextValue | null>(null);

export function StudentProvider({ children }: { children: React.ReactNode }) {
  const [personaId, setPersonaIdState] = useState<PersonaId>("akash");
  const [verificationStatus, setVerificationStatus] = useState<VerificationStatus>("verified");
  const [examSeasonMode, setExamSeasonMode] = useState(false);
  const [weeklyHourLimit, setWeeklyHourLimit] = useState(PERSONAS.akash.weeklyHourLimit);
  const [timetable, setTimetable] = useState<TimetableSlot[]>(INITIAL_TIMETABLE);
  const [exams, setExams] = useState<ExamDate[]>(INITIAL_EXAMS);
  const [applications, setApplications] = useState<StudentApplication[]>(INITIAL_APPLICATIONS);
  const [threads, setThreads] = useState<ChatThread[]>(INITIAL_THREADS);
  const [mobileFrameMode, setMobileFrameMode] = useState(false);

  const persona = PERSONAS[personaId];

  const setPersonaId = (id: PersonaId) => {
    setPersonaIdState(id);
    setWeeklyHourLimit(PERSONAS[id].weeklyHourLimit);
    setVerificationStatus(PERSONAS[id].verificationStatus);
  };

  const effectiveHourLimit = examSeasonMode
    ? Math.min(weeklyHourLimit, persona.examSeasonCap)
    : weeklyHourLimit;

  const confirmedHoursThisWeek = applications
    .filter((a) => a.status === "Confirmed")
    .reduce((sum, a) => sum + a.hours, 0);

  const addTimetableSlot = (slot: Omit<TimetableSlot, "id">) => {
    setTimetable((prev) => [...prev, { ...slot, id: `tt-${Date.now()}` }]);
  };

  const removeTimetableSlot = (id: string) => {
    setTimetable((prev) => prev.filter((s) => s.id !== id));
  };

  const addExam = (exam: Omit<ExamDate, "id">) => {
    setExams((prev) => [...prev, { ...exam, id: `ex-${Date.now()}` }]);
  };

  const removeExam = (id: string) => {
    setExams((prev) => prev.filter((e) => e.id !== id));
  };

  const applyToGig = (gigId: string) => {
    if (verificationStatus !== "verified") {
      return {
        ok: false,
        message: "Verification required before applying. Complete student verification first.",
      };
    }
    const existing = applications.find(
      (a) => a.gigId === gigId && a.status !== "Withdrawn"
    );
    if (existing) {
      return { ok: false, message: "You already have an active application for this shift." };
    }
    const gig = MOCK_GIGS.find((g) => g.id === gigId);
    if (!gig) return { ok: false, message: "Gig not found." };
    if (gig.clashesWithClass) {
      return { ok: false, message: `Schedule clash detected: ${gig.clashesWithClass}` };
    }
    const newApp: StudentApplication = {
      id: `app-${Date.now()}`,
      gigId: gig.id,
      gigTitle: gig.title,
      employerName: gig.employerName,
      employerVerified: gig.employerVerified,
      dateLabel: gig.dateLabel,
      timeLabel: `${String(gig.startHour).padStart(2, "0")}:00 – ${String(gig.endHour).padStart(2, "0")}:00`,
      hours: gig.hours,
      totalPayLkr: gig.totalPayLkr,
      paymentMethod: gig.paymentMethod,
      location: gig.location,
      status: "Pending",
    };
    setApplications((prev) => [newApp, ...prev]);
    return { ok: true, message: "Application submitted! You can track status under Shifts." };
  };

  const acceptOffer = (appId: string) => {
    setApplications((prev) =>
      prev.map((a) =>
        a.id === appId
          ? {
              ...a,
              status: "Confirmed",
              offerExpiresIn: undefined,
              reminderBanner: "Confirmed! 24h & 2h shift reminders scheduled.",
              paymentStatus: "Awaiting Shift",
            }
          : a
      )
    );
    setThreads((prev) =>
      prev.map((t) =>
        t.applicationId === appId
          ? {
              ...t,
              offerAccepted: true,
              revealedPhone: "+94 71 ••• 9024",
              maskedContactNotice:
                "Offer accepted — employer phone revealed for shift coordination.",
            }
          : t
      )
    );
  };

  const declineOffer = (appId: string) => {
    setApplications((prev) =>
      prev.map((a) => (a.id === appId ? { ...a, status: "Withdrawn" } : a))
    );
  };

  const withdrawApplication = (appId: string) => {
    setApplications((prev) =>
      prev.map((a) => (a.id === appId ? { ...a, status: "Withdrawn" } : a))
    );
  };

  const cancelShift = (appId: string, reason: string) => {
    void reason;
    setApplications((prev) =>
      prev.map((a) => (a.id === appId ? { ...a, status: "Withdrawn" } : a))
    );
  };

  const checkInShift = (appId: string) => {
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setApplications((prev) =>
      prev.map((a) => (a.id === appId ? { ...a, checkedInAt: now } : a))
    );
  };

  const checkOutShift = (appId: string) => {
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setApplications((prev) =>
      prev.map((a) =>
        a.id === appId
          ? {
              ...a,
              checkedOutAt: now,
              status: "Completed",
              paymentStatus: "Employer Marked Paid",
            }
          : a
      )
    );
  };

  const confirmPaymentReceived = (appId: string) => {
    setApplications((prev) =>
      prev.map((a) =>
        a.id === appId ? { ...a, paymentStatus: "Confirmed Received" } : a
      )
    );
  };

  const disputePayment = (appId: string) => {
    setApplications((prev) =>
      prev.map((a) => (a.id === appId ? { ...a, paymentStatus: "Disputed" } : a))
    );
  };

  const submitRating = (appId: string, stars: number) => {
    setApplications((prev) =>
      prev.map((a) =>
        a.id === appId
          ? { ...a, studentRated: stars, employerRated: a.employerRated ?? 5 }
          : a
      )
    );
  };

  const sendMessage = (threadId: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    // Mask phone numbers/emails if offer not accepted (prototype demonstration of FR29)
    const thread = threads.find((t) => t.id === threadId);
    const safeText =
      thread && !thread.offerAccepted
        ? trimmed.replace(/(\+?\d[\d\s-]{6,}\d)|([^\s]+@[^\s]+\.[^\s]+)/g, "[Contact Masked]")
        : trimmed;

    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              messages: [
                ...t.messages,
                {
                  id: `m-${Date.now()}`,
                  sender: "student",
                  text: safeText,
                  timestamp: "Just now",
                },
              ],
            }
          : t
      )
    );
  };

  const toggleBlockThread = (threadId: string) => {
    setThreads((prev) =>
      prev.map((t) => (t.id === threadId ? { ...t, isBlocked: !t.isBlocked } : t))
    );
  };

  return (
    <StudentContext.Provider
      value={{
        persona,
        personaId,
        setPersonaId,
        verificationStatus,
        setVerificationStatus,
        examSeasonMode,
        setExamSeasonMode,
        weeklyHourLimit,
        setWeeklyHourLimit,
        effectiveHourLimit,
        confirmedHoursThisWeek,
        timetable,
        addTimetableSlot,
        removeTimetableSlot,
        exams,
        addExam,
        removeExam,
        applications,
        applyToGig,
        acceptOffer,
        declineOffer,
        withdrawApplication,
        cancelShift,
        checkInShift,
        checkOutShift,
        confirmPaymentReceived,
        disputePayment,
        submitRating,
        threads,
        sendMessage,
        toggleBlockThread,
        mobileFrameMode,
        setMobileFrameMode,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudent() {
  const ctx = useContext(StudentContext);
  if (!ctx) throw new Error("useStudent must be used inside StudentProvider");
  return ctx;
}
