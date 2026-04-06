import { Hero } from "@/components/sections/Hero";
import { SplineShowcase } from "@/components/sections/SplineShowcase";
import { WhatWeDo } from "@/components/sections/WhatWeDo";
import { Services } from "@/components/sections/Services";
import { AEOGraderTool } from "@/components/sections/AEOGraderTool";
import { Pricing } from "@/components/sections/Pricing";
import { FAQSection } from "@/components/sections/FAQSection";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GlobalGlow } from "@/components/ui/GlobalGlow";
import { LocalSearchActivity } from "@/components/ui/LocalSearchActivity";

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

      {/* Funnel Priority 3: The Close */}
      <Pricing />

      <FAQSection />

      <Footer />
    </main>
  );
}
