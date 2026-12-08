// src/components/sections/Projects.tsx
import { projects } from "@/data/portfolio";
import type { Project, ProjectLink, ProjectStatus } from "@/types";
import { Section, TagList } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { ProjectCover } from "@/components/sections/ProjectCover";
import { cn } from "@/lib/utils";

const statusStyle: Record<ProjectStatus, string> = {
  Completed: "border-ok/30 bg-ok-soft text-ok",
  "In use · Maintained": "border-ok/30 bg-ok-soft text-ok",
  Ongoing: "border-warn/30 bg-warn-soft text-warn",
  "Academic project": "border-accent/30 bg-accent-soft text-accent",
};

function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className={cn("inline-flex items-center rounded border px-2 py-0.5 text-xs font-medium", statusStyle[status])}>
      {status}
    </span>
  );
}

function ProjectLinks({ links, note }: { links: ProjectLink[]; note?: string }) {
  if (links.length === 0) {
    return note ? (
      <p className="flex items-start gap-2 font-normal text-ink-3">
        <Icon name="lock" size={15} className="mt-0.5 shrink-0" />
        {note}
      </p>
    ) : null;
  }
  return (
    <ul className="-my-2">
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-accent hover:text-accent-hover"
          >
            {link.kind === "repo" ? <Icon name="github" size={16} /> : null}
            {link.label}
            <Icon name="arrow-up-right" size={15} />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function hasLinks(project: Project) {
  return project.links.length > 0 || Boolean(project.linkNote);
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item.slice(0, 40)} className="flex gap-3 text-[15px] leading-relaxed text-ink-2">
          <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-ink-4" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Type, date, role, status and links, as a short fact sheet beside the cover. */
function FactSheet({ project }: { project: Project }) {
  const facts: { term: string; detail: React.ReactNode }[] = [
    { term: "Type", detail: project.context },
    { term: "When", detail: project.period },
    { term: "My role", detail: project.role },
  ];
  if (project.status) facts.push({ term: "Status", detail: <StatusBadge status={project.status} /> });
  if (hasLinks(project)) {
    facts.push({ term: "Links", detail: <ProjectLinks links={project.links} note={project.linkNote} /> });
  }

  return (
    <dl className="divide-y divide-line">
      {facts.map((fact) => (
        <div
          key={fact.term}
          className="grid grid-cols-[6rem_minmax(0,1fr)] gap-3 px-6 py-3 sm:px-8 md:grid-cols-1 md:gap-1 md:px-5 lg:grid-cols-[5.5rem_minmax(0,1fr)] lg:gap-3"
        >
          <dt className="label pt-0.5">{fact.term}</dt>
          <dd className="text-sm font-medium text-ink">{fact.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

function detailsTitle(project: Project, isTeamProject: boolean) {
  const what = isTeamProject ? "what the system does" : "key features";
  return project.problem ? `Problem and ${what}` : what.charAt(0).toUpperCase() + what.slice(1);
}

/**
 * One layout for every project. Phones: title, cover, facts, then the write-up.
 * Tablets and up: cover and facts in a side panel on the left, title and write-up on the right.
 */
function ProjectCard({ project }: { project: Project }) {
  const isTeamProject = project.context.toLowerCase().includes("team");
  return (
    <article
      id={`project-${project.id}`}
      aria-labelledby={`project-${project.id}-title`}
      className="scroll-mt-24 overflow-hidden rounded-md border border-line bg-surface md:grid md:grid-cols-[16rem_minmax(0,1fr)] md:grid-rows-[auto_1fr] lg:grid-cols-[20rem_minmax(0,1fr)]"
      data-reveal
    >
      <header className="px-6 pt-6 sm:px-8 sm:pt-8 md:col-start-2 md:row-start-1">
        <h3 id={`project-${project.id}-title`} className="text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]">
          {project.name}
        </h3>
        <p className="mt-1 text-base font-medium text-ink-3">{project.subtitle}</p>
      </header>

      <div className="mt-6 border-y border-line bg-paper md:col-start-1 md:row-span-2 md:row-start-1 md:mt-0 md:border-y-0 md:border-r">
        {/* Covers load lazily: Projects is far below the fold, so the hero photo loads first. */}
        <ProjectCover project={project} className="border-b border-line" />
        <FactSheet project={project} />
      </div>

      <div className="flex flex-col gap-5 px-6 pb-6 pt-6 sm:px-8 sm:pb-8 md:col-start-2 md:row-start-2 md:pt-5">
        <p className="max-w-[68ch] text-[15px] leading-relaxed text-ink-2">{project.summary}</p>

        <div className="max-w-[68ch]">
          <h4 className="label">My contribution</h4>
          <div className="mt-3">
            <BulletList items={project.contributions} />
          </div>
        </div>

        <TagList items={project.stack} label="Technologies and tools" />

        <details className="group rounded border border-line bg-paper">
          <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-3 px-4 text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
            {detailsTitle(project, isTeamProject)}
            <Icon name="chevron-right" size={16} className="shrink-0 transition-transform duration-200 group-open:rotate-90" />
          </summary>
          <div className="space-y-5 border-t border-line px-4 py-5">
            {project.problem ? (
              <div>
                <h5 className="label">Problem</h5>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{project.problem}</p>
              </div>
            ) : null}
            <div>
              <h5 className="label">{isTeamProject ? "What the system does (team work)" : "Key features"}</h5>
              <div className="mt-2">
                <BulletList items={project.features} />
              </div>
            </div>
          </div>
        </details>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Section
      id="projects"
      index="03"
      label="Projects"
      title="Selected projects"
      intro={
        <>
          Each project says whether it was a capstone, client, team, or personal project, and what my part was.
          Links appear only where a public repository or live site exists.
        </>
      }
      stacked
    >
      <div className="space-y-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}
