/** "No projects", "1 project", "23 projects" */
export function projectCountText(count: number) {
  if (count === 0) return "No projects";
  return count === 1 ? "1 project" : `${count} projects`;
}
