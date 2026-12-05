// src/components/sections/Contact.tsx
"use client";
import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { FadeIn, SectionLabel } from "@/components/ui/FadeIn";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 1500);
  };

  return (
    <section id="contact" className="py-32 bg-bg">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-start">
          {/* Left */}
          <FadeIn>
            <SectionLabel>Get in Touch</SectionLabel>
            <h2 className="font-display font-black text-4xl xl:text-5xl text-ink tracking-tight leading-[1.1] mb-4">
              Let's build something{" "}
              <em className="italic font-normal" style={{ fontFamily: "Georgia, serif", color: "#8888b0" }}>great.</em>
            </h2>
            <p className="text-ink-2 text-base leading-relaxed mb-10">
              Whether you need a data strategy overhaul, a predictive model, an analytics platform, or a production-grade web app — I'd love to hear about your project.
            </p>

            <div className="flex flex-col gap-3">
              {[
                { ico: "✉", label: "Email", val: "hello@alexrivera.dev", href: "mailto:hello@alexrivera.dev" },
                { ico: "in", label: "LinkedIn", val: "linkedin.com/in/alexrivera", href: "https://linkedin.com/in/alexrivera" },
                { ico: "gh", label: "GitHub", val: "github.com/alexrivera", href: "https://github.com/alexrivera" },
                { ico: "kg", label: "Kaggle", val: "kaggle.com/alexrivera", href: "https://kaggle.com/alexrivera" },
              ].map((ch) => (
                <a key={ch.label} href={ch.href} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 card-base hover:border-violet/25 hover:translate-x-1 transition-all duration-200 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-violet/10 border border-violet/15 flex items-center justify-center text-violet text-xs font-bold flex-shrink-0">
                    {ch.ico}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] text-ink-3 uppercase tracking-widest">{ch.label}</div>
                    <div className="text-sm font-medium text-ink mt-0.5 truncate">{ch.val}</div>
                  </div>
                  <svg className="text-ink-3 group-hover:text-violet group-hover:translate-x-1 transition-all duration-200 flex-shrink-0" width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              ))}
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn delay={0.2}>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-8 bg-surface border border-border rounded-3xl">
              <div className="grid sm:grid-cols-2 gap-5">
                {[
                  { id: "name", label: "Name", type: "text", placeholder: "Jane Smith" },
                  { id: "email", label: "Email", type: "email", placeholder: "jane@example.com" },
                ].map((f) => (
                  <div key={f.id} className="flex flex-col gap-2">
                    <label htmlFor={f.id} className="text-[11px] font-semibold text-ink-3 uppercase tracking-widest">{f.label}</label>
                    <input
                      type={f.type} id={f.id} placeholder={f.placeholder} required
                      className="bg-bg-3 border border-border-2 rounded-xl px-4 py-3 text-ink text-sm placeholder:text-ink-3 focus:outline-none focus:border-violet/50 focus:shadow-[0_0_0_3px_rgba(124,106,255,0.1)] transition-all duration-200"
                    />
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-[11px] font-semibold text-ink-3 uppercase tracking-widest">Subject</label>
                <input
                  type="text" id="subject" placeholder="Project inquiry"
                  className="bg-bg-3 border border-border-2 rounded-xl px-4 py-3 text-ink text-sm placeholder:text-ink-3 focus:outline-none focus:border-violet/50 focus:shadow-[0_0_0_3px_rgba(124,106,255,0.1)] transition-all duration-200"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-[11px] font-semibold text-ink-3 uppercase tracking-widest">Message</label>
                <textarea
                  id="message" rows={5} required placeholder="Tell me about your project and the business problem you're trying to solve..."
                  className="bg-bg-3 border border-border-2 rounded-xl px-4 py-3 text-ink text-sm placeholder:text-ink-3 focus:outline-none focus:border-violet/50 focus:shadow-[0_0_0_3px_rgba(124,106,255,0.1)] transition-all duration-200 resize-none"
                />
              </div>

              {status === "sent" ? (
                <div className="flex items-center gap-3 p-4 bg-teal/8 border border-teal/20 rounded-xl">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" stroke="#00d4aa" strokeWidth="1.4"/><path d="M4.5 8l2.5 2.5 5-5" stroke="#00d4aa" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  <span className="text-sm font-semibold text-teal">Message sent! I'll be in touch within 24 hours.</span>
                </div>
              ) : (
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="flex items-center justify-center gap-2.5 py-3.5 bg-violet text-white font-semibold text-sm rounded-xl transition-all duration-200 hover:bg-violet-light hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet/30 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "sending" ? "Sending…" : "Send Message"}
                  {status === "idle" && (
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  )}
                </button>
              )}
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg py-8">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="font-display font-black text-xl text-ink tracking-tight">AR<span className="text-violet">.</span></span>
          <span className="text-xs text-ink-3">© 2025 Alex Rivera. All rights reserved.</span>
        </div>
        <div className="flex items-center gap-5">
          {[
            { label: "GitHub", href: "#" },
            { label: "LinkedIn", href: "#" },
            { label: "Kaggle", href: "#" },
            { label: "Twitter/X", href: "#" },
          ].map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
              className="text-xs text-ink-3 hover:text-ink transition-colors duration-200"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
