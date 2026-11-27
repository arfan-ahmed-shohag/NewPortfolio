import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { site, whatsappUrl } from "@/data/site";
import StoryHighlights from "./StoryHighlights";
import StoryPortrait from "./StoryPortrait";

/** /about: portrait + longer story + highlights. */
export default function AboutIntro() {
  return (
    <section className="relative overflow-hidden section-y">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <div className="reveal">
          <StoryPortrait />
        </div>

        <div className="reveal flex flex-col items-start gap-6">
          <SectionHeading badge="Who I am" title="My" accent="Story" align="left" />

          <p className="text-[19px] leading-relaxed text-foreground lg:text-[21px]">
            {site.bio.short}
          </p>
          <p className="description max-w-2xl text-muted">{site.bio.long}</p>

          <blockquote className="max-w-2xl rounded-r-2xl border-l-2 border-accent bg-linear-to-r from-accent/10 to-transparent py-4 pl-5 pr-4 font-serif text-[24px] italic leading-snug text-foreground">
            I care about clean code, fast load times and interfaces that feel good to
            use.
          </blockquote>

          <StoryHighlights />

          <div className="flex flex-wrap gap-3 pt-2">
            <Button href={whatsappUrl}>Let&apos;s Talk</Button>
            <Button href={site.resume} variant="ghost" arrow={false} download>
              Download CV
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
