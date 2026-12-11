import type { Metadata } from "next";
import { Manrope, DM_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const dmMono = DM_Mono({ variable: "--font-dm-mono", subsets: ["latin"], weight: ["400", "500"] });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Upshutter | Digital Transformation & Business Technology", template: "%s | Upshutter" },
  description: "Your partner in digital transformation, technology, and business growth.",
  openGraph: { type: "website", siteName: "Upshutter", title: "Upshutter | Digital Transformation & Business Technology", description: "Technology, AI, data, marketing, and business strategy for organizations ready to move forward." },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${dmMono.variable}`} data-scroll-behavior="smooth">
      <body><a className="skip-link" href="#main-content">Skip to content</a><Header /><main id="main-content">{children}</main><Footer /></body>
    </html>
  );
}
