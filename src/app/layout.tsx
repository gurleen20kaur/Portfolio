import type { Metadata, Viewport } from "next";
import fs from "node:fs";
import path from "node:path";
import localFont from "next/font/local";
import { PROFILE } from "@/lib/data";
import "./globals.css";

const interTight = localFont({
  src: "../fonts/InterTight-Variable.woff2",
  variable: "--font-inter-tight",
  weight: "100 900",
  display: "swap",
});

const instrumentSerif = localFont({
  src: [
    { path: "../fonts/InstrumentSerif-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/InstrumentSerif-Italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "../fonts/JetBrainsMono-Variable.woff2",
  variable: "--font-jetbrains-mono",
  weight: "100 800",
  display: "swap",
});

const title = `${PROFILE.name} · ${PROFILE.role}`;
const description =
  "Computer Science graduate building full-stack web apps, data visualizations and AI-integrated systems.";

// og.jpg is produced by scripts/build-hero-assets.py; only advertise it once it exists.
const hasOg = fs.existsSync(path.join(process.cwd(), "public", "og.jpg"));
const ogImages = hasOg ? [{ url: "/og.jpg", width: 1200, height: 630 }] : undefined;

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", images: ogImages },
  twitter: { card: hasOg ? "summary_large_image" : "summary", title, description, images: hasOg ? ["/og.jpg"] : undefined },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#f4f2ee",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${interTight.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
