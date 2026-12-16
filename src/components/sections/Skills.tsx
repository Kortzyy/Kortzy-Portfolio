// src/components/sections/Skills.tsx
import type { CSSProperties } from "react";
import { skillGroups } from "@/data/portfolio";
import type { SkillGroup, SkillItem } from "@/types";
import { Section } from "@/components/ui/Section";
import { SkillIcon } from "@/components/ui/SkillIcon";
import { BrandLogo } from "@/components/ui/BrandLogo";

/**
 * One card per skill group: the group's name, then its skills, each with the tool's logo or a line icon.
 * Every card is the same size: three to a row on computers, two on tablets, one on phones (where a
 * card's skills sit in two columns while the card is wide enough).
 */

/** Cards in the same row appear one after another as they scroll into view. */
function revealDelay(index: number): CSSProperties {
  return { "--reveal-delay": `${(index % 3) * 70}ms` } as CSSProperties;
}

function SkillRow({ item }: { item: SkillItem }) {
  return (
    <li className="flex items-center gap-3">
      <span className="grid size-9 shrink-0 place-items-center rounded border border-line bg-paper text-ink-2">
        {/* Logos fill their whole square, line icons leave a margin: 18 and 20 px look the same size. */}
        {"logo" in item ? <BrandLogo name={item.logo} size={18} /> : <SkillIcon name={item.icon} size={20} />}
      </span>
      <span className="min-w-0 text-base leading-snug text-ink">{item.name}</span>
    </li>
  );
}

function SkillCard({ group, index }: { group: SkillGroup; index: number }) {
  return (
    <li className="rounded-md border border-line bg-surface p-5 sm:p-6" style={revealDelay(index)} data-reveal>
      <h3 className="text-lg font-semibold tracking-tight text-ink">{group.title}</h3>
      <ul aria-label={group.title} className="mt-4 grid gap-x-6 gap-y-3 border-t border-line pt-5 sm:grid-cols-2 md:grid-cols-1">
        {group.items.map((item) => (
          <SkillRow key={item.name} item={item} />
        ))}
      </ul>
    </li>
  );
}

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills" stacked>
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {skillGroups.map((group, i) => (
          <SkillCard key={group.title} group={group} index={i} />
        ))}
      </ul>
    </Section>
  );
}
