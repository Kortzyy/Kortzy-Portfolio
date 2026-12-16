// src/components/sections/Skills.tsx
import type { CSSProperties } from "react";
import { skillGroups } from "@/data/portfolio";
import type { SkillGroup, SkillIconName, SkillItem } from "@/types";
import { Section } from "@/components/ui/Section";
import { SkillIcon } from "@/components/ui/SkillIcon";
import { BrandLogo } from "@/components/ui/BrandLogo";

/**
 * One card per skill group: an icon, the group's name and a short line, then its skills, each with the
 * tool's logo or a line icon. Every card is the same size: three per row on computers (the six groups
 * fill two rows), two on tablets, one on phones. A phone-width card lists its skills in two columns.
 */
const cardClass = "flex flex-col rounded-md border border-line bg-surface p-5 sm:p-6";
const listClass = "mt-5 grid gap-x-6 gap-y-3 border-t border-line pt-5 sm:grid-cols-2 md:grid-cols-1";
const tileClass = "grid size-9 shrink-0 place-items-center rounded border border-line bg-paper text-ink-2";

/** Cards in the same row appear one after another as they scroll into view. */
function revealDelay(index: number): CSSProperties {
  return { "--reveal-delay": `${(index % 3) * 70}ms` } as CSSProperties;
}

function CardHeader({ icon, title, children }: { icon: SkillIconName; title: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3.5">
      <span className="grid size-10 shrink-0 place-items-center rounded-md bg-accent-soft text-accent">
        <SkillIcon name={icon} size={20} />
      </span>
      <div className="min-w-0">
        <h3 className="text-base font-semibold leading-snug text-ink">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-ink-3">{children}</p>
      </div>
    </div>
  );
}

function SkillRow({ item }: { item: SkillItem }) {
  return (
    <li className="flex items-center gap-3">
      <span className={tileClass}>
        {/* Logos fill their whole square, line icons leave a margin: 18 and 20 px look the same size. */}
        {"logo" in item ? <BrandLogo name={item.logo} size={18} /> : <SkillIcon name={item.icon} size={20} />}
      </span>
      <span className="min-w-0 text-base leading-snug text-ink">{item.name}</span>
    </li>
  );
}

function SkillCard({ group, index }: { group: SkillGroup; index: number }) {
  return (
    <div className={cardClass} style={revealDelay(index)} data-reveal>
      <CardHeader icon={group.icon} title={group.title}>
        {group.description}
      </CardHeader>
      <ul aria-label={group.title} className={listClass}>
        {group.items.map((item) => (
          <SkillRow key={item.name} item={item} />
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  return (
    <Section
      id="skills"
      index="04"
      label="Skills"
      title="Technical skills"
      intro="Only what my CV and project work support, grouped by type."
      stacked
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {skillGroups.map((group, i) => (
          <SkillCard key={group.title} group={group} index={i} />
        ))}
      </div>
    </Section>
  );
}
