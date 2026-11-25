import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import SectionBadge from "@/components/ui/SectionBadge";

function Tech({ children }: { children: React.ReactNode }) {
  return <strong className="font-semibold text-accent">{children}</strong>;
}

function Italic({ children }: { children: React.ReactNode }) {
  return (
    <em className="font-serif text-[1.15em] italic text-foreground">{children}</em>
  );
}

export default function AboutContent() {
  return (
    <div className="flex flex-col items-start gap-6">
      <SectionBadge>About Me</SectionBadge>

      <h2 className="heading-section uppercase">
        Everything about{" "}
        <span className="font-serif font-normal normal-case italic text-accent">
          Arfan
        </span>
      </h2>

      <div className="description flex max-w-xl flex-col gap-4 text-muted">
        <p>
          Hi, I&apos;m <Italic>Arfan Ahmed</Italic>, a passionate{" "}
          <Italic>Full Stack Developer</Italic> from Dhaka who loves crafting
          modern web applications that are clean on the surface and solid under
          the hood.
        </p>
        <p>
          I work with <Tech>React</Tech>, <Tech>Next.js</Tech>,{" "}
          <Tech>Node.js</Tech>, <Tech>Express</Tech>, <Tech>PostgreSQL</Tech> and{" "}
          <Tech>MongoDB</Tech>, and I also build custom <Tech>WordPress</Tech> and{" "}
          <Tech>Webflow</Tech> sites for businesses. From the UI and REST APIs to
          Docker, CI/CD and VPS deployment, I&apos;m comfortable owning a product
          end to end.
        </p>
        <p>
          At <Tech>CDSER</Tech> I built and maintained a production site from
          frontend to server, and at <Tech>Exprovia</Tech> I ship full stack and
          CMS projects for real clients. Whether it&apos;s a{" "}
          <Italic>startup MVP</Italic> or a business website, I focus on
          maintainable code and fast experiences.
        </p>
      </div>

      <Link
        href="#contact"
        className="group inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-wide text-accent"
      >
        Let&apos;s work together
        <FaArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </div>
  );
}
