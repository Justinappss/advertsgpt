import { Hero } from "@/components/sections/Hero";
import { Pillars } from "@/components/sections/Pillars";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { Packages } from "@/components/sections/Packages";
import { AEOGraderTool } from "@/components/sections/AEOGraderTool";
import { AutomationsTeaser } from "@/components/sections/AutomationsTeaser";
import { LeadMagnetBanner } from "@/components/sections/LeadMagnetBanner";
import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { FAQSection } from "@/components/sections/FAQSection";
import { PageShell } from "@/components/layout/PageShell";
import { SectionCourier } from "@/components/visual/SectionCourier";
import { RobotStage } from "@/components/visual/RobotStage";

export default function Home() {
    return (
        <PageShell>
            <Hero />
            <Pillars />
            <div className="flex justify-center bg-[#050505] pb-4 md:hidden">
                <RobotStage compact />
            </div>
            <TrustStrip />
            <SectionCourier message="Prices agreed in writing">
                <Packages />
            </SectionCourier>
            <SectionCourier message="See if AI mentions you">
                <AEOGraderTool />
            </SectionCourier>
            <SectionCourier message="Lead logged">
                <AutomationsTeaser />
            </SectionCourier>
            <SectionCourier message="I will send that message for you">
                <LeadMagnetBanner />
            </SectionCourier>
            <SectionCourier message="Meet Justin">
                <AboutTeaser />
            </SectionCourier>
            <FAQSection />
        </PageShell>
    );
}
