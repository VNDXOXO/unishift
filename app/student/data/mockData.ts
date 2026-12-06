export type PersonaId = "akash" | "senuth" | "ishara";

export type VerificationStatus = "verified" | "pending";

export type DurationType = "hourly" | "multi-month" | "night-shift";

export type PaymentMethod = "Cash" | "Bank Transfer" | "LankaQR";

export type ApplicationStatus =
  | "Pending"
  | "Shortlisted"
  | "Offered"
  | "Confirmed"
  | "Standby"
  | "Withdrawn"
  | "Completed";

export interface StudentPersona {
  id: PersonaId;
  name: string;
  age: number;
  university: string;
  year: string;
  bio: string;
  location: string;
  skills: string[];
  preferredCategories: string[];
  reliabilityLabel: string;
  reliabilityScore: number | null;
  completedShiftsCount: number;
  weeklyHourLimit: number;
  examSeasonCap: number;
  verificationStatus: VerificationStatus;
}

export interface TimetableSlot {
  id: string;
  day: "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";
  title: string;
  code: string;
  startHour: number; // e.g., 8 = 08:00, 14.5 = 14:30
  endHour: number;
  location: string;
  isException?: boolean;
}

export interface ExamDate {
  id: string;
  subject: string;
  date: string; // YYYY-MM-DD
  timeWindow: string;
  venue: string;
}

export interface GigItem {
  id: string;
  title: string;
  employerName: string;
  employerVerified: boolean;
  employerRating: number;
  employerReviewCount: number;
  category: "Café & Hospitality" | "Retail" | "Events & Ushering" | "Tutoring & Tech";
  durationType: DurationType;
  dateLabel: string;
  day: TimetableSlot["day"];
  startHour: number;
  endHour: number;
  hours: number;
  hourlyRateLkr: number;
  totalPayLkr: number;
  fairPayVerified: boolean;
  paymentMethod: PaymentMethod;
  location: string;
  distanceKm: number;
  vacanciesLeft: number;
  deadlineLabel: string;
  requiredSkills: string[];
  description: string;
  fitLabels: string[];
  nearExamWarning?: string;
  lateNightWarning?: string;
  exceedsLimitWarning?: boolean;
  clashesWithClass?: string;
}

export interface StudentApplication {
  id: string;
  gigId: string;
  gigTitle: string;
  employerName: string;
  employerVerified: boolean;
  dateLabel: string;
  timeLabel: string;
  hours: number;
  totalPayLkr: number;
  paymentMethod: PaymentMethod;
  location: string;
  status: ApplicationStatus;
  offerExpiresIn?: string;
  checkedInAt?: string;
  checkedOutAt?: string;
  reminderBanner?: string;
  paymentStatus?: "Awaiting Shift" | "Employer Marked Paid" | "Confirmed Received" | "Disputed";
  studentRated?: number;
  employerRated?: number;
}

export interface ChatMessage {
  id: string;
  sender: "student" | "employer" | "system";
  text: string;
  timestamp: string;
}

export interface ChatThread {
  id: string;
  applicationId: string;
  gigTitle: string;
  employerName: string;
  employerVerified: boolean;
  offerAccepted: boolean;
  maskedContactNotice: string;
  revealedPhone?: string;
  isBlocked?: boolean;
  messages: ChatMessage[];
}

export const PERSONAS: Record<PersonaId, StudentPersona> = {
  akash: {
    id: "akash",
    name: "Akash Sandeepa",
    age: 21,
    university: "State University (Colombo)",
    year: "2nd Year Undergraduate",
    bio: "Mahapola recipient balancing lectures (80% attendance) with weekend & afternoon shifts.",
    location: "Nugegoda, Colombo",
    skills: ["Barista Basics", "Customer Service", "POS Handling", "Sinhala & English"],
    preferredCategories: ["Café & Hospitality", "Retail"],
    reliabilityLabel: "96% On-Time",
    reliabilityScore: 96,
    completedShiftsCount: 12,
    weeklyHourLimit: 16,
    examSeasonCap: 8,
    verificationStatus: "verified",
  },
  senuth: {
    id: "senuth",
    name: "Senuth Perera",
    age: 22,
    university: "Private Degree Institute (IT)",
    year: "3rd Year BSc IT (Evening)",
    bio: "IT undergraduate looking for high-value tutoring, data entry, and event tech support.",
    location: "Wellawatte, Colombo 06",
    skills: ["Python & Java", "Data Entry", "AV / Tech Support", "Tutoring"],
    preferredCategories: ["Tutoring & Tech", "Events & Ushering"],
    reliabilityLabel: "98% On-Time",
    reliabilityScore: 98,
    completedShiftsCount: 18,
    weeklyHourLimit: 20,
    examSeasonCap: 10,
    verificationStatus: "verified",
  },
  ishara: {
    id: "ishara",
    name: "Ishara Jayasinghe",
    age: 19,
    university: "State University (Science)",
    year: "1st Year Undergraduate",
    bio: "First-time part-timer looking for safe, daytime shifts close to home.",
    location: "Maharagama, Colombo",
    skills: ["Tutoring", "Retail Assistance", "MS Office"],
    preferredCategories: ["Retail", "Tutoring & Tech"],
    reliabilityLabel: "Insufficient history",
    reliabilityScore: null,
    completedShiftsCount: 0,
    weeklyHourLimit: 12,
    examSeasonCap: 6,
    verificationStatus: "verified",
  },
};

