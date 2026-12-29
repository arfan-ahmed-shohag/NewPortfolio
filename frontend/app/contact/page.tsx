import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import Faq from "@/components/contact/Faq";
import PageHeader from "@/components/layout/PageHeader";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Em from "@/components/ui/Em";
import { site } from "@/data/site";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description: "Get in touch with Arfan Ahmed about a remote role or a freelance project.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Contact"
        title={
          <>
            Tell me about the role <Em>or the project.</Em>
          </>
        }
        text="Write to me by email or WhatsApp, or use the form. English and Bangla both work."
      >
        {site.resume && (
          <Button href={site.resume} variant="ghost" download>
            Download CV
          </Button>
        )}
      </PageHeader>

      <section className="pb-20">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <ContactInfo />
          <div className="flex flex-col gap-6">
            <h2 className="heading-card">Send a message</h2>
            <ContactForm />
          </div>
        </Container>
      </section>

      <Faq />
    </>
  );
}
