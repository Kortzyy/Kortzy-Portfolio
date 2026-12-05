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
      <p className="inline-flex items-center gap-2 text-sm text-ink-3">
        <Icon name="lock" size={15} />
        {note}
      </p>
    ) : null;
  }
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2">
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover sm:min-h-0"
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

function Meta({ project }: { project: Project }) {
  return (
    <div className="space-y-2">
      <p className="label">{project.context}</p>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="font-mono text-xs text-ink-3">{project.period}</span>
        {project.status ? <StatusBadge status={project.status} /> : null}
      </div>
    </div>
  );
}

function FactSheet({ project }: { project: Project }) {
  const facts = [
    { term: "Type", detail: project.context },
    { term: "When", detail: project.period },
    { term: "My role", detail: project.role },
  ];
  return (
    <dl className="divide-y divide-line">
      {facts.map((fact) => (
        <div key={fact.term} className="grid grid-cols-[6.5rem_1fr] gap-3 px-6 py-3 sm:px-8 lg:px-6">
          <dt className="label pt-0.5">{fact.term}</dt>
          <dd className="text-sm font-medium text-ink">{fact.detail}</dd>
        </div>
      ))}
      {project.status ? (
        <div className="grid grid-cols-[6.5rem_1fr] gap-3 px-6 py-3 sm:px-8 lg:px-6">
          <dt className="label pt-0.5">Status</dt>
          <dd>
            <StatusBadge status={project.status} />
          </dd>
        </div>
      ) : null}
    </dl>
  );
}

function RoleLine({ role }: { role: string }) {
  return (
    <p className="text-sm text-ink-2">
      <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink-3">My role </span>
      <span className="font-semibold text-ink">{role}</span>
    </p>
  );
}

function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const isTeamSystem = project.context.toLowerCase().includes("team");
  return (
    <article
      id={`project-${project.id}`}
      aria-labelledby={`project-${project.id}-title`}
      className="scroll-mt-24 overflow-hidden rounded-md border border-line bg-surface"
      data-reveal
    >
      <div className="grid lg:grid-cols-12">
        <div className="border-b border-line md:grid md:grid-cols-2 lg:col-span-5 lg:block lg:border-b-0 lg:border-r">
          <ProjectCover
            project={project}
            priority={index === 0}
            className="border-b border-line md:border-b-0 md:border-r lg:border-b lg:border-r-0"
          />
          <FactSheet project={project} />
        </div>
        <div className="flex flex-col gap-5 p-6 sm:p-8 lg:col-span-7">
          <div>
            <h3 id={`project-${project.id}-title`} className="text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]">
              {project.name}
            </h3>
            <p className="mt-1 text-base font-medium text-ink-3">{project.subtitle}</p>
          </div>
          <p className="text-[15px] leading-relaxed text-ink-2">{project.summary}</p>

          <div>
            <h4 className="label">My contribution</h4>
            <div className="mt-3">
              <BulletList items={project.contributions} />
            </div>
          </div>

          <TagList items={project.stack} label="Technologies and tools" />

          <details className="group rounded border border-line bg-paper">
            <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-3 px-4 text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
              {isTeamSystem ? "Problem and what the system does" : "Problem and key features"}
              <Icon name="chevron-right" size={16} className="transition-transform duration-200 group-open:rotate-90" />
            </summary>
            <div className="space-y-5 border-t border-line px-4 py-5">
              {project.problem ? (
                <div>
                  <h5 className="label">Problem</h5>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{project.problem}</p>
                </div>
              ) : null}
              <div>
                <h5 className="label">{isTeamSystem ? "What the system does (team work)" : "Key features"}</h5>
                <div className="mt-2">
                  <BulletList items={project.features} />
                </div>
              </div>
            </div>
          </details>

          {hasLinks(project) ? (
            <div className="mt-auto border-t border-line pt-4">
              <ProjectLinks links={project.links} note={project.linkNote} />
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}

/** `wide`: the last card of an odd-numbered list spans both columns on tablets, so no half-empty row is left. */
function ProjectCard({ project, wide }: { project: Project; wide?: boolean }) {
  return (
    <article
      id={`project-${project.id}`}
      aria-labelledby={`project-${project.id}-title`}
      className={cn(
        "flex scroll-mt-24 flex-col overflow-hidden rounded-md border border-line bg-surface",
        wide && "md:col-span-2 md:flex-row xl:col-span-1 xl:flex-col",
      )}
      data-reveal
    >
      <ProjectCover
        project={project}
        className={cn(
          "border-b border-line",
          wide && "md:w-1/2 md:shrink-0 md:border-b-0 md:border-r xl:w-auto xl:border-b xl:border-r-0",
        )}
      />
      <div className="flex flex-1 flex-col gap-4 p-6">
        <Meta project={project} />
        <div>
          <h3 id={`project-${project.id}-title`} className="text-xl font-semibold tracking-tight text-ink">
            {project.name}
          </h3>
          <p className="mt-1 text-sm font-medium text-ink-3">{project.subtitle}</p>
        </div>
        <p className="text-[15px] leading-relaxed text-ink-2">{project.summary}</p>
        <RoleLine role={project.role} />
        <TagList items={project.stack} label="Technologies and tools" />

        <details className="group rounded border border-line bg-paper">
          <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-3 px-4 text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
            Details
            <Icon name="chevron-right" size={16} className="transition-transform duration-200 group-open:rotate-90" />
          </summary>
          <div className="space-y-5 border-t border-line px-4 py-5">
            {project.problem ? (
              <div>
                <h4 className="label">Problem</h4>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{project.problem}</p>
              </div>
            ) : null}
            <div>
              <h4 className="label">Key features</h4>
              <div className="mt-2">
                <BulletList items={project.features} />
              </div>
            </div>
            <div>
              <h4 className="label">My contribution</h4>
              <div className="mt-2">
                <BulletList items={project.contributions} />
              </div>
            </div>
          </div>
        </details>

        {hasLinks(project) ? (
          <div className="mt-auto border-t border-line pt-4">
            <ProjectLinks links={project.links} note={project.linkNote} />
          </div>
        ) : null}
      </div>
    </article>
  );
}

export default function Projects() {
  const featured = projects.filter((project) => project.featured);
  const others = projects.filter((project) => !project.featured);

  return (
    <Section
      id="projects"
      index="03"
      label="Projects"
      title="Selected projects"
      intro={
        <>
          Each card says whether the work was a capstone, client, team, or personal project, and what my part was.
          Links appear only where a public repository or live site exists.
        </>
      }
      stacked
    >
      <div className="space-y-8">
        {featured.map((project, i) => (
          <FeaturedProject key={project.id} project={project} index={i} />
        ))}
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {others.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            wide={others.length % 2 === 1 && i === others.length - 1}
          />
        ))}
      </div>
    </Section>
  );
}
