import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Em from "@/components/ui/Em";
import Eyebrow from "@/components/ui/Eyebrow";
import { site } from "@/data/site";

/** Closing invitation, above the footer. */
export default function CtaBand() {
  return (
    <section className="bg-surface py-20 lg:py-28">
      <Container className="flex flex-col items-center gap-6 text-center">
        <Eyebrow centered>Contact</Eyebrow>
        <h2 className="heading-page text-balance">
          Have a role or a project <Em>in mind?</Em>
        </h2>
        <p className="description max-w-xl text-muted">
          Tell me what you are working on. I am open to remote roles and freelance projects.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Button href="/contact">Get in touch</Button>
          <Button href={site.social.linkedin} variant="ghost">
            LinkedIn
          </Button>
          {site.resume && (
            <Button href={site.resume} variant="ghost" download>
              Download CV
            </Button>
          )}
        </div>
      </Container>
    </section>
  );
}
