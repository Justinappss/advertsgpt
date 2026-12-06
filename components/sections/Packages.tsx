"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { PACKAGES, PRICE_LINE, WHATSAPP_URL, quoteMailto } from "@/lib/site";

export function Packages({
    id = "packages",
    heading = "Fixed prices. Written down before we start.",
    intro = "You pick a package. We agree the scope and the price in writing. We do not bill by the hour.",
}: {
    id?: string;
    heading?: string;
    intro?: string;
}) {
    const builds = PACKAGES.filter((item) => !item.afterBuildOnly);
    const care = PACKAGES.find((item) => item.afterBuildOnly)!;

    return (
        <section id={id} className="relative bg-[#050505] px-6 py-24">
            <div className="container mx-auto max-w-6xl">
                <div className="mx-auto mb-12 max-w-3xl text-center">
                    <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-primary">{PRICE_LINE}</p>
                    <h2 className="mt-4 font-display text-4xl font-bold text-white md:text-5xl">{heading}</h2>
                    <p className="mt-4 text-lg text-gray-400">{intro}</p>
                </div>

                <div className="grid gap-5 lg:grid-cols-3">
                    {builds.map((offer, index) => (
                        <motion.article
                            key={offer.id}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.06 }}
                            className="flex flex-col rounded-[28px] border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-1 hover:border-primary/35"
                        >
                            <h3 className="font-display text-2xl font-bold text-white">{offer.name}</h3>
                            <p className="mt-2 font-display text-3xl font-bold text-primary">{offer.price}</p>
                            <p className="mt-2 text-sm text-gray-300">{offer.label}</p>
                            <p className="mt-3 text-sm text-gray-400">{offer.benefit}</p>
                            <ul className="mt-6 flex-1 space-y-3">
                                {offer.scope.map((line) => (
                                    <li key={line} className="flex gap-2 text-sm text-gray-300">
                                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                                        <span>{line}</span>
                                    </li>
                                ))}
                            </ul>
                            <a
                                href={quoteMailto(`${offer.name} package (${offer.price})`)}
                                className="mt-8 inline-flex items-center justify-center rounded-xl border border-primary/40 bg-primary/10 px-4 py-3 text-sm font-bold text-primary transition hover:bg-primary/20"
                            >
                                Ask for this in writing
                            </a>
                        </motion.article>
                    ))}
                </div>

                <article className="mt-6 rounded-[28px] border border-dashed border-white/15 bg-white/[0.02] p-7 md:flex md:items-center md:justify-between md:gap-10">
                    <div>
                        <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-amber-200">Only after a build</p>
                        <h3 className="mt-2 font-display text-2xl font-bold text-white">
                            {care.name} <span className="text-primary">{care.price}</span>
                        </h3>
                        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-400">
                            {care.benefit} You do not need it to get started. {care.scope[2]}.
                        </p>
                    </div>
                    <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex shrink-0 items-center justify-center rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/30 md:mt-0"
                    >
                        Ask about care
                    </a>
                </article>
            </div>
        </section>
    );
}
