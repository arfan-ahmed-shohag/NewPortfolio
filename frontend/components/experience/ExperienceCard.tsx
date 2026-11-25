import { FaCheck, FaLaptopCode, FaRegCalendar } from "react-icons/fa6";
import ChipList from "@/components/ui/ChipList";
import type { Experience } from "@/data/site";
import { formatMonthYear } from "@/lib/formatMonthYear";
import ToolTile from "@/components/skills/ToolTile";

type ExperienceCardProps = {
  item: Experience;
  /** negative animation delay so each card's border light starts at a different point */
  glowDelay?: string;
  /** how many highlights to show in the teaser */
  highlightCount?: number;
};

export default function ExperienceCard({
  item,
  glowDelay = "0s",
  highlightCount = 3,
}: ExperienceCardProps) {
  const isCurrent = item.end === null;
  const range = `${formatMonthYear(item.start)} – ${
    item.end ? formatMonthYear(item.end) : "Present"
  }`;

  return (
    <article
      style={{ "--delay": glowDelay } as React.CSSProperties}
      className="skill-card card-glow-border group relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-foreground/10 bg-linear-to-b from-surface/80 to-background/70 p-7 shadow-[inset_0_1px_0_color-mix(in_srgb,var(--foreground)_9%,transparent)] backdrop-blur transition-colors duration-300 hover:border-accent/35"
    >
      {/* soft light pooling behind the header */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-[radial-gradient(ellipse_65%_80%_at_50%_0%,color-mix(in_srgb,var(--accent-deep)_38%,transparent),transparent_75%)]"
      />

      {/* header */}
      <div className="relative flex items-start gap-4">
        <ToolTile Icon={FaLaptopCode} accent className="w-14 shrink-0" />
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <h3 className="font-display text-xl font-semibold leading-tight">
            {item.company}
          </h3>
          <p className="font-serif text-xl italic leading-tight text-accent sm:text-[22px]">
            {item.role}
          </p>
        </div>
        {isCurrent && (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-[13px] font-medium text-accent">
            <span className="size-1.5 rounded-full bg-accent" />
            Current
          </span>
        )}
      </div>

      {/* meta */}
      <div className="relative flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-muted">
        <span className="inline-flex items-center gap-2">
          <FaRegCalendar className="size-3.5 text-accent" />
          {range}
        </span>
        <span className="inline-flex items-center rounded-full border border-border bg-background/40 px-2.5 py-0.5">
          {item.type}
        </span>
      </div>

      {/* summary + highlights */}
      <div className="relative flex flex-col gap-4">
        <p className="description text-muted">{item.summary}</p>
        <ul className="flex flex-col gap-2.5">
          {item.highlights.slice(0, highlightCount).map((h) => (
            <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-foreground/85">
              <FaCheck className="mt-1.5 size-3 shrink-0 text-accent" />
              {h}
            </li>
          ))}
        </ul>
      </div>

      {/* stack */}
      <div className="relative mt-auto">
        <ChipList items={item.stack} />
      </div>
    </article>
  );
}
