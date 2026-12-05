// src/components/sections/Marquee.tsx
import { techStack } from "@/data/portfolio";

export default function MarqueeBelt() {
  const doubled = [...techStack, ...techStack];
  return (
    <div className="overflow-hidden border-t border-b border-border bg-bg-2 py-3.5">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((tech, i) => (
          <span key={i} className="flex items-center gap-4">
            <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-ink-3 px-5">{tech}</span>
            <span className="text-violet/30 text-xs">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
