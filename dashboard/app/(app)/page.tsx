import type { Metadata } from "next";
import { Suspense } from "react";
import { FaPlus } from "react-icons/fa6";
import Overview, { OverviewSkeleton } from "@/components/home/Overview";
import { ButtonLink } from "@/components/ui/Button";
import { getUser } from "@/lib/api";

export const metadata: Metadata = { title: { absolute: "Dashboard" } };

async function FirstName() {
  const { name } = await getUser();
  return (
    <>
      , <span className="font-serif text-accent italic">{name.split(/\s+/)[0]}</span>
    </>
  );
}

export default function HomePage() {
  return (
    <>
      <header className="mb-10 flex flex-wrap items-end justify-between gap-5">
        <div>
          <h1 className="heading-page">
            Welcome back
            <Suspense fallback={null}>
              <FirstName />
            </Suspense>
          </h1>
          <p className="mt-2 max-w-xl text-muted">
            Add and update the projects of your portfolio here, no code needed.
          </p>
        </div>
        <ButtonLink href="/projects/new">
          <FaPlus aria-hidden className="size-3.5" />
          Add project
        </ButtonLink>
      </header>
      <h2 className="eyebrow mb-4">At a glance</h2>
      <Suspense fallback={<OverviewSkeleton />}>
        <Overview />
      </Suspense>
    </>
  );
}
