// src/types/index.ts

export interface NavLink {
  label: string;
  href: `#${string}`;
}

export interface Profile {
  fullName: string;
  preferredName: string;
  initials: string;
  headline: string;
  summary: string;
  focusRoles: string[];
  openTo: string;
  location: string;
  email: string;
  github: string;
  /** Leave undefined to hide the LinkedIn link everywhere. */
  linkedin?: string;
  cvPath: string;
  cvFileName: string;
  photo: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

export interface Education {
  period: string;
  degree: string;
  school: string;
  location: string;
  note?: string;
}

export interface Honor {
  title: string;
  issuer: string;
  year: string;
}

export interface CareerInterest {
  role: string;
  evidence: string;
}

export interface ExperienceItem {
  role: string;
  employmentType: string;
  organization: string;
  location: string;
  period: string;
  highlights: string[];
  stack: string[];
  /** Id of the matching entry in `projects`, to link to the full write-up. */
  projectId?: string;
}

export type ProjectStatus = "Completed" | "In use · Maintained" | "Ongoing" | "Academic project";

export type ProjectIcon = "map" | "receipt" | "chart" | "calculator" | "chip";

export interface ProjectLink {
  label: string;
  href: string;
  kind: "repo" | "live" | "site";
}

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  id: string;
  name: string;
  subtitle: string;
  /** e.g. "Capstone · Team M2STZ" or "Client project · Solo". */
  context: string;
  period: string;
  /** Omit when the status has not been confirmed. */
  status?: ProjectStatus;
  role: string;
  summary: string;
  problem?: string;
  /** What the product does (for team projects, the whole team's system). */
  features: string[];
  /** Your own part of the work. */
  contributions: string[];
  stack: string[];
  links: ProjectLink[];
  /** Short note shown when there are no public links, e.g. a private client repo. */
  linkNote?: string;
  /** Real screenshot. When missing, a neutral placeholder cover is drawn. */
  image?: ProjectImage;
  icon: ProjectIcon;
  featured?: boolean;
}

export interface SkillItem {
  name: string;
  /** Where this skill was used, when it can be verified. */
  usedIn?: string;
}

export interface SkillGroup {
  title: string;
  description: string;
  items: SkillItem[];
}

export type CertificateCategory = "course" | "training" | "award";

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  /** Platform the course was taken on, e.g. Coursera. */
  platform?: string;
  date: string;
  /** ISO date used for sorting (YYYY-MM-DD; day 01 when only the month or year is known). */
  sortDate: string;
  category: CertificateCategory;
  topics: string[];
  verifyUrl?: string;
  /** Base name of the images in /public/certificates (`<image>.webp` and `<image>-thumb.webp`). */
  image?: string;
  /** Pixel size of the full image, used to reserve space and avoid layout shift. */
  imageSize?: { width: number; height: number };
  note?: string;
}
