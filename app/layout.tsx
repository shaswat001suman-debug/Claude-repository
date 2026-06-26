import type { Metadata } from "next";
import { Syne, Inter } from "next/font/google";
import "@/styles/globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyMobileCTA } from "@/components/layout/StickyMobileCTA";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { EventSchema } from "@/components/seo/EventSchema";
import { OrganizationSchema } from "@/components/seo/OrganizationSchema";
import { EVENT } from "@/lib/constants/event";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.batteryindiaexpo.com"),
  title: {
    default: `${EVENT.name} | Advanced Batteries, Energy Storage & EV Power Solutions`,
    template: `%s | ${EVENT.name}`,
  },
  description:
    "India Battery International Show 2026 — A dedicated B2B platform for advanced batteries, EV power systems, energy storage, recycling, BMS, and charging technologies. 02–03–04 October 2026, Pune.",
  keywords: [
    "India Battery International Show 2026",
    "battery exhibition India 2026",
    "battery expo India",
    "energy storage exhibition India",
    "EV battery exhibition India",
    "battery trade show Pune",
    "battery B2B platform India",
    "advanced battery technology India",
  ],
  authors: [{ name: EVENT.organizer.name }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: EVENT.name,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${inter.variable}`} suppressHydrationWarning>
      <body className="bg-brand-dark text-white antialiased">
        <EventSchema />
        <OrganizationSchema />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <StickyMobileCTA />
        <WhatsAppButton />
      </body>
    </html>
  );
}
