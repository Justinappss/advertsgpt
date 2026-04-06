"use client";

import { motion } from "framer-motion";
import { Search, Zap, Globe, Send, TrendingUp, Bot, ArrowRight, Sparkles } from "lucide-react";

const AFFILIATE_URL = "https://app.aiclicks.io/welcome?via=justin";

const services = [
    {
        icon: Search,
        title: "Prompt Intelligence Engine",
        description: "Discover the exact prompts your buyers ask ChatGPT, Perplexity, and Gemini. Know precisely where to show up and what they want.",
        stat: "300+",
        statLabel: "Prompts Tracked",
        color: "from-cyan-400 to-blue-500",
        borderColor: "border-cyan-500/20",
        bgColor: "bg-cyan-500/5",
        iconBg: "bg-cyan-500/10 border-cyan-500/30",
        span: "lg:col-span-2",
    },
    {
        icon: Globe,
        title: "Multi-Model Monitoring",
        description: "Track your brand across ChatGPT, Gemini, Perplexity, Claude, Grok, DeepSeek, Copilot, Meta AI, and Mistral — all in one dashboard.",
        stat: "10",
        statLabel: "AI Models",
        color: "from-violet-400 to-indigo-500",
        borderColor: "border-violet-500/20",
        bgColor: "bg-violet-500/5",
        iconBg: "bg-violet-500/10 border-violet-500/30",
        span: "",
    },
    {
        icon: Zap,
        title: "Strategic Action Plans",
        description: "Get a clear, prioritized roadmap: what content to create, where to get mentioned, and what to fix. No guesswork — just results.",
        stat: "90",
        statLabel: "Day Roadmap",
        color: "from-amber-400 to-orange-500",
        borderColor: "border-amber-500/20",
        bgColor: "bg-amber-500/5",
        iconBg: "bg-amber-500/10 border-amber-500/30",
        span: "",
    },
    {
        icon: Send,
        title: "Citation Outreach System",
        description: "Identify the exact sources that AI engines cite for your industry, then strategically get your brand mentioned on those platforms.",
        stat: "5x",
        statLabel: "More Citations",
        color: "from-emerald-400 to-teal-500",
        borderColor: "border-emerald-500/20",
        bgColor: "bg-emerald-500/5",
        iconBg: "bg-emerald-500/10 border-emerald-500/30",
        span: "",
    },
    {
        icon: TrendingUp,
        title: "Opportunity Scanner",
        description: "Focus on high-impact queries that actually move your visibility. Find the gaps your competitors are missing and dominate them.",
        stat: "60%",
        statLabel: "Avg. Visibility Lift",
        color: "from-rose-400 to-pink-500",
        borderColor: "border-rose-500/20",
        bgColor: "bg-rose-500/5",
        iconBg: "bg-rose-500/10 border-rose-500/30",
        span: "",
    },
    {
        icon: Bot,
        title: "Autonomous AI Agents",
        description: "Our AI agents do the heavy lifting — writing content, fixing gaps, posting to citation sources, and tracking everything automatically.",
        stat: "24/7",
        statLabel: "Execution",
        color: "from-blue-400 to-cyan-500",
        borderColor: "border-blue-500/20",
        bgColor: "bg-blue-500/5",
        iconBg: "bg-blue-500/10 border-blue-500/30",
        span: "lg:col-span-2",
    },
];

const aiModels = [
    "ChatGPT", "Google AI", "Claude", "Gemini", "Perplexity",
    "Grok", "DeepSeek", "Copilot", "Meta AI", "Mistral"
];

export function Services() {
    return (
        <section id="services" className="py-32 relative overflow-hidden bg-[#050505]">
            {/* Background glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[200px]" />
                <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[200px]" />
            </div>

            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5"
                    >
                        <Sparkles className="w-3 h-3 text-primary" />
                        <span className="text-[10px] font-mono tracking-[0.2em] text-primary uppercase font-bold">Full-Stack GEO Platform</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-display font-bold text-white tracking-tight"
                    >
                        Everything You Need to <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">Dominate AI Search</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-400 text-lg leading-relaxed"
                    >
                        From tracking and auditing to strategic execution — we handle the entire pipeline so your brand becomes the #1 AI recommendation.
                    </motion.p>
                </div>

                {/* Services Grid */}
                <div className="grid lg:grid-cols-3 gap-5">
                    {services.map((service, i) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.08 }}
                            className={`group relative ${service.span}`}
                        >
                            <div className={`h-full p-7 rounded-[28px] border ${service.borderColor} ${service.bgColor} backdrop-blur-sm hover:bg-white/[0.04] transition-all duration-500 hover:shadow-[0_0_60px_-15px_rgba(0,200,255,0.1)] overflow-hidden`}>
                                {/* Hover gradient */}
                                <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-[0.06] blur-3xl transition-opacity duration-700 rounded-full -translate-y-1/2 translate-x-1/2`} />

                                <div className="relative z-10 flex flex-col h-full">
                                    {/* Top Row: Icon + Stat */}
                                    <div className="flex items-start justify-between mb-5">
                                        <div className={`w-12 h-12 rounded-2xl ${service.iconBg} border flex items-center justify-center`}>
                                            <service.icon className="w-5 h-5 text-white" />
                                        </div>
                                        <div className="text-right">
                                            <div className={`text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${service.color}`}>{service.stat}</div>
                                            <div className="text-[9px] text-gray-500 font-mono uppercase tracking-wider">{service.statLabel}</div>
                                        </div>
                                    </div>

                                    {/* Title + Description */}
                                    <h3 className="text-lg font-bold text-white mb-2 tracking-tight">{service.title}</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed flex-1">{service.description}</p>

                                    {/* CTA */}
                                    <a
                                        href={AFFILIATE_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-5 inline-flex items-center gap-2 text-xs text-primary font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                    >
                                        Get Started <ArrowRight className="w-3.5 h-3.5" />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* AI Models Strip */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="mt-16 p-6 bg-white/[0.02] border border-white/5 rounded-[28px] text-center"
                >
                    <p className="text-[10px] text-gray-500 font-mono uppercase tracking-[0.3em] mb-5">We Track Every Major AI Model</p>
                    <div className="flex flex-wrap justify-center gap-3">
                        {aiModels.map((model) => (
                            <div key={model} className="px-4 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-gray-300 font-mono hover:border-primary/30 hover:text-primary transition-all duration-300 cursor-default">
                                {model}
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Main CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="mt-12 text-center"
                >
                    <a
                        href={AFFILIATE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 px-10 py-5 bg-primary/10 hover:bg-primary/20 border border-primary/30 rounded-2xl text-primary text-sm font-bold uppercase tracking-wider transition-all duration-300 hover:shadow-[0_0_60px_rgba(0,240,255,0.2)]"
                    >
                        <Sparkles className="w-5 h-5" />
                        Start Your Free AI Visibility Audit
                        <ArrowRight className="w-5 h-5" />
                    </a>
                    <p className="mt-4 text-[10px] text-gray-600 font-mono">No credit card required • See results in minutes</p>
                </motion.div>
            </div>
        </section>
    );
}
