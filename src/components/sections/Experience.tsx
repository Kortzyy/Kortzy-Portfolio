// src/components/sections/Experience.tsx
import { experience, projects } from "@/data/portfolio";
import { Section, TagList } from "@/components/ui/Section";

export default function Experience() {
  return (
    <Section id="experience" title="Work experience" intro="Paid work for a real business, alongside my studies.">
      <ol className="space-y-10">
        {experience.map((job) => (
          <li key={`${job.organization}-${job.period}`} className="rounded-md border border-line bg-surface p-6 sm:p-8" data-reveal>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-ink">{job.role}</h3>
                <p className="mt-1 text-base text-ink-2">
                  {job.organization} <span className="text-ink-4">·</span> {job.location}
                </p>
              </div>
              <p className="text-sm text-ink-3 sm:shrink-0 sm:text-right">
                <span className="font-medium text-ink">{job.period}</span>
                <span aria-hidden="true" className="sm:hidden"> · </span>
                <span className="sm:block">
                  <span className="sr-only">, </span>
                  {job.employmentType}
                </span>
              </p>
            </div>

            <ul className="mt-6 space-y-3">
              {job.highlights.map((highlight) => (
                <li key={highlight.slice(0, 32)} className="flex gap-3 text-base leading-relaxed text-ink-2">
                  <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-ink-4" />
                  {highlight}
                </li>
              ))}
            </ul>

            <TagList items={job.stack} label="Technologies used" className="mt-6" />

            {job.projectId ? (
              <p className="mt-6 border-t border-line pt-4 text-sm text-ink-3">
                Read the full write-up under{" "}
                <a href={`#project-${job.projectId}`} className="link">
                  Projects → {projects.find((project) => project.id === job.projectId)?.name}
                </a>
                .
              </p>
            ) : null}
          </li>
        ))}
      </ol>
    </Section>
  );
}
