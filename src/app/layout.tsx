import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import SmoothScroll from "@/components/SmoothScroll";
import Atmosphere from "@/components/Atmosphere";
import StoryScroll from "@/components/StoryScroll";
import "./globals.css";
import { ContactProvider, FloatingWhatsApp } from "@/components/ContactCTA";
import { defaultContact } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Amardeep — Precision Lapping & Polishing Machines",
  description:
    "Lapping and polishing machines built and specified to order — material, finish and tolerance confirmed before anything ships.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="light" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="bg-bg text-ink font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-amber focus:px-4 focus:py-2 focus:text-card-ink"
        >
          Skip to content
        </a>
        <ContactProvider contact={{
          phone: process.env.COMPANY_PHONE_NUMBER?.trim() || defaultContact.phone,
          email: process.env.COMPANY_EMAIL?.trim() || defaultContact.email,
          whatsapp: process.env.COMPANY_WHATSAPP_NUMBER?.trim() || "",
        }}>
          <SmoothScroll>{children}</SmoothScroll>
          <FloatingWhatsApp />
        </ContactProvider>
        {/* Drives the story scenes in sections 03-09. */}
        <StoryScroll />
        <Atmosphere />
      </body>
    </html>
  );
}
