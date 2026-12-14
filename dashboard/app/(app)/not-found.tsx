import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="panel flex flex-col items-start gap-4 p-6">
      <h1 className="text-xl font-semibold">Nothing here</h1>
      <p className="text-muted">
        This project doesn&apos;t exist, or it was deleted.
      </p>
      <ButtonLink href="/projects">All projects</ButtonLink>
    </div>
  );
}
