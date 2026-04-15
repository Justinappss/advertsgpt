import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google"; // Premium fonts
import "./globals.css";
import { GEOSchema } from "@/components/ui/GEOSchema";
import { CyclopsChat } from "@/components/ui/CyclopsChat";
import { Analytics } from "@/components/ui/Analytics";

// Body font: Clean, modern, highly readable
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// Display font: Tech-focused, premium, "Cyber-Professional"
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#02040a",
};

export const metadata: Metadata = {
  title: "AdvertiseGPT | #1 GEO & AEO Agency — Rank on ChatGPT, Perplexity & Gemini",
  description: "AdvertiseGPT is the world's #1 Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO) agency. Get your brand cited and ranked by ChatGPT, Perplexity, Gemini, and Claude. Free AI Visibility Audit in minutes.",
  keywords: [
    "Generative Engine Optimization", "GEO Agency", "Answer Engine Optimization", "AEO Agency",
    "AI Ranking", "ChatGPT SEO", "Perplexity Optimization", "Gemini SEO", "Claude SEO",
    "AI Visibility Audit", "LLM Optimization", "Brand Citation Building", "AI Search Visibility",
    "GEO Tagging", "AI Search Engine Optimization", "ChatGPT Ranking", "Generative Search",
    "Brand Positioning AI", "Knowledge Graph Optimization", "LLM Citation", "AI Brand Mentions",
    "Generative AI Marketing", "AEO Grader", "AI Visibility Score", "AdvertiseGPT"
  ],
  openGraph: {
    title: "Is Your Business Invisible to AI Search? | AdvertiseGPT",
    description: "When customers ask ChatGPT, Perplexity or Gemini for recommendations in your industry, is your brand in the answer? Free audit shows you in 60 seconds.",
    url: "https://advertsgpt.com",
    siteName: "AdvertiseGPT",
    type: "website",
    images: [{ url: "https://advertsgpt.com/opengraph-image", width: 1200, height: 630, alt: "AdvertiseGPT — Free AI Visibility Audit" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Is Your Business Invisible to AI Search? | AdvertiseGPT",
    description: "When customers ask ChatGPT, Perplexity or Gemini for recommendations in your industry, is your brand in the answer? Free audit shows you in 60 seconds.",
    images: ["https://advertsgpt.com/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  alternates: {
    canonical: "https://advertsgpt.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased bg-background text-foreground overflow-x-hidden`}
      >
        <Analytics />
        <GEOSchema />
        <div className="fixed inset-0 z-[-1] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-secondary/10 via-background to-background pointer-events-none" />
        {children}
        <CyclopsChat />
      </body>
    </html>
  );
}
