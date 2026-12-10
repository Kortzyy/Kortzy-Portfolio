// src/components/ui/SkillIcon.tsx
// Line icons for the Skills section, drawn on the same 24×24 grid and 1.75 stroke as Icon.tsx.
// They live in their own file because only Skills (a server component) uses them, so they stay
// out of the JavaScript that visitors download. Decorative: each one sits next to visible text.
import type { SkillIconName } from "@/types";
import { Icon, IconSvg } from "@/components/ui/Icon";

type Drawn = Exclude<SkillIconName, "chart" | "shield-check">;

const glyphs: Record<Drawn, JSX.Element> = {
  dashboard: (
    <>
      <rect x="3" y="3" width="7.5" height="9" rx="1" />
      <rect x="13.5" y="3" width="7.5" height="5" rx="1" />
      <rect x="13.5" y="11" width="7.5" height="10" rx="1" />
      <rect x="3" y="15" width="7.5" height="6" rx="1" />
    </>
  ),
  code: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16" />,
  devices: (
    <>
      <rect x="2" y="4" width="14" height="10" rx="1.5" />
      <path d="M6.5 18h5M9 14v4" />
      <rect x="17" y="8" width="5" height="11" rx="1" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
      <path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" />
    </>
  ),
  server: (
    <>
      <rect x="3" y="4" width="18" height="7" rx="1.5" />
      <rect x="3" y="13" width="18" height="7" rx="1.5" />
      <path d="M7 7.5h.01M7 16.5h.01M11 7.5h6M11 16.5h6" />
    </>
  ),
  terminal: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="1.5" />
      <path d="m7 9.5 3 2.5-3 2.5M12.5 15H17" />
    </>
  ),
  "book-open": (
    <>
      <path d="M12 6.5C10.5 5 8 4.5 3 4.5v14c5 0 7.5.5 9 2 1.5-1.5 4-2 9-2v-14c-5 0-7.5.5-9 2Z" />
      <path d="M12 6.5v14" />
    </>
  ),
  layers: <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3ZM3 12l9 4.5 9-4.5M3 16.5 12 21l9-4.5" />,
  filter: <path d="M3.5 4.5h17l-6.5 8v6l-4 2v-8l-6.5-8Z" />,
  "pie-chart": (
    <>
      <path d="M10.5 5a8 8 0 1 0 8 8h-8V5Z" />
      <path d="M13 2.5a8 8 0 0 1 8 8h-8v-8Z" />
    </>
  ),
  lightbulb: (
    <>
      <path d="M9 18h6M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3Z" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
    </>
  ),
  "bell-curve": <path d="M2.5 20h19M3.5 20c3.5 0 4-14 8.5-14s5 14 8.5 14" />,
  table: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="1.5" />
      <path d="M3 9.5h18M3 14.75h18M9.5 4v16" />
    </>
  ),
  package: <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3ZM4 7.5l8 4.5 8-4.5M12 12v9M8 5.25l8 4.5" />,
  "line-chart": <path d="M4 4v16h16M7.5 15l3.5-4 3 2.5 5.5-6.5" />,
  "clipboard-check": (
    <>
      <path d="M15 4.5h2.5A1.5 1.5 0 0 1 19 6v13.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5V6a1.5 1.5 0 0 1 1.5-1.5H9" />
      <rect x="9" y="3" width="6" height="3.5" rx="1" />
      <path d="m9 13.5 2 2 4-4" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.3c2.1.7 3.5 2.8 3.5 5.7" />
    </>
  ),
  flowchart: (
    <>
      <rect x="3" y="3" width="7" height="5" rx="1" />
      <rect x="14" y="10" width="7" height="5" rx="1" />
      <rect x="3" y="16" width="7" height="5" rx="1" />
      <path d="M6.5 8v8M10 5.5h5.5a2 2 0 0 1 2 2V10" />
    </>
  ),
  "file-code": (
    <>
      <path d="M14 3H7a1.5 1.5 0 0 0-1.5 1.5v15A1.5 1.5 0 0 0 7 21h10a1.5 1.5 0 0 0 1.5-1.5v-12L14 3Z" />
      <path d="M14 3v4.5h4.5M10 12l-2 2 2 2M14 12l2 2-2 2" />
    </>
  ),
  message: (
    <path d="M5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H10l-4 4v-4h-.5A1.5 1.5 0 0 1 4 14.5v-9A1.5 1.5 0 0 1 5.5 4Z" />
  ),
};

export function SkillIcon({ name, size = 18 }: { name: SkillIconName; size?: number }) {
  // Two of the skill icons are shared with the rest of the site.
  if (name === "chart" || name === "shield-check") return <Icon name={name} size={size} />;
  return <IconSvg size={size}>{glyphs[name]}</IconSvg>;
}
