import type { IconType } from "react-icons";
import { FaBuilding, FaLayerGroup, FaRegCalendarCheck, FaRocket } from "react-icons/fa6";
import ToolTile from "@/components/skills/ToolTile";
import GlassCard from "@/components/ui/GlassCard";
import { experience, heroStats, skillGroups } from "@/data/site";

type Stat = { Icon: IconType; value: string; label: string; note: string };

const [projectsStat, yearsStat] = heroStats;
const toolCount = new Set(skillGroups.flatMap((g) => g.items)).size;

/** Every number comes from data/site.ts, so nothing here is invented. */
const stats: Stat[] = [
  {
    Icon: FaRocket,
    value: projectsStat.value,
    label: projectsStat.label,
    note: "Web apps, stores and business sites",
  },
  {
    Icon: FaRegCalendarCheck,
    value: yearsStat.value,
    label: yearsStat.label,
    note: "Professional, remote and on-site",
  },
  {
    Icon: FaBuilding,
    value: String(experience.length),
    label: "Companies",
    note: experience.map((e) => (e.company.includes("CDSER") ? "CDSER" : e.company)).join(" and "),
  },
  {
    Icon: FaLayerGroup,
    value: String(toolCount),
    label: "Tools & Technologies",
    note: "Frontend, backend, DevOps and CMS",
  },
];

export default function ProjectsStats() {
  return (
    <ul className="grid w-full grid-cols-2 gap-3 sm:gap-4">
      {stats.map(({ Icon, value, label, note }, i) => {
        const highlight = i === 0;
        return (
          <li key={label} className="contents">
            <GlassCard padded={false} glowDelay={`-${i * 1.75}s`} className="gap-4 p-4 sm:p-6">
              {highlight && (
                <div aria-hidden className="pointer-events-none absolute inset-0 bg-accent/10" />
              )}
              <ToolTile Icon={Icon} accent={highlight} className="relative w-11 sm:w-12" />
              <div className="relative flex flex-col gap-1.5">
                <span
                  className={`font-display text-[34px] font-semibold leading-none sm:text-[44px] ${
                    highlight ? "text-accent" : "text-foreground"
                  }`}
                >
                  {value}
                </span>
                <span className="text-[13px] uppercase tracking-[0.12em] text-foreground/90">
                  {label}
                </span>
                <span className="text-[13px] leading-snug text-muted">{note}</span>
              </div>
            </GlassCard>
          </li>
        );
      })}
    </ul>
  );
}
