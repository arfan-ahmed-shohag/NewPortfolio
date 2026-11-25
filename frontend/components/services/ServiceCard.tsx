import type { IconType } from "react-icons";
import { FaCheck, FaGaugeHigh, FaLaptopCode } from "react-icons/fa6";
import { SiWebflow, SiWordpress } from "react-icons/si";
import GlassCard from "@/components/ui/GlassCard";
import ToolTile from "@/components/skills/ToolTile";
import type { Service } from "@/data/site";

const serviceIcon: Record<Service["id"], IconType> = {
  fullstack: FaLaptopCode,
  wordpress: SiWordpress,
  webflow: SiWebflow,
  performance: FaGaugeHigh,
};

type ServiceCardProps = {
  service: Service;
  /** 1-based position, shown as a faint "01" in the corner */
  index: number;
  glowDelay?: string;
};

export default function ServiceCard({ service, index, glowDelay = "0s" }: ServiceCardProps) {
  const { id, title, description, includes } = service;

  return (
    <GlassCard glowDelay={glowDelay} className="gap-6">
      <div className="relative flex items-start justify-between">
        <ToolTile Icon={serviceIcon[id]} accent className="w-16" />
        <span className="font-display text-[40px] font-semibold leading-none text-foreground/10">
          {String(index).padStart(2, "0")}
        </span>
      </div>

      <div className="relative flex flex-col gap-3">
        <h3 className="font-serif text-[26px] italic leading-tight text-accent">{title}</h3>
        <p className="text-[15px] leading-relaxed text-muted">{description}</p>
      </div>

      <ul className="relative mt-auto flex flex-col gap-2.5 border-t border-foreground/10 pt-5">
        {includes.map((item) => (
          <li key={item} className="flex gap-3 text-[14px] leading-snug text-foreground/85">
            <FaCheck className="mt-0.5 size-3 shrink-0 text-accent" />
            {item}
          </li>
        ))}
      </ul>
    </GlassCard>
  );
}
