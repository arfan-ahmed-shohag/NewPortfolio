"use client";

import {
  startTransition,
  useActionState,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import Button, { ButtonLink } from "@/components/ui/Button";
import Notice from "@/components/ui/Notice";
import type { ActionResult } from "@/lib/actionResult";
import { saveProject } from "@/lib/actions/projects";
import { roleLabels, statusLabels, workTypeLabels } from "@/lib/labels";
import { readProjectForm } from "@/lib/projectForm";
import type {
  Category,
  Project,
  ProjectInput,
  ProjectOptions,
} from "@/lib/types";
import CategoryField from "./CategoryField";
import CoverField from "./CoverField";
import { FormProvider } from "./FormContext";
import GalleryField from "./GalleryField";
import Section from "./Section";
import TechnologiesField from "./TechnologiesField";
import { SelectField, TextAreaField, TextField } from "./fields";

type ProjectFormProps = {
  /** Left out to add a new project. */
  project?: Project;
  categories: Category[];
  options: ProjectOptions;
};

type SaveState = ActionResult<Project> | null;

export default function ProjectForm({
  project,
  categories,
  options,
}: ProjectFormProps) {
  const formId = useId();
  const form = useRef<HTMLFormElement>(null);
  const [technologies, setTechnologies] = useState(project?.technologies ?? []);
  const [gallery, setGallery] = useState(project?.gallery ?? []);
  const [edited, setEdited] = useState(false);
  const [result, save, pending] = useActionState(
    (_previous: SaveState, input: ProjectInput): Promise<SaveState> =>
      saveProject(project?.id ?? null, input),
    null,
  );
  const errors = result?.ok === false ? result.fields : {};

  useEffect(() => {
    if (result?.ok !== false) return;
    form.current
      ?.querySelector<HTMLElement>('[aria-invalid="true"], [data-field-error]')
      ?.focus();
  }, [result]);

  return (
    <FormProvider value={{ formId, errors }}>
      <form
        ref={form}
        onChange={() => setEdited(true)}
        // Not `action`: React would empty the fields afterwards, also when the
        // project was refused.
        onSubmit={(event) => {
          event.preventDefault();
          const input = readProjectForm(event.currentTarget, {
            technologies,
            gallery,
          });
          // the stored Cloudinary name belongs to the old cover
          if (project && input.coverImageUrl !== (project.coverImageUrl ?? "")) {
            input.coverImageId = null;
          }
          setEdited(false);
          startTransition(() => save(input));
        }}
      >
        <datalist id={`${formId}-companies`}>
          {options.companies.map((name) => (
            <option key={name} value={name} />
          ))}
        </datalist>

        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
          <div className="grid min-w-0 gap-6">
            <Section title="Basics">
              <TextField
                name="title"
                label="Title"
                required
                maxLength={150}
                defaultValue={project?.title}
              />
              <TextField
                name="slug"
                label="Slug"
                required={Boolean(project)}
                maxLength={120}
                pattern="[A-Za-z0-9]+(-[A-Za-z0-9]+)*"
                title="Letters, numbers and single hyphens"
                placeholder={project ? undefined : "Made from the title"}
                hint="The project's address: /projects/slug"
                defaultValue={project?.slug}
              />
              <TextAreaField
                name="summary"
                label="Summary"
                required
                rows={3}
                maxLength={500}
                hint="Shown on the project card."
                defaultValue={project?.summary}
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField
                  name="client"
                  label="Client"
                  required
                  maxLength={150}
                  defaultValue={project?.client}
                />
                <TextField
                  name="company"
                  label="Company"
                  maxLength={100}
                  list={`${formId}-companies`}
                  autoComplete="off"
                  hint="Where you built it. Leave empty if none."
                  defaultValue={project?.company ?? ""}
                />
                <SelectField
                  name="role"
                  label="Your role"
                  options={roleLabels}
                  defaultValue={project?.role ?? "FULLSTACK_DEVELOPER"}
                />
                <SelectField
                  name="workType"
                  label="Work type"
                  options={workTypeLabels}
                  defaultValue={project?.workType ?? "REMOTE"}
                />
              </div>
              <TechnologiesField
                value={technologies}
                suggestions={options.technologies}
                onChange={(names) => {
                  setTechnologies(names);
                  setEdited(true);
                }}
              />
            </Section>

            <Section
              title="Case study"
              text="All optional. An empty part is left out of the project page."
            >
              <TextAreaField
                name="overview"
                label="Overview"
                rows={4}
                maxLength={10000}
                defaultValue={project?.overview ?? ""}
              />
              <TextAreaField
                name="challenge"
                label="Challenge"
                rows={4}
                maxLength={10000}
                defaultValue={project?.challenge ?? ""}
              />
              <TextAreaField
                name="solution"
                label="Solution"
                rows={4}
                maxLength={10000}
                defaultValue={project?.solution ?? ""}
              />
              <TextAreaField
                name="features"
                label="Features"
                rows={5}
                hint="One per line."
                defaultValue={project?.features.join("\n")}
              />
            </Section>

            <Section
              title="Gallery"
              text="Screenshots of single pages, shown as tabs on the project page."
            >
              <GalleryField
                value={gallery}
                onChange={(images) => {
                  setGallery(images);
                  setEdited(true);
                }}
              />
            </Section>
          </div>

          <div className="grid min-w-0 gap-6">
            <Section title="Publishing">
              <SelectField
                name="status"
                label="Status"
                options={statusLabels}
                hint="Only published projects are public."
                defaultValue={project?.status ?? "DRAFT"}
              />
              <CategoryField
                categories={categories}
                initial={project?.category.id}
              />
              <TextField
                name="sortOrder"
                label="Order"
                type="number"
                min={0}
                max={10000}
                step={1}
                required
                hint="Lower numbers come first."
                defaultValue={project?.sortOrder ?? 0}
              />
              <label className="flex items-center gap-3 text-[15px]">
                <input
                  type="checkbox"
                  name="isFeatured"
                  defaultChecked={project?.isFeatured}
                  className="size-5 accent-accent"
                />
                Featured on the home page
              </label>
            </Section>

            <Section title="Cover and links">
              <CoverField initial={project?.coverImageUrl ?? ""} />
              <TextField
                name="liveUrl"
                label="Live site"
                type="url"
                placeholder="https://…"
                defaultValue={project?.liveUrl ?? ""}
              />
              <TextField
                name="githubUrl"
                label="GitHub"
                type="url"
                placeholder="https://github.com/…"
                defaultValue={project?.githubUrl ?? ""}
              />
            </Section>
          </div>
        </div>

        <div className="sticky bottom-0 z-10 -mx-5 mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-border bg-background px-5 py-4 lg:-mx-10 lg:px-10">
          {result && !pending && !edited && (
            <div className="mr-auto min-w-0">
              {result.ok ? (
                <Notice tone="success">Saved.</Notice>
              ) : (
                <Notice tone="danger">{result.message}</Notice>
              )}
            </div>
          )}
          <ButtonLink variant="ghost" href="/projects">
            {project ? "Back to projects" : "Cancel"}
          </ButtonLink>
          <Button type="submit" disabled={pending}>
            {pending ? "Saving…" : project ? "Save changes" : "Add project"}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}
