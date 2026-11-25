import { FaCloud, FaGlobe, FaServer } from "react-icons/fa6";
import {
  SiDocker,
  SiExpress,
  SiGithubactions,
  SiNodedotjs,
  SiWebflow,
  SiWordpress,
} from "react-icons/si";
import Container from "@/components/ui/Container";
import SectionBadge from "@/components/ui/SectionBadge";
import { skillGroups, type SkillGroup } from "@/data/site";
import DatabaseDiagram from "./DatabaseDiagram";
import FlowRow from "./FlowRow";
import FrontendDiagram from "./FrontendDiagram";
import SkillCard from "./SkillCard";

const byId = Object.fromEntries(skillGroups.map((g) => [g.id, g])) as Record<
  SkillGroup["id"],
  SkillGroup
>;

export default function Skills() {
  return (
    <section id="skills" className="relative isolate overflow-hidden py-20 lg:py-28">
      {/* top glow, same family as the hero */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_45%_at_50%_0%,color-mix(in_srgb,var(--accent-deep)_35%,transparent),transparent_70%)]"
      />

      <Container className="flex flex-col items-center gap-12">
        <div className="flex flex-col items-center gap-5 text-center">
          <SectionBadge>Skills &amp; Tech Stack</SectionBadge>
          <h2 className="heading-section uppercase">
            My Tech{" "}
            <span className="font-serif font-normal normal-case italic text-accent">
              Toolbox
            </span>
          </h2>
        </div>

        <div className="grid w-full gap-4 md:grid-cols-2 lg:grid-cols-6">
          <SkillCard
            glowDelay="0s"
            {...byId.frontend}
            visual={<FrontendDiagram />}
            className="md:col-span-2 lg:col-span-4"
          />
          <SkillCard
            glowDelay="-1.4s"
            {...byId.databases}
            visual={<DatabaseDiagram />}
            className="lg:col-span-2"
          />
          <SkillCard
            glowDelay="-2.8s"
            {...byId.backend}
            visual={
              <FlowRow
                left={{ Icon: SiNodedotjs, label: "Node.js" }}
                center={{ Icon: FaServer, label: "Server" }}
                right={{ Icon: SiExpress, label: "Express" }}
              />
            }
            className="lg:col-span-2"
          />
          <SkillCard
            glowDelay="-4.2s"
            {...byId.cloud}
            visual={
              <FlowRow
                left={{ Icon: SiDocker, label: "Docker" }}
                center={{ Icon: FaCloud, label: "Cloud" }}
                right={{ Icon: SiGithubactions, label: "GitHub Actions" }}
              />
            }
            className="lg:col-span-2"
          />
          <SkillCard
            glowDelay="-5.6s"
            {...byId.cms}
            visual={
              <FlowRow
                left={{ Icon: SiWordpress, label: "WordPress" }}
                center={{ Icon: FaGlobe, label: "Websites" }}
                right={{ Icon: SiWebflow, label: "Webflow" }}
              />
            }
            className="md:col-span-2 lg:col-span-2"
          />
        </div>
      </Container>
    </section>
  );
}
