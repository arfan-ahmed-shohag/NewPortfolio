import ToolTile from "@/components/skills/ToolTile";
import GlassCard from "@/components/ui/GlassCard";
import { techIcon } from "./techIcons";

/** Tech stack as icon tiles that lift and light up on hover. */
export default function StackPanel({ stack }: { stack: string[] }) {
  return (
    <GlassCard glowDelay="-3s" className="gap-7">
      <h3 className="relative font-serif text-[30px] italic leading-none text-accent">
        Tech stack
      </h3>
      <ul className="relative flex flex-1 flex-wrap content-center gap-x-3 gap-y-6">
        {stack.map((name) => (
          <li key={name} className="group/tool flex w-24 flex-col items-center gap-3 text-center">
            <span className="block rounded-[22%] transition-all duration-300 group-hover/tool:-translate-y-2 group-hover/tool:shadow-[0_0_28px_-6px_var(--accent)]">
              <ToolTile
                Icon={techIcon(name)}
                className="w-16 [&_svg]:transition-colors [&_svg]:duration-300 group-hover/tool:[&_svg]:text-accent"
              />
            </span>
            <span className="text-[13px] text-muted transition-colors group-hover/tool:text-foreground">
              {name}
            </span>
          </li>
        ))}
      </ul>
    </GlassCard>
  );
}
