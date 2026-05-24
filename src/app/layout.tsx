import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lumina | Next-Gen Learning Dashboard",
  description: "A premium student dashboard experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex bg-background text-foreground selection:bg-primary/30">
        {/* SVG Noise Filter for tactile feel */}
        <svg
          className="pointer-events-none fixed isolate z-50 opacity-[0.25] mix-blend-screen w-full h-full"
          style={{ top: 0, left: 0 }}
        >
          <filter id="noiseFilter">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.75"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
        
        <Sidebar />
        <main className="flex-1 flex flex-col min-h-screen overflow-x-hidden relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}
