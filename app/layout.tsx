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

  title: "UniShift",
  description:
    "Find flexible part-time jobs in Sri Lanka that fit your university timetable. Discover nearby opportunities and balance work with your studies.",
  openGraph: {
    title: "UniShift",
    description:
      "Discover flexible part-time job opportunities that fit your university timetable.",
    url: "https://www.unishift.lk",
    siteName: "UniShift",
    type: "website",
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