export const INITIAL_TIMETABLE: TimetableSlot[] = [
  {
    id: "tt-1",
    day: "Mon",
    title: "Software Engineering II",
    code: "CS204",
    startHour: 8,
    endHour: 11,
    location: "Hall A3",
  },
  {
    id: "tt-2",
    day: "Tue",
    title: "Database Systems Lab",
    code: "CS208",
    startHour: 9,
    endHour: 12,
    location: "Lab 02",
  },
  {
    id: "tt-3",
    day: "Wed",
    title: "Algorithms & Complexity",
    code: "CS210",
    startHour: 10,
    endHour: 13,
    location: "Auditorium B",
  },
  {
    id: "tt-4",
    day: "Thu",
    title: "Web Architecture Tutorial",
    code: "CS214",
    startHour: 14,
    endHour: 16,
    location: "Room 105",
  },
  {
    id: "tt-5",
    day: "Fri",
    title: "Professional Practice",
    code: "CS218",
    startHour: 8,
    endHour: 10,
    location: "Hall A1",
  },
];

export const INITIAL_EXAMS: ExamDate[] = [
  {
    id: "ex-1",
    subject: "CS204 Software Engineering II",
    date: "2026-12-15",
    timeWindow: "09:00 – 12:00",
    venue: "Main Exam Hall",
  },
  {
    id: "ex-2",
    subject: "CS210 Algorithms & Complexity",
    date: "2026-12-18",
    timeWindow: "13:30 – 16:30",
    venue: "Block C Hall",
  },
];

