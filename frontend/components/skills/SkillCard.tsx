import type { SkillGroup } from "@/data/site";

type SkillCardProps = Pick<SkillGroup, "title" | "tagline" | "items"> & {
  /** the illustration shown at the top of the card */
  visual: React.ReactNode;
  className?: string;
  /** negative animation delay so each card's border light starts at a different point */
  glowDelay?: string;
};

export default function SkillCard({
  title,
  tagline,
  items,
  visual,
  className = "",
  glowDelay = "0s",
}: SkillCardProps) {
  return (
    <article
      style={{ "--delay": glowDelay } as React.CSSProperties}
      className={`skill-card card-glow-border group relative flex flex-col gap-7 overflow-hidden rounded-2xl border border-foreground/10 bg-linear-to-b from-surface/80 to-background/70 p-7 shadow-[inset_0_1px_0_color-mix(in_srgb,var(--foreground)_9%,transparent)] backdrop-blur transition-colors duration-300 hover:border-accent/35 ${className}`}
    >
      {/* soft light pooling behind the illustration */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_65%_80%_at_50%_0%,color-mix(in_srgb,var(--accent-deep)_38%,transparent),transparent_75%)]"
      />

      <div className="relative flex min-h-[170px] items-center justify-center py-2">
        {visual}
      </div>

      <div className="relative flex flex-col gap-3">
        <h3 className="font-serif text-[26px] italic leading-none text-accent">
          {title}
        </h3>

        <ul className="flex flex-wrap gap-1.5">
          {items.map((item) => (
            <li
              key={item}
              className="rounded-full border border-border bg-background/40 px-2.5 py-1 text-[13px] text-muted transition-colors group-hover:border-accent/25"
            >
              {item}
            </li>
          ))}
        </ul>

        <p className="font-serif text-[17px] italic leading-snug text-foreground/90">
          {tagline}
        </p>
      </div>
    </article>
  );
}
