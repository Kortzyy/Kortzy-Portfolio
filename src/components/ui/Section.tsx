// src/components/ui/Section.tsx
import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  index: string;
  label: string;
  title: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  /** Put the header above the content instead of in the left column. */
  stacked?: boolean;
}

/**
 * Editorial section layout: a numbered label and heading in the left column,
 * content in the right column on large screens; stacked on small screens.
 */
export function Section({ id, index, label, title, intro, children, className, stacked }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("border-t border-line py-20 sm:py-24", className)}>
      <div className={cn("container-page", !stacked && "lg:grid lg:grid-cols-12 lg:gap-10")}>
        <header className={cn(stacked ? "mb-10 max-w-3xl" : "mb-10 lg:col-span-4 lg:mb-0")} data-reveal>
          <p className="label">
            <span className="text-accent">{index}</span>
            <span aria-hidden="true"> / </span>
            {label}
          </p>
          <h2 id={headingId} className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {title}
          </h2>
          {intro ? <div className="mt-4 max-w-md text-base leading-relaxed text-ink-3">{intro}</div> : null}
        </header>
        <div className={cn(!stacked && "lg:col-span-8")}>{children}</div>
      </div>
    </section>
  );
}

export function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded border border-line bg-surface px-2 py-0.5 font-mono text-[12px] leading-5 text-ink-2",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** A labelled list of tags, e.g. the technologies used in a project. */
export function TagList({ items, label, className }: { items: string[]; label: string; className?: string }) {
  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-1.5", className)}>
      {items.map((item) => (
        <li key={item}>
          <Tag>{item}</Tag>
        </li>
      ))}
    </ul>
  );
}
