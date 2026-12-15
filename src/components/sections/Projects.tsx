// src/components/sections/Projects.tsx
import { Fragment } from "react";
import type { CSSProperties, DialogHTMLAttributes, ReactNode } from "react";
import { projects } from "@/data/portfolio";
import type { Project, ProjectLink } from "@/types";
import { Section, Tag, TagList } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { ProjectCover } from "@/components/sections/ProjectCover";
import { ProjectDetailsButton } from "@/components/sections/ProjectDetailsButton";
import { cn } from "@/lib/utils";

/** Technologies shown on a grid card. The write-up lists them all. */
const CARD_TAG_LIMIT = 5;

/** Featured projects get a wide card above the grid; the rest fill the grid, three to a row. */
const featuredProjects = projects.filter((project) => project.featured);
const gridProjects = projects.filter((project) => !project.featured);

/** Lets a click outside the dialog close it, in browsers that support it (the button's script covers the rest). */
const lightDismiss = { closedby: "any" } as unknown as DialogHTMLAttributes<HTMLDialogElement>;

/** Slow, small zoom on the card picture while the card is hovered. */
const coverZoom = "transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]";

const detailsId = (project: Project) => `project-${project.id}-details`;

function isTeamProject(project: Project) {
  return project.context.toLowerCase().includes("team");
}

/**
 * The project type, e.g. "Client project · Solo · Freelance". Each part stays whole and keeps its
 * dot, so a narrow card wraps after a dot instead of starting a line with one.
 */
