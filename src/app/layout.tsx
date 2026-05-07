import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

import { CustomCursor } from "@/components/ui/CustomCursor";

export const metadata: Metadata = {
  title: "TEUA | Toluwalope Eunice Unconventional Academy",
  description: "We are not raising students. We are raising a generation. A leadership movement for raising thinkers, builders, and problem-solvers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${outfit.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-accent/30">
        <CustomCursor />
        <main className="flex-1 flex flex-col">{children}</main>
      </body>
    </html>
  );
}
