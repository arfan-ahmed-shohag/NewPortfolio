import type { Project } from "@/data/projects";
import FeatureGrid from "./FeatureGrid";
import SimilarProjectCard from "./SimilarProjectCard";
import StackPanel from "./StackPanel";
import StoryTabs, { type Chapter } from "./StoryTabs";

/**
 * The case study in two columns: story steps and what was delivered on the left (2/3),
 * the tech stack and a contact card on the right (1/3), which stays in view on scroll.
 */
export default function ProjectCaseStudy({ project }: { project: Project }) {
  const { overview, summary, challenge, solution, features, stack } = project;

  const chapters: Chapter[] = [
    { id: "overview" as const, title: "Project overview", text: overview ?? summary },
    { id: "challenge" as const, title: "The challenge", text: challenge ?? "" },
    { id: "solution" as const, title: "The solution", text: solution ?? "" },
  ].filter((chapter) => chapter.text);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <div className="flex min-w-0 flex-col gap-8">
        <StoryTabs chapters={chapters} />
        {features && features.length > 0 && <FeatureGrid features={features} />}
      </div>

      <div className="flex min-w-0 flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
        <StackPanel stack={stack} />
        <SimilarProjectCard />
      </div>
    </div>
  );
}
