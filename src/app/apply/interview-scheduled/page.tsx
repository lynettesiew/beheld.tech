import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Interview Scheduled — BeHeld",
  robots: { index: false },
};

export default function InterviewScheduled() {
  return (
    <main className="flex flex-col w-full min-h-screen">
      <Nav variant="simple" />

      <section className="flex flex-col items-center w-full px-6 sm:px-16 pt-24 sm:pt-32 pb-24 text-center">
        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-moss mb-8">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="5" width="18" height="16" rx="2" stroke="#F4F0E4" strokeWidth="2" />
            <path
              d="M3 10h18M8 3v4M16 3v4"
              stroke="#F4F0E4"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <span className="font-semibold text-[13px] tracking-[0.08em] uppercase text-sage">
          Interview scheduled
        </span>
        <h1 className="font-display font-medium text-[40px] sm:text-[56px] leading-tight tracking-tight mt-5">
          You&apos;re all set.
        </h1>
        <p className="font-body text-[18px] leading-relaxed opacity-70 max-w-md mt-6">
          Tuesday, December 15 at 2:00 PM EST. A calendar invite with a video
          link is on its way to your inbox.
        </p>

        <div className="flex items-start gap-3 max-w-md p-4 bg-[#EEDCC0] rounded-lg mt-10 text-left">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="shrink-0 mt-0.5">
            <path
              d="M5 13l4 4L19 7"
              stroke="#C98A3B"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <p className="text-[14px] leading-relaxed">
            Your $5 reservation fee is already taken care of. We&apos;ll
            follow up with next steps right after this call.
          </p>
        </div>

        <div className="flex items-center gap-7 mt-9">
          <Link
            href="#"
            className="flex items-center px-8 py-4 bg-moss text-bone rounded-full font-semibold text-[17px]"
          >
            Add to calendar
          </Link>
          <Link
            href="/"
            className="font-semibold text-[17px] underline decoration-hairline underline-offset-4"
          >
            Back to homepage
          </Link>
        </div>
      </section>
    </main>
  );
}
