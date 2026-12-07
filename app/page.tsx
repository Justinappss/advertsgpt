import { Hero } from "@/components/sections/Hero";
import { WhatWeDo } from "@/components/sections/WhatWeDo";
import { Services } from "@/components/sections/Services";
import { AEOGraderTool } from "@/components/sections/AEOGraderTool";
import { Pricing } from "@/components/sections/Pricing";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQSection } from "@/components/sections/FAQSection";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GlobalGlow } from "@/components/ui/GlobalGlow";

export default function Home() {
    return (
    <main className="min-h-screen relative">
      <GlobalGlow />
      <Navbar />

      <Hero />

      {/* High-Converting Funnel Priority 1: The interactive tool */}
      <AEOGraderTool />

      {/* Funnel Priority 2: Exactly how we fix their bad score */}
      <WhatWeDo />

      {/* Services section */}
      <Services />

      {/* Social proof before the close */}
      <Testimonials />

      {/* Funnel Priority 3: The Close */}
      <Pricing />

      <FAQSection />

      <BlogPreview />

      <Footer />
    </main>
  );
}
