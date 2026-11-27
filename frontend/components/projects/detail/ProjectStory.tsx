import type { IconType } from "react-icons";
import { FaCheck, FaCompass, FaLightbulb, FaListCheck, FaPuzzlePiece } from "react-icons/fa6";
import type { Project } from "@/data/projects";
import StoryCard from "./StoryCard";

/** The case study: overview, challenge, solution and what was delivered. */
export default function ProjectStory({ project }: { project: Project }) {
  const { overview, summary, challenge, solution, features } = project;

  const chapters: { title: string; text?: string; Icon: IconType }[] = [
    { title: "Project overview", text: overview ?? summary, Icon: FaCompass },
    { title: "The challenge", text: challenge, Icon: FaPuzzlePiece },
    { title: "The solution", text: solution, Icon: FaLightbulb },
  ];

  return (
    <div className="flex min-w-0 flex-col gap-6">
      {chapters
        .filter((chapter) => chapter.text)
        .map(({ title, text, Icon }, i) => (
          <StoryCard key={title} title={title} Icon={Icon} glowDelay={`${i * -1.7}s`}>
            <p className="relative text-[16px] leading-relaxed text-muted">{text}</p>
          </StoryCard>
        ))}

      {features && features.length > 0 && (
        <StoryCard title="What I delivered" Icon={FaListCheck} glowDelay="-5s">
          <ul className="relative grid gap-3 sm:grid-cols-2">
            {features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-3 rounded-xl border border-foreground/10 bg-background/40 p-4 text-[15px] leading-snug text-foreground/90"
              >
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-accent/10">
                  <FaCheck aria-hidden className="size-2.5 text-accent" />
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </StoryCard>
      )}
    </div>
  );
}
