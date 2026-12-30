import { FaCheck } from "react-icons/fa6";
import ProjectRow from "@/components/projects/ProjectRow";
import Container from "@/components/ui/Container";
import { getCaseStudy } from "@/data/caseStudies";
import type { Service } from "@/data/site";
import { serviceIcons } from "./serviceIcons";

type ServiceDetailProps = {
  service: Service;
  /** grey background, for every second section */
  shaded: boolean;
};

/** Services page: one service with what it includes, its tools and a project that shows it. */
export default function ServiceDetail({ service, shaded }: ServiceDetailProps) {
  const { id, title, description, fit, includes, tools, caseStudy } = service;
  const Icon = serviceIcons[id];
  const study = caseStudy && getCaseStudy(caseStudy);

  return (
    <section id={id} className={`section-y scroll-mt-10 ${shaded ? "bg-surface" : ""}`}>
      <Container className="flex flex-col gap-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <div className="flex flex-col items-start gap-5">
            <Icon aria-hidden className="size-8 text-accent" />
            <h2 className="heading-section text-balance">{title}</h2>
            <p className="description text-muted">{description}</p>
          </div>
          <div className="flex flex-col gap-7">
            <ul className="border-y border-border">
              {includes.map((item) => (
                <li
                  key={item}
                  className="flex gap-4 border-t border-border py-4 text-[17px] font-medium leading-snug first:border-t-0"
                >
                  <FaCheck aria-hidden className="mt-1 size-3.5 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
            <dl className="grid gap-x-10 gap-y-6 text-[16px] leading-relaxed sm:grid-cols-2">
              <div>
                <dt className="font-semibold">A good fit when</dt>
                <dd className="pt-1 text-muted first-letter:uppercase">{fit}</dd>
              </div>
              <div>
                <dt className="font-semibold">Tools</dt>
                <dd className="pt-1 text-muted">{tools.join(", ")}</dd>
              </div>
            </dl>
          </div>
        </div>
        {study && (
          <ul className="reveal border-b border-border">
            <ProjectRow study={study} />
          </ul>
        )}
      </Container>
    </section>
  );
}
