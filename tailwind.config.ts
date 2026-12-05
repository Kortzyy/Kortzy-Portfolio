import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-cabinet)", "Georgia", "serif"],
        body: ["var(--font-satoshi)", "system-ui", "sans-serif"],
        mono: ["'Fira Code'", "'SF Mono'", "monospace"],
      },
      colors: {
        bg: {
          DEFAULT: "#080811",
          2: "#0d0d1a",
          3: "#12121f",
        },
        surface: {
          DEFAULT: "#171728",
          2: "#1e1e32",
        },
        border: {
          DEFAULT: "rgba(255,255,255,0.07)",
          2: "rgba(255,255,255,0.12)",
          3: "rgba(255,255,255,0.20)",
        },
        ink: {
          DEFAULT: "#eeeef8",
          2: "#8888b0",
          3: "#4a4a72",
        },
        violet: {
          DEFAULT: "#7c6aff",
          light: "#a09bff",
          dark: "#5a4ee8",
          glow: "rgba(124,106,255,0.25)",
        },
        teal: {
          DEFAULT: "#00d4aa",
          light: "#4fffdb",
          glow: "rgba(0,212,170,0.2)",
        },
        rose: {
          DEFAULT: "#ff6b9d",
          glow: "rgba(255,107,157,0.2)",
        },
        amber: {
          DEFAULT: "#f59e0b",
          glow: "rgba(245,158,11,0.2)",
        },
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float-1": "float 4s ease-in-out infinite",
        "float-2": "float 5s ease-in-out infinite 1.5s",
        "float-3": "float 4.5s ease-in-out infinite 0.8s",
        marquee: "marquee 28s linear infinite",
        "spin-slow": "spin 12s linear infinite",
        "border-glow": "borderGlow 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        borderGlow: {
          "0%, 100%": { borderColor: "rgba(124,106,255,0.2)" },
          "50%": { borderColor: "rgba(124,106,255,0.5)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "grid-pattern": "linear-gradient(rgba(124,106,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(124,106,255,0.04) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "60px 60px",
      },
    },
  },
  plugins: [],
};

export default config;
