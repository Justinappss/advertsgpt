"use client";

import { motion } from "framer-motion";
import { ArrowRight, Globe, Search, BarChart3, Rocket, Sparkles } from "lucide-react";
import { MockVisibilityChart } from "../ui/MockVisibilityChart";
import { MockSourceCoverage } from "../ui/MockSourceCoverage";
import { MockMetricsList } from "../ui/MockMetricsList";

const steps = [
    {
        number: "01",
        icon: Globe,
        title: "Drop Your URL",
        description: "Enter your website and our AI visibility engine starts crawling immediately. No setup, no long forms — just the link.",
        detail: "Our system maps your entire digital footprint across every major AI platform within minutes.",
        color: "from-cyan-400 to-blue-500",
        borderColor: "border-cyan-500/20",
        dotColor: "bg-cyan-400",
        mockup: null,
    },
    {
        number: "02",
        icon: Search,
        title: "We Scan What AI Gets Asked",
        description: "We find the real prompts your target customers ask AI tools like ChatGPT, Perplexity, and Gemini about your industry.",
        detail: "Discover exactly where to show up, what buyers want, and which competitors are currently winning.",
        color: "from-violet-400 to-indigo-500",
        borderColor: "border-violet-500/20",
        dotColor: "bg-violet-400",
        mockup: <MockMetricsList />,
    },
    {
        number: "03",
        icon: BarChart3,
        title: "Full Visibility Audit",
        description: "See where you already show up — and where competitors beat you. Get a complete visibility map with keyword gaps and missed citations.",
        detail: "We compare your presence across 10 AI models and surface every blind spot in your strategy.",
        color: "from-amber-400 to-orange-500",
        borderColor: "border-amber-500/20",
        dotColor: "bg-amber-400",
        mockup: <MockVisibilityChart />,
    },
    {
        number: "04",
        icon: Rocket,
        title: "Done-For-You Execution",
        description: "Get a clear action plan: what content to create, where to be mentioned, and what to fix. Then our AI agents execute it for you.",
        detail: "Writing, posting, outreach, and tracking — fully automated. You focus on your business, we handle AI visibility.",
        color: "from-emerald-400 to-teal-500",
        borderColor: "border-emerald-500/20",
        dotColor: "bg-emerald-400",
        mockup: <MockSourceCoverage />,
    },
];

