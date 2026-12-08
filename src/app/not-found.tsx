import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <main className="flex flex-col w-full min-h-screen">
      <Nav variant="simple" />

      <section className="flex flex-col items-center justify-center flex-1 w-full px-6 sm:px-16 py-24 text-center">
        <span className="font-display italic text-[22px] text-moss">404</span>
        <h1 className="font-display font-medium text-[36px] sm:text-[56px] leading-tight tracking-tight max-w-lg mt-5">
          This page didn&apos;t make it to financial power.
        </h1>
        <p className="font-body text-[18px] leading-relaxed opacity-70 max-w-md mt-6">
          The page you&apos;re looking for doesn&apos;t exist, or moved
          somewhere else.
        </p>
        <Link
          href="/"
          className="flex items-center px-8 py-4 bg-moss text-bone rounded-full font-semibold text-[17px] mt-9"
        >
          Back to homepage
        </Link>
      </section>

      <Footer />
    </main>
  );
}
