import type { Project } from "@/data/projects";
import FeatureGrid from "./FeatureGrid";
import SimilarProjectCard from "./SimilarProjectCard";
import StackPanel from "./StackPanel";
import StoryTabs, { type Chapter } from "./StoryTabs";

/** The case study: story steps, what was delivered, then the stack and a contact card. */
export default function ProjectCaseStudy({ project }: { project: Project }) {
  const { overview, summary, challenge, solution, features, stack } = project;

  const chapters: Chapter[] = [
    { id: "overview" as const, title: "Project overview", text: overview ?? summary },
    { id: "challenge" as const, title: "The challenge", text: challenge ?? "" },
    { id: "solution" as const, title: "The solution", text: solution ?? "" },
  ].filter((chapter) => chapter.text);

  return (
    <div className="flex flex-col gap-12">
      <StoryTabs chapters={chapters} />

      {features && features.length > 0 && <FeatureGrid features={features} />}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <StackPanel stack={stack} />
        <SimilarProjectCard />
      </div>
    </div>
  );
}
