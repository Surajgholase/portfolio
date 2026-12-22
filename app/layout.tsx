import type React from "react";
import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FAF9F5",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Janba Gholase — Software Engineer | Full-Stack & Android Developer",
  description:
    "Portfolio of Janba Narayan Gholase, a Software Engineer based in Navi Mumbai, India specializing in full-stack web development, RESTful APIs, databases, and Android applications.",
  keywords: [
    "Janba Gholase",
    "Janba Narayan Gholase",
    "Software Engineer",
    "Full-Stack Developer",
    "Android Developer",
    "React.js",
    "Next.js",
    "Node.js",
    "TypeScript",
    "Java",
    "Navi Mumbai",
  ],
  authors: [{ name: "Janba Narayan Gholase" }],
  creator: "Janba Narayan Gholase",
  metadataBase: new URL("https://janbaforge.vercel.app"),
  openGraph: {
    title: "Janba Gholase — Software Engineer",
    description:
      "Building meaningful digital experiences through clean code and modern engineering. Full-Stack & Android Developer based in Navi Mumbai, India.",
    type: "website",
    locale: "en_US",
    siteName: "Janba Gholase Portfolio",
    url: "https://janbaforge.vercel.app",
    images: [
      {
        url: "/Janba.png",
        width: 1024,
        height: 1536,
        alt: "Janba Gholase — Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Janba Gholase — Software Engineer",
    description:
      "Full-Stack & Android Developer crafting scalable backend systems, responsive web apps, and reliable mobile experiences.",
    images: ["/Janba.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-[#FAF9F5] text-[#111211] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
