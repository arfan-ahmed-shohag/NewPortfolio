import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { services } from "@/data/site";

/** What a client or a team can bring me in for. */
export default function Services() {
  return (
    <section id="services" className="section-y">
      <Container className="flex flex-col gap-12">
        <SectionHeader
          label="Services"
          title="What I can"
          accent="take on."
          text="As part of your team, or as a freelancer on a single project."
        />
        <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
          {services.map(({ id, title, description, includes }) => (
            <li key={id} className="reveal flex flex-col gap-3 border-t border-border pt-6">
              <h3 className="heading-card">{title}</h3>
              <p className="text-[16px] leading-relaxed">{description}</p>
              <ul className="flex flex-col gap-1.5 pt-1 text-[15px] leading-relaxed text-muted">
                {includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
