import type { IconType } from "react-icons";

const line = "block h-2.5 rounded-full bg-foreground/10";

/**
 * A tall fake web page shown until a project has a real screenshot. It scrolls on
 * card hover, exactly like the real image will.
 */
export default function ProjectPlaceholder({ Icon }: { Icon: IconType }) {
  return (
    <div
      aria-hidden
      className="absolute inset-x-0 top-0 flex h-[220%] flex-col bg-background transition-[top] duration-[1200ms] ease-in-out group-hover:-top-[120%] group-hover:duration-[5000ms] motion-reduce:transition-none"
    >
      {/* fake navbar */}
      <div className="flex items-center justify-between border-b border-foreground/10 bg-surface px-5 py-3">
        <span className="h-3 w-16 rounded-full bg-accent/50" />
        <span className="flex gap-3">
          <span className={`${line} w-10`} />
          <span className={`${line} w-10`} />
          <span className={`${line} w-10`} />
        </span>
      </div>

      {/* fake hero */}
      <div className="relative flex flex-[1.4] flex-col items-center justify-center gap-4 bg-[radial-gradient(circle_at_50%_35%,color-mix(in_srgb,var(--accent-deep)_60%,transparent),transparent_75%)]">
        <div className="bg-dot-grid absolute inset-0 opacity-60" />
        <div className="tool-tile tool-tile-accent relative flex size-16 items-center justify-center rounded-[22%]">
          <Icon aria-hidden className="size-7 text-accent drop-shadow-[0_0_8px_var(--accent)]" />
        </div>
        <span className="relative block h-4 w-1/2 rounded-full bg-foreground/20" />
        <span className={`${line} relative w-1/3`} />
        <span className="relative block h-7 w-24 rounded-md bg-accent/50" />
      </div>

      {/* fake feature cards */}
      <div className="grid flex-1 grid-cols-3 gap-3 p-5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="flex flex-col gap-3 rounded-lg border border-foreground/10 bg-surface p-3"
          >
            <span className="block flex-1 rounded-md bg-accent-deep/30" />
            <span className={`${line} w-3/4`} />
            <span className={`${line} w-1/2`} />
          </div>
        ))}
      </div>

      {/* fake split section */}
      <div className="grid flex-1 grid-cols-2 gap-4 bg-surface/60 p-5">
        <span className="block rounded-lg bg-accent-deep/40" />
        <div className="flex flex-col justify-center gap-3">
          <span className="block h-4 w-3/4 rounded-full bg-foreground/20" />
          <span className={`${line} w-full`} />
          <span className={`${line} w-5/6`} />
          <span className={`${line} w-2/3`} />
        </div>
      </div>

      {/* fake footer */}
      <div className="flex flex-col items-center gap-3 border-t border-foreground/10 bg-surface px-5 py-6">
        <span className="h-3 w-20 rounded-full bg-accent/50" />
        <span className={`${line} w-1/2`} />
      </div>
    </div>
  );
}
