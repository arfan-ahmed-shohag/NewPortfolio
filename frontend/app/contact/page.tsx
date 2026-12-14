import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import ContactHero from "@/components/contact/ContactHero";
import ContactInfo from "@/components/contact/ContactInfo";
import Faq from "@/components/contact/Faq";
import CtaBand from "@/components/cta/CtaBand";
import Container from "@/components/ui/Container";
import GlassCard from "@/components/ui/GlassCard";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description:
    "Get in touch with Arfan Ahmed about a project, a job or a collaboration.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />

      <section id="contact-form" className="relative scroll-mt-20 section-y">
        <Container className="grid items-start gap-6 lg:grid-cols-[1fr_1.4fr]">
          <ContactInfo />

          <GlassCard className="gap-6">
            <h2 className="relative font-serif text-[26px] italic leading-none text-accent">
              Send a message
            </h2>
            <ContactForm />
          </GlassCard>
        </Container>
      </section>

      <Faq />

      <CtaBand
        badge="Before you go"
        title="See my"
        accent="work first"
        text="Take a look at the projects I have built, or download my CV to learn more about my experience."
        action={{ label: "View Projects", href: "/projects" }}
      />
    </>
  );
}
