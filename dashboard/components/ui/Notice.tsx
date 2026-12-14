import type { ReactNode } from "react";

/** A message about what just happened, read out by screen readers. */
export default function Notice({
  tone,
  children,
}: {
  tone: "danger" | "success";
  children: ReactNode;
}) {
  const colors =
    tone === "danger"
      ? "border-danger/40 bg-danger/10 text-danger"
      : "border-accent/40 bg-accent/10 text-accent";
  return (
    <p
      role={tone === "danger" ? "alert" : "status"}
      className={`rounded-control border px-3 py-2 text-sm ${colors}`}
    >
      {children}
    </p>
  );
}
