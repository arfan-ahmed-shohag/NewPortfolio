import Em from "./Em";
import Eyebrow from "./Eyebrow";

type SectionHeaderProps = {
  label: string;
  title: string;
  /** italic teal words after the title */
  accent: string;
  /** sits beside the heading on wide screens */
  text?: string;
  /** heading and text above each other, for a narrow column */
  stacked?: boolean;
};

/** Label, serif heading and an optional short text. Opens every section. */
export default function SectionHeader({
  label,
  title,
  accent,
  text,
  stacked = false,
}: SectionHeaderProps) {
  return (
    <div className={`grid gap-5 ${stacked ? "" : "lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16"}`}>
      <div className="flex flex-col gap-5">
        <Eyebrow>{label}</Eyebrow>
        <h2 className="heading-section text-balance">
          {title} <Em>{accent}</Em>
        </h2>
      </div>
      {text && <p className="description max-w-xl text-muted">{text}</p>}
    </div>
  );
}
