import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FaqAccordion from "./FaqAccordion";

export default function Faq() {
  return (
    <section id="faq" className="relative isolate overflow-hidden section-y">
      <div aria-hidden className="section-glow absolute inset-0 -z-10" />

      <Container className="flex flex-col items-center gap-12">
        <SectionHeading
          badge="FAQ"
          title="Common"
          accent="Questions"
          subtitle="Quick answers to the things people usually ask before we start."
        />

        <FaqAccordion />
      </Container>
    </section>
  );
}
