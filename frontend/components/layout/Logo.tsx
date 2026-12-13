import Link from "next/link";
import LogoMark from "./LogoMark";

/** Brand lockup: "<A>" mark + name set in the site's two heading fonts. */
export default function Logo() {
  return (
    <Link
      href="/"
      className="group inline-flex shrink-0 items-center gap-2 sm:gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <span className="flex size-10 items-center justify-center sm:size-11 rounded-xl border border-accent/25 bg-surface/70 shadow-[inset_0_1px_0_color-mix(in_srgb,var(--foreground)_10%,transparent)] transition-all duration-300 group-hover:border-accent/70 group-hover:shadow-[0_0_24px_-8px_var(--accent)]">
        <LogoMark className="size-6 sm:size-7" />
      </span>
      {/* the visible name is the link's accessible name (+ "home" for screen readers);
          on very small screens it is only visually hidden */}
      <span className="flex items-baseline gap-1 whitespace-nowrap leading-none max-[349px]:sr-only sm:gap-1.5">
        <span className="font-display text-[17px] font-bold sm:text-[21px] tracking-tight text-foreground">
          Arfan
        </span>{" "}
        <span className="font-serif text-[20px] italic sm:text-[25px] text-accent">Ahmed</span>
      </span>
      <span className="sr-only">, home</span>
    </Link>
  );
}
