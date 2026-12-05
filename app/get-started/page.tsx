
import Link from "next/link";
import {
  GraduationCap,
  BriefcaseBusiness,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";

export default function GetStartedPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#191D5C]">

      {/* Header */}
      <header className="border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-extrabold">
            Uni<span className="text-[#35AE91]">Shift</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden text-sm font-medium text-gray-500 sm:block">
              Already have an account?
            </span>

            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#191D5C] px-5 py-3.5 text-sm font-bold text-white shadow-[0_8px_18px_rgba(23,27,96,.16)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#252B80]"
            >
              Log in <span>↗</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main content */}
      <section className="flex min-h-[calc(100vh-81px)] items-center justify-center px-6 py-16">
        <div className="w-full max-w-4xl">

          {/* Back button */}
          <Link
            href="/"
            className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#35AE91]"
          >
            <ArrowLeft size={17} />
            Back to home
          </Link>

          {/* Heading */}
          <div className="mb-12 text-center">
            <span className="mb-4 inline-block rounded-full bg-[#E6F7F2] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#269F83]">
              Welcome to UniShift
            </span>

            <h1 className="mb-4 text-4xl font-extrabold tracking-tight md:text-5xl">
              Let's get you <span className="text-[#35AE91]">started.</span>
            </h1>

            <p className="mx-auto max-w-xl text-base leading-7 text-gray-500">
              Whether you're looking for flexible work or searching
              for reliable part-time staff, UniShift makes it easier.
            </p>
          </div>

          {/* Account selection */}
          <div className="grid gap-6 md:grid-cols-2">

            {/* Student */}
            <Link
              href="/register/student"
              className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#35AE91] hover:shadow-xl"
            >
              <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E6F7F2] text-[#269F83]">
                <GraduationCap size={34} />
              </div>

              <h2 className="mb-3 text-2xl font-bold">
                I'm a Student
              </h2>

              <p className="mb-7 leading-7 text-gray-500">
                Discover flexible part-time opportunities that
                fit around your lectures, exams and free time.
              </p>

              <ul className="mb-8 space-y-3 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#35AE91]" />
                  Find jobs that fit your timetable
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#35AE91]" />
                  Discover opportunities nearby
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#35AE91]" />
                  Manage your applications
                </li>
              </ul>

              <div className="flex items-center justify-between rounded-xl bg-[#191D5C] px-5 py-4 font-semibold text-white transition group-hover:bg-[#269F83]">
                Create Student Account
                <ArrowRight size={19} />
              </div>
            </Link>

            {/* Employer */}
            <Link
              href="/register/employer"
              className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#35AE91] hover:shadow-xl"
            >
              <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E6F7F2] text-[#269F83]">
                <BriefcaseBusiness size={32} />
              </div>

              <h2 className="mb-3 text-2xl font-bold">
                I'm an Employer
              </h2>

              <p className="mb-7 leading-7 text-gray-500">
                Connect with university students and find
                suitable candidates for your part-time shifts.
              </p>

              <ul className="mb-8 space-y-3 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#35AE91]" />
                  Post flexible job opportunities
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#35AE91]" />
                  Find suitable student candidates
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#35AE91]" />
                  Manage applications and shifts
                </li>
              </ul>

              <div className="flex items-center justify-between rounded-xl bg-[#191D5C] px-5 py-4 font-semibold text-white transition group-hover:bg-[#269F83]">
                Create Employer Account
                <ArrowRight size={19} />
              </div>
            </Link>
          </div>

          <p className="mt-10 text-center text-sm text-gray-400">
            By continuing, you agree to UniShift's Terms of Service
            and Privacy Policy.
          </p>
        </div>
      </section>
    </main>
  );
}
