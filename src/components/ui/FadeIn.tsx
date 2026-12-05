// src/components/ui/FadeIn.tsx
"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { cn } from "@/lib/utils";

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
  className?: string;
  once?: boolean;
}

export function FadeIn({
  children,
  delay = 0,
  direction = "up",
  className,
  once = true,
}: FadeInProps) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: once, rootMargin: "0px 0px -48px 0px" });

  const variants = {
    hidden: {
      opacity: 0,
      y: direction === "up" ? 28 : 0,
      x: direction === "left" ? -28 : direction === "right" ? 28 : 0,
    },
    visible: { opacity: 1, y: 0, x: 0 },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={variants}
      transition={{ duration: 0.65, delay, ease: [0.4, 0, 0.2, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ── Section Label ──────────────────────────────────────────────
interface SectionLabelProps { children: React.ReactNode; className?: string; }
export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <p className={cn("section-label", className)}>{children}</p>
  );
}

// ── Badge / Tag ────────────────────────────────────────────────
type BadgeVariant = "violet" | "teal" | "rose" | "amber" | "ghost";
interface BadgeProps { children: React.ReactNode; variant?: BadgeVariant; className?: string; }

const badgeStyles: Record<BadgeVariant, string> = {
  violet: "bg-violet/15 text-violet border-violet/25",
  teal:   "bg-teal/12 text-teal border-teal/25",
  rose:   "bg-rose/12 text-rose border-rose/25",
  amber:  "bg-amber/12 text-amber border-amber/25",
  ghost:  "bg-surface-2 text-ink-3 border-border",
};

export function Badge({ children, variant = "ghost", className }: BadgeProps) {
  return (
    <span className={cn(
      "inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold tracking-wide border",
      badgeStyles[variant], className
    )}>
      {children}
    </span>
  );
}

// ── Pill Button ────────────────────────────────────────────────
interface PillProps { children: React.ReactNode; href?: string; onClick?: () => void; className?: string; }
export function Pill({ children, href, className }: PillProps) {
  const base = cn(
    "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[12px] font-semibold",
    "bg-surface border border-border text-ink-2 transition-all duration-200",
    "hover:border-border-2 hover:text-ink",
    className
  );
  if (href) return <a href={href} className={base}>{children}</a>;
  return <span className={base}>{children}</span>;
}
