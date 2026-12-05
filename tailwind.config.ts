import type { Config } from "tailwindcss";

/**
 * Design tokens — "technical dossier" direction.
 * Light Swiss-style palette: warm paper, near-black ink, one blue accent.
 * Contrast (WCAG): ink-3 on paper 7.4:1 · ink-4 on paper 4.6:1 · accent on white 6.7:1.
 */
const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      colors: {
        paper: {
          DEFAULT: "#FAFAF9",
          2: "#F4F4F2",
        },
        surface: "#FFFFFF",
        ink: {
          DEFAULT: "#0A0A0A",
          2: "#3F3F46",
          3: "#52525B",
          4: "#71717A",
        },
        line: {
          DEFAULT: "#E4E4E7",
          strong: "#D4D4D8",
        },
        accent: {
          DEFAULT: "#1D4ED8",
          hover: "#1E40AF",
          soft: "#EFF6FF",
          onDark: "#93C5FD",
        },
        ok: {
          DEFAULT: "#15803D",
          soft: "#F0FDF4",
        },
        warn: {
          DEFAULT: "#B45309",
          soft: "#FFFBEB",
        },
      },
      borderRadius: {
        DEFAULT: "4px",
        md: "6px",
      },
      maxWidth: {
        page: "72rem",
      },
      transitionDuration: {
        DEFAULT: "200ms",
      },
      keyframes: {
        "rise-in": {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "rise-in": "rise-in 600ms cubic-bezier(0.2, 0.7, 0.2, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
