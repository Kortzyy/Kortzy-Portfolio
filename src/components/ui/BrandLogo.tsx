// src/components/ui/BrandLogo.tsx
// Technology logos for the Skills section, in one color (they follow the text color).
// The shapes live in public/images/skills/logos.svg, one <symbol> per logo, so the browser loads them
// once as a small cached file instead of repeating them in the page's HTML. Every name in BrandLogoName
// needs a matching <symbol id="…"> there; sources, licenses and trademarks are noted at the top of that file.
// Not in Simple Icons, so their skills use a line icon from SkillIcon.tsx instead:
// Microsoft Excel, Power BI, Visual Studio Code and ChatGPT. MySQL's logo includes its
// name in small letters, unreadable at this size, so MySQL uses a line icon too.
import type { BrandLogoName } from "@/types";

const SPRITE = "/images/skills/logos.svg";

/** Decorative: always sits next to the skill's name, so screen readers skip it. */
export function BrandLogo({ name, size = 16, className }: { name: BrandLogoName; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} fill="currentColor" aria-hidden="true" focusable="false" className={className}>
      <use href={`${SPRITE}#${name}`} />
    </svg>
  );
}
