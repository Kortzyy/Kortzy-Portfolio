// src/components/sections/About.tsx
import { aboutParagraphs, careerInterests, education, honors } from "@/data/portfolio";
import { Section } from "@/components/ui/Section";

export default function About() {
  return (
    <Section
      id="about"
      index="01"
      label="About"
      title="An IT student who learns by shipping real work."
      intro="Data analysis, quality assurance, and development, practiced on a capstone, a client system, and personal projects."
    >
      <div className="space-y-5 text-base leading-relaxed text-ink-2 sm:text-lg" data-reveal>
        {aboutParagraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-14" data-reveal>
        <h3 className="label">Career interests</h3>
        <ul className="mt-4 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-3">
          {careerInterests.map((interest, i) => (
            <li key={interest.role} className="bg-surface p-5">
              <p className="font-mono text-xs text-ink-4">{String.fromCharCode(65 + i)}</p>
              <p className="mt-2 text-base font-semibold text-ink">{interest.role}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-3">{interest.evidence}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-14 grid gap-12 md:grid-cols-2" data-reveal>
        <div>
          <h3 className="label">Education</h3>
          <ol className="mt-4 space-y-6 border-l border-line-strong pl-5">
            {education.map((item) => (
              <li key={item.period} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-1.5 h-2 w-2 rounded-full border border-ink bg-paper"
                />
                <p className="font-mono text-xs text-ink-3">{item.period}</p>
                <p className="mt-1 font-semibold leading-snug text-ink">{item.degree}</p>
                <p className="mt-0.5 text-sm text-ink-3">
                  {item.school} · {item.location}
                </p>
                {item.note ? <p className="mt-1 text-sm font-medium text-accent">{item.note}</p> : null}
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h3 className="label">Honors</h3>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {honors.map((honor) => (
              <li key={honor.title} className="flex items-baseline justify-between gap-4 py-3">
                <div>
                  <p className="font-medium leading-snug text-ink">{honor.title}</p>
                  <p className="mt-0.5 text-sm text-ink-3">{honor.issuer}</p>
                </div>
                <span className="font-mono text-xs text-ink-3">{honor.year}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink-3">
            Team awards from 2026 are listed under{" "}
            <a href="#certificates" className="link">
              Certificates
            </a>
            .
          </p>
        </div>
      </div>
    </Section>
  );
}
