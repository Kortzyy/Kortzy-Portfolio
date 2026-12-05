// src/types/index.ts

export interface Project {
  id: string;
  title: string;
  description: string;
  impact: string;
  tags: string[];
  category: "data" | "web" | "ml";
  liveUrl?: string;
  githubUrl?: string;
  caseStudyUrl?: string;
  featured?: boolean;
  tools: string[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  current?: boolean;
  description: string;
  achievements: string[];
  stack: string[];
}

export interface Skill {
  name: string;
  level: number; // 0–100
}

export interface SkillCategory {
  category: string;
  icon: string;
  accent: "violet" | "teal" | "rose" | "amber";
  skills: Skill[];
  extras: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  icon: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
}

export interface NavLink {
  label: string;
  href: string;
}
