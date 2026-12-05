// src/components/sections/About.tsx
"use client";
import { FadeIn, SectionLabel } from "@/components/ui/FadeIn";

export default function About() {
  return (
    <section id="about" className="py-32 bg-bg-2">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-start">
          {/* Photo + Stats */}
          <FadeIn direction="right">
            <div className="relative">
              {/* Photo frame */}
              <div className="relative w-full max-w-sm aspect-[4/5] bg-surface rounded-3xl border border-border-2 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-radial from-violet/10 to-transparent" />
                {/* Replace this div with an <img> tag when you have your real photo */}
                <div className="relative z-10 flex flex-col items-center gap-4">
                  <span className="font-display font-black text-8xl text-gradient-mixed tracking-tight">AR</span>
                  <span className="text-xs text-ink-3 uppercase tracking-widest">Your Photo Here</span>
                </div>
                {/* Decorative rings */}
                <div className="absolute inset-[-12px] border border-violet/10 rounded-[28px] pointer-events-none" />
                <div className="absolute inset-[-24px] border border-violet/5 rounded-[36px] pointer-events-none" />
              </div>

              {/* Floating tags */}
              <div className="absolute -top-3 -right-6 flex items-center gap-2 px-3 py-2 bg-bg border border-border-2 rounded-xl text-xs font-semibold text-ink shadow-lg">
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><circle cx="6.5" cy="6.5" r="5" stroke="currentColor" strokeWidth="1.2"/><path d="M6.5 4v2.5l1.5 1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
                15+ Years
              </div>
              <div className="absolute -bottom-3 -left-6 flex items-center gap-2 px-3 py-2 bg-bg border border-teal/25 rounded-xl text-xs font-semibold text-teal shadow-lg">
                <span className="w-2 h-2 rounded-full bg-teal animate-pulse-slow" />
                Available
              </div>

              {/* Stats below photo */}
              <div className="grid grid-cols-3 gap-3 mt-8">
                {[
                  { n: "80+", l: "Projects" },
                  { n: "30+", l: "Clients" },
                  { n: "6", l: "Certs" },
                ].map((s) => (
                  <div key={s.l} className="card-base p-4 text-center hover:border-border-2 hover:-translate-y-0.5 transition-all duration-200">
                    <div className="font-display font-black text-xl text-ink tracking-tight">{s.n}</div>
                    <div className="text-[11px] text-ink-3 mt-1 uppercase tracking-wider">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Copy */}
          <FadeIn delay={0.15}>
            <SectionLabel>About Me</SectionLabel>
            <h2 className="font-display font-black text-4xl xl:text-5xl text-ink leading-[1.1] tracking-tight mb-6">
              Turning complex data into{" "}
              <em className="italic font-normal" style={{ fontFamily: "Georgia, serif", color: "#8888b0" }}>clear decisions.</em>
            </h2>
            <p className="text-ink-2 text-base leading-relaxed mb-4">
              With 15+ years spanning business intelligence, data engineering, and fullstack development, I bridge the gap between raw information and actionable insight — then build the tools that bring it to life.
            </p>
            <p className="text-ink-2 text-base leading-relaxed mb-10">
              I've partnered with startups, scale-ups, and Fortune 500 companies across fintech, retail, and healthcare. My approach is pragmatic: understand the problem first, craft the right solution second — whether that's a data warehouse, a predictive model, or a customer-facing application.
            </p>

            {/* Info pills */}
            <div className="flex flex-col gap-3 mb-10">
              {[
                { icon: "🎓", title: "B.S. Computer Science", sub: "University of the Philippines · 2008" },
                { icon: "📍", title: "Quezon City, Philippines", sub: "Open to remote & on-site" },
                { icon: "💼", title: "Senior Data Analyst @ TechCorp PH", sub: "2021 – Present" },
              ].map((p) => (
                <div key={p.title} className="flex items-center gap-4 p-4 card-base hover:translate-x-1 transition-all duration-200">
                  <span className="text-xl flex-shrink-0">{p.icon}</span>
                  <div>
                    <div className="text-sm font-semibold text-ink">{p.title}</div>
                    <div className="text-xs text-ink-3 mt-0.5">{p.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#"
              className="inline-flex items-center gap-2 px-5 py-3 border border-teal/35 text-teal text-sm font-semibold rounded-lg transition-all duration-200 hover:bg-teal/8 hover:-translate-y-0.5"
            >
              Download Résumé
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <path d="M6.5 2v7M3 6l3.5 3.5L10 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
