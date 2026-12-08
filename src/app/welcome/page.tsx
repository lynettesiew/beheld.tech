import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Welcome — BeHeld",
  robots: { index: false },
};

const steps = [
  {
    number: "01",
    numberColor: "text-moss",
    title: "Join the community space",
    body: "Get added to our private community so you can introduce yourself and start connecting.",
  },
  {
    number: "02",
    numberColor: "text-ochre",
    title: "Watch for your cohort invite",
    body: "We'll match you to the next learning & accountability cohort that fits your pathway.",
  },
  {
    number: "03",
    numberColor: "text-moss",
    title: "RSVP to upcoming events",
    body: "See hackathons, workshops and sessions on our events calendar.",
  },
];

export default function Welcome() {
  return (
    <main className="flex flex-col w-full min-h-screen">
      <Nav variant="simple" />

      <section className="flex flex-col items-center w-full px-6 sm:px-16 pt-16 sm:pt-20 text-center">
        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-moss mb-8">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 13l4 4L19 7"
              stroke="#F4F0E4"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <span className="font-semibold text-[13px] tracking-[0.08em] uppercase text-sage">
          You&apos;re approved
        </span>
        <h1 className="font-display font-medium text-[40px] sm:text-[56px] leading-tight tracking-tight max-w-2xl mt-5">
          Welcome to the <span className="italic text-moss">Founding 100.</span>
        </h1>
        <p className="font-body text-[18px] leading-relaxed opacity-70 max-w-md mt-6">
          Your $299 founding membership is paid in full. A receipt and your
          member welcome guide are in your inbox.
        </p>
      </section>

      <section className="flex flex-col sm:flex-row w-full px-6 sm:px-16 pt-20 gap-12 border-t border-hairline mt-20">
        {steps.map((s) => (
          <div key={s.number} className="flex flex-col flex-1">
            <span className={`font-display italic text-[20px] ${s.numberColor}`}>
              {s.number}
            </span>
            <h3 className="font-display font-medium text-[24px] mt-5">{s.title}</h3>
            <p className="font-body text-[16px] leading-relaxed opacity-70 mt-3.5">
              {s.body}
            </p>
          </div>
        ))}
      </section>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-7 w-full px-6 sm:px-16 py-20">
        <Link
          href="/events"
          className="flex items-center px-8 py-4 bg-ochre text-ink rounded-full font-semibold text-[17px]"
        >
          View upcoming events
        </Link>
        <Link
          href="/"
          className="font-semibold text-[17px] underline decoration-hairline underline-offset-4"
        >
          Back to homepage
        </Link>
      </div>
    </main>
  );
}
