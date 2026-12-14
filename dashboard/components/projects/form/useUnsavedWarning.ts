"use client";

import { useEffect } from "react";

/**
 * Asks before the tab is closed or reloaded with unsaved changes. Links inside
 * the dashboard don't need it: the page left behind keeps what was typed.
 */
export function useUnsavedWarning(unsaved: boolean) {
  useEffect(() => {
    if (!unsaved) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [unsaved]);
}
