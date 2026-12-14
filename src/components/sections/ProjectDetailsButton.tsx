// src/components/sections/ProjectDetailsButton.tsx
"use client";
import { useRef } from "react";
import type { ButtonHTMLAttributes } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

interface ProjectDetailsButtonProps {
  /** id of the project's <dialog>, which Projects.tsx renders on the server next to the card. */
  dialogId: string;
  projectName: string;
  className?: string;
}

/**
 * The "View details" button on a project card. It opens the project's write-up in a modal dialog.
 *
 * Its `::after` covers the whole card (the card is `relative`), so a click anywhere on the card opens
 * the write-up, while the card's own links sit above it (`relative z-10`).
 * Browsers that support HTML invoker commands open the dialog even before this script has loaded.
 * The click handler covers the other browsers, starts keyboard focus on the dialog's close button,
 * closes the dialog on a click outside it, and puts focus back on this button when the dialog closes.
 */
export function ProjectDetailsButton({ dialogId, projectName, className }: ProjectDetailsButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  function openDialog() {
    const dialog = document.getElementById(dialogId);
    if (!(dialog instanceof HTMLDialogElement) || dialog.open) return;
    dialog.showModal();
    // Some browsers would otherwise focus the scrolling write-up; the close button is a clearer start.
    dialog.querySelector<HTMLButtonElement>("[data-dialog-close]")?.focus();

    // A click on the backdrop lands on the <dialog> itself; clicks on its content land on children.
    const closeOnBackdrop = (event: MouseEvent) => {
      if (event.target === dialog) dialog.close();
    };
    dialog.addEventListener("click", closeOnBackdrop);
    dialog.addEventListener(
      "close",
      () => {
        dialog.removeEventListener("click", closeOnBackdrop);
        buttonRef.current?.focus({ preventScroll: true });
      },
      { once: true },
    );
  }

  // Not yet in React's attribute types, so they are passed through as plain attributes.
  const invoker = { commandfor: dialogId, command: "show-modal" } as unknown as ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={openDialog}
      aria-haspopup="dialog"
      aria-controls={dialogId}
      {...invoker}
      className={cn(
        "btn justify-between border border-line-strong bg-surface px-4 text-ink hover:border-ink group-hover:border-ink",
        "after:absolute after:inset-0 after:content-['']",
        className,
      )}
    >
      <span>
        View details<span className="sr-only">: {projectName}</span>
      </span>
      <Icon
        name="arrow-right"
        size={16}
        className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
      />
    </button>
  );
}
