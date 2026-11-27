import { Em } from "@/components/layout/PageHeader";
import SectionBadge from "./SectionBadge";

type SectionHeadingProps = {
  badge: string;
  title: string;
  /** italic mint word(s) after the title */
  accent: string;
  subtitle?: string;
  /** left aligned instead of centred */
  align?: "center" | "left";
};

/** Badge + uppercase heading with an italic accent word + optional subtitle. */
export default function SectionHeading({
  badge,
  title,
  accent,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={`flex max-w-2xl flex-col gap-5 ${
        align === "center" ? "items-center text-center" : "items-start text-left"
      }`}
    >
      <SectionBadge>{badge}</SectionBadge>
      <h2 className="heading-section uppercase">
        {title} <Em>{accent}</Em>
      </h2>
      {subtitle && <p className="description text-muted">{subtitle}</p>}
    </div>
  );
}
