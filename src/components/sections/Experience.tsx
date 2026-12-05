// src/components/sections/Experience.tsx
"use client";
import { FadeIn, SectionLabel, Badge } from "@/components/ui/FadeIn";
import { experiences, certifications, testimonials } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function Experience() {
  return (
    <section id="experience" className="py-32 bg-bg">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <FadeIn>
          <SectionLabel>Career</SectionLabel>
          <h2 className="font-display font-black text-4xl xl:text-5xl text-ink tracking-tight mb-16">Work Experience</h2>
        </FadeIn>

        <div className="relative">
          {/* Spine */}
          <div className="absolute left-[39px] top-3 bottom-3 w-px bg-gradient-to-b from-violet via-border-2 to-transparent hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <FadeIn key={exp.id} delay={i * 0.1}>
                <div className="flex gap-6 md:gap-10 items-start group">
                  {/* Node */}
                  <div className="hidden md:flex flex-col items-center flex-shrink-0">
                    <div className={cn(
                      "w-5 h-5 rounded-full border-2 transition-all duration-300 mt-1 z-10",
                      exp.current
                        ? "bg-violet border-violet shadow-lg shadow-violet/40"
                        : "bg-bg-3 border-border-2 group-hover:border-violet/50"
                    )} />
                  </div>

                  {/* Card */}
                  <div className={cn(
                    "flex-1 p-6 rounded-2xl border transition-all duration-300 group-hover:border-border-2 group-hover:translate-x-1",
                    exp.current ? "bg-surface border-violet/20 bg-violet/[0.03]" : "bg-surface border-border"
                  )}>
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <h3 className="font-display font-bold text-lg text-ink">{exp.role}</h3>
                        <div className="text-teal text-sm font-semibold mt-0.5">{exp.company}</div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {exp.current && (
                          <span className="px-2.5 py-0.5 bg-violet/15 border border-violet/25 rounded-full text-[10px] font-bold text-violet uppercase tracking-wider">
                            Current
                          </span>
                        )}
                        <span className="text-xs text-ink-3 font-mono">{exp.period}</span>
                      </div>
                    </div>

                    <p className="text-ink-2 text-sm leading-relaxed mb-4">{exp.description}</p>

                    <ul className="space-y-1.5 mb-4">
                      {exp.achievements.map((a) => (
                        <li key={a} className="flex items-start gap-2 text-sm text-ink-2">
                          <span className="text-teal mt-0.5 flex-shrink-0 text-xs">▸</span>
                          {a}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5">
                      {exp.stack.map((s) => <Badge key={s}>{s}</Badge>)}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Certifications() {
  return (
    <section className="py-20 bg-bg-2 border-t border-border">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <FadeIn>
          <SectionLabel>Credentials</SectionLabel>
          <h2 className="font-display font-black text-3xl text-ink tracking-tight mb-10">Certifications</h2>
        </FadeIn>
        <div className="flex flex-col gap-2">
          {certifications.map((cert, i) => (
            <FadeIn key={cert.title} delay={i * 0.07}>
              <div className="flex items-center gap-5 p-5 card-base hover:translate-x-1.5 hover:border-border-2 transition-all duration-200">
                <span className="text-2xl flex-shrink-0">{cert.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-ink truncate">{cert.title}</div>
                  <div className="text-xs text-ink-3 mt-0.5">{cert.issuer} · {cert.year}</div>
                </div>
                <div className="w-7 h-7 rounded-full bg-teal/10 border border-teal/20 flex items-center justify-center flex-shrink-0">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l2.5 2.5L10 3" stroke="#00d4aa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="py-24 bg-bg">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <FadeIn>
          <SectionLabel>Social Proof</SectionLabel>
          <h2 className="font-display font-black text-4xl xl:text-5xl text-ink tracking-tight mb-12">What clients say</h2>
        </FadeIn>
        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <FadeIn key={t.name} delay={i * 0.1}>
              <div className="card-base p-6 flex flex-col gap-5 hover:-translate-y-1 hover:border-border-2 transition-all duration-300">
                <div className="text-amber text-sm tracking-widest">★★★★★</div>
                <p className="text-ink-2 text-sm leading-relaxed italic flex-1">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet to-teal flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-ink">{t.name}</div>
                    <div className="text-xs text-ink-3 mt-0.5">{t.role} · {t.company}</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
