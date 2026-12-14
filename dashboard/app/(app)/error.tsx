"use client";

import Button from "@/components/ui/Button";

/** Mostly the API being down: the sidebar stays, the page can be retried. */
export default function AppError({ retry }: { retry: () => void }) {
  return (
    <div className="panel flex flex-col items-start gap-4 p-6">
      <h1 className="text-xl font-semibold">This page couldn&apos;t load</h1>
      <p className="text-muted">
        The API may be down or restarting. Check that it is running, then try
        again.
      </p>
      <Button onClick={() => retry()}>Try again</Button>
    </div>
  );
}
