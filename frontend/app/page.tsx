import type { Metadata } from "next";
import CtaBand from "@/components/cta/CtaBand";
import Experience from "@/components/experience/Experience";
import Hero from "@/components/hero/Hero";
import FeaturedProjects from "@/components/projects/FeaturedProjects";
import PersonJsonLd from "@/components/seo/PersonJsonLd";
import Services from "@/components/services/Services";
import Skills from "@/components/skills/Skills";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <PersonJsonLd />
      <Hero />
      <Services />
      <FeaturedProjects />
      <Experience />
      <Skills />
      <CtaBand />
    </>
  );
}
