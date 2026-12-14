import type { ProjectRole, ProjectStatus, WorkType } from "./types";

export const statusLabels: Record<ProjectStatus, string> = {
  DRAFT: "Draft",
  PUBLISHED: "Published",
  ARCHIVED: "Archived",
};

export const roleLabels: Record<ProjectRole, string> = {
  FULLSTACK_DEVELOPER: "Full Stack Developer",
  FRONTEND_DEVELOPER: "Frontend Developer",
  BACKEND_DEVELOPER: "Backend Developer",
  PROJECT_MANAGER: "Project Manager",
};

export const workTypeLabels: Record<WorkType, string> = {
  REMOTE: "Remote",
  ONSITE: "On-site",
  HYBRID: "Hybrid",
  FREELANCE: "Freelance",
};
