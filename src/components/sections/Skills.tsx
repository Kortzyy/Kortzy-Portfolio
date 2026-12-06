// src/components/sections/Skills.tsx
import { certificates, recentCourseworkIds, skillGroups } from "@/data/portfolio";
import { Section } from "@/components/ui/Section";

/**
 * A spec sheet: one row per skill group, with the group's name on the left and its skills in a small grid
 * on the right. Rows take only the height their skills need, so no group leaves an empty box.
 */
const rowClass =
  "grid gap-5 p-6 sm:p-8 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-8 lg:grid-cols-[16rem_minmax(0,1fr)]";
const itemsClass = "grid gap-x-6 gap-y-4 sm:grid-cols-2 xl:grid-cols-3";
const itemClass = "border-l-2 border-line-strong pl-3";

export default function Skills() {
  const coursework = recentCourseworkIds
    .map((id) => certificates.find((cert) => cert.id === id))
    .filter((cert): cert is NonNullable<typeof cert> => Boolean(cert));

  return (
    <Section
      id="skills"
      index="04"
      label="Skills"
      title="Technical skills"
      intro="Only what my CV and project work support, grouped by type. Where I used a skill in a project, the project is named under it."
      stacked
    >
      <div className="divide-y divide-line rounded-md border border-line bg-surface">
        {skillGroups.map((group) => (
          <div key={group.title} className={rowClass} data-reveal>
            <div>
              <h3 className="text-base font-semibold text-ink">{group.title}</h3>
              <p className="mt-1 text-sm text-ink-3">{group.description}</p>
            </div>
            <ul className={itemsClass}>
              {group.items.map((item) => (
                <li key={item.name} className={itemClass}>
                  <span className="block text-[15px] leading-snug text-ink">{item.name}</span>
                  {item.usedIn ? (
                    <span className="mt-1 block font-mono text-xs text-ink-3">Used in {item.usedIn}</span>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        ))}
        {coursework.length > 0 ? (
          <div className={`${rowClass} rounded-b-md bg-paper-2`} data-reveal>
            <div>
              <h3 className="text-base font-semibold text-ink">Recent coursework</h3>
              <p className="mt-1 text-sm text-ink-3">
                Online courses I completed recently, listed under{" "}
                <a href="#certificates" className="link">
                  Certificates
                </a>
                .
              </p>
            </div>
            <ul className={itemsClass}>
              {coursework.map((course) => (
                <li key={course.id} className={itemClass}>
                  <span className="block text-[15px] leading-snug text-ink">{course.title}</span>
                  <span className="mt-1 block font-mono text-xs text-ink-3">
                    {course.issuer} · {course.date.split(", ")[1] ?? course.date}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </Section>
  );
}
