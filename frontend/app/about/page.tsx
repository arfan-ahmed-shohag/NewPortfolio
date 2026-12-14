import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import AboutIntro from "@/components/about/AboutIntro";
import Education from "@/components/about/Education";
import ExperienceTimeline from "@/components/about/ExperienceTimeline";
import WorkProcess from "@/components/about/WorkProcess";
import CtaBand from "@/components/cta/CtaBand";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About",
  description:
    "Learn about Arfan Ahmed: a full stack developer from Dhaka with experience at CDSER and Exprovia.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutIntro />
      <ExperienceTimeline />
      <Education />
      <WorkProcess />
      <CtaBand />
    </>
  );
}
