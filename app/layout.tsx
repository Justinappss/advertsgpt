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
  metadataBase: new URL("https://advertsgpt.com"),
  title: "AdvertsGPT | Claude set-up for UK small businesses",
  description: "AdvertsGPT sets up Claude for UK small businesses, with optional help to be found on Google and in AI answers, and trade bots. Fixed price, agreed in writing. No hourly billing.",
  keywords: [
    "Claude for small business", "Claude set up UK", "AI consultancy UK",
    "GEO", "SEO", "AI bot for plumbers", "AI bot for estate agents",
    "fixed price AI setup", "AdvertsGPT", "AI visibility check"
  ],
  openGraph: {
    title: "Claude, set up for your UK business | AdvertsGPT",
    description: "We set Claude up on the tools you already use and show your staff. Fixed price, agreed in writing.",
    url: "https://advertsgpt.com",
    siteName: "AdvertsGPT",
    type: "website",
    images: [{ url: "https://advertsgpt.com/opengraph-image", width: 1200, height: 630, alt: "AdvertsGPT — Claude set-up for UK small businesses" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Claude, set up for your UK business | AdvertsGPT",
    description: "Fixed price Claude set-up, search visibility, and trade bots for UK small businesses.",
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
