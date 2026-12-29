import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { skillGroups } from "@/data/site";

/** Tools by area, as plain text rows. */
export default function Skills() {
  return (
    <section id="skills" className="section-y bg-surface">
      <Container className="flex flex-col gap-12">
        <SectionHeader
          label="Skills"
          title="The tools"
          accent="I work with."
          text="React and Node.js for web apps, WordPress and Webflow when a client needs to edit the site."
        />
        <dl>
          {skillGroups.map(({ id, title, items }) => (
            <div
              key={id}
              className="grid gap-2 border-t border-border py-6 md:grid-cols-[1fr_2.4fr] md:gap-10"
            >
              <dt className="text-[17px] font-semibold">{title}</dt>
              <dd className="text-[16px] leading-relaxed text-muted">{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
