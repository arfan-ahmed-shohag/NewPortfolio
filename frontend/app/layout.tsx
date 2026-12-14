import type { Metadata } from "next";
import { Suspense } from "react";
import { Space_Grotesk, Instrument_Serif } from "next/font/google";
import Footer from "@/components/footer/Footer";
import Navbar from "@/components/layout/Navbar";
import PageTransition from "@/components/layout/PageTransition";
import PauseOffscreen from "@/components/layout/PauseOffscreen";
import ScrollEffects from "@/components/layout/ScrollEffects";
import SmoothScroll from "@/components/layout/SmoothScroll";
import SocialRail from "@/components/layout/SocialRail";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { site } from "@/data/site";
import { siteUrl } from "@/lib/seo";
import "lenis/dist/lenis.css";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Arfan Ahmed | Full Stack Developer",
    template: "%s | Arfan Ahmed",
  },
  description:
    "Arfan Ahmed is a full stack developer from Dhaka, Bangladesh, building with MERN, Next.js, WordPress and Webflow.",
  openGraph: { type: "website", siteName: site.name },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // lets Next skip smooth scrolling while it switches pages
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScroll />
        <Navbar />
        <SocialRail />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
        <PauseOffscreen />
        <Suspense fallback={null}>
          <PageTransition />
          <ScrollEffects />
        </Suspense>
      </body>
    </html>
  );
}
