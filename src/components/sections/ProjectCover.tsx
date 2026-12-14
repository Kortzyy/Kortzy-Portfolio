// src/components/sections/ProjectCover.tsx
import Image from "next/image";
import type { Project } from "@/types";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

interface ProjectCoverProps {
  project: Project;
  /** How wide the cover is shown, for the browser (see `sizes` on next/image). */
  sizes: string;
  /** Classes for the frame, e.g. its border or a different aspect ratio. */
  className?: string;
  /** Classes for the picture itself, e.g. the hover zoom on cards. */
  imageClassName?: string;
}

/**
 * Shows the project's real screenshot when `project.image` is set.
 * Otherwise draws a neutral placeholder cover. To use a screenshot, add the file to
 * /public/images/projects and set `image` on the project in src/data/portfolio.ts.
 * Covers load lazily: Projects is far below the fold, so the hero photo loads first.
 */
export function ProjectCover({ project, sizes, className, imageClassName }: ProjectCoverProps) {
  if (project.image) {
    return (
      <div className={cn("relative aspect-[16/10] overflow-hidden bg-paper-2", className)}>
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes={sizes}
          className={cn("object-cover object-top", imageClassName)}
        />
      </div>
    );
  }

  // Placeholder: decorative only, so screen readers skip it (the card title names the project).
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative grid aspect-[16/10] place-items-center overflow-hidden bg-paper-2",
        "bg-[linear-gradient(to_right,rgb(var(--line))_1px,transparent_1px),linear-gradient(to_bottom,rgb(var(--line))_1px,transparent_1px)] bg-[size:32px_32px]",
        className,
      )}
    >
      <span className="grid h-16 w-16 place-items-center rounded-md border border-line-strong bg-surface text-ink-2">
        <Icon name={project.icon} size={30} />
      </span>
    </div>
  );
}
