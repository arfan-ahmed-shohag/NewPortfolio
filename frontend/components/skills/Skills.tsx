import type { IconType } from "react-icons";
import { FaCloud, FaDatabase, FaDisplay, FaPenRuler, FaServer } from "react-icons/fa6";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { skillGroups, type SkillGroup } from "@/data/site";

const icons: Record<SkillGroup["id"], IconType> = {
  frontend: FaDisplay,
  databases: FaDatabase,
  backend: FaServer,
  cloud: FaCloud,
  cms: FaPenRuler,
};

type SkillsProps = {
  /** grey background (Experience page) */
  shaded?: boolean;
};

/** Heading on the left, tools by area in ruled rows on the right. */
export default function Skills({ shaded = false }: SkillsProps) {
  return (
    <section id="skills" className={`section-y ${shaded ? "bg-surface" : ""}`}>
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeader
            stacked
            label="Skills"
            title="The tools"
            accent="I work with."
            text="React and Node.js for web apps, WordPress and Webflow when a client needs to edit the site."
          />
        </div>
        <dl className="border-b border-border">
          {skillGroups.map(({ id, title, items }) => {
            const Icon = icons[id];
            return (
              <div key={id} className="relative border-t border-border py-6 pl-11">
                <dt className="text-[17px] font-semibold">
                  <Icon aria-hidden className="absolute left-0 top-7 size-5 text-accent" />
                  {title}
                </dt>
                <dd className="pt-1.5 text-[16px] leading-relaxed text-muted">{items.join(", ")}</dd>
              </div>
            );
          })}
        </dl>
      </Container>
    </section>
  );
}
