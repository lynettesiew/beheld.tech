import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";

const navLinks = [
  { label: "Community", href: "#community" },
  { label: "About", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "Membership", href: "/membership" },
];

const pathways = [
  {
    number: "01",
    title: "Level up your career",
    body: "Develop marketable skills and pursue better-paying roles or advancement in your current career.",
    tint: "bg-[#D9DECB]",
    border: "border-moss",
    numberColor: "text-moss",
  },
  {
    number: "02",
    title: "Earn beyond your career",
    body: "Turn your expertise and ideas into independent income through consulting, digital products and entrepreneurship.",
    tint: "bg-[#EEDCC0]",
    border: "border-ochre",
    numberColor: "text-ochre",
  },
];

const expectations = [
  {
    number: "01",
    title: "Discover your potential",
    body: "Explore marketable strengths, valuable skills and opportunities aligned with your ambitions.",
    numberColor: "text-moss",
  },
  {
    number: "02",
    title: "Learn and build together",
    body: "Weekly accountability check-ins and hands-on projects keep you moving toward the goal you set.",
    numberColor: "text-ochre",
  },
  {
    number: "03",
    title: "Connect with the right people",
    body: "Meet women with complementary expertise, share knowledge and find collaborators.",
    numberColor: "text-moss",
  },
  {
    number: "04",
    title: "Create new ways to earn",
    body: "Explore how to turn your expertise and creations into career opportunities, services or businesses.",
    numberColor: "text-ochre",
  },
];

const activities = [
  "Learning & accountability cohorts",
  "NYC venture hackathons",
  "Meaningful connections",
  "Workshops & experiences",
];

const pillars = [
  {
    number: "01",
    title: "The system",
    body: "A playbook turned into concrete next steps, personalized to you — not a generic list everyone gets.",
    numberColor: "text-ochre",
  },
  {
    number: "02",
    title: "The accountability",
    body: "A peer group and weekly check-ins that keep you accountable, plus connections to coaches when you want one.",
    numberColor: "text-ochre",
  },
  {
    number: "03",
    title: "The learnings",
    body: "Lessons from women who've actually leveled up, consulted and built businesses.",
    numberColor: "text-ochre",
  },
];