function ContextLabel({ context, className }: { context: string; className?: string }) {
  const parts = context.split(" · ");
  return (
    <p className={cn("label", className)}>
      {parts.map((part, index) => (
        <Fragment key={part}>
          <span className="whitespace-nowrap">
            {part}
            {index < parts.length - 1 ? " ·" : ""}
          </span>
          {index < parts.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </p>
  );
}

/** A card shows two links at most: the site (live, else any other) and the first repository. */
function cardLinks(project: Project): ProjectLink[] {
  const site = project.links.find((link) => link.kind === "live") ?? project.links.find((link) => link.kind === "site");
  const repo = project.links.find((link) => link.kind === "repo");
  return [site, repo].filter((link): link is ProjectLink => Boolean(link));
}

/** An external link. `short` shows a repository as "GitHub". On cards it sits above the card-wide button. */
function ExternalLink({ link, short }: { link: ProjectLink; short?: boolean }) {
  const shortRepo = short && link.kind === "repo";
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className="relative z-10 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
    >
      {link.kind === "repo" ? <Icon name="github" size={16} /> : null}
      {shortRepo ? (
        <span>
          GitHub<span className="sr-only"> repository</span>
        </span>
      ) : (
        link.label
      )}
      <Icon name="arrow-up-right" size={15} />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** When and my role. The write-up adds every link, or the note on why there is none. */
function Facts({ project, withLinks, className }: { project: Project; withLinks?: boolean; className?: string }) {
  const facts: { term: string; detail: ReactNode }[] = [];
  facts.push({ term: "When", detail: project.period });
  facts.push({ term: "My role", detail: project.role });
  if (withLinks && project.links.length > 0) {
    facts.push({
      term: "Links",
      detail: (
        <ul className="-my-2.5">
          {project.links.map((link) => (
            <li key={link.href}>
              <ExternalLink link={link} />
            </li>
          ))}
        </ul>
      ),
    });
  } else if (withLinks && project.linkNote) {
    facts.push({
      term: "Links",
      detail: (
        <span className="flex items-start gap-2 font-normal text-ink-3">
          <Icon name="lock" size={15} className="mt-0.5 shrink-0" />
          {project.linkNote}
        </span>
      ),
    });
  }

  return (
    <dl className={cn("grid grid-cols-[4.75rem_minmax(0,1fr)] gap-x-3 gap-y-2.5", className)}>
      {facts.map((fact) => (
        <Fragment key={fact.term}>
          <dt className="label pt-0.5">{fact.term}</dt>
          <dd className="text-sm font-medium text-ink">{fact.detail}</dd>
        </Fragment>
      ))}
    </dl>
  );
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

/** The first few technologies, then how many more the write-up lists. */
function CardTags({ items, className }: { items: string[]; className?: string }) {
  const shown = items.slice(0, CARD_TAG_LIMIT);
  const more = items.length - shown.length;
  return (
    <ul aria-label="Technologies and tools" className={cn("flex flex-wrap gap-1.5", className)}>
      {shown.map((item) => (
        <li key={item}>
          <Tag>{item}</Tag>
        </li>
      ))}
      {more > 0 ? (
        <li>
          <Tag className="border-dashed text-ink-3">+{more} more</Tag>
        </li>
      ) : null}
    </ul>
  );
}

/**
 * Links and the "View details" button, at the bottom of every card. The links row has the same
 * height on every card, so the dividers and buttons of cards side by side line up.
 */
function CardActions({ project, className }: { project: Project; className?: string }) {
  const links = cardLinks(project);
  return (
    <div className={cn("border-t border-line pt-1", className)}>
      {links.length > 0 ? (
        <ul aria-label={`Links for ${project.name}`} className="flex min-h-[44px] flex-wrap items-center gap-x-5">
          {links.map((link) => (
            <li key={link.href}>
              <ExternalLink link={link} short />
            </li>
          ))}
        </ul>
      ) : (
        <p className="flex min-h-[44px] items-center gap-2 text-sm text-ink-3">
          <Icon name="lock" size={15} className="shrink-0" />
          No public links
        </p>
      )}
      <ProjectDetailsButton dialogId={detailsId(project)} projectName={project.name} className="mt-2 w-full" />
    </div>
  );
}

function DialogBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h4 className="label">{title}</h4>
      <div className="mt-3">{children}</div>
    </div>
  );
}

/**
 * The full write-up of a project, in a native modal <dialog>: it keeps keyboard focus inside,
 * closes with Escape or the close button (a `method="dialog"` form, so no script is needed),
 * and stays hidden until its card's "View details" button opens it.
 * Phones: picture and facts, then the write-up, then the technologies, in one scrolling column.
 * Large screens: the write-up on the left, picture, facts and technologies on the right.
 */
function ProjectDialog({ project }: { project: Project }) {
  const id = detailsId(project);
  const titleId = `${id}-title`;
  return (
    <dialog
      id={id}
      aria-labelledby={titleId}
      {...lightDismiss}
      className="max-h-[calc(100dvh-2rem)] w-[min(60rem,calc(100vw-2rem))] max-w-none overflow-hidden rounded-md border border-line bg-surface p-0 text-ink"
    >
      {/* The focus ring is drawn inside the scroll area, because the dialog's edge would hide one drawn outside. */}
      <div className="max-h-[calc(100dvh-2rem-2px)] overflow-y-auto overscroll-contain focus-visible:outline-offset-[-3px]">
        {/* Stays in the top corner while the write-up scrolls under it. First in order, so it gets focus. */}
        <div className="sticky top-0 z-10 flex h-0 justify-end">
          <form method="dialog" className="mr-3 mt-3 sm:mr-4 sm:mt-4">
            <button
              type="submit"
              data-dialog-close
              className="inline-flex size-11 items-center justify-center rounded border border-line-strong bg-surface text-ink transition-colors hover:border-ink"
            >
              <Icon name="close" size={18} />
              <span className="sr-only">Close</span>
            </button>
          </form>
        </div>

        <header className="border-b border-line px-5 pb-5 pr-[4.5rem] pt-5 sm:px-8 sm:pb-6 sm:pr-24 sm:pt-7">
          <ContextLabel context={project.context} />
          <h3 id={titleId} className="mt-2 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            {project.name}
          </h3>
          <p className="mt-1 text-sm font-medium text-ink-3 sm:text-base">{project.subtitle}</p>
        </header>

        <div className="grid gap-x-10 gap-y-8 px-5 py-6 sm:px-8 sm:py-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:grid-rows-[auto_1fr]">
          <div className="space-y-5 md:grid md:grid-cols-2 md:gap-6 md:space-y-0 lg:col-start-2 lg:row-start-1 lg:block lg:space-y-5">
            <ProjectCover
              project={project}
              sizes="(min-width: 1024px) 18rem, (min-width: 768px) 22rem, 100vw"
              className="rounded border border-line"
            />
            <Facts project={project} withLinks />
          </div>

          <div className="space-y-8 lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <p className="max-w-[68ch] text-[15px] leading-relaxed text-ink-2">{project.summary}</p>

            <DialogBlock title="My contribution">
              <BulletList items={project.contributions} />
            </DialogBlock>

            {project.problem ? (
              <DialogBlock title="Problem">
                <p className="max-w-[68ch] text-[15px] leading-relaxed text-ink-2">{project.problem}</p>
              </DialogBlock>
            ) : null}

            <DialogBlock title={isTeamProject(project) ? "What the system does (team work)" : "Key features"}>
              <BulletList items={project.features} />
            </DialogBlock>
          </div>

          <div className="lg:col-start-2 lg:row-start-2 lg:self-start">
            <DialogBlock title="Technologies and tools">
              <TagList items={project.stack} label="Technologies and tools" />
            </DialogBlock>
          </div>
        </div>
      </div>
    </dialog>
  );
}

/**
 * A wide card for a featured project. Phones: picture on top, like the other cards.
 * Large screens: picture on the left, text on the right. Without a picture, the text
 * takes two columns: the summary on the left, the facts and links on the right.
 */
function FeaturedProjectCard({ project }: { project: Project }) {
  const titleId = `project-${project.id}-title`;
  const intro = (
    <>
      <ContextLabel context={project.context} />
      <h3 id={titleId} className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]">
        {project.name}
      </h3>
      <p className="mt-1 text-base font-medium text-ink-3">{project.subtitle}</p>
      <p className="mt-4 text-[15px] leading-relaxed text-ink-2">{project.summary}</p>
    </>
  );
  return (
    <div>
      <article
        id={`project-${project.id}`}
        aria-labelledby={titleId}
        className={cn(
          "group relative grid scroll-mt-24 overflow-hidden rounded-md border border-line bg-surface transition-colors duration-200 hover:border-line-strong",
          project.image && "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]",
        )}
        data-reveal
      >
        {project.image ? (
          <>
            <ProjectCover
              project={project}
              sizes="(min-width: 1024px) 40rem, 100vw"
              className="border-b border-line md:aspect-[2/1] lg:aspect-auto lg:min-h-[24rem] lg:border-b-0 lg:border-r"
              imageClassName={coverZoom}
            />
            <div className="flex flex-col p-6 sm:p-8">
              <div className="flex-1">
                {intro}
                <Facts project={project} className="mt-5" />
                <TagList items={project.stack} label="Technologies and tools" className="mt-5" />
              </div>
              <CardActions project={project} className="mt-6" />
            </div>
          </>
        ) : (
          // No screenshot yet (the code is private): the text takes both columns instead of a big empty picture.
          <div className="grid gap-y-6 p-6 sm:p-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <div className="md:pr-8 lg:pr-10">{intro}</div>
            <div className="flex flex-col md:border-l md:border-line md:pl-8 lg:pl-10">
              <div className="flex-1">
                <Facts project={project} />
                <TagList items={project.stack} label="Technologies and tools" className="mt-5" />
              </div>
              <CardActions project={project} className="mt-6" />
            </div>
          </div>
        )}
      </article>
      <ProjectDialog project={project} />
    </div>
  );
}

/** A card in the three-column grid: picture, title, short summary, facts, technologies and links. */
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const titleId = `project-${project.id}-title`;
  return (
    <li className="flex">
      <article
        id={`project-${project.id}`}
        aria-labelledby={titleId}
        className="group relative flex w-full scroll-mt-24 flex-col overflow-hidden rounded-md border border-line bg-surface transition-colors duration-200 hover:border-line-strong"
        style={{ "--reveal-delay": `${(index % 3) * 50}ms` } as CSSProperties}
        data-reveal
      >
        <ProjectCover
          project={project}
          sizes="(min-width: 1024px) 22rem, (min-width: 768px) 50vw, 100vw"
          className="border-b border-line"
          imageClassName={coverZoom}
        />
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex-1">
            <ContextLabel context={project.context} />
            <h3 id={titleId} className="mt-2 text-xl font-semibold tracking-tight text-ink">
              {project.name}
            </h3>
            <p className="mt-1 text-sm font-medium text-ink-3">{project.subtitle}</p>
            {/* Three lines here; "View details" shows the whole summary. */}
            <p className="mt-4 line-clamp-3 text-[15px] leading-relaxed text-ink-2">{project.summary}</p>
            <Facts project={project} className="mt-5" />
            <CardTags items={project.stack} className="mt-5" />
          </div>
          <CardActions project={project} className="mt-6" />
        </div>
      </article>
      <ProjectDialog project={project} />
    </li>
  );
}

export default function Projects() {
  return (
    <Section
      id="projects"
      index="03"
      label="Projects"
      title="Projects"
      intro={
        <>
          Each project says whether it was a capstone, client, team, or personal project. Open one for the full
          write-up, including what my part was. Links appear only where a public repository or live site exists.
        </>
      }
      stacked
    >
      <div className="space-y-5 lg:space-y-6">
        {featuredProjects.map((project) => (
          <FeaturedProjectCard key={project.id} project={project} />
        ))}
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {gridProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </ul>
      </div>
    </Section>
  );
}
