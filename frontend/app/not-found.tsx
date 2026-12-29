import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import Button from "@/components/ui/Button";
import Em from "@/components/ui/Em";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageHeader
      label="404"
      title={
        <>
          This page <Em>is not here.</Em>
        </>
      }
      text="The address may be wrong, or the page has been moved."
    >
      <div className="flex flex-wrap gap-3">
        <Button href="/">Back to home</Button>
        <Button href="/projects" variant="ghost">
          See case studies
        </Button>
      </div>
    </PageHeader>
  );
}
