// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alex Rivera — Data Analyst & Fullstack Developer",
  description:
    "15+ years turning raw data into decisions and ideas into products. Senior Data Analyst specializing in Python, SQL, Power BI, and fullstack web development.",
  keywords: [
    "Data Analyst", "Fullstack Developer", "Python", "SQL", "Power BI",
    "Tableau", "React", "Next.js", "Philippines", "Portfolio",
  ],
  authors: [{ name: "Alex Rivera" }],
  openGraph: {
    title: "Alex Rivera — Data Analyst & Fullstack Developer",
    description: "15+ years turning raw data into decisions and ideas into products.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@800,700,500,400&f[]=satoshi@700,500,400,300&display=swap"
          rel="stylesheet"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-bg text-ink antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
