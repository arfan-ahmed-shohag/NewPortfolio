import type { Experience } from "@/data/site";
import { formatMonthYear } from "@/lib/formatMonthYear";

type ExperienceItemProps = {
  item: Experience;
  /** list what the job involved and the tools (About page) */
  detailed?: boolean;
};

/** One job: dates, role and summary between thin lines. */
export default function ExperienceItem({ item, detailed = false }: ExperienceItemProps) {
  const { company, role, type, start, end, summary, highlights, stack } = item;

  return (
    <li className="reveal flex flex-col gap-3 border-t border-border py-8 first:pt-7 last:pb-0">
      <p className="text-[14px] text-accent">
        {formatMonthYear(start)} – {end ? formatMonthYear(end) : "Present"} · {type}
      </p>
      <h3 className="text-[19px] font-semibold leading-snug">
        {role}, {company}
      </h3>
      <p className="text-[16px] leading-relaxed text-muted">{summary}</p>
      {detailed && (
        <>
          <ul className="flex list-disc flex-col gap-2 pl-5 pt-1 text-[16px] leading-relaxed marker:text-accent">
            {highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
          <p className="pt-1 text-[15px] text-muted">{stack.join(", ")}</p>
        </>
      )}
    </li>
  );
}
