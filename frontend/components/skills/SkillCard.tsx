import ChipList from "@/components/ui/ChipList";
import GlassCard from "@/components/ui/GlassCard";
import type { SkillGroup } from "@/data/site";

type SkillCardProps = Pick<SkillGroup, "title" | "tagline" | "items"> & {
  /** the illustration shown at the top of the card */
  visual: React.ReactNode;
  className?: string;
  /** negative animation delay so each card's border light starts at a different point */
  glowDelay?: string;
};

export default function SkillCard({
  title,
  tagline,
  items,
  visual,
  className = "",
  glowDelay = "0s",
}: SkillCardProps) {
  return (
    <GlassCard glowDelay={glowDelay} className={`gap-7 ${className}`}>
      <div className="relative flex min-h-[170px] items-center justify-center py-2">
        {visual}
      </div>

      <div className="relative flex flex-col gap-3">
        <h3 className="font-serif text-[26px] italic leading-none text-accent">
          {title}
        </h3>

        <ChipList items={items} />

        <p className="font-serif text-[17px] italic leading-snug text-foreground/90">
          {tagline}
        </p>
      </div>
    </GlassCard>
  );
}
