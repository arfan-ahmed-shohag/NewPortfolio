import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import PageHeader, { Em } from "@/components/layout/PageHeader";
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
      <PageHeader
        badge="Contact"
        title={
          <>
            Let&apos;s <Em>talk</Em>
          </>
        }
        description="Have a project in mind or need a developer for your team? Send a message and I'll get back to you."
      />

      <section className="relative py-12 lg:py-20">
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