export default function Home() {
  return (
    <main className="flex flex-col w-full">
      <Nav links={navLinks} ctaLabel="Join BeHeld" ctaHref="/apply" ctaColor="moss" />

      <section className="flex flex-col items-center w-full px-6 sm:px-16 pt-16 sm:pt-20 text-center">
        <span className="inline-flex items-center gap-2 px-4 py-[7px] border border-hairline rounded-full mb-9">
          <span className="font-semibold text-[13px] tracking-[0.04em] uppercase text-sage">
            For women in tech
          </span>
        </span>
        <h1 className="font-display font-medium text-[44px] sm:text-[72px] lg:text-[96px] leading-[0.98] tracking-tight max-w-4xl">
          Turn your talent into{" "}
          <span className="italic text-moss">financial power.</span>
        </h1>
        <p className="font-body text-[18px] sm:text-[20px] leading-relaxed opacity-70 max-w-xl mt-7">
          Empowering women in tech to earn more, unlock new opportunities and
          build greater financial independence, within and beyond their
          careers.
        </p>
        <div className="flex items-center justify-center flex-wrap gap-x-3.5 gap-y-1.5 max-w-xl mt-5">
          {[
            "Software engineers",
            "Data engineers",
            "ML engineers",
            "Product managers",
            "Product designers",
          ].map((role) => (
            <span key={role} className="flex items-center gap-3.5">
              <span className="font-semibold text-[14px] text-sage">{role}</span>
              <span className="w-[3px] h-[3px] rounded-full bg-hairline" />
            </span>
          ))}
          <span className="font-semibold italic text-[14px] text-sage">and beyond</span>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-7 mt-10">
          <Link
            href="/apply"
            className="flex items-center px-8 py-4 bg-moss text-bone rounded-full font-semibold text-[17px]"
          >
            Join BeHeld
          </Link>
          <Link
            href="#community"
            className="font-semibold text-[17px] underline decoration-hairline underline-offset-4"
          >
            Explore our community
          </Link>
        </div>
      </section>

      <section className="flex flex-col w-full px-6 sm:px-16 pt-24 sm:pt-40 mt-16 sm:mt-36 border-t border-hairline">
        <span className="text-[13px] tracking-[0.08em] uppercase font-semibold text-sage">
          Two pathways to financial power
        </span>
        <h2 className="font-display font-medium text-[32px] sm:text-[56px] leading-tight tracking-tight max-w-2xl mt-5">
          Choose how you grow — or do both.
        </h2>
        <div className="flex flex-col sm:flex-row w-full gap-6 sm:gap-12 mt-12 sm:mt-16">
          {pathways.map((p) => (
            <div
              key={p.number}
              className={`flex flex-col flex-1 p-8 sm:p-10 rounded ${p.tint} border-t-2 ${p.border}`}
            >
              <span className={`font-display italic text-[22px] ${p.numberColor}`}>
                {p.number}
              </span>
              <h3 className="font-display font-medium text-[28px] sm:text-[34px] leading-tight mt-7">
                {p.title}
              </h3>
              <p className="font-body text-[18px] leading-relaxed opacity-70 mt-5">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col items-center w-full px-6 sm:px-16 py-24 sm:py-36 bg-moss mt-24 sm:mt-36 text-center">
        <span className="text-[13px] tracking-[0.08em] uppercase font-semibold text-bone opacity-60">
          Our mission
        </span>
        <p className="font-display italic text-[28px] sm:text-[48px] leading-snug text-bone max-w-4xl mt-7">
          To equip women in tech with the skills, connections and
          opportunities to build, own and monetize what they create.
        </p>
      </section>

      <section id="community" className="flex flex-col w-full px-6 sm:px-16 pt-24 sm:pt-36">
        <span className="text-[13px] tracking-[0.08em] uppercase font-semibold text-sage">
          What you can expect
        </span>
        <h2 className="font-display font-medium text-[32px] sm:text-[56px] leading-tight tracking-tight max-w-xl mt-5">
          A community built around your growth.
        </h2>
        <div className="flex flex-col w-full mt-16 border-t border-hairline">
          {expectations.map((e) => (
            <div
              key={e.number}
              className="flex flex-col sm:flex-row sm:items-baseline w-full py-9 border-b border-hairline gap-2 sm:gap-10"
            >
              <span
                className={`font-display italic text-[20px] sm:w-12 shrink-0 ${e.numberColor}`}
              >
                {e.number}
              </span>
              <h3 className="font-display font-medium text-[28px] sm:w-[420px] shrink-0">
                {e.title}
              </h3>
              <p className="font-body text-[18px] leading-relaxed opacity-70 max-w-md">
                {e.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col sm:flex-row w-full px-6 sm:px-16 py-24 sm:py-36 gap-16 sm:gap-20 border-t border-hairline mt-16 sm:mt-24">
        <div className="flex flex-col flex-[1.2]">
          <span className="text-[13px] tracking-[0.08em] uppercase font-semibold text-sage">
            Community in action
          </span>
          <h2 className="font-display font-medium text-[32px] sm:text-[48px] leading-tight tracking-tight max-w-lg mt-5">
            Projects, hackathons and people who get it.
          </h2>
          <p className="font-body text-[18px] leading-relaxed opacity-70 max-w-md mt-6">
            Join our AI project learning community and look out for planned
            NYC venture hackathons, workshops and creative sessions designed
            to help women get unstuck and move ideas forward.
          </p>
          <Link
            href="/events"
            className="font-semibold text-[17px] underline decoration-hairline underline-offset-4 mt-8"
          >
            Explore activities
          </Link>
        </div>
        <div className="flex flex-col flex-1 justify-center">
          {activities.map((a) => (
            <div
              key={a}
              className="flex items-center gap-4 py-[22px] border-t border-hairline last:border-b"
            >
              <span className="w-2 h-2 rounded-full bg-moss shrink-0" />
              <span className="font-display text-[24px]">{a}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col items-center w-full px-6 sm:px-16 py-24 sm:py-36 bg-ink text-center">
        <span className="text-[13px] tracking-[0.08em] uppercase font-semibold text-ochre">
          What makes us different
        </span>
        <h2 className="font-display font-medium text-[32px] sm:text-[56px] leading-tight tracking-tight text-bone mt-5">
          Less content. More next steps.
        </h2>
        <p className="font-body text-[16px] sm:text-[18px] leading-relaxed text-bone opacity-70 max-w-2xl mt-6">
          We learn from women who&apos;ve actually done this, personalize it
          into a system you can execute, and keep you accountable with a peer
          group — plus connections to coaches when you want one — all
          customized to your capacity.
        </p>
        <div className="flex flex-col sm:flex-row w-full max-w-3xl gap-8 sm:gap-12 mt-14 text-left">
          {pillars.map((p) => (
            <div key={p.number} className="flex flex-col flex-1">
              <span className={`font-display italic text-[18px] ${p.numberColor}`}>
                {p.number}
              </span>
              <h3 className="font-display font-medium text-[22px] text-bone mt-3.5">
                {p.title}
              </h3>
              <p className="font-body text-[15px] leading-relaxed text-bone opacity-70 mt-2.5">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col items-center w-full px-6 sm:px-16 py-24 sm:py-36 text-center">
        <h2 className="font-display font-medium text-[36px] sm:text-[72px] leading-tight tracking-tight max-w-3xl">
          More opportunities. More earning potential.
          <br />
          <span className="italic text-moss">More freedom.</span>
        </h2>
        <p className="font-body text-[18px] opacity-70 mt-6">
          Find your next opportunity with BeHeld.
        </p>
        <Link
          href="/apply"
          className="flex items-center px-10 py-4 bg-moss text-bone rounded-full font-semibold text-[18px] mt-10"
        >
          Join BeHeld
        </Link>
      </section>

      <Footer />
    </main>
  );
}
