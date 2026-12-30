import Link from "next/link";
import LogoMark from "./LogoMark";

type LogoProps = {
  /** light colours for the dark navbar */
  onDark?: boolean;
};

/** Brand lockup: "<A>" mark + name. */
export default function Logo({ onDark = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={`group inline-flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 ${
        onDark ? "focus-visible:outline-accent-soft" : "focus-visible:outline-accent"
      }`}
    >
      <LogoMark onDark={onDark} className="size-8" />
      <span className="flex items-baseline gap-1.5 whitespace-nowrap leading-none">
        <span className="text-[19px] font-semibold tracking-tight">Arfan</span>{" "}
        <span className={`font-serif text-[23px] italic ${onDark ? "text-accent-soft" : "text-accent"}`}>
          Ahmed
        </span>
      </span>
      <span className="sr-only">, home</span>
    </Link>
  );
}
