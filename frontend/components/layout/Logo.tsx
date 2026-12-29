import Link from "next/link";
import LogoMark from "./LogoMark";

/** Brand lockup: "<A>" mark + name. */
export default function Logo() {
  return (
    <Link
      href="/"
      className="group inline-flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <LogoMark className="size-8" />
      <span className="flex items-baseline gap-1.5 whitespace-nowrap leading-none">
        <span className="text-[19px] font-semibold tracking-tight">Arfan</span>{" "}
        <span className="font-serif text-[23px] italic text-accent">Ahmed</span>
      </span>
      <span className="sr-only">, home</span>
    </Link>
  );
}
