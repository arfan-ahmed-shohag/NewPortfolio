import type { Metadata } from "next";
import AboutIntro from "@/components/about/AboutIntro";
import Education from "@/components/about/Education";
import ExperienceTimeline from "@/components/about/ExperienceTimeline";
import WorkProcess from "@/components/about/WorkProcess";
import CtaBand from "@/components/cta/CtaBand";
import PageHeader, { Em } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Arfan Ahmed: a full stack developer from Dhaka with experience at CDSER and Exprovia.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        badge="About Me"
        title={
          <>
            Hi, I&apos;m <Em>Arfan</Em>
          </>
        }
        description="A full stack developer who enjoys turning ideas into fast, reliable and good-looking web products."
      />
      <AboutIntro />
      <ExperienceTimeline />
      <Education />
      <WorkProcess />
      <CtaBand />
    </>
  );
}
