import { FaCheck, FaLaptopCode, FaRegCalendar } from "react-icons/fa6";
import ToolTile from "@/components/skills/ToolTile";
import ChipList from "@/components/ui/ChipList";
import GlassCard from "@/components/ui/GlassCard";
import type { Experience } from "@/data/site";
import { formatMonthYear } from "@/lib/formatMonthYear";

type TimelineItemProps = {
  item: Experience;
  glowDelay?: string;
};

/** One job: big date on the left, a node on the line, full details on the right. */
export default function TimelineItem({ item, glowDelay = "0s" }: TimelineItemProps) {
  const isCurrent = item.end === null;
  const end = item.end ? formatMonthYear(item.end) : "Present";

  return (
    <li className="reveal group/item grid gap-4 pb-10 last:pb-0 lg:grid-cols-[190px_24px_1fr] lg:gap-5">
      {/* date column: left aligned so it starts at the container edge */}
      <div className="flex flex-wrap items-center gap-3 lg:flex-col lg:items-start lg:pt-4">
        <span className="font-display text-[48px] font-semibold leading-none text-accent lg:text-[72px]">
          {item.start.slice(0, 4)}
        </span>
        <span className="inline-flex items-center gap-2 text-[14px] text-foreground/90">
          <FaRegCalendar className="size-3.5 text-accent" />
          {formatMonthYear(item.start)} – {end}
        </span>
        <span className="rounded-full border border-border bg-surface/60 px-3 py-1 text-[13px] text-muted">
          {item.type}
        </span>
        {isCurrent && (
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-[13px] font-medium text-accent">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            Current role
          </span>
        )}
      </div>

      {/* line + node */}
      <div aria-hidden className="relative hidden justify-center lg:flex">
        <span className="absolute -bottom-10 top-0 w-px bg-linear-to-b from-accent/60 via-accent/30 to-accent/10 group-last/item:bottom-0" />
        <span className="relative mt-8 flex size-5 items-center justify-center rounded-full border-2 border-accent bg-background shadow-[0_0_18px_var(--accent)]">
          <span className="size-1.5 rounded-full bg-accent" />
        </span>
      </div>

      {/* details */}
      <GlassCard glowDelay={glowDelay} className="gap-6">
        <div className="relative flex items-center gap-4">
          <ToolTile Icon={FaLaptopCode} className="w-16 shrink-0" />
          <div className="flex min-w-0 flex-col gap-1.5">
            <h3 className="font-display text-[22px] font-semibold leading-tight lg:text-[26px]">
              {item.company}
            </h3>
            <p className="font-serif text-[24px] italic leading-none text-accent">
              {item.role}
            </p>
          </div>
        </div>

        <p className="description relative text-muted">{item.summary}</p>

        <ul className="relative grid gap-3 sm:grid-cols-2">
          {item.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex gap-3 rounded-xl border border-foreground/10 bg-background/50 p-4 text-[14px] leading-relaxed text-foreground/90 transition-colors duration-300 hover:border-accent/35 sm:last:odd:col-span-2"
            >
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-accent/10">
                <FaCheck className="size-2.5 text-accent" />
              </span>
              {highlight}
            </li>
          ))}
        </ul>

        <div className="relative border-t border-foreground/10 pt-5">
          <ChipList items={item.stack} />
        </div>
      </GlassCard>
    </li>
  );
}
