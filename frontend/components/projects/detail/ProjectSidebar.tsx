import Button from "@/components/ui/Button";
import ChipList from "@/components/ui/ChipList";
import GlassCard from "@/components/ui/GlassCard";
import type { Project } from "@/data/projects";
import { whatsappUrl } from "@/data/site";

const heading = "relative font-serif text-[26px] italic leading-none text-accent";

/** Stays in view beside the case study: tech stack and a way to get in touch. */
export default function ProjectSidebar({ project }: { project: Project }) {
  return (
    <aside className="flex min-w-0 flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
      <GlassCard glowDelay="-3s" className="gap-5">
        <h2 className={heading}>Tech stack</h2>
        <div className="relative">
          <ChipList items={project.stack} />
        </div>
      </GlassCard>

      <GlassCard glowDelay="-6s" className="items-start gap-4">
        <h2 className={heading}>Need something similar?</h2>
        <p className="relative text-[15px] leading-relaxed text-muted">
          Tell me about your idea and let&apos;s talk about how to build it.
        </p>
        <Button href={whatsappUrl} className="relative w-full">
          Let&apos;s Talk
        </Button>
      </GlassCard>
    </aside>
  );
}
