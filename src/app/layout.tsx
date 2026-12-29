import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Instrument_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { site } from "@/config/site";
import "@/styles/globals.css";

const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body" });
const display = Bodoni_Moda({ subsets: ["latin"], weight: "variable", axes: ["opsz"], variable: "--font-display" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  authors: [{ name: site.name, url: site.url }],
  verification: { google: site.googleVerification },
};

export const viewport: Viewport = { themeColor: "#091322" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-MX" className={`${body.variable} ${display.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
