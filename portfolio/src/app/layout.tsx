import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alex Chen — Full Stack Engineer",
  description: "Full stack engineer crafting exceptional digital experiences. Specializing in React, Next.js, and scalable backend systems.",
  keywords: ["Full Stack Engineer", "React", "Next.js", "TypeScript", "Portfolio"],
  openGraph: {
    title: "Alex Chen — Full Stack Engineer",
    description: "Full stack engineer crafting exceptional digital experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0a0f] text-[#e8e8f0] noise-bg`}
      >
        <SmoothScrollProvider>
          <ScrollProgress />
          <CursorGlow />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
