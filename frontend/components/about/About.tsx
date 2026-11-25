import Container from "@/components/ui/Container";
import AboutContent from "./AboutContent";
import TechOrbit from "./TechOrbit";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-20 lg:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-10">
        <AboutContent />
        <TechOrbit />
      </Container>
    </section>
  );
}
