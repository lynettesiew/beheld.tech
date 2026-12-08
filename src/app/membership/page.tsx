import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Membership — BeHeld",
  description:
    "The system, the accountability and the price you'll never see again — $299/year, locked in for life as one of the Founding 100.",
};

const navLinks = [
  { label: "Community", href: "/#community" },
  { label: "About", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "Membership", href: "/membership", active: true },
];

const pillars = [
  {
    number: "01",
    title: "The system",
    body: "A playbook turned into concrete next steps, personalized to you — not a generic list everyone gets.",
    color: "text-moss",
  },
  {
    number: "02",
    title: "The accountability",
    body: "A peer group and weekly check-ins that keep you accountable, plus connections to coaches when you want one.",
    color: "text-ochre",
  },
  {
    number: "03",
    title: "The learnings",
    body: "Lessons from women who've actually done it.",
    color: "text-moss",
  },
];

const colorCycle = ["bg-moss", "bg-ochre", "bg-sage"];

const benefits = [
  {
    title: "A plan built around your capacity",
    body: "Not a generic checklist — a specific plan personalized to your goals, talent and the time, energy and resources you actually have, and it adapts as those change.",
    icon: (stroke: string) => (
      <>
        <line x1="6" y1="4" x2="6" y2="20" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        <circle cx="6" cy="9" r="2.2" fill={stroke} />
        <line x1="12" y1="4" x2="12" y2="20" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        <circle cx="12" cy="16" r="2.2" fill={stroke} />
        <line x1="18" y1="4" x2="18" y2="20" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        <circle cx="18" cy="12" r="2.2" fill={stroke} />
      </>
    ),
  },
  {
    title: "Two pathways, one membership",
    body: "Support for leveling up your career and for building independent income — pursue one or both.",
    icon: (stroke: string) => (
      <path
        d="M12 4v4M12 8l-5 5v5M12 8l5 5v5"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Weekly accountability check-ins",
    body: "Weekly check-ins with a small peer group hold you accountable to the goal you set.",
    icon: (stroke: string) => (
      <>
        <circle cx="12" cy="12" r="9" stroke={stroke} strokeWidth="2" />
        <path d="M8 12l3 3 5-6" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    title: "NYC venture hackathons & workshops",
    body: "Hands-on sessions to build, test and pitch ideas alongside engineers, PMs, designers and marketers.",
    icon: (stroke: string) => (
      <path
        d="M6 3v18M6 4h12l-2.5 4.5L18 13H6"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Meaningful, curated connections",
    body: "Warm, matched introductions to coaches, mentors, collaborators and potential customers — based on what you actually need, not a static directory.",
    icon: (stroke: string) => (
      <>
        <circle cx="9" cy="8" r="3" stroke={stroke} strokeWidth="2" />
        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        <circle cx="17" cy="9" r="2.3" stroke={stroke} strokeWidth="2" />
        <path d="M15.5 20c.2-2.3 1.8-4.5 4.5-4.8" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: "Early access, and a say in what we build",
    body: "Be among the first to use the personalized playbook platform as each engine ships, and give direct input that shapes our roadmap.",
    icon: (stroke: string) => (
      <>
        <circle cx="12" cy="12" r="9" stroke={stroke} strokeWidth="2" />
        <path d="M15 9l-2 6-6 2 2-6z" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    title: "$299/year, locked in for life",
    body: "Your founding rate never increases, even as membership pricing rises for everyone who joins after you.",
    icon: (stroke: string) => (
      <>
        <rect x="5" y="11" width="14" height="9" rx="2" stroke={stroke} strokeWidth="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke={stroke} strokeWidth="2" />
      </>
    ),
  },
  {
    title: "A safe room to test what you're building",
    body: "Pilot your own product, service or offer with peers who get it, and get honest feedback before you take it to market. Selling or pitching to other members isn't allowed.",
    icon: (stroke: string) => (
      <path
        d="M12 3l7 3v6c0 5-3 8-7 9-4-1-7-4-7-9V6z"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
];

export default function Membership() {
  return (
    <main className="flex flex-col w-full">
      <Nav links={navLinks} ctaLabel="Apply now" ctaHref="/apply" ctaColor="ochre" />

      <section className="flex flex-col items-center w-full px-6 sm:px-16 pt-16 sm:pt-20 text-center">
        <div className="flex flex-col items-center gap-2.5 mb-6">
          <span className="inline-flex font-bold text-[11px] tracking-[0.04em] uppercase text-moss border border-moss px-3 py-[5px] rounded-full">
            62 of 100 founding spots claimed
          </span>
          <div className="w-[220px] h-1 rounded-full bg-hairline overflow-hidden">
            <div className="w-[62%] h-full bg-moss" />
          </div>
        </div>
        <span className="font-semibold text-[13px] tracking-[0.08em] uppercase text-sage">
          Membership
        </span>
        <h1 className="font-display font-medium text-[36px] sm:text-[64px] leading-tight tracking-tight max-w-3xl mt-5">
          The system, the accountability and the price you&apos;ll never see
          again.
        </h1>
        <p className="font-body text-[18px] leading-relaxed opacity-70 max-w-xl mt-6">
          Join as one of the first 100 and get a system personalized to you,
          coaches and peers to keep you accountable, and real learnings — for
          $299/year, locked in for life. Once the first 100 spots are filled,
          the price goes up for everyone after you.
        </p>
      </section>

      <div className="flex flex-col sm:flex-row w-full px-6 sm:px-16 pb-20 gap-10 sm:gap-12 mt-16">
        {pillars.map((p) => (
          <div key={p.number} className="flex flex-col flex-1">
            <span className={`font-display italic text-[18px] ${p.color}`}>{p.number}</span>
            <h3 className="font-display font-medium text-[20px] mt-3">{p.title}</h3>
            <p className="text-[14px] leading-relaxed opacity-70 mt-2">{p.body}</p>
          </div>
        ))}
      </div>

      <section className="flex flex-col w-full px-6 sm:px-16 border-t border-hairline pt-24">
        <span className="font-semibold text-[13px] tracking-[0.08em] uppercase text-sage">
          What&apos;s included
        </span>
        <h2 className="font-display font-medium text-[32px] sm:text-[44px] leading-tight tracking-tight max-w-xl mt-5">
          Everything that comes with founding membership.
        </h2>

        <div className="flex flex-wrap w-full gap-14 sm:gap-x-16 sm:gap-y-14 mt-16 pb-24">
          {benefits.map((b, i) => {
            const bg = colorCycle[i % colorCycle.length];
            const stroke = bg === "bg-ochre" ? "#1E2117" : "#F4F0E4";
            return (
              <div key={b.title} className="flex flex-col flex-1 min-w-[280px] sm:basis-[calc(50%-32px)]">
                <div className={`flex items-center justify-center w-14 h-14 rounded-full ${bg}`}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    {b.icon(stroke)}
                  </svg>
                </div>
                <h3 className="font-display font-medium text-[24px] mt-5">{b.title}</h3>
                <p className="font-body text-[16px] leading-relaxed opacity-70 mt-2.5 max-w-md">
                  {b.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="flex flex-col items-center w-full px-6 sm:px-16 py-24 sm:py-36 bg-ink text-center">
        <span className="font-semibold text-[13px] tracking-[0.08em] uppercase text-ochre">
          Founding 100 pricing
        </span>
        <h2 className="font-display font-medium text-[32px] sm:text-[48px] leading-tight tracking-tight text-bone max-w-xl mt-5">
          Every year you wait is a year of earning potential left on the
          table.
        </h2>

        <div className="flex flex-col sm:flex-row w-full max-w-xl gap-6 mt-14">
          <div className="flex flex-col flex-1 p-8 bg-[#2A2D22] border-2 border-ochre rounded-[10px] text-left">
            <span className="font-bold text-[11px] tracking-[0.04em] uppercase text-ochre">
              Best value
            </span>
            <span className="font-display font-medium text-[40px] text-bone mt-3">$299</span>
            <span className="text-[15px] text-bone opacity-60">per year, billed once</span>
          </div>
          <div className="flex flex-col flex-1 p-8 bg-[#2A2D22] border border-[#454838] rounded-[10px] text-left">
            <span className="font-bold text-[11px] tracking-[0.04em] uppercase text-bone opacity-50">
              Flexible
            </span>
            <span className="font-display font-medium text-[40px] text-bone mt-3">$29</span>
            <span className="text-[15px] text-bone opacity-60">per month, for 12 months</span>
          </div>
        </div>

        <p className="text-[14px] text-bone opacity-50 mt-5">
          Both are a 12-month founding membership commitment.
        </p>

        <Link
          href="/apply"
          className="flex items-center px-9 py-4 bg-ochre text-ink rounded-full font-semibold text-[17px] mt-8"
        >
          Apply now
        </Link>
      </section>

      <Footer />
    </main>
  );
}
