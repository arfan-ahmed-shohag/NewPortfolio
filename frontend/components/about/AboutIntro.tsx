import Image from "next/image";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import GlassCard from "@/components/ui/GlassCard";
import { education, experience, site } from "@/data/site";

const current = experience.find((e) => e.end === null);

const facts = [
  { label: "Based in", value: site.location },
  { label: "Currently", value: current ? `${current.role} at ${current.company}` : "Open to work" },
  { label: "Education", value: `B.Sc. Engg. in CSE, ${education[0].school}` },
  { label: "Focus", value: "MERN, Next.js, WordPress and Webflow" },
] as const;

/** /about: portrait + longer story + quick facts. */
export default function AboutIntro() {
  return (
    <section className="relative py-12 lg:py-20">
      <Container className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <GlassCard className="items-center overflow-visible px-6 pb-0 pt-10">
          <div
            aria-hidden
            className="absolute left-1/2 top-[18%] size-[70%] -translate-x-1/2 rounded-full bg-accent-deep/40 blur-[90px]"
          />
          <Image
            src={site.photo}
            alt={`Portrait of ${site.name}`}
            width={1305}
            height={1205}
            sizes="(min-width: 1024px) 520px, 90vw"
            className="relative h-auto w-full max-w-[460px] [mask-image:linear-gradient(to_bottom,black_85%,transparent)]"
          />
        </GlassCard>

        <div className="flex flex-col items-start gap-6">
          <h2 className="font-serif text-[34px] italic leading-tight text-accent lg:text-[40px]">
            My story
          </h2>

          <div className="description flex max-w-xl flex-col gap-4 text-muted">
            <p>{site.bio.short}</p>
            <p>{site.bio.long}</p>
            <p>
              I care about clean, maintainable code, fast load times and interfaces that feel
              good to use. Whether it is a startup MVP or a business website, I like to take a
              project from the first idea all the way to deployment.
            </p>
          </div>

          <dl className="grid w-full max-w-xl gap-3 sm:grid-cols-2">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-xl border border-foreground/10 bg-surface/50 px-4 py-3"
              >
                <dt className="text-[13px] text-muted">{fact.label}</dt>
                <dd className="mt-1 text-[15px] leading-snug text-foreground/90">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap gap-3">
            <Button href="/contact">Let&apos;s Talk</Button>
            <Button href={site.resume} variant="ghost" arrow={false} download>
              Download CV
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
