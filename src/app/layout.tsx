// src/app/layout.tsx
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Both fonts ship with the site (latin subset, variable weight; SIL Open Font License, see src/app/fonts).
// Bundling them means builds never depend on downloading fonts from Google.
const sans = localFont({
  src: "./fonts/ibm-plex-sans-latin.woff2",
  weight: "100 700",
  style: "normal",
  display: "swap",
  variable: "--font-sans",
});

const mono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  weight: "400 800",
  style: "normal",
  display: "swap",
  variable: "--font-mono",
  adjustFontFallback: false,
});

const title = "Kurt Russel B. Zarate — Data Analyst · QA · Junior Developer";
const description =
  "Portfolio of Kurt Russel B. Zarate, a 4th-year BSIT student at The National Teachers College, Manila. Data analysis, quality assurance, and software development, shown through a capstone, freelance client work, and personal projects.";

export const metadata: Metadata = {
  // On Vercel, Next.js fills in the production URL for share previews by itself. Elsewhere, set
  // NEXT_PUBLIC_SITE_URL to the site's address so share previews use absolute URLs.
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
  title,
  description,
  applicationName: "Kurt Russel B. Zarate — Portfolio",
  authors: [{ name: "Kurt Russel B. Zarate", url: "https://github.com/Kortzyy" }],
  keywords: [
    "Kurt Russel B. Zarate",
    "BSIT student",
    "Data Analyst",
    "Quality Assurance",
    "Junior Developer",
    "OJT",
    "Internship",
    "The National Teachers College",
    "Manila",
    "Portfolio",
  ],
  openGraph: {
    title,
    description,
    type: "profile",
    locale: "en_PH",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAF9" },
    { media: "(prefers-color-scheme: dark)", color: "#0C0C0E" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('theme');if(t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches))d.classList.add('dark')}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Runs before the page paints: marks that JavaScript is available (for the reveal-on-scroll effect)
            and applies the saved theme, or the device's light/dark setting, so the page never flashes. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-ink focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-paper"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
