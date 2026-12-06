"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PILLARS } from "@/lib/site";

export function Pillars() {
    return (
        <section id="work" className="relative z-[5] bg-[#050505] px-6 pb-8 pt-2">
            <div className="container mx-auto max-w-6xl">
                <h2 className="sr-only">What we do</h2>
                <div className="grid gap-4 md:grid-cols-3">
                    {PILLARS.map((pillar, index) => (
                        <motion.div
                            key={pillar.id}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ delay: index * 0.08, duration: 0.45 }}
                        >
                            <Link
                                href={pillar.href}
                                className="group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_0_0_rgba(0,240,255,0)] transition duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:bg-white/[0.05] hover:shadow-[0_18px_50px_-24px_rgba(0,240,255,0.55)]"
                            >
                                <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-primary">
                                    {pillar.id === "geo" ? "Add-on" : index === 0 ? "Start here" : "Your trade"}
                                </span>
                                <h3 className="mt-3 font-display text-2xl font-bold text-white">{pillar.label}</h3>
                                <p className="mt-3 flex-1 text-base leading-relaxed text-gray-300">{pillar.benefit}</p>
                                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all group-hover:gap-3">
                                    {pillar.cta}
                                    <ArrowRight className="h-4 w-4" />
                                </span>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
