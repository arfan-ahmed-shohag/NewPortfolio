"use client";

import {
  startTransition,
  useActionState,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";
import Switch from "@/components/ui/Switch";
import type { ActionResult } from "@/lib/actionResult";
import { createCategory } from "@/lib/actions/categories";
import { createCompany } from "@/lib/actions/companies";
import { saveProject } from "@/lib/actions/projects";
import { roleLabels, statusLabels, workTypeLabels } from "@/lib/labels";
import { readProjectForm } from "@/lib/projectForm";
import { slugify } from "@/lib/slugify";
import type {
  Category,
  Company,
  Project,
  ProjectInput,
} from "@/lib/types";
import CoverField from "./CoverField";
import { FormProvider } from "./FormContext";
import GalleryField from "./GalleryField";
import PickField from "./PickField";
import SaveBar from "./SaveBar";
import Section from "./Section";
import SectionTabs from "./SectionTabs";
import TechnologiesField from "./TechnologiesField";
import { SelectField, TextAreaField, TextField } from "./fields";
import { type SectionKey, sections } from "./sections";
import { useUnsavedWarning } from "./useUnsavedWarning";

type ProjectFormProps = {
  /** Left out to add a new project. */
  project?: Project;
  categories: Category[];
  companies: Company[];
  /** Names used before, suggested while typing. */
  knownTechnologies: string[];
};

type SaveState = ActionResult<Project> | null;

export default function ProjectForm({
  project,
  categories,
  companies,
  knownTechnologies,
}: ProjectFormProps) {
  const formId = useId();
  const form = useRef<HTMLFormElement>(null);
  const [technologies, setTechnologies] = useState(project?.technologies ?? []);
  const [gallery, setGallery] = useState(project?.gallery ?? []);
  const [slug, setSlug] = useState(project?.slug ?? "");
  // A new project's slug follows its title until it is typed by hand. A saved
  // one stays: changing it would break links to the project.
  const [slugFollows, setSlugFollows] = useState(!project);
  const [edited, setEdited] = useState(false);
  const [tab, setTab] = useState<SectionKey>(sections[0].key);
  const [result, save, pending] = useActionState(
    async (_previous: SaveState, input: ProjectInput): Promise<SaveState> => {
      const answer = await saveProject(project?.id ?? null, input);
      if (!answer.ok) {
        const wrong = sections.find(({ fields }) =>
          fields.some((field) => answer.fields[field]),
        );
        if (wrong) setTab(wrong.key);
      }
      return answer;
    },
    null,
  );
  const refused = result?.ok === false ? result : null;
  const unsaved = edited || pending || refused !== null;
  useUnsavedWarning(unsaved);

  useEffect(() => {
    if (result?.ok !== false) return;
    form.current
      ?.querySelector<HTMLElement>('[aria-invalid="true"], [data-field-error]')
      ?.focus();
  }, [result]);

  const openTab = (key: SectionKey) => {
    setTab(key);
    // a tab starts at its top, however far down the last one was read
    const top = form.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) form.current?.scrollIntoView();
  };

  const submit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    // The browser can't point at a field in a hidden tab, so the form is
    // `noValidate` and its first wrong field is brought into view here.
    const wrong = event.currentTarget.querySelector<HTMLInputElement>(
      "input:invalid, select:invalid, textarea:invalid",
    );
    if (wrong) {
      const section = wrong.closest<HTMLElement>("[data-section]");
      flushSync(() => setTab(section?.dataset.section as SectionKey));
      wrong.reportValidity();
      return;
    }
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
  };

  return (
    <FormProvider value={{ formId, errors: refused?.fields ?? {} }}>
      {/* Not `action`: React would empty the fields afterwards, also when the
          project was refused. */}
      <form
        ref={form}
        noValidate
        onChange={() => setEdited(true)}
        onSubmit={submit}
        className="scroll-mt-6"
      >
        <div className="grid items-start gap-6 xl:grid-cols-[210px_minmax(0,1fr)]">
          <SectionTabs
            current={tab}
            onSelect={openTab}
            errors={refused?.fields ?? {}}
          />

          <div className="grid min-w-0 gap-6">
            <Section
              section="basics"
              current={tab}
              text="What visitors see first, on the project card."
            >
              <TextField
                name="title"
                label="Title"
                required
                maxLength={150}
                defaultValue={project?.title}
                onChange={({ target }) => {
                  if (slugFollows) setSlug(slugify(target.value));
                }}
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <PickField
                  name="categoryId"
                  label="Category"
                  required
                  items={categories}
                  initial={project?.category.id}
                  emptyText="Choose a category"
                  newLabel="New category"
                  newMaxLength={60}
                  create={createCategory}
                />
                <TextField
                  name="slug"
                  label="Slug"
                  required={Boolean(project)}
                  maxLength={120}
                  pattern="[A-Za-z0-9]+(-[A-Za-z0-9]+)*"
                  title="Letters, numbers and single hyphens"
                  placeholder={project ? undefined : "Made from the title"}
                  hint={
                    project
                      ? "The end of its address. Changing it breaks old links."
                      : "Filled in from the title. You can change it."
                  }
                  value={slug}
                  onChange={({ target }) => {
                    setSlug(target.value);
                    setSlugFollows(!project && target.value === "");
                  }}
                />
              </div>
              <TextAreaField
                name="summary"
                label="Summary"
                required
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
                <PickField
                  name="companyId"
                  label="Company"
                  items={companies}
                  initial={project?.company?.id}
                  emptyText="None"
                  newLabel="New company"
                  newMaxLength={100}
                  create={createCompany}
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
                suggestions={knownTechnologies}
                onChange={(names) => {
                  setTechnologies(names);
                  setEdited(true);
                }}
              />
            </Section>

            <Section
              section="links"
              current={tab}
              text="The screenshot on the card, and where the work lives."
            >
              <CoverField initial={project?.coverImageUrl ?? ""} />
              <div className="grid gap-5 sm:grid-cols-2">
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
              </div>
            </Section>

            <Section
              section="story"
              current={tab}
              text="All optional. An empty part is left out of the project page."
            >
              <TextAreaField
                name="overview"
                label="Overview"
                maxLength={10000}
                defaultValue={project?.overview ?? ""}
              />
              <TextAreaField
                name="challenge"
                label="Challenge"
                maxLength={10000}
                defaultValue={project?.challenge ?? ""}
              />
              <TextAreaField
                name="solution"
                label="Solution"
                maxLength={10000}
                defaultValue={project?.solution ?? ""}
              />
              <TextAreaField
                name="features"
                label="Features"
                hint="One per line."
                defaultValue={project?.features.join("\n")}
              />
            </Section>

            <Section
              section="gallery"
              current={tab}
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

            <Section
              section="publishing"
              current={tab}
              text="Who sees the project, and where it stands."
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <SelectField
                  name="status"
                  label="Status"
                  options={statusLabels}
                  hint="Only published projects are public."
                  defaultValue={project?.status ?? "DRAFT"}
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
              </div>
              <Switch
                name="isFeatured"
                label="Featured"
                hint="Show it on the home page."
                defaultChecked={project?.isFeatured}
              />
            </Section>

            <SaveBar
              adding={!project}
              pending={pending}
              unsaved={unsaved}
              saved={result?.ok === true && !unsaved}
              error={edited || pending ? undefined : refused?.message}
            />
          </div>
        </div>
      </form>
    </FormProvider>
  );
}
