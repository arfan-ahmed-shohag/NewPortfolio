import type { IconType } from "react-icons";
import { FaGaugeHigh, FaLayerGroup, FaWebflow, FaWordpressSimple } from "react-icons/fa6";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { services, type Service } from "@/data/site";

const icons: Record<Service["id"], IconType> = {
  fullstack: FaLayerGroup,
  wordpress: FaWordpressSimple,
  webflow: FaWebflow,
  performance: FaGaugeHigh,
};

/** What a client or a team can bring me in for: one column each, with ruled rows. */
export default function Services() {
  return (
    <section id="services" className="section-y scroll-mt-4 bg-surface">
      <Container className="flex flex-col gap-12">
        <SectionHeader
          label="Services"
          title="What I can"
          accent="take on."
          text="As part of your team, or as a freelancer on a single project."
        />
        <ul className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
          {services.map(({ id, title, description, includes }) => {
            const Icon = icons[id];
            return (
              <li key={id} className="reveal flex flex-col">
                <Icon aria-hidden className="size-7 text-accent" />
                <h3 className="heading-card pt-5">{title}</h3>
                <p className="pb-5 pt-3 text-[16px] leading-relaxed text-muted">{description}</p>
                <ul className="text-[15px] font-medium leading-snug">
                  {includes.map((item) => (
                    <li key={item} className="border-t border-border py-3.5">
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
