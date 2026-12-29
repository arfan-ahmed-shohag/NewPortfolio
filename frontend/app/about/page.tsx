import type { Metadata } from "next";
import Education from "@/components/about/Education";
import Story from "@/components/about/Story";
import WorkProcess from "@/components/about/WorkProcess";
import CtaBand from "@/components/cta/CtaBand";
import Experience from "@/components/experience/Experience";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About",
  description:
    "Arfan Ahmed is a full stack developer from Dhaka with experience at CDSER and Exprovia, open to remote roles.",
};

export default function AboutPage() {
  return (
    <>
      <Story />
      <Experience detailed />
      <Education />
      <WorkProcess />
      <CtaBand />
    </>
  );
}
