import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { InnerHero } from "@/components/layout/InnerHero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { EMAIL, FOUNDER_LINKEDIN, WHATSAPP_URL } from "@/lib/site";

export const metadata: Metadata = {
    title: "About Justin Pirrie | AdvertsGPT",
    description:
        "Justin Pirrie is the founder of AdvertsGPT. He has a UK and South Africa background in sales, business development, and digital businesses, and now helps small businesses set up AI.",
    alternates: { canonical: "https://advertsgpt.com/about" },
    openGraph: {
        title: "About Justin Pirrie | AdvertsGPT",
        description: "Founder of AdvertsGPT. UK and South Africa background in sales, business development, and digital businesses.",
        url: "https://advertsgpt.com/about",
        siteName: "AdvertsGPT",
    },
};

export default function AboutPage() {
    return (
        <PageShell>
            <InnerHero kicker="Founder" title="Justin Pirrie">
                <p>
                    Justin founded AdvertsGPT to help small businesses set up AI without a jargon pitch or an hourly meter.
                </p>
            </InnerHero>

            <section className="px-6 py-8">
                <div className="container mx-auto max-w-3xl space-y-6 text-lg leading-relaxed text-gray-300">
                    <p>
                        He has a background in the UK and in South Africa, in sales and business development, and in digital
                        businesses. That includes buying and selling online businesses on the Flippa marketplace.
                    </p>
                    <p>
                        The work now is practical: Claude set up for a real workflow, an optional plan to be found on Google
                        and in AI answers, and bots that do one job for a trade. Prices are fixed and agreed in writing.
                    </p>
                    <p>
                        <a href={FOUNDER_LINKEDIN} className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                            Justin on LinkedIn
                        </a>
                        {" · "}
                        <a href={`mailto:${EMAIL}`} className="text-primary hover:underline">{EMAIL}</a>
                        {" · "}
                        <a href={WHATSAPP_URL} className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                            WhatsApp
                        </a>
                    </p>
                    <p className="text-base text-gray-400">
                        Read the free list of{" "}
                        <Link href="/jobs-claude-can-do" className="text-primary hover:underline">jobs Claude can do for your trade</Link>
                        , or see the <Link href="/ai-setup" className="text-primary hover:underline">Claude set-up</Link>.
                    </p>
                </div>
            </section>

            <TrustStrip />

            <section className="px-6 py-16">
                <div className="container mx-auto max-w-3xl">
                    <Disclaimer />
                </div>
            </section>
        </PageShell>
    );
}
