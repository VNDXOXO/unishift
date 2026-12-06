import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  metadataBase: new URL("https://www.unishift.lk"),

  title: {
    default: "UniShift | Part-Time Jobs for University Students",
    template: "%s | UniShift",
  },

  description:
    "UniShift connects university students and job seekers with flexible part-time employment opportunities across Sri Lanka. Find jobs that fit your university timetable.",

  applicationName: "UniShift",

  keywords: [
    "UniShift",
    "part-time jobs Sri Lanka",
    "university student jobs",
    "flexible jobs Sri Lanka",
    "student employment",
  ],

  openGraph: {
    title: "UniShift | Part-Time Jobs for University Students",
    description:
      "Discover flexible part-time employment opportunities across Sri Lanka that fit your university timetable.",
    url: "https://www.unishift.lk",
    siteName: "UniShift",
    locale: "en_LK",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "UniShift | Part-Time Jobs for University Students",
    description:
      "Find flexible part-time opportunities across Sri Lanka with UniShift.",
  },

  robots: {
    index: true,
    follow: true,
  },
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
