import { FaCheck, FaMinus, FaPlus } from "react-icons/fa6";
import type { Experience } from "@/data/site";
import { formatMonthYear } from "@/lib/formatMonthYear";

type ExperienceItemProps = {
  item: Experience;
  /** list the tools too (Experience page) */
  detailed?: boolean;
};

/** One job between thin lines. Open at first; the heading folds it. */
export default function ExperienceItem({ item, detailed = false }: ExperienceItemProps) {
  const { company, role, type, start, end, summary, highlights, stack } = item;

  return (
    <li className="reveal border-t border-border last:border-b">
      <details open className="group">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 focus-visible:outline-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
          <div className="flex flex-col gap-1.5">
            <p className="text-[14px] text-accent">
              {formatMonthYear(start)} – {end ? formatMonthYear(end) : "Present"} · {type}
            </p>
            <h3 className="text-[19px] font-semibold leading-snug">
              {role}, {company}
            </h3>
          </div>
          <FaPlus aria-hidden className="size-3.5 shrink-0 text-accent group-open:hidden" />
          <FaMinus aria-hidden className="hidden size-3.5 shrink-0 text-accent group-open:block" />
        </summary>
        <div className="flex flex-col gap-5 pb-8">
          <p className="text-[16px] leading-relaxed text-muted">{summary}</p>
          <ul className="grid gap-x-8 gap-y-4 text-[15px] leading-relaxed sm:grid-cols-2">
            {highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3">
                <FaCheck aria-hidden className="mt-1.5 size-3 shrink-0 text-accent" />
                {highlight}
              </li>
            ))}
          </ul>
          {detailed && <p className="text-[15px] text-muted">{stack.join(", ")}</p>}
        </div>
      </details>
    </li>
  );
}
