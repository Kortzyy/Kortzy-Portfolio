// src/components/sections/Skills.tsx
"use client";
import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FadeIn, SectionLabel } from "@/components/ui/FadeIn";
import { skillCategories } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const accentStyles = {
  violet: { bar: "from-violet to-violet-light", tag: "hover:border-violet/40 hover:text-violet", pct: "text-violet" },
  teal:   { bar: "from-teal to-teal-light",     tag: "hover:border-teal/40 hover:text-teal",    pct: "text-teal"   },
  rose:   { bar: "from-rose to-rose/60",         tag: "hover:border-rose/40 hover:text-rose",    pct: "text-rose"   },
  amber:  { bar: "from-amber to-amber/60",       tag: "hover:border-amber/40 hover:text-amber",  pct: "text-amber"  },
};

function SkillBar({ name, level, accent, index }: { name: string; level: number; accent: keyof typeof accentStyles; index: number }) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setTimeout(() => setWidth(level), index * 80);
        obs.disconnect();
      }
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [level, index]);

  const styles = accentStyles[accent];
  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-sm text-ink-2">{name}</span>
        <span className={cn("text-xs font-bold font-display", styles.pct)}>{level}</span>
      </div>
      <div className="h-1 bg-bg-3 rounded-full overflow-hidden">
        <div
          className={cn("h-full rounded-full bg-gradient-to-r skill-bar-fill", styles.bar)}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [active, setActive] = useState(0);

  return (
    <section id="skills" className="py-32 bg-bg">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <FadeIn>
          <SectionLabel>Tech Stack</SectionLabel>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
            <h2 className="font-display font-black text-4xl xl:text-5xl text-ink tracking-tight leading-tight">
              Skills & Expertise
            </h2>
            <p className="text-ink-2 text-base max-w-sm">Three specialisations, one continuous workflow — data to insight to product.</p>
          </div>
        </FadeIn>

        {/* Tab switcher */}
        <FadeIn delay={0.1}>
          <div className="flex gap-2 mb-10 overflow-x-auto pb-2">
            {skillCategories.map((cat, i) => (
              <button
                key={cat.category}
                onClick={() => setActive(i)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap border transition-all duration-200",
                  active === i
                    ? "bg-violet text-white border-violet shadow-lg shadow-violet/25"
                    : "bg-surface border-border text-ink-2 hover:border-border-2 hover:text-ink"
                )}
              >
                <span>{cat.icon}</span>
                {cat.category}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Active panel */}
        <FadeIn delay={0.15} key={active}>
          <div className="grid lg:grid-cols-2 gap-12 p-8 bg-surface border border-border rounded-3xl">
            <div className="space-y-5">
              {skillCategories[active].skills.map((skill, i) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  accent={skillCategories[active].accent}
                  index={i}
                />
              ))}
            </div>
            <div className="flex flex-col justify-between gap-8">
              <div>
                <h3 className="font-display font-bold text-xl text-ink mb-3">{skillCategories[active].category}</h3>
                <p className="text-ink-2 text-sm leading-relaxed">
                  Additional tools and technologies I work with regularly in this domain:
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {skillCategories[active].extras.map((tag) => (
                    <span
                      key={tag}
                      className={cn(
                        "px-3 py-1.5 rounded-lg text-xs font-semibold bg-bg-3 border border-border text-ink-2 transition-all duration-200",
                        accentStyles[skillCategories[active].accent].tag
                      )}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              {/* Visual accent */}
              <div className="p-6 rounded-2xl border border-border bg-bg-3 text-center">
                <div className="font-display font-black text-5xl text-gradient-mixed mb-2">
                  {Math.round(skillCategories[active].skills.reduce((a, s) => a + s.level, 0) / skillCategories[active].skills.length)}%
                </div>
                <div className="text-xs text-ink-3 uppercase tracking-widest">Average Proficiency</div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
