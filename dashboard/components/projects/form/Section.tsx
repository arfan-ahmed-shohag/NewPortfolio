import type { ReactNode } from "react";

export default function Section({
  title,
  text,
  children,
}: {
  title: string;
  text?: string;
  children: ReactNode;
}) {
  return (
    <section className="panel p-5 md:p-6">
      <h2 className="text-lg font-semibold">{title}</h2>
      {text && <p className="mt-1 text-sm text-muted">{text}</p>}
      <div className="mt-5 grid gap-5">{children}</div>
    </section>
  );
}
