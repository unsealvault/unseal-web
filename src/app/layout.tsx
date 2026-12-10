// app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css"; 
import { Providers } from "@/providers"; 
import { ReactNode } from "react";

// Inter Sans Font
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Mono font (for character count and code)
const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f5" },
    { media: "(prefers-color-scheme: dark)", color: "#07080a" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://unsealme.com"),
  title: "Unseal — Letter to the Future",
  description: "UnSeal is a web application that allows you to write letters to your future self and schedule them for delivery at a later date. Letters are encrypted before they are stored and stay sealed until the specified delivery time.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${mono.variable} font-sans antialiased`}> 
        <Providers>
          {children}
        </Providers> 
      </body>
    </html>
  );
}