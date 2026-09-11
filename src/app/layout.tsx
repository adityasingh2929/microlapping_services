import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import SmoothScroll from "@/components/SmoothScroll";
import Atmosphere from "@/components/Atmosphere";
import StoryScroll from "@/components/StoryScroll";
import "./globals.css";

export const metadata: Metadata = {
  title: "Amardeep — Precision Lapping & Polishing Machines",
  description:
    "Lapping and polishing machines built and specified to order — material, finish and tolerance confirmed before anything ships.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try { var theme = localStorage.getItem("amardeep-theme") === "light" ? "light" : "dark"; document.documentElement.dataset.theme = theme; document.documentElement.style.colorScheme = theme; } catch (e) {}`,
          }}
        />
      </head>
      <body className="bg-bg text-ink font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-amber focus:px-4 focus:py-2 focus:text-card-ink"
        >
          Skip to content
        </a>
        <SmoothScroll>{children}</SmoothScroll>
        {/* Drives the story scenes in sections 03-09. */}
        <StoryScroll />
        <Atmosphere />
      </body>
    </html>
  );
}
