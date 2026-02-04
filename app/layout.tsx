import type React from "react";
import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";

import { Outfit as OutfitFont, Syne as SyneFont } from "next/font/google";

const outfit = OutfitFont({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const syne = SyneFont({
  subsets: ["latin"],
  variable: "--font-syne",
});

export const metadata: Metadata = {
  title: "JANBA | Creative Full-Stack Developer",
  description: "Portfolio of Janba Gholase, a Creative Full-Stack Developer and AI Engineer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${outfit.variable} ${syne.variable} font-sans antialiased bg-[#F2F2EB]`}>
        <Suspense fallback={<div className="h-screen w-screen flex items-center justify-center bg-[#F2F2EB] text-black font-black uppercase tracking-widest">Loading...</div>}>
          {children}
        </Suspense>
      </body>
    </html>
  );
}
