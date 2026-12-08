import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Events — BeHeld",
  description:
    "Hackathons, workshops and sessions for women in tech — RSVP to upcoming BeHeld events.",
};

const navLinks = [
  { label: "Community", href: "/#community" },
  { label: "About", href: "/about" },
  { label: "Events", href: "/events", active: true },
  { label: "Membership", href: "/membership" },
];

const LUMA_CALENDAR_EMBED_SRC = "https://luma.com/embed/calendar/cal-Ehd0gqqugtHhjEO/events";

export default function Events() {
  return (
    <main className="flex flex-col w-full">
      <Nav links={navLinks} ctaLabel="Join BeHeld" ctaHref="/apply" ctaColor="moss" />

      <section className="flex flex-col items-center w-full px-6 sm:px-16 pt-16 sm:pt-20 pb-16 text-center">
        <span className="font-semibold text-[13px] tracking-[0.08em] uppercase text-sage">
          Events
        </span>
        <h1 className="font-display font-medium text-[36px] sm:text-[56px] leading-tight tracking-tight max-w-2xl mt-5">
          Hackathons, workshops and sessions — all in one place.
        </h1>
        <p className="font-body text-[18px] leading-relaxed opacity-70 max-w-xl mt-6">
          RSVP to upcoming BeHeld events on Luma. New sessions go up
          regularly, so check back if nothing fits your schedule yet.
        </p>
      </section>

      <section className="flex justify-center w-full px-6 sm:px-16 pb-24 sm:pb-36">
        <div className="w-full max-w-[720px] rounded-xl overflow-hidden border border-hairline">
          <iframe
            src={LUMA_CALENDAR_EMBED_SRC}
            width="100%"
            height="600"
            style={{ border: "none" }}
            allowFullScreen
            aria-hidden="false"
            title="BeHeld upcoming events"
          />
        </div>
      </section>

      <Footer />
    </main>
  );
}