export function WhatWeDo() {
    return (
        <section id="what-we-do" className="py-32 relative overflow-hidden bg-[#050505]">
            {/* Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            </div>

            <div className="container mx-auto px-6 max-w-6xl relative z-10">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5"
                    >
                        <span className="text-[10px] font-mono tracking-[0.2em] text-gray-400 uppercase">How It Works</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-display font-bold text-white tracking-tight"
                    >
                        4 Steps to Rank <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary">on Every AI Platform</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-400 text-lg leading-relaxed"
                    >
                        From URL to AI domination. Our proven formula has helped 1,000+ businesses become the top recommendation across ChatGPT, Gemini, and Perplexity.
                    </motion.p>
                </div>

                {/* Steps */}
                <div className="space-y-6">
                    {steps.map((step, i) => (
                        <motion.div
                            key={step.number}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.6 }}
                            className="group"
                        >
                            <div className={`relative p-8 md:p-10 rounded-[28px] border ${step.borderColor} bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-500 overflow-hidden`}>
                                {/* Hover glow */}
                                <div className={`absolute -top-20 -right-20 w-60 h-60 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-[0.05] blur-3xl transition-opacity duration-700 rounded-full`} />

                                <div className="relative z-10 flex flex-col md:flex-row items-start gap-6 md:gap-10">
                                    {/* Step Number + Icon */}
                                    <div className="flex items-center gap-5 shrink-0">
                                        <div className={`text-5xl md:text-6xl font-display font-black text-transparent bg-clip-text bg-gradient-to-b ${step.color} opacity-30`}>
                                            {step.number}
                                        </div>
                                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} bg-opacity-10 border ${step.borderColor} flex items-center justify-center`}>
                                            <step.icon className="w-6 h-6 text-white" />
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 space-y-3">
                                        <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">{step.title}</h3>
                                        <p className="text-gray-300 text-sm md:text-base leading-relaxed">{step.description}</p>
                                        <p className="text-gray-500 text-xs md:text-sm leading-relaxed">{step.detail}</p>
                                    </div>

                                    {/* Mockup Visualization */}
                                    {step.mockup && (
                                        <div className="hidden lg:flex shrink-0 ml-auto mr-12 w-[350px] relative z-20">
                                            {step.mockup}
                                        </div>
                                    )}

                                    {/* Timeline Dot (Desktop) */}
                                    <div className="hidden md:flex flex-col items-center gap-2 shrink-0 pt-2">
                                        <div className={`w-3 h-3 rounded-full ${step.dotColor} shadow-lg shadow-current`} />
                                        {i < steps.length - 1 && (
                                            <div className="w-px h-16 bg-gradient-to-b from-white/20 to-transparent" />
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Transition to Pricing */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="mt-24 pt-16 border-t border-white/10"
                >
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 mb-6"
                        >
                            <Sparkles className="w-3 h-3 text-primary" />
                            <span className="text-[10px] font-mono tracking-[0.2em] text-primary uppercase font-bold">Your Next Step</span>
                        </motion.div>

                        <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Choose How You Dominate</h3>
                        <p className="text-gray-400 text-lg">We offer two distinct paths to secure your position in AI search results.</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto relative z-20 pt-6">

                        {/* Self Serve Path */}
                        <div className="relative group">
                            {/* outer glow on hover */}
                            <div className="absolute -inset-[1px] rounded-[34px] bg-gradient-to-br from-cyan-500/40 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-[2px]" />
                            <div className="relative p-8 md:p-10 rounded-[32px] border border-cyan-500/20 bg-[#080c12] text-left overflow-hidden transition-all duration-500 group-hover:border-cyan-500/40 group-hover:shadow-[0_20px_80px_-20px_rgba(6,182,212,0.25)] h-full flex flex-col">
                                {/* inner ambient glow */}
                                <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-500/8 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-cyan-500/15 transition-colors duration-700 pointer-events-none" />
                                {/* top highlight line */}
                                <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />

                                <div className="relative z-10 flex-1 flex flex-col">
                                    <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                                        <BarChart3 className="w-6 h-6 text-cyan-400" />
                                    </div>
                                    <h4 className="text-2xl font-bold text-white mb-3">Self-Service Software</h4>
                                    <p className="text-gray-400 text-sm leading-relaxed mb-8 flex-1">Get direct access to the exact AI-tracking software used by top agencies to map their digital footprint and spot content gaps.</p>
                                    <button
                                        onClick={() => {
                                            const btn = Array.from(document.querySelectorAll('#pricing button')).find(el => el.textContent?.includes('Self-Service'));
                                            if(btn) (btn as HTMLButtonElement).click();
                                            document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
                                        }}
                                        className="w-full py-4 rounded-2xl bg-white/[0.04] border border-white/10 text-white font-bold text-sm tracking-wide flex items-center justify-center gap-2 group-hover:bg-cyan-500/15 group-hover:border-cyan-500/40 group-hover:text-cyan-300 transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]"
                                    >
                                        View Software Plans <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Fully Managed Path — RECOMMENDED */}
                        <div className="relative group">
                            {/* RECOMMENDED badge — outside card so it never gets clipped */}
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-30 w-max">
                                <div className="relative">
                                    <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 to-purple-600 blur-[10px] rounded-full opacity-80" />
                                    <div className="relative flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-fuchsia-600 to-purple-600 border border-fuchsia-400/50 shadow-[0_0_24px_rgba(217,70,239,0.6)]">
                                        <Sparkles className="w-3 h-3 text-yellow-300" />
                                        <span className="text-white text-[10px] font-black uppercase tracking-[0.2em]">Recommended</span>
                                    </div>
                                </div>
                            </div>
                            {/* animated gradient border */}
                            <div className="absolute -inset-[2px] rounded-[34px] bg-gradient-to-b from-fuchsia-500 via-purple-500 to-indigo-500 opacity-60 blur-[1px] animate-pulse z-0" style={{ animationDuration: "3s" }} />
                            <div className="relative p-8 md:p-10 rounded-[32px] border border-fuchsia-500/40 bg-[#0d0812] text-left overflow-hidden transition-all duration-500 group-hover:shadow-[0_20px_100px_-20px_rgba(217,70,239,0.4)] z-10 h-full flex flex-col">
                                {/* inner ambient glow */}
                                <div className="absolute top-0 right-0 w-80 h-80 bg-fuchsia-500/15 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-fuchsia-500/25 transition-colors duration-700 pointer-events-none" />
                                <div className="absolute bottom-0 left-0 w-60 h-60 bg-purple-500/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />
                                {/* top highlight */}
                                <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-fuchsia-400/60 to-transparent" />

                                <div className="relative z-10 flex-1 flex flex-col pt-3">
                                    <div className="w-12 h-12 rounded-2xl bg-fuchsia-500/15 border border-fuchsia-500/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-[0_0_20px_rgba(217,70,239,0.3)]">
                                        <Rocket className="w-6 h-6 text-fuchsia-400" />
                                    </div>
                                    <h4 className="text-2xl font-bold text-white mb-3">Fully Managed Agency</h4>
                                    <p className="text-gray-400 text-sm leading-relaxed mb-8 flex-1">Don't have time? Let our elite AI SEO specialists execute the entire 4-step framework for you. Total done-for-you domination.</p>
                                    <button
                                        onClick={() => {
                                            const btn = Array.from(document.querySelectorAll('#pricing button')).find(el => el.textContent?.includes('Fully Managed'));
                                            if(btn) (btn as HTMLButtonElement).click();
                                            document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
                                        }}
                                        className="w-full py-4 rounded-2xl bg-gradient-to-r from-fuchsia-600 to-purple-600 border border-fuchsia-400/50 text-white font-bold text-sm tracking-wide flex items-center justify-center gap-2 hover:from-fuchsia-500 hover:to-purple-500 hover:scale-[1.02] hover:shadow-[0_8px_40px_-8px_rgba(217,70,239,0.7)] transition-all duration-300 relative overflow-hidden group/btn"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700" />
                                        <span className="relative z-10">View Agency Retainers</span>
                                        <ArrowRight className="w-4 h-4 relative z-10 group-hover/btn:translate-x-1 transition-transform duration-300" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
