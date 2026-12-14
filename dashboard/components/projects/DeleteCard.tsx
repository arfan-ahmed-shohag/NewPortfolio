import ConfirmDelete from "@/components/ui/ConfirmDelete";
import { deleteProject } from "@/lib/actions/projects";
import type { Project } from "@/lib/types";

/** End of the edit page, away from the save button. */
export default function DeleteCard({ project }: { project: Project }) {
  return (
    <section className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-card border border-danger/30 bg-danger/5 p-5 sm:p-7 xl:ml-[234px]">
      <div>
        <h2 className="text-lg font-semibold">Delete this project</h2>
        <p className="mt-1 text-[15px] text-muted">
          To only hide it, set its status to Draft or Archived instead.
        </p>
      </div>
      <ConfirmDelete
        name={project.title}
        text="Its gallery goes with it. This can't be undone."
        action={deleteProject.bind(null, project.id, true)}
      />
    </section>
  );
}
