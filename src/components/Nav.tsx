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
  return (
    <div className="flex items-center justify-between w-full px-16 py-7 bg-ink">
      <Link
        href="/"
        className="font-display font-semibold text-[22px] tracking-tight text-bone"
      >
        BeHeld
      </Link>

      {variant === "full" ? (
        <div className="flex items-center gap-10">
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
          <Link
            href={ctaHref}
            className={`flex items-center px-[22px] py-[10px] rounded-full font-semibold text-[15px] ${
              ctaColor === "moss" ? "bg-moss text-bone" : "bg-ochre text-ink"
            }`}
          >
            {ctaLabel}
          </Link>
        </div>
      ) : (
        <Link href="/" className="text-[15px] text-bone opacity-75">
          &larr; Back to home
        </Link>
      )}
    </div>
  );
}
