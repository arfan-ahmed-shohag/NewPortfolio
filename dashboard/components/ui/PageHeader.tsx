import Link from "next/link";
import type { ReactNode } from "react";
import { FaArrowLeft } from "react-icons/fa6";

type PageHeaderProps = {
  title: string;
  text?: string;
  /** Link above the title, to the list this page belongs to. */
  back?: { href: string; label: string };
  /** Buttons on the right. */
  children?: ReactNode;
};

export default function PageHeader({
  title,
  text,
  back,
  children,
}: PageHeaderProps) {
  return (
    <header className="mb-7">
      {back && (
        <Link
          href={back.href}
          className="mb-3 inline-flex items-center gap-2 rounded text-sm font-medium text-muted hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <FaArrowLeft aria-hidden className="size-3" />
          {back.label}
        </Link>
      )}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <h1 className="heading-page break-words">{title}</h1>
          {text && <p className="mt-1.5 max-w-2xl text-muted">{text}</p>}
        </div>
        {children}
      </div>
    </header>
  );
}
