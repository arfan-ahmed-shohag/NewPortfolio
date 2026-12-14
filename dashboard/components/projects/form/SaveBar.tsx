import Button, { ButtonLink } from "@/components/ui/Button";
import Notice from "@/components/ui/Notice";

type SaveBarProps = {
  adding: boolean;
  pending: boolean;
  unsaved: boolean;
  saved: boolean;
  error?: string;
};

/** Stays at the bottom of the screen: where things stand, and the button. */
export default function SaveBar({
  adding,
  pending,
  unsaved,
  saved,
  error,
}: SaveBarProps) {
  const hint = adding
    ? "Fill in the form, then add the project."
    : unsaved
      ? "You have unsaved changes."
      : "No changes yet.";
  return (
    <div className="sticky bottom-4 z-10 flex flex-wrap items-center justify-end gap-3 rounded-box border border-border bg-surface p-3 shadow-2xl shadow-background">
      <div
        className={`mr-auto min-w-0 pl-1 ${error || saved ? "max-sm:w-full" : "max-sm:hidden"}`}
      >
        {error ? (
          <Notice tone="danger">{error}</Notice>
        ) : saved ? (
          <Notice tone="success">Saved.</Notice>
        ) : (
          <p className="text-sm text-muted">{hint}</p>
        )}
      </div>
      <ButtonLink variant="ghost" href="/projects" className="max-sm:flex-1">
        Cancel
      </ButtonLink>
      <Button type="submit" disabled={pending} className="max-sm:flex-1">
        {pending ? "Saving…" : adding ? "Add project" : "Save changes"}
      </Button>
    </div>
  );
}
