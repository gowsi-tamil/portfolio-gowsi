import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { profile } from "@/lib/data";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  title: `${profile.name} | Full Stack Developer`,
  description:
    "Portfolio of Gowsikan Tamilselvan: full stack developer (React, Next.js, TypeScript), frontend specialist, team lead and AI/RAG builder based in Chennai.",
  keywords: ["Full Stack Developer", "Next.js", "React", "TypeScript", "Tailwind CSS", "RAG", "Chennai"],
  openGraph: { title: `${profile.name} | Full Stack Developer`, type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${space.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
