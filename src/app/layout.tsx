import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { TrackingScripts } from "@/components/tracking-scripts";
import "./globals.css";

// Self-hosted variable fonts: no third-party font request on the ad click.
const bricolage = localFont({
  src: "./fonts/bricolage-grotesque-latin-wght-normal.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
});

const instrument = localFont({
  src: "./fonts/instrument-sans-latin-wght-normal.woff2",
  variable: "--font-instrument",
  weight: "400 700",
  display: "swap",
});

const description =
  "If your new patient CPA is over $100, we should talk. Ortho Marketing runs the whole acquisition system for orthodontists and dentists — ads, follow-up, live call center and booked appointments.";

export const metadata: Metadata = {
  title: "Ortho Marketing — Paid Patient Acquisition for Orthodontists & Dentists",
  description,
  // Paid-traffic page: keep it out of search so it never competes with the main site.
  robots: { index: false, follow: false },
  openGraph: {
    title: "If your new patient CPA is over $100, we should talk.",
    description,
    siteName: "Ortho Marketing",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f5f7",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} ${instrument.variable} antialiased`}>
      <body>
        {children}
        <TrackingScripts />
      </body>
    </html>
  );
}
