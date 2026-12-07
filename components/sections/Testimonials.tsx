"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
    {
        name: "Marcus Webb",
        role: "Founder, TechFlow SaaS",
        avatar: "MW",
        avatarColor: "from-cyan-500 to-blue-600",
        quote: "Within 6 weeks our brand went from zero AI citations to showing up in ChatGPT responses for 14 of our target queries. The Beast Mode report showed us exactly where to focus — we didn't waste a single hour.",
        result: "+14 AI Citations in 6 weeks",
        resultColor: "text-cyan-400",
        stars: 5,
    },
    {
        name: "Priya Sharma",
        role: "Head of Growth, NexaCommerce",
        avatar: "PS",
        avatarColor: "from-violet-500 to-purple-600",
        quote: "We were invisible on Perplexity and Gemini — our competitors were being recommended constantly. After running the AEO audit and following the 90-day roadmap, we're now the top cited brand in our category on 3 platforms.",
        result: "#1 cited brand on 3 platforms",
        resultColor: "text-violet-400",
        stars: 5,
    },
    {
        name: "James Okafor",
        role: "CMO, Elevate Legal Group",
        avatar: "JO",
        avatarColor: "from-emerald-500 to-teal-600",
        quote: "The free audit alone was eye-opening. I had no idea we had a 12% AI visibility score while our top competitor was at 78%. The gap analysis made the business case for investment crystal clear. ROI was obvious before we even started.",
        result: "Visibility score up from 12% → 61%",
        resultColor: "text-emerald-400",
        stars: 5,
    },
    {
        name: "Sophie Laurent",
        role: "Digital Director, Maison Crème",
        avatar: "SL",
        avatarColor: "from-rose-500 to-pink-600",
        quote: "I was sceptical at first — I'd heard the AI SEO hype. But when I saw our brand actually appearing in ChatGPT responses after two months of following the plan, I became a complete convert. The data is undeniable.",
        result: "Brand appears in ChatGPT for 9 key queries",
        resultColor: "text-rose-400",
        stars: 5,
    },
    {
        name: "Daniel Krause",
        role: "CEO, BuildRight Agency",
        avatar: "DK",
        avatarColor: "from-amber-500 to-orange-600",
        quote: "What separates AdvertiseGPT is the specificity. Not 'create more content' — but exactly which pieces to create, which platforms to get cited on, and in what order. Our clients now ask us specifically about AI visibility.",
        result: "3 new retainer clients from AI referrals",
        resultColor: "text-amber-400",
        stars: 5,
    },
    {
        name: "Yuki Tanaka",
        role: "Founder, HealthTrack Pro",
        avatar: "YT",
        avatarColor: "from-blue-500 to-indigo-600",
        quote: "Healthcare is a tough space for AI visibility — AI models are cautious about medical recommendations. The audit identified exactly the authoritative citation sources that matter in our industry. Game-changing intelligence.",
        result: "Top 3 AI recommendation in health tech niche",
        resultColor: "text-blue-400",
        stars: 5,
    },
];

export function Testimonials() {
    return (
        <section className="py-28 relative overflow-hidden bg-[#050505]">
            {/* Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/3 rounded-full blur-[200px]" />
            </div>

            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-5">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5"
                    >
                        <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                        <span className="text-[10px] font-mono tracking-[0.2em] text-primary uppercase font-bold">Real Results, Real Brands</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight"
                    >
                        Brands That Now Own<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary">Their AI Search Results</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-400 text-lg"
                    >
                        From invisible to indispensable — across ChatGPT, Perplexity, Gemini and beyond.
                    </motion.p>
                </div>

                {/* Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={t.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.07 }}
                            className="group relative"
                        >
                            <div className="h-full p-7 rounded-[28px] border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/10 transition-all duration-500 flex flex-col gap-5 overflow-hidden">
                                {/* Hover glow */}
                                <div className="absolute -top-10 -right-10 w-40 h-40 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-[60px] rounded-full bg-gradient-to-br from-primary/20 to-secondary/10 pointer-events-none" />

                                {/* Stars */}
                                <div className="flex gap-1">
                                    {Array.from({ length: t.stars }).map((_, s) => (
                                        <Star key={s} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                    ))}
                                </div>

                                {/* Quote */}
                                <div className="relative flex-1">
                                    <Quote className="w-5 h-5 text-white/10 absolute -top-1 -left-1" />
                                    <p className="text-gray-300 text-sm leading-relaxed pl-4">{t.quote}</p>
                                </div>

                                {/* Result pill */}
                                <div className="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.06] w-fit">
                                    <span className={`text-xs font-bold font-mono ${t.resultColor}`}>{t.result}</span>
                                </div>

                                {/* Author */}
                                <div className="flex items-center gap-3 pt-2 border-t border-white/[0.05]">
                                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.avatarColor} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                                        {t.avatar}
                                    </div>
                                    <div>
                                        <p className="text-white text-sm font-bold">{t.name}</p>
                                        <p className="text-gray-500 text-xs">{t.role}</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom trust bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="mt-14 flex flex-wrap justify-center gap-8 text-sm text-gray-500"
                >
                    {[
                        { stat: "4.9/5", label: "Average Rating" },
                        { stat: "6–8 wks", label: "Avg. Time to First Ranking" },
                        { stat: "10+", label: "AI Platforms Covered" },
                        { stat: "100%", label: "Free Audit, No Card Needed" },
                    ].map(({ stat, label }) => (
                        <div key={label} className="flex flex-col items-center gap-1">
                            <span className="text-2xl font-bold text-white">{stat}</span>
                            <span className="text-xs text-gray-500 font-mono uppercase tracking-wider">{label}</span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
