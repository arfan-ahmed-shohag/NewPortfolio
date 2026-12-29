import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { processSteps } from "@/data/site";

export default function WorkProcess() {
  return (
    <section id="process" className="section-y border-t border-border">
      <Container className="flex flex-col gap-12">
        <SectionHeader label="Process" title="How a project" accent="moves along." />
        <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map(({ title, description }) => (
            <li key={title} className="reveal flex flex-col gap-3 border-t border-border pt-6">
              <h3 className="heading-card">{title}</h3>
              <p className="text-[16px] leading-relaxed text-muted">{description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
