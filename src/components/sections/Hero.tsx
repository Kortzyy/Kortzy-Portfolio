// src/components/sections/Hero.tsx
"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const CODE_LINES = [
  { text: "# Revenue impact analysis", type: "comment" },
  { text: "import pandas as pd", type: "code" },
  { text: "import plotly.express as px", type: "code" },
  { text: "", type: "empty" },
  { text: 'df = pd.read_sql("SELECT * FROM sales", conn)', type: "code" },
  { text: "summary = (", type: "code" },
  { text: '  df.groupby("region")', type: "indent" },
  { text: '    .agg(revenue=("amount","sum"))', type: "indent" },
  { text: '    .sort_values("revenue", ascending=False)', type: "indent" },
  { text: ")", type: "code" },
  { text: "", type: "empty" },
  { text: "# Insight: APAC revenue leak — ₱4.2M", type: "comment" },
  { text: "# Churn reduced by 18% ↓  ROAS 2.4× ↑", type: "comment" },
];

function TypewriterCode() {
  const [displayed, setDisplayed] = useState<string[]>([]);
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    if (lineIdx >= CODE_LINES.length) return;
    const line = CODE_LINES[lineIdx].text;
    if (charIdx <= line.length) {
      const t = setTimeout(() => {
        const current = [...displayed];
        current[lineIdx] = line.slice(0, charIdx);
        setDisplayed(current);
        setCharIdx(charIdx + 1);
      }, charIdx === 0 && CODE_LINES[lineIdx].type === "empty" ? 60 : 22);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setLineIdx(lineIdx + 1);
        setCharIdx(0);
      }, 70);
      return () => clearTimeout(t);
    }
  }, [lineIdx, charIdx, displayed]);

  const colorize = (text: string, type: string) => {
    if (type === "comment") return <span className="text-ink-3">{text}</span>;
    return text
      .replace(/(import|as|from|False|True|None)/g, "§kw§$1§end§")
      .replace(/("([^"]*)")/g, "§st§$1§end§")
      .replace(/(pd\.|px\.|df\.|summary)/g, "§fn§$1§end§")
      .split("§")
      .map((part, i) => {
        if (i % 2 === 0 && part !== "kw" && part !== "st" && part !== "fn" && part !== "end") {
          return <span key={i} className="text-ink-2">{part}</span>;
        }
        return null;
      });
  };

  return (
    <div className="space-y-0">
      {displayed.map((line, i) => {
        const meta = CODE_LINES[i];
        return (
          <div key={i} className="flex items-start">
            <span className="w-7 text-ink-3/40 text-right mr-4 select-none text-xs mt-0.5">{i + 1}</span>
            <span className={`font-mono text-xs leading-6 ${meta?.type === "comment" ? "text-ink-3 italic" : meta?.type === "indent" ? "text-teal" : "text-violet-light"}`}>
              {meta?.type === "comment" || !line ? line :
                line.split(/(".*?"|import|as|from|False|True|None)/).map((part, j) => {
                  if (/^".*"$/.test(part)) return <span key={j} className="text-teal">{part}</span>;
                  if (/^(import|as|from|False|True|None)$/.test(part)) return <span key={j} className="text-rose">{part}</span>;
                  return <span key={j}>{part}</span>;
                })
              }
              {i === lineIdx && <span className="animate-pulse text-violet ml-px">|</span>}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const start = performance.now();
        const dur = 1800;
        const tick = (now: number) => {
          const p = Math.min((now - start) / dur, 1);
          const ease = 1 - Math.pow(1 - p, 3);
          setCount(Math.round(ease * target));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } },
};

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-100" />
      <div className="absolute inset-0 bg-gradient-radial from-violet/8 via-transparent to-transparent" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-teal/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-violet/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 pt-20 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">
          {/* Left */}
          <motion.div variants={container} initial="hidden" animate="visible">
            <motion.div variants={item}>
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-teal/10 border border-teal/20 mb-8">
                <span className="w-2 h-2 rounded-full bg-teal animate-pulse-slow" />
                <span className="text-teal text-[12px] font-semibold tracking-wide">Available for new projects</span>
              </div>
            </motion.div>

            <motion.h1 variants={item} className="font-display font-black leading-[1.02] tracking-tight mb-6">
              <span className="block text-5xl xl:text-6xl 2xl:text-7xl text-ink">Alex Rivera</span>
              <span className="block text-4xl xl:text-5xl 2xl:text-6xl italic font-normal" style={{ fontFamily: "Georgia, serif", color: "#8888b0" }}>
                Data Analyst
              </span>
              <span className="block text-4xl xl:text-5xl 2xl:text-6xl text-ink">
                &amp; Fullstack{" "}
                <span className="text-outline" style={{ WebkitTextStroke: "1.5px rgba(124,106,255,0.5)" }}>Dev.</span>
              </span>
            </motion.h1>

            <motion.p variants={item} className="text-ink-2 text-lg leading-relaxed mb-10 max-w-lg">
              15+ years turning raw data into decisions and ideas into
              products that scale — at the intersection of analytics and engineering.
            </motion.p>

            <motion.div variants={item} className="flex flex-wrap gap-4 mb-14">
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-violet text-white font-semibold text-sm rounded-lg transition-all duration-200 hover:bg-violet-light hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet/30"
              >
                View My Work
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2.5 7h9M7 2.5l4.5 4.5L7 11.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-border-2 text-ink text-sm font-medium rounded-lg transition-all duration-200 hover:border-violet/40 hover:text-violet"
              >
                Get in Touch
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div variants={item} className="flex items-center gap-0 flex-wrap">
              {[
                { value: 15, suffix: "+", label: "Years Experience" },
                { value: 80, suffix: "+", label: "Projects Shipped" },
                { value: 30, suffix: "+", label: "Happy Clients" },
              ].map((stat, i) => (
                <div key={stat.label} className="flex items-center">
                  {i > 0 && <div className="w-px h-10 bg-border-2 mx-7" />}
                  <div>
                    <div className="text-2xl font-black font-display text-ink tracking-tight leading-none">
                      <Counter target={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-[11px] text-ink-3 mt-1 uppercase tracking-widest">{stat.label}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — Code card */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="relative hidden lg:block"
          >
            {/* Code window */}
            <div className="relative bg-bg-3 border border-border-2 rounded-2xl overflow-hidden shadow-2xl shadow-black/60">
              {/* Chrome bar */}
              <div className="flex items-center gap-2 px-4 py-3 bg-surface border-b border-border">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                <span className="ml-3 text-ink-3 text-xs font-mono">analysis.py</span>
                <span className="ml-auto text-ink-3 text-[10px] font-mono">Python 3.11</span>
              </div>
              <div className="p-5 min-h-[280px]">
                <TypewriterCode />
              </div>
              {/* Bottom glow */}
              <div className="absolute bottom-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-violet/50 to-transparent" />
            </div>

            {/* Floating chips */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-5 -left-12 flex items-center gap-3 px-4 py-3 bg-bg-3/95 border border-border-2 rounded-xl backdrop-blur-sm shadow-xl"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-teal shadow-lg shadow-teal/50 animate-pulse-slow" />
              <div>
                <div className="text-[12px] font-semibold text-ink">ETL Pipeline</div>
                <div className="text-[11px] text-ink-3">Running · 2.1M rows/day</div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              className="absolute -top-4 -right-8 flex items-center gap-3 px-4 py-3 bg-bg-3/95 border border-border-2 rounded-xl backdrop-blur-sm shadow-xl"
            >
              <span className="text-lg">⚡</span>
              <div>
                <div className="text-[12px] font-semibold text-ink">Dashboard Live</div>
                <div className="text-[11px] text-ink-3">React · Production</div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className="absolute top-1/2 -right-12 flex items-center gap-3 px-4 py-3 bg-bg-3/95 border border-border-2 rounded-xl backdrop-blur-sm shadow-xl"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-amber shadow-lg shadow-amber/50 animate-pulse-slow" />
              <div>
                <div className="text-[12px] font-semibold text-ink">+34% Revenue QoQ</div>
                <div className="text-[11px] text-ink-3">Latest Insight</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-8 flex items-center gap-3 z-10">
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-teal animate-pulse-slow" />
        <span className="text-[10px] text-ink-3 uppercase tracking-[0.2em] writing-mode-vertical">scroll</span>
      </div>
    </section>
  );
}
