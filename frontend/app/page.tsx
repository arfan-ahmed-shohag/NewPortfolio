import type { Metadata } from "next";
import Hero from "@/components/hero/Hero";
import About from "@/components/about/About";
import Skills from "@/components/skills/Skills";
import Experience from "@/components/experience/Experience";
import FeaturedProjects from "@/components/projects/FeaturedProjects";
import Services from "@/components/services/Services";
import CtaBand from "@/components/cta/CtaBand";
import PersonJsonLd from "@/components/seo/PersonJsonLd";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <PersonJsonLd />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <FeaturedProjects />
      <Services />
      <CtaBand />
    </>
  );
}
