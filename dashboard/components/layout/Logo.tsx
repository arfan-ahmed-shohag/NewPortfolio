import LogoMark from "./LogoMark";

/** The portfolio's "<A>" mark with the name of this app. */
export default function Logo() {
  return (
    <span className="group inline-flex items-center gap-2.5">
      <span className="flex size-10 items-center justify-center rounded-xl border border-accent/25 bg-surface">
        <LogoMark className="size-6" />
      </span>
      <span className="flex items-baseline gap-1.5 leading-none">
        <span className="text-lg font-bold tracking-tight">Arfan</span>
        <span className="font-serif text-[21px] text-accent italic">
          dashboard
        </span>
      </span>
    </span>
  );
}
