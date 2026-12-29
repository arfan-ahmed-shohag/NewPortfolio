import Container from "@/components/ui/Container";
import type { CaseStudy } from "@/data/caseStudies";

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-4 border-t border-border py-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
      <h2 className="heading-card">{title}</h2>
      <div className="description max-w-2xl">{children}</div>
    </div>
  );
}

/** The case itself: problem, work, result and tools, one ruled row each. */
export default function ProjectStory({ study }: { study: CaseStudy }) {
  return (
    <section className="pb-10">
      <Container>
        <Row title="The problem">
          <p>{study.problem}</p>
        </Row>
        <Row title="What I did">
          <ul className="flex list-disc flex-col gap-3 pl-5 marker:text-accent">
            {study.work.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Row>
        <Row title="The result">
          <p>{study.result}</p>
        </Row>
        <Row title="Built with">
          <p className="text-muted">{study.stack.join(", ")}</p>
        </Row>
      </Container>
    </section>
  );
}
