import type { IconType } from "react-icons";
import GlassCard from "@/components/ui/GlassCard";

type StoryCardProps = {
  title: string;
  Icon: IconType;
  glowDelay?: string;
  children: React.ReactNode;
};

/** One chapter of the case study: icon tile + title, then its content. */
export default function StoryCard({ title, Icon, glowDelay, children }: StoryCardProps) {
  return (
    <GlassCard glowDelay={glowDelay} className="gap-4">
      <div className="relative flex items-center gap-4">
        <span className="tool-tile flex size-11 shrink-0 items-center justify-center rounded-xl">
          <Icon aria-hidden className="size-5 text-accent" />
        </span>
        <h2 className="subheading">{title}</h2>
      </div>
      {children}
    </GlassCard>
  );
}
