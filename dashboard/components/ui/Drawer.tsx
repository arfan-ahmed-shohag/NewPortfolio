"use client";

import { type ReactNode, useId, useLayoutEffect, useRef } from "react";
import { FaXmark } from "react-icons/fa6";
import Button from "./Button";

type DrawerProps = {
  title: string;
  text: string;
  /** What the button that opens it shows. */
  trigger: ReactNode;
  children: ReactNode;
};

/** Button with a panel that slides in from the right, over the page. */
export default function Drawer({ title, text, trigger, children }: DrawerProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const close = () => dialog.current?.close();

  // A page left behind is kept hidden: don't come back to an open drawer.
  useLayoutEffect(() => {
    const element = dialog.current;
    return () => element?.close();
  }, []);

  return (
    <>
      <Button variant="ghost" onClick={() => dialog.current?.showModal()}>
        {trigger}
      </Button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onClick={({ target }) => {
          const onBackdrop = target === dialog.current;
          const onLink = target instanceof Element && target.closest("a");
          if (onBackdrop || onLink) close();
        }}
        className="drawer m-0 ml-auto h-dvh max-h-none w-full max-w-md border-l border-border bg-surface text-foreground backdrop:bg-background/70"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-5 sm:px-6">
            <div>
              <h2 id={titleId} className="text-xl font-semibold">
                {title}
              </h2>
              <p className="mt-1 text-[15px] text-muted">{text}</p>
            </div>
            <Button variant="ghost" icon aria-label="Close" onClick={close}>
              <FaXmark aria-hidden className="size-4" />
            </Button>
          </div>
          <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-6">
            {children}
          </div>
        </div>
      </dialog>
    </>
  );
}
