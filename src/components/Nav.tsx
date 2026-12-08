"use client";

import { useState } from "react";
import Link from "next/link";

type NavLink = {
  label: string;
  href: string;
  active?: boolean;
};

type NavProps = {
  variant?: "full" | "simple";
  links?: NavLink[];
  ctaLabel?: string;
  ctaHref?: string;
  ctaColor?: "moss" | "ochre";
};

export default function Nav({
  variant = "full",
  links = [],
  ctaLabel = "Apply now",
  ctaHref = "/apply",
  ctaColor = "moss",
}: NavProps) {
  const [open, setOpen] = useState(false);
  const ctaClasses = `flex items-center px-[18px] sm:px-[22px] py-[9px] sm:py-[10px] rounded-full font-semibold text-[14px] sm:text-[15px] whitespace-nowrap ${
    ctaColor === "moss" ? "bg-moss text-bone" : "bg-ochre text-ink"
  }`;

  return (
    <div className="relative w-full bg-ink">
      <div className="flex items-center justify-between w-full px-6 sm:px-16 py-6 sm:py-7">
        <Link
          href="/"
          className="font-display font-semibold text-[20px] sm:text-[22px] tracking-tight text-bone"
        >
          BeHeld
        </Link>

        {variant === "full" ? (
          <>
            <div className="hidden md:flex items-center gap-10">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[15px] text-bone ${
                    link.active ? "" : "opacity-75"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link href={ctaHref} className={ctaClasses}>
                {ctaLabel}
              </Link>
            </div>

            <div className="flex md:hidden items-center gap-3">
              <Link href={ctaHref} className={ctaClasses}>
                {ctaLabel}
              </Link>
              <button
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((v) => !v)}
                className="flex items-center justify-center w-9 h-9 shrink-0"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  {open ? (
                    <path
                      d="M5 5l14 14M19 5L5 19"
                      stroke="#F4F0E4"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  ) : (
                    <path
                      d="M4 7h16M4 12h16M4 17h16"
                      stroke="#F4F0E4"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  )}
                </svg>
              </button>
            </div>
          </>
        ) : (
          <Link href="/" className="text-[14px] sm:text-[15px] text-bone opacity-75">
            &larr; Back to home
          </Link>
        )}
      </div>

      {variant === "full" && open && (
        <div className="flex md:hidden flex-col w-full px-6 pb-6 gap-5 border-t border-bone/10 pt-5">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`text-[16px] text-bone ${
                link.active ? "font-semibold" : "opacity-75"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
