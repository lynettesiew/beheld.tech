import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About — BeHeld",
  description:
    "BeHeld is run by operators and guided by a board of women who've built careers, companies and capital.",
};

const navLinks = [
  { label: "Community", href: "/#community" },
  { label: "About", href: "/about", active: true },
  { label: "Events", href: "/events" },
  { label: "Membership", href: "/membership" },
];

const team = [
  {
    initials: "LS",
    photo: "/team/lynette.jpg",
    name: "Lynette Siew",
    role: "Founder & CEO",
    bio: "Product manager at a Fortune 100, obsessed with helping women build financial leverage.",
    bg: "bg-moss",
    fg: "text-bone",
  },
  {
    initials: "PS",
    name: "Priya Shah",
    role: "Head of Community",
    bio: "Runs BeHeld's cohorts and hackathons, previously led communities at two Series B startups.",
    bg: "bg-ochre",
    fg: "text-ink",
  },
  {
    initials: "LO",
    name: "Lauren Okafor",
    role: "Head of Product",
    bio: "Product leader building the personalized platform behind BeHeld.",
    bg: "bg-sage",
    fg: "text-bone",
  },
];

const board = [
  {
    initials: "MR",
    name: "Dr. Monica Reyes",
    role: "Board Member · VP Engineering",
    bio: "Advises on technical hiring and career growth for engineers.",
    bg: "bg-moss",
    fg: "text-bone",
  },
  {
    initials: "JW",
    name: "Jade Whitfield",
    role: "Board Member · VC Partner",
    bio: "Brings a founder-and-investor lens to BeHeld's venture track.",
    bg: "bg-ochre",
    fg: "text-ink",
  },
  {
    initials: "SL",
    name: "Sophia Lindqvist",
    role: "Board Member · Design Executive",
    bio: "Focused on BeHeld's product and brand integrity.",
    bg: "bg-sage",
    fg: "text-bone",
  },
  {
    initials: "NB",
    name: "Natalie Brooks",
    role: "Board Member · Independent Consultant",
    bio: "Mentors members pursuing independent income.",
    bg: "bg-moss",
    fg: "text-bone",
  },
];

function PersonCard({
  initials,
  photo,
  name,
  role,
  bio,
  bg,
  fg,
}: {
  initials: string;
  photo?: string;
  name: string;
  role: string;
  bio: string;
  bg: string;
  fg: string;
}) {
  return (
    <div className="flex flex-col flex-1 min-w-[200px]">
      {photo ? (
        <Image
          src={photo}
          alt={name}
          width={72}
          height={72}
          className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full object-cover shrink-0"
        />
      ) : (
        <div
          className={`flex items-center justify-center w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full ${bg} ${fg} shrink-0`}
        >
          <span className="font-display font-medium text-[22px]">{initials}</span>
        </div>
      )}
      <h3 className="font-display font-medium text-[20px] mt-5">{name}</h3>
      <span className="font-semibold text-[13px] text-sage mt-1">{role}</span>
      <p className="text-[14px] leading-relaxed opacity-70 mt-3 max-w-xs">{bio}</p>
    </div>
  );
}

export default function About() {
  return (
    <main className="flex flex-col w-full">
      <Nav links={navLinks} ctaLabel="Join BeHeld" ctaHref="/apply" ctaColor="ochre" />

      <section className="flex flex-col items-start w-full px-6 sm:px-16 py-24 sm:py-28 text-left">
        <span className="font-semibold text-[13px] tracking-[0.08em] uppercase text-sage">
          About BeHeld
        </span>
        <h1 className="font-display font-medium text-[36px] sm:text-[64px] leading-tight tracking-tight max-w-2xl mt-5">
          Built by women who&apos;ve done it before.
        </h1>
        <p className="font-body text-[18px] leading-relaxed opacity-70 max-w-xl mt-6">
          BeHeld is run by operators and guided by a board of women
          who&apos;ve built careers, companies and capital — so every cohort,
          hackathon and resource is grounded in what actually works.
        </p>
      </section>

      <section className="flex flex-col w-full px-6 sm:px-16 border-t border-hairline pt-24">
        <span className="font-semibold text-[13px] tracking-[0.08em] uppercase text-sage">
          Our team
        </span>
        <h2 className="font-display font-medium text-[32px] sm:text-[44px] leading-tight tracking-tight max-w-xl mt-5">
          The people behind BeHeld.
        </h2>
        <div className="flex flex-col sm:flex-row flex-wrap gap-12 mt-16">
          {team.map((m) => (
            <PersonCard key={m.name} {...m} />
          ))}
        </div>
      </section>

      <section className="flex flex-col w-full px-6 sm:px-16 border-t border-hairline mt-24 pt-24">
        <span className="font-semibold text-[13px] tracking-[0.08em] uppercase text-sage">
          Board of committee
        </span>
        <h2 className="font-display font-medium text-[32px] sm:text-[44px] leading-tight tracking-tight max-w-xl mt-5">
          Guided by experienced operators.
        </h2>
        <div className="flex flex-col sm:flex-row flex-wrap gap-10 mt-16">
          {board.map((m) => (
            <PersonCard key={m.name} {...m} />
          ))}
        </div>
      </section>

      <section className="flex flex-col items-center w-full px-6 sm:px-16 py-24 sm:py-36 text-center">
        <h2 className="font-display font-medium text-[32px] sm:text-[48px] leading-tight tracking-tight max-w-xl">
          Want to help shape BeHeld?
        </h2>
        <p className="font-body text-[18px] opacity-70 mt-5">
          We&apos;re always looking for operators and advisors who get it.
        </p>
        <Link
          href="mailto:hello@beheld.tech"
          className="flex items-center px-8 py-4 bg-moss text-bone rounded-full font-semibold text-[17px] mt-8"
        >
          Get in touch
        </Link>
      </section>

      <Footer />
    </main>
  );
}
