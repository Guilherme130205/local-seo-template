import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Local SEO Landing Page Template | Emergency Plumbing & HVAC",
  description:
    "Configure a conversion-optimised, city-targeted landing page for an emergency plumbing and HVAC business, and preview it live.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="bg-slate-950 font-sans text-slate-100">{children}</body>
    </html>
  );
}
