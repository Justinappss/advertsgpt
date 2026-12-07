"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TRADE_BOTS, packageById } from "@/lib/site";
import { BotGlyph, type BotHue } from "../visual/BotGlyph";

const HUES: BotHue[] = ["amber", "cyan", "violet", "cyan", "violet"];

export function AutomationsTeaser() {
    return (
        <section className="relative bg-[#050505] px-6 py-24">
            <div className="container mx-auto max-w-6xl">
                <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div className="max-w-2xl">
                        <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary">AdvertsGPT bots</p>
                        <h2 className="mt-3 font-display text-4xl font-bold text-white md:text-5xl">Bots built for a UK trade.</h2>
                        <p className="mt-4 text-lg text-gray-400">
                            Each one is our product. We configure it, connect it, and can look after it. Same fixed prices as the set-up.
                        </p>
                    </div>
                    <Link href="/automations" className="inline-flex items-center gap-2 font-semibold text-primary hover:gap-3">
                        All five bots <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {TRADE_BOTS.slice(0, 3).map((bot, index) => {
                        const rung = packageById(bot.rung);
                        return (
                            <motion.article
                                key={bot.name}
                                whileHover={{ y: -4 }}
                                className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
                            >
                                <BotGlyph hue={HUES[index]} className="h-14 w-12" />
                                <h3 className="mt-4 font-display text-2xl font-bold text-white">{bot.name}</h3>
                                <p className="text-sm text-primary">{bot.kind} · {bot.trade}</p>
                                <p className="mt-3 text-sm text-gray-300">{bot.promise}</p>
                                <p className="mt-4 text-sm font-semibold text-white">{rung.price}</p>
                            </motion.article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
