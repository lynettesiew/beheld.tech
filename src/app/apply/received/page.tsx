import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Application Received — BeHeld",
  robots: { index: false },
};

const steps = [
  {
    number: "01",
    numberColor: "text-moss",
    title: "We review your application",
    body: "We look at your profile, goals and plan to see if it's a good fit right now.",
  },
  {
    number: "02",
    numberColor: "text-ochre",
    title: "You'll have a short interview",
    body: "If you move forward, we'll email you a link to schedule a 15-minute call.",
  },
  {
    number: "03",
    numberColor: "text-moss",
    title: "If approved, your $5 is credited",
    body: "We'll send a payment link for the remaining balance, due once you're officially in.",
  },
];

export default function ApplicationReceived() {
  return (
    <main className="flex flex-col w-full min-h-screen">
      <Nav variant="simple" />

      <section className="flex flex-col items-center w-full px-6 sm:px-16 pt-16 sm:pt-20 text-center">
        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-ochre mb-8">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 13l4 4L19 7"
              stroke="#1E2117"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <span className="font-semibold text-[13px] tracking-[0.08em] uppercase text-sage">
          Application received
        </span>
        <h1 className="font-display font-medium text-[36px] sm:text-[44px] leading-tight tracking-tight mt-5">
          Thanks for applying.
        </h1>
        <p className="font-body text-[18px] leading-relaxed opacity-70 max-w-md mt-6">
          We review every Founding 100 application personally. Here&apos;s
          what happens next.
        </p>
      </section>

      <section className="flex flex-col sm:flex-row w-full px-6 sm:px-16 pt-20 gap-12 sm:gap-12 border-t border-hairline mt-20">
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
          href="/membership"
          className="flex items-center px-8 py-4 bg-ochre text-ink rounded-full font-semibold text-[17px]"
        >
          Explore membership benefits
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
