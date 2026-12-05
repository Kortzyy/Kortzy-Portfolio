// src/components/sections/Skills.tsx
import { certificates, recentCourseworkIds, skillGroups } from "@/data/portfolio";
import { Section } from "@/components/ui/Section";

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
      intro="Only what my CV and project work support, grouped by type. Where I can point to the project a skill was used in, it’s noted next to it."
    >
      <div className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.title} className="bg-surface p-6" data-reveal>
            <h3 className="text-base font-semibold text-ink">{group.title}</h3>
            <p className="mt-1 text-sm text-ink-3">{group.description}</p>
            <ul className="mt-4 divide-y divide-line border-t border-line">
              {group.items.map((item) => (
                <li key={item.name} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 py-2.5">
                  <span className="text-[15px] text-ink">{item.name}</span>
                  {item.usedIn ? (
                    <span className="font-mono text-[11px] text-ink-3">
                      <span className="sr-only">Used in </span>
                      {item.usedIn}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        ))}
        {coursework.length > 0 ? (
          <div className="bg-paper-2 p-6" data-reveal>
            <h3 className="text-base font-semibold text-ink">Recent coursework</h3>
            <p className="mt-1 text-sm text-ink-3">
              Online courses I completed recently, listed under{" "}
              <a href="#certificates" className="link">
                Certificates
              </a>
              .
            </p>
            <ul className="mt-4 divide-y divide-line border-t border-line">
              {coursework.map((course) => (
                <li key={course.id} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 py-2.5">
                  <span className="text-[15px] text-ink">{course.title}</span>
                  <span className="font-mono text-[11px] text-ink-3">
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
