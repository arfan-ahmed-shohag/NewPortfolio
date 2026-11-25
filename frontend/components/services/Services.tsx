import Container from "@/components/ui/Container";
import SectionBadge from "@/components/ui/SectionBadge";
import { services } from "@/data/site";
import ServiceCard from "./ServiceCard";

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden py-20 lg:py-28">
      <Container className="flex flex-col items-center gap-12">
        <div className="flex max-w-2xl flex-col items-center gap-5 text-center">
          <SectionBadge>Services</SectionBadge>
          <h2 className="heading-section uppercase">
            What I{" "}
            <span className="font-serif font-normal normal-case italic text-accent">
              Do
            </span>
          </h2>
          <p className="description text-muted">
            From a custom web app to a fast business website, here is how I can help your
            project.
          </p>
        </div>

        <div className="grid w-full gap-4 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, i) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={i + 1}
              glowDelay={`-${i * 1.75}s`}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
