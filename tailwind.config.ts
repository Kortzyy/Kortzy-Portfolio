import type { Config } from "tailwindcss";

/**
 * Design tokens — "technical dossier" direction, in a light and a dark theme.
 * Every color is a CSS variable (RGB channels) set in src/app/globals.css: `:root` holds the light
 * theme and `.dark` the dark one, so components use the same classes in both themes.
 * Contrast (WCAG), light: ink-3 on paper 7.4:1 · ink-4 on paper 4.6:1 · accent on white 6.7:1.
 * Contrast, dark: ink-3 on paper 7.6:1 · ink-4 on surface 5.4:1 · accent on surface 7.2:1.
 */
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  // The theme switch (and a small script in <head>) puts `dark` on <html>.
  darkMode: "class",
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
          DEFAULT: token("paper"),
          2: token("paper-2"),
        },
        surface: token("surface"),
        ink: {
          DEFAULT: token("ink"),
          2: token("ink-2"),
          3: token("ink-3"),
          4: token("ink-4"),
        },
        line: {
          DEFAULT: token("line"),
          strong: token("line-strong"),
        },
        accent: {
          // Text, links and icons. Buttons use `solid`, which keeps white text readable in both themes.
          DEFAULT: token("accent"),
          hover: token("accent-hover"),
          soft: token("accent-soft"),
          solid: token("accent-solid"),
          "solid-hover": token("accent-solid-hover"),
          onDark: "#93C5FD",
        },
        ok: {
          DEFAULT: token("ok"),
          soft: token("ok-soft"),
        },
        warn: {
          DEFAULT: token("warn"),
          soft: token("warn-soft"),
        },
        // The Contact section and footer: a dark band in both themes.
        night: {
          DEFAULT: token("night"),
          fg: "#FAFAF9",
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
