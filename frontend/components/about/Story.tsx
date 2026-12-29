import Portrait from "@/components/hero/Portrait";
import Container from "@/components/ui/Container";
import Em from "@/components/ui/Em";
import Eyebrow from "@/components/ui/Eyebrow";
import { education, experience, site } from "@/data/site";

const facts = [
  { label: "Role", value: site.title },
  { label: "Based in", value: site.location },
  { label: "Currently at", value: experience[0].company },
  { label: "Studied", value: education[0].short },
];

/** Top of the About page: who I am beside the photo, then the short facts. */
export default function Story() {
  return (
    <section className="pb-16 pt-14 lg:pb-20 lg:pt-20">
      <Container className="flex flex-col gap-14">
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div className="flex flex-col items-start gap-6">
            <Eyebrow>About</Eyebrow>
            <h1 className="heading-page text-balance">
              I like owning a feature <Em>from start to finish.</Em>
            </h1>
            <p className="description text-muted">{site.bio.long}</p>
            <p className="description text-muted">{site.bio.more}</p>
          </div>
          <Portrait />
        </div>

        <dl className="grid grid-cols-2 gap-6 border-t border-border pt-7 lg:grid-cols-4">
          {facts.map(({ label, value }) => (
            <div key={label} className="flex flex-col gap-1">
              <dt className="text-[14px] text-accent">{label}</dt>
              <dd className="text-[16px] font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
