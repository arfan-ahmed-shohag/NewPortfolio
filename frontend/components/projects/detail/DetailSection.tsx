import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

type DetailSectionProps = {
  badge: string;
  title: string;
  /** italic mint word(s) after the title */
  accent: string;
  subtitle: string;
  /** soft glow behind the section, used on every other one like the rest of the site */
  glow?: boolean;
  children: React.ReactNode;
};

/** A section of the project page: centred heading + subheading, then its content. */
export default function DetailSection({
  glow = false,
  children,
  ...heading
}: DetailSectionProps) {
  return (
    // no overflow-hidden here: it would stop the case study side column from sticking
    <section className="relative isolate section-y">
      {glow && <div aria-hidden className="section-glow absolute inset-0 -z-10" />}

      <Container className="flex flex-col items-center gap-12">
        <SectionHeading {...heading} />
        <div className="w-full">{children}</div>
      </Container>
    </section>
  );
}
