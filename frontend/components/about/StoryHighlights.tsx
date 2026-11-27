import type { IconType } from "react-icons";
import { FaCode, FaGlobe, FaLayerGroup, FaServer } from "react-icons/fa6";
import ToolTile from "@/components/skills/ToolTile";

const highlights: { Icon: IconType; title: string; text: string }[] = [
  { Icon: FaCode, title: "Full stack", text: "MERN, Next.js and TypeScript" },
  { Icon: FaGlobe, title: "CMS sites", text: "WordPress and Webflow" },
  { Icon: FaServer, title: "Deployment", text: "Docker, CI/CD and VPS" },
  { Icon: FaLayerGroup, title: "Work style", text: "Remote and on-site teams" },
];

export default function StoryHighlights() {
  return (
    <ul className="grid w-full gap-3 sm:grid-cols-2">
      {highlights.map(({ Icon, title, text }) => (
        <li
          key={title}
          className="skill-card flex items-center gap-4 rounded-2xl border border-foreground/10 bg-surface/50 p-4 transition-colors duration-300 hover:border-accent/35"
        >
          <ToolTile Icon={Icon} className="w-12 shrink-0" />
          <span className="flex flex-col">
            <span className="text-[16px] font-semibold text-foreground">{title}</span>
            <span className="text-[13px] text-muted">{text}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
