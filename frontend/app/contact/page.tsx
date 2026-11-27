import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import ContactHero from "@/components/contact/ContactHero";
import ContactInfo from "@/components/contact/ContactInfo";
import Container from "@/components/ui/Container";
import GlassCard from "@/components/ui/GlassCard";

export const metadata: Metadata = {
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
    </>
  );
}
