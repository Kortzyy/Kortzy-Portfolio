// src/components/sections/ProjectCover.tsx
import Image from "next/image";
import type { Project } from "@/types";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

/**
 * Shows the project's real screenshot when `project.image` is set.
 * Otherwise draws a neutral placeholder cover. To use a screenshot, add the file to
 * /public/images/projects and set `image` on the project in src/data/portfolio.ts.
 */
export function ProjectCover({ project, priority, className }: { project: Project; priority?: boolean; className?: string }) {
  if (project.image) {
    return (
      <div className={cn("relative aspect-[16/10] overflow-hidden bg-paper-2", className)}>
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 320px, (min-width: 768px) 256px, 100vw"
          className="object-cover object-top"
        />
      </div>
    );
  }

  // Placeholder: decorative only, so screen readers skip it (the card title names the project).
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative grid aspect-[2/1] place-items-center overflow-hidden bg-paper-2 md:aspect-[16/10]",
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
