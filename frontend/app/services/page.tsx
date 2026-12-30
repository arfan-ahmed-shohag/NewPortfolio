import type { Metadata } from "next";
import WorkProcess from "@/components/about/WorkProcess";
import CtaBand from "@/components/cta/CtaBand";
import PageHeader from "@/components/layout/PageHeader";
import ServicesJsonLd from "@/components/seo/ServicesJsonLd";
import ServiceDetail from "@/components/services/ServiceDetail";
import ServiceJumpLinks from "@/components/services/ServiceJumpLinks";
import Em from "@/components/ui/Em";
import { services } from "@/data/site";

export const metadata: Metadata = {
  alternates: { canonical: "/services" },
  title: "Services",
  description:
    "Full stack development, custom WordPress, Webflow sites, and performance and SEO work by Arfan Ahmed.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesJsonLd />
      <PageHeader
        label="Services"
        title={
          <>
            From a single page <Em>to a full product.</Em>
          </>
        }
        text="I join a team as a developer or take on a project as a freelancer. Here is what each kind of work includes."
      >
        <ServiceJumpLinks />
      </PageHeader>
      {services.map((service, i) => (
        <ServiceDetail key={service.id} service={service} shaded={i % 2 === 0} />
      ))}
      <WorkProcess />
      <CtaBand />
    </>
  );
}
