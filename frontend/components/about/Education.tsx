import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { education } from "@/data/site";

const year = (date: string) => date.slice(0, 4);

export default function Education() {
  return (
    <section id="education" className="section-y border-t border-border">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <SectionHeader stacked label="Education" title="What I" accent="studied." />
        <ul>
          {education.map(({ degree, school, start, end }) => (
            <li key={degree} className="flex flex-col gap-3 border-t border-border pt-7">
              <p className="text-[14px] text-accent">
                {year(start)} – {year(end)}
              </p>
              <h3 className="text-[19px] font-semibold leading-snug">{degree}</h3>
              <p className="text-[16px] text-muted">{school}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
