import type React from "react";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SBU Consulting Club | Stony Brook University",
  description:
    "The SBU Consulting Club is a community of ambitious students from all majors who love solving real-world problems and turning ideas into impact.",
  keywords: [
    "consulting",
    "stony brook",
    "university",
    "student club",
    "case competitions",
    "pro bono",
  ],
  generator: "v0.app",
};

export const viewport: Viewport = {
  themeColor: "#8B2332",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
