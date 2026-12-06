import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { InnerHero } from "@/components/layout/InnerHero";
import { Packages } from "@/components/sections/Packages";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { SectionCourier } from "@/components/visual/SectionCourier";
import { BotGlyph, type BotHue } from "@/components/visual/BotGlyph";
import { PRICE_LINE, TRADE_BOTS, packageById, quoteMailto } from "@/lib/site";

export const metadata: Metadata = {
    title: "AI bot automations | AdvertsGPT",
    description:
        "AdvertsGPT trade bots for UK small businesses: voice, workflow, customer service, and lead capture. Fixed prices from £300. Configuration and care are the product.",
    alternates: { canonical: "https://advertsgpt.com/automations" },
    openGraph: {
        title: "AI bot automations for UK trades | AdvertsGPT",
        description: "Named AdvertsGPT bots for plumbers, estate agents, dentists, salons, and cafés. Fixed price, agreed in writing.",
        url: "https://advertsgpt.com/automations",
        siteName: "AdvertsGPT",
    },
};

const HUES: BotHue[] = ["amber", "cyan", "violet", "cyan", "violet"];

export default function AutomationsPage() {
    return (
        <PageShell>
            <InnerHero kicker="AI bot automations" title="Bots with our name on them, for a UK trade.">
                <p>
                    Tapline, Keydesk, Smileline, Chairbook, and Tillnote are AdvertsGPT products. We configure each one
                    for your business, connect it to the tools you use, and can look after it afterwards. {PRICE_LINE}
                </p>
            </InnerHero>

            <SectionCourier message="Invoice chased">
                <section className="px-6 py-12">
                    <div className="container mx-auto grid max-w-6xl gap-5">
                        {TRADE_BOTS.map((bot, index) => {
                            const rung = packageById(bot.rung);
                            return (
                                <article
                                    key={bot.name}
                                    className="grid gap-6 rounded-[28px] border border-white/10 bg-white/[0.03] p-6 transition hover:border-primary/30 md:grid-cols-[auto_1fr_auto] md:items-center md:p-8"
                                >
                                    <BotGlyph hue={HUES[index]} className="h-16 w-14" />
                                    <div>
                                        <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-primary">
                                            AdvertsGPT {bot.name} · {bot.kind}
                                        </p>
                                        <h2 className="mt-2 font-display text-3xl font-bold text-white">
                                            {bot.name} <span className="text-gray-400">for a {bot.trade.toLowerCase()}</span>
                                        </h2>
                                        <p className="mt-2 text-gray-300">{bot.promise}</p>
                                        <ul className="mt-4 space-y-1 text-sm text-gray-400">
                                            {bot.does.map((line) => (
                                                <li key={line}>{line}</li>
                                            ))}
                                        </ul>
                                        <p className="mt-4 text-sm text-gray-400">
                                            The product is the configuration, the connection to your tools, and optional care after it is live.
                                            A typical install sits on the {rung.name} rung. The written scope sets the figure inside that band.
                                        </p>
                                    </div>
                                    <div className="md:text-right">
                                        <p className="font-display text-2xl font-bold text-primary">{rung.price}</p>
                                        <a
                                            href={quoteMailto(`${bot.name} for a ${bot.trade.toLowerCase()}`)}
                                            className="mt-4 inline-flex rounded-xl border border-primary/40 bg-primary/10 px-4 py-3 text-sm font-bold text-primary hover:bg-primary/20"
                                        >
                                            Price this in writing
                                        </a>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </section>
            </SectionCourier>

            <Packages
                heading="The same price ladder"
                intro="These bots use the same fixed prices as a Claude set-up. Monthly care is only available after a build."
            />

            <section className="px-6 pb-20">
                <div className="container mx-auto max-w-3xl">
                    <Disclaimer />
                </div>
            </section>
        </PageShell>
    );
}
