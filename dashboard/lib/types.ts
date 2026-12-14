/** What the API sends and takes (see `backend/src/projects`). */
export type User = { id: string; email: string; name: string; role: string };

export type Category = {
  id: string;
  name: string;
  slug: string;
  sortOrder: number;
};

export type CategoryWithCount = Category & { projectCount: number };

export type Company = { id: string; name: string };

export type CompanyWithCount = Company & { projectCount: number };

export type ProjectStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";
export type ProjectRole =
  | "FRONTEND_DEVELOPER"
  | "BACKEND_DEVELOPER"
  | "FULLSTACK_DEVELOPER"
  | "PROJECT_MANAGER";
export type WorkType = "REMOTE" | "ONSITE" | "HYBRID" | "FREELANCE";

export type GalleryImage = { label: string; url: string };

/** The fields of the project form. Empty optional text is sent as "". */
export type ProjectInput = {
  title: string;
  /** Left out on a new project: the API makes it from the title. */
  slug?: string;
  categoryId: string;
  companyId: string | null;
  client: string;
  role: ProjectRole;
  workType: WorkType;
  summary: string;
  overview: string | null;
  challenge: string | null;
  solution: string | null;
  features: string[];
  technologies: string[];
  coverImageUrl: string | null;
  /** The image's name on Cloudinary, when it is there. */
  coverImageId?: string | null;
  liveUrl: string | null;
  githubUrl: string | null;
  gallery: GalleryImage[];
  isFeatured: boolean;
  sortOrder: number;
  status: ProjectStatus;
};

export type Project = Omit<
  ProjectInput,
  "categoryId" | "companyId" | "slug"
> & {
  id: string;
  slug: string;
  category: Pick<Category, "id" | "name" | "slug">;
  company: Company | null;
  createdAt: string;
  updatedAt: string;
};

export type ProjectPage = {
  items: Project[];
  total: number;
  page: number;
  pageSize: number;
};
