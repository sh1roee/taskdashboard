// =============================================================================
// /src/app/layout.tsx
// QE360 Intern Task Manager — Root Layout
// Craft aesthetic: Inter (sans/meta) + Lora (serif/editorial task titles).
// Server Component — no "use client" needed.
// =============================================================================

import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import "./globals.css";

// -----------------------------------------------------------------------------
// Font setup
// Inter  → UI chrome: labels, meta, pills, dates
// Lora   → Task titles — gives the editorial, paper-like serif weight
// -----------------------------------------------------------------------------

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

// -----------------------------------------------------------------------------
// SEO Metadata
// -----------------------------------------------------------------------------
export const metadata: Metadata = {
  title: "Mochi",
  description:
    "Mochi TaskBoard — track intern tasks, monitor progress, and never miss a deadline. A beautifully designed task manager for your team.",
  openGraph: {
    title: "Mochi — TaskBoard",
    description: "Monitor intern tasks with real-time filtering, priority badges, and progress tracking.",
    type: "website",
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps): JSX.Element {
  return (
    <html lang="en" className={`${inter.variable} ${lora.variable}`}>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
