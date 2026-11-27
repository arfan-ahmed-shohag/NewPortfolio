import ToolTile from "@/components/skills/ToolTile";
import GlassCard from "@/components/ui/GlassCard";
import { techIcon } from "./techIcons";

/** Tech stack as wrapping icon tiles that lift and light up on hover. */
export default function StackPanel({ stack }: { stack: string[] }) {
  return (
    <GlassCard glowDelay="-3s" padded={false} className="gap-6 p-5 sm:p-6 lg:p-4 xl:p-6">
      <h3 className="relative font-serif text-[30px] italic leading-none text-accent">
        Tech stack
      </h3>
      {/* tiles wrap from the left with a small fixed gap, however many there are */}
      <ul className="relative flex flex-wrap gap-x-4 gap-y-5">
        {stack.map((name) => (
          <li key={name} className="group/tool flex w-16 flex-col items-center gap-3">
            <span className="block w-full rounded-[22%] transition-all duration-300 group-hover/tool:-translate-y-2 group-hover/tool:shadow-[0_0_28px_-6px_var(--accent)]">
              <ToolTile
                Icon={techIcon(name)}
                className="w-full [&_svg]:transition-colors [&_svg]:duration-300 group-hover/tool:[&_svg]:text-accent"
              />
            </span>
            <span className="whitespace-nowrap text-[11px] text-muted transition-colors group-hover/tool:text-foreground xl:text-[12px]">
              {name}
            </span>
          </li>
        ))}
      </ul>
    </GlassCard>
  );
}
