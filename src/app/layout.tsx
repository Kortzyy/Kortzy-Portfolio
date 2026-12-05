// src/app/layout.tsx
import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-mono",
});

const title = "Kurt Russel Zarate — Data Analyst · QA · Junior Developer";
const description =
  "Portfolio of Kurt Russel B. Zarate, a 4th-year BSIT student at The National Teachers College, Manila. Data analysis, quality assurance, and software development, shown through a capstone, freelance client work, and personal projects.";

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to the deployed address so share previews use absolute URLs.
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
  title,
  description,
  applicationName: "Kurt Russel Zarate — Portfolio",
  authors: [{ name: "Kurt Russel B. Zarate", url: "https://github.com/Kortzyy" }],
  keywords: [
    "Kurt Russel Zarate",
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
  themeColor: "#FAFAF9",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Lets CSS hide reveal-on-scroll content only when JavaScript is available. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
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