export const MOCK_GIGS: GigItem[] = [
  {
    id: "gig-1",
    title: "Weekend Café Counter & Barista Helper",
    employerName: "Kopi & Crumb Café",
    employerVerified: true,
    employerRating: 4.8,
    employerReviewCount: 34,
    category: "Café & Hospitality",
    durationType: "hourly",
    dateLabel: "Sat, 12 Dec",
    day: "Sat",
    startHour: 10,
    endHour: 15,
    hours: 5,
    hourlyRateLkr: 750,
    totalPayLkr: 3750,
    fairPayVerified: true,
    paymentMethod: "Cash",
    location: "Nugegoda Junction",
    distanceKm: 1.4,
    vacanciesLeft: 2,
    deadlineLabel: "Closes Thu, 6:00 PM",
    requiredSkills: ["Customer Service", "Barista Basics"],
    description:
      "Assist with takeaway coffee orders, table clearing, and POS billing during Saturday brunch rush. Uniform apron provided.",
    fitLabels: ["Fits your timetable", "Within weekly limit", "Near your location"],
  },
  {
    id: "gig-2",
    title: "O/L Mathematics & ICT Peer Tutor",
    employerName: "BrightPath Study Hub",
    employerVerified: true,
    employerRating: 4.9,
    employerReviewCount: 21,
    category: "Tutoring & Tech",
    durationType: "hourly",
    dateLabel: "Tue, 8 Dec",
    day: "Tue",
    startHour: 14,
    endHour: 18,
    hours: 4,
    hourlyRateLkr: 1100,
    totalPayLkr: 4400,
    fairPayVerified: true,
    paymentMethod: "Bank Transfer",
    location: "Kohuwala",
    distanceKm: 2.1,
    vacanciesLeft: 1,
    deadlineLabel: "Closes Mon, 8:00 PM",
    requiredSkills: ["Tutoring", "Python & Java"],
    description:
      "Guide a small group of 6 Grade 11 students through past-paper ICT & Maths revision problems. Whiteboard notes provided.",
    fitLabels: ["Fits your timetable", "Top pay rate", "Skill match"],
  },
  {
    id: "gig-3",
    title: "Tech Summit Registration Usher",
    employerName: "LankaEvents Co.",
    employerVerified: true,
    employerRating: 4.7,
    employerReviewCount: 52,
    category: "Events & Ushering",
    durationType: "hourly",
    dateLabel: "Sun, 13 Dec",
    day: "Sun",
    startHour: 8,
    endHour: 14,
    hours: 6,
    hourlyRateLkr: 850,
    totalPayLkr: 5100,
    fairPayVerified: true,
    paymentMethod: "LankaQR",
    location: "BMICH, Colombo 07",
    distanceKm: 4.8,
    vacanciesLeft: 4,
    deadlineLabel: "Closes Fri, 5:00 PM",
    requiredSkills: ["Customer Service", "Sinhala & English"],
    description:
      "Welcome attendees, scan QR badges at Hall B entrance, and hand out conference kits. Lunch packet included.",
    fitLabels: ["Fits your timetable", "Verified employer"],
    nearExamWarning: "2 days before CS204 exam (15 Dec)",
  },
  {
    id: "gig-4",
    title: "Bookshop Inventory & Cashier Support",
    employerName: "Sarasavi Corner Outlet",
    employerVerified: true,
    employerRating: 4.6,
    employerReviewCount: 19,
    category: "Retail",
    durationType: "multi-month",
    dateLabel: "Fri, 11 Dec (4h/wk)",
    day: "Fri",
    startHour: 13,
    endHour: 17,
    hours: 4,
    hourlyRateLkr: 700,
    totalPayLkr: 2800,
    fairPayVerified: true,
    paymentMethod: "Bank Transfer",
    location: "Maharagama",
    distanceKm: 3.2,
    vacanciesLeft: 2,
    deadlineLabel: "Closes Thu, 12:00 PM",
    requiredSkills: ["POS Handling", "Retail Assistance"],
    description:
      "Flexible Friday afternoon retail counter & textbook shelf restocking. Suitable for recurring semester-long support.",
    fitLabels: ["Fits your timetable", "Daytime safe hours"],
  },
  {
    id: "gig-5",
    title: "Late-Night Event Pack-Down Crew",
    employerName: "MetroStage Productions",
    employerVerified: false,
    employerRating: 4.1,
    employerReviewCount: 6,
    category: "Events & Ushering",
    durationType: "night-shift",
    dateLabel: "Sat, 12 Dec",
    day: "Sat",
    startHour: 21,
    endHour: 24,
    hours: 3,
    hourlyRateLkr: 950,
    totalPayLkr: 2850,
    fairPayVerified: true,
    paymentMethod: "Cash",
    location: "Galle Face, Colombo 01",
    distanceKm: 6.5,
    vacanciesLeft: 3,
    deadlineLabel: "Closes Sat, 12:00 PM",
    requiredSkills: ["AV / Tech Support"],
    description:
      "Pack down audio cables and stage banners after outdoor concert. Note: finishes at midnight.",
    fitLabels: ["Fits your timetable"],
    lateNightWarning: "Night shift (21:00 – 00:00) — check safe transport home",
  },
  {
    id: "gig-6",
    title: "Morning Bakery Assistant (Clashes with CS204)",
    employerName: "Cinnamon Crust Bakery",
    employerVerified: true,
    employerRating: 4.5,
    employerReviewCount: 14,
    category: "Café & Hospitality",
    durationType: "hourly",
    dateLabel: "Mon, 7 Dec",
    day: "Mon",
    startHour: 9,
    endHour: 13,
    hours: 4,
    hourlyRateLkr: 700,
    totalPayLkr: 2800,
    fairPayVerified: true,
    paymentMethod: "Cash",
    location: "Nugegoda",
    distanceKm: 0.9,
    vacanciesLeft: 1,
    deadlineLabel: "Closes Sun, 9:00 PM",
    requiredSkills: ["Customer Service"],
    description: "Morning counter service and pastry packing.",
    fitLabels: [],
    clashesWithClass: "CS204 Software Engineering II (Mon 08:00–11:00)",
  },
];

