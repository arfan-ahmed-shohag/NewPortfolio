import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="#home"
      aria-label="Arfan Ahmed, home"
      className="flex size-10 items-center justify-center rounded-lg border border-accent/30 bg-surface/60 font-display text-lg font-bold tracking-tight text-accent transition-colors hover:border-accent"
    >
      AA
    </Link>
  );
}
