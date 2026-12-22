import type { Metadata, Viewport } from "next";
import { Inter, Noto_Nastaliq_Urdu, Playfair_Display } from "next/font/google";
import type { ReactNode } from "react";

import "./globals.css";

import { ScrollProgress } from "@/components/animation/ScrollProgress";
import { SmoothScrollProvider } from "@/components/animation/SmoothScrollProvider";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { BuilderModal } from "@/components/shared/BuilderModal";
import { HomeLandingLoader } from "@/components/shared/HomeLandingLoader";
import { siteMetadata } from "@/lib/metadata";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const nastaliq = Noto_Nastaliq_Urdu({
  variable: "--font-nastaliq",
  subsets: ["arabic"],
  weight: ["400"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = siteMetadata;

export const viewport: Viewport = {
  themeColor: "#061a13",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${nastaliq.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-emerald text-ivory">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[var(--z-toast)] focus:rounded-editorial focus:bg-gold focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:tracking-[0.18em] focus:text-deep-green focus:uppercase"
        >
          Skip to content
        </a>

        <HomeLandingLoader />
        <BuilderModal />

        <SmoothScrollProvider>
          <ScrollProgress />
          <Navbar />
          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