export const INITIAL_APPLICATIONS: StudentApplication[] = [
  {
    id: "app-1",
    gigId: "gig-3",
    gigTitle: "Tech Summit Registration Usher",
    employerName: "LankaEvents Co.",
    employerVerified: true,
    dateLabel: "Sun, 13 Dec",
    timeLabel: "08:00 – 14:00",
    hours: 6,
    totalPayLkr: 5100,
    paymentMethod: "LankaQR",
    location: "BMICH, Colombo 07",
    status: "Offered",
    offerExpiresIn: "05h 42m left",
  },
  {
    id: "app-2",
    gigId: "gig-1",
    gigTitle: "Weekend Café Counter & Barista Helper",
    employerName: "Kopi & Crumb Café",
    employerVerified: true,
    dateLabel: "Sat, 12 Dec",
    timeLabel: "10:00 – 15:00",
    hours: 5,
    totalPayLkr: 3750,
    paymentMethod: "Cash",
    location: "Nugegoda Junction",
    status: "Confirmed",
    reminderBanner: "24h reminder sent • Shift starts tomorrow at 10:00 AM",
    paymentStatus: "Awaiting Shift",
  },
  {
    id: "app-3",
    gigId: "gig-4",
    gigTitle: "Bookshop Inventory & Cashier Support",
    employerName: "Sarasavi Corner Outlet",
    employerVerified: true,
    dateLabel: "Fri, 11 Dec",
    timeLabel: "13:00 – 17:00",
    hours: 4,
    totalPayLkr: 2800,
    paymentMethod: "Bank Transfer",
    location: "Maharagama",
    status: "Pending",
  },
  {
    id: "app-4",
    gigId: "gig-past-1",
    gigTitle: "University Fair Booth Assistant",
    employerName: "EduBridge Lanka",
    employerVerified: true,
    dateLabel: "Sat, 28 Nov",
    timeLabel: "09:00 – 14:00",
    hours: 5,
    totalPayLkr: 4000,
    paymentMethod: "LankaQR",
    location: "Colombo 03",
    status: "Completed",
    checkedInAt: "08:56 AM",
    checkedOutAt: "02:04 PM",
    paymentStatus: "Employer Marked Paid",
  },
  {
    id: "app-5",
    gigId: "gig-past-2",
    gigTitle: "Evening Café Cashier Relief",
    employerName: "Kopi & Crumb Café",
    employerVerified: true,
    dateLabel: "Sun, 22 Nov",
    timeLabel: "15:00 – 19:00",
    hours: 4,
    totalPayLkr: 3000,
    paymentMethod: "Cash",
    location: "Nugegoda Junction",
    status: "Completed",
    checkedInAt: "02:58 PM",
    checkedOutAt: "07:02 PM",
    paymentStatus: "Confirmed Received",
    studentRated: 5,
    employerRated: 5,
  },
];

export const INITIAL_THREADS: ChatThread[] = [
  {
    id: "thread-1",
    applicationId: "app-2",
    gigTitle: "Weekend Café Counter & Barista Helper",
    employerName: "Kopi & Crumb Café",
    employerVerified: true,
    offerAccepted: true,
    maskedContactNotice: "Offer accepted — employer phone revealed for shift coordination.",
    revealedPhone: "+94 77 ••• 4821",
    messages: [
      {
        id: "m-1",
        sender: "system",
        text: "Conversation opened when your application was shortlisted. Contact details were masked until offer acceptance.",
        timestamp: "Yesterday, 4:10 PM",
      },
      {
        id: "m-2",
        sender: "employer",
        text: "Hi! Please arrive 10 minutes early at the side counter. Black t-shirt and jeans are fine.",
        timestamp: "Yesterday, 4:15 PM",
      },
      {
        id: "m-3",
        sender: "student",
        text: "Got it, thank you! I will be there by 9:50 AM.",
        timestamp: "Yesterday, 4:22 PM",
      },
    ],
  },
  {
    id: "thread-2",
    applicationId: "app-1",
    gigTitle: "Tech Summit Registration Usher",
    employerName: "LankaEvents Co.",
    employerVerified: true,
    offerAccepted: false,
    maskedContactNotice:
      "Privacy Active: Phone numbers, emails & external links are masked until you accept the offer.",
    messages: [
      {
        id: "m-4",
        sender: "system",
        text: "Offer issued! You can message about shift details here. Contact info stays private until accepted.",
        timestamp: "Today, 9:00 AM",
      },
      {
        id: "m-5",
        sender: "employer",
        text: "We would love to have you at Hall B desk. Let us know if you have any questions before accepting.",
        timestamp: "Today, 9:05 AM",
      },
    ],
  },
];

export function formatHour(hour: number): string {
  const h = Math.floor(hour) % 24;
  const m = Math.round((hour - Math.floor(hour)) * 60);
  const ampm = h >= 12 ? "PM" : "AM";
  const displayH = h % 12 === 0 ? 12 : h % 12;
  return `${displayH}:${m === 0 ? "00" : String(m).padStart(2, "0")} ${ampm}`;
}
