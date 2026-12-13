import Image from "next/image";
import type { IconType } from "react-icons";
import { FaBriefcase, FaGraduationCap, FaLocationDot } from "react-icons/fa6";
import { experience, site } from "@/data/site";

const current = experience.find((e) => e.end === null);

/** Static stacked discs behind the portrait (diameter %, accent tint %). */
const layers = [
  { size: 100, tone: 4 },
  { size: 78, tone: 9 },
  { size: 56, tone: 16 },
];

const chips: { Icon: IconType; label: string; value: string; position: string; delay: string }[] = [
  {
    Icon: FaLocationDot,
    label: "Based in",
    value: "Dhaka, BD",
    position: "left-0 top-[2%] sm:top-[12%]",
    delay: "0s",
  },
  {
    Icon: FaBriefcase,
    label: current?.role ?? "Developer",
    value: current?.company ?? "Open to work",
    position: "bottom-[16%] right-0 sm:bottom-auto sm:top-[44%]",
    delay: "-2.3s",
  },
  {
    Icon: FaGraduationCap,
    label: "Education",
    value: "B.Sc. in CSE",
    position: "bottom-0 left-0 sm:bottom-[6%] sm:left-[4%]",
    delay: "-4.6s",
  },
];

/** Portrait on layered discs with floating info chips. */
export default function StoryPortrait() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]">
      {layers.map(({ size, tone }) => (
        <div
          key={size}
          aria-hidden
          className="orbit-layer absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={
            { width: `${size}%`, height: `${size}%`, "--tone": `${tone}%` } as React.CSSProperties
          }
        />
      ))}

      {/* the photo stays fully opaque (so ring lines never show through it) and the
          circle crops its lower edge */}
      <div className="absolute inset-px overflow-hidden rounded-full">
        <Image
          src={site.photo}
          alt={`Portrait of ${site.name}`}
          width={1305}
          height={1205}
          sizes="(min-width: 1024px) 520px, 90vw"
          loading="eager"
          className="absolute bottom-0 left-1/2 h-auto w-[92%] -translate-x-1/2"
        />
      </div>

      {chips.map(({ Icon, label, value, position, delay }) => (
        <div
          key={label}
          className={`glass animate-float-glow absolute z-10 flex items-center gap-3 rounded-2xl px-3 py-2.5 sm:px-4 sm:py-3 ${position}`}
          style={{ animationDelay: delay }}
        >
          <span className="tool-tile tool-tile-accent flex size-9 items-center justify-center rounded-[28%] sm:size-10">
            <Icon aria-hidden className="size-4 text-accent" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[13px] text-muted">{label}</span>
            <span className="text-[14px] font-semibold text-foreground">{value}</span>
          </span>
        </div>
      ))}
    </div>
  );
}
