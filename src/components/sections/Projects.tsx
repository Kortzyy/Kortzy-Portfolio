// src/components/sections/Projects.tsx
"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn, SectionLabel, Badge } from "@/components/ui/FadeIn";
import { projects } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

const filters = [
  { label: "All", value: "all" },
  { label: "📊 Data", value: "data" },
  { label: "🤖 ML / AI", value: "ml" },
  { label: "💻 Web", value: "web" },
];

function ProjectCard({ project, featured }: { project: Project; featured?: boolean }) {
  const categoryBadge = { data: "violet", ml: "teal", web: "rose" } as const;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4 }}
      className={cn(
        "card-base group flex flex-col overflow-hidden",
        featured && "lg:col-span-2 lg:flex-row"
      )}
    >
      {/* Visual */}
      <div className={cn(
        "relative overflow-hidden bg-bg-3 flex items-center justify-center",
        featured ? "lg:w-1/2 min-h-[200px]" : "min-h-[160px]"
      )}>
        <div className="absolute inset-0 bg-gradient-to-br from-violet/8 via-transparent to-teal/8" />
        <div className="relative z-10 font-display font-black text-6xl text-gradient-mixed opacity-20 select-none tracking-tight">
          {project.id.slice(0, 2).toUpperCase()}
        </div>
        {project.featured && (
          <div className="absolute top-3 left-3 px-2.5 py-1 bg-violet/20 border border-violet/30 rounded-full text-[10px] font-bold text-violet uppercase tracking-wider">
            Featured
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-bg-3/60 to-transparent" />
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1 p-6 gap-3">
        <div className="flex flex-wrap gap-1.5">
          <Badge variant={categoryBadge[project.category]}>{project.category.toUpperCase()}</Badge>
          {project.tags.slice(0, 3).map((t) => <Badge key={t}>{t}</Badge>)}
        </div>

        <h3 className="font-display font-bold text-lg text-ink leading-snug group-hover:text-violet transition-colors duration-200">
          {project.title}
        </h3>

        <p className="text-ink-2 text-sm leading-relaxed flex-1">{project.description}</p>

        {/* Impact callout */}
        <div className="flex items-start gap-2.5 p-3 bg-bg-3 rounded-xl border border-border">
          <span className="text-teal mt-0.5 flex-shrink-0">↑</span>
          <p className="text-xs text-ink-2 leading-relaxed">{project.impact}</p>
        </div>

        {/* Links */}
        <div className="flex items-center gap-5 pt-1">
          {project.liveUrl && (
            <a href={project.liveUrl} className="flex items-center gap-1.5 text-xs font-bold text-violet hover:gap-3 transition-all duration-200">
              Live Demo
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M1.5 5.5h8M5.5 1.5l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
          )}
          {project.caseStudyUrl && (
            <a href={project.caseStudyUrl} className="flex items-center gap-1.5 text-xs font-bold text-teal hover:gap-3 transition-all duration-200">
              Case Study
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M1.5 5.5h8M5.5 1.5l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} className="text-xs text-ink-3 hover:text-ink-2 transition-colors duration-200 ml-auto">
              GitHub →
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-32 bg-bg-2">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <FadeIn>
          <SectionLabel>Portfolio</SectionLabel>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <h2 className="font-display font-black text-4xl xl:text-5xl text-ink tracking-tight">Selected Work</h2>
            <p className="text-ink-2 text-base max-w-xs">Data engineering, ML models, analytics platforms & web apps.</p>
          </div>
        </FadeIn>

        {/* Filter tabs */}
        <FadeIn delay={0.1}>
          <div className="flex gap-2 mb-10 overflow-x-auto pb-1">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-semibold border whitespace-nowrap transition-all duration-200",
                  filter === f.value
                    ? "bg-violet text-white border-violet"
                    : "bg-surface border-border text-ink-2 hover:border-border-2"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </FadeIn>

        <AnimatePresence mode="popLayout">
          <motion.div layout className="grid lg:grid-cols-2 gap-5">
            {filtered.map((project, i) => (
              <FadeIn key={project.id} delay={i * 0.07}>
                <ProjectCard project={project} featured={project.featured && i === 0} />
              </FadeIn>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
