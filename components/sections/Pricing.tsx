"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Sparkles, ArrowRight, Zap, Target, Search, BarChart, Bot, ShieldCheck, Clock, Lock, Brain, TrendingUp, Users, Trophy, AlertTriangle, Globe, DollarSign, Eye, Award, Flame } from "lucide-react";
import { clsx } from "clsx";

const AFFILIATE_URL = "https://app.aiclicks.io/welcome?via=justin";
const AGENCY_BOOKING_URL = "https://cal.com/andrius-stockunas-acqsh8/ai-seo-services-call?via=justin";

const softwarePlans = [
    {
        name: "Starter",
        description: "Perfect for individuals & small teams exploring AI.",
        price: "$59",
        popular: false,
        features: [
            "Track 30 High-Impact Prompts",
            "Monitor up to 3 Websites",
            "3 AI Models Included",
            "4,650 AI Responses / mo",
            "10 Content Pieces Created",
            "Email Support",
        ],
        ctaText: "Start Free Trial",
        gradient: "from-cyan-400 to-blue-500",
        border: "border-blue-500/20",
        bgHover: "hover:bg-blue-500/5",
    },
    {
        name: "Pro",
        description: "For digital marketers that need deep tracking power.",
        price: "$189",
        popular: true,
        features: [
            "Track 150 High-Impact Prompts",
            "Unlimited Websites",
            "4 AI Models Included",
            "18,600 AI Responses / mo",
            "20 Content Pieces Created",
            "Google Analytics Integration",
        ],
        ctaText: "Start Free Trial",
        gradient: "from-violet-400 to-indigo-500",
        border: "border-violet-500/40",
        bgHover: "hover:bg-violet-500/10",
    },
    {
        name: "Business",
        description: "Best for medium to large organizations and enterprise.",
        price: "$499",
        popular: false,
        features: [
            "Track 300 High-Impact Prompts",
            "Unlimited Websites & Countries",
            "6 AI Models Included",
            "55,800 AI Responses / mo",
            "30 Content Pieces Created",
            "Dedicated Account Specialist",
        ],
        ctaText: "Start Free Trial",
        gradient: "from-amber-400 to-orange-500",
        border: "border-orange-500/20",
        bgHover: "hover:bg-orange-500/5",
    },
];

const agencyPlans = [
    {
        name: "Foundation",
        description: "Get your brand showing up in AI results within 60 days — fully done for you.",
        price: "$1,699",
        popular: false,
        features: [
            "Ranked across 3 AI platforms in 60 days",
            "Full AI visibility audit — see every gap vs. competitors",
            "5 citation-engineered content pieces AI models reference",
            "10+ authoritative placements that build AI brand trust",
            "Custom 90-day AI domination roadmap for your niche",
            "Dedicated AI SEO specialist — zero effort from you",
        ],
        ctaText: "Book Your Strategy Call",
        gradient: "from-emerald-400 to-teal-500",
        border: "border-teal-500/30",
        bgHover: "hover:bg-teal-500/10",
    },
    {
        name: "Growth",
        description: "Become the brand AI recommends whenever buyers search your category.",
        price: "$3,199",
        popular: true,
        features: [
            "Dominate 6 AI platforms — ChatGPT, Perplexity, Gemini & more",
            "7 AI-optimised content assets that win citations every month",
            "3 high-authority backlinks — the #1 trust signal AI models use",
            "Reddit reputation management in communities LLMs train on",
            "5 brand mentions planted in spaces AI actively indexes",
            "50 hours of elite execution — you focus on your business",
        ],
        ctaText: "Build My AI Presence",
        gradient: "from-violet-400 to-fuchsia-500",
        border: "border-fuchsia-500/40",
        bgHover: "hover:bg-fuchsia-500/10",
    },
    {
        name: "Optimization Pro",
        description: "Full-market AI ownership. Your brand, on every platform, for every relevant query.",
        price: "$4,999",
        popular: false,
        features: [
            "Total AI market ownership — 6+ platforms, zero blind spots",
            "10 authoritative backlinks cementing you in AI memory",
            "10 citation-optimised content pieces published monthly",
            "20 Reddit placements in the exact communities LLMs index",
            "10 industry directory listings across AI-crawled sources",
            "VIP account manager, weekly updates & monthly KPI reports",
        ],
        ctaText: "Dominate The Market",
        gradient: "from-rose-400 to-red-500",
        border: "border-rose-500/30",
        bgHover: "hover:bg-rose-500/10",
    },
];

const ManagedSalesPitch = () => (
    <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: "auto" }}
        exit={{ opacity: 0, height: 0 }}
        className="mb-20 overflow-hidden"
    >

        {/* ── HERO ─────────────────────────────────────────────────────── */}
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative rounded-[40px] overflow-hidden mb-6"
        >
            {/* Gradient border */}
            <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-fuchsia-500/40 via-violet-500/20 to-blue-500/30 p-[1px]">
                <div className="absolute inset-0 rounded-[40px] bg-[#07060f]" />
            </div>

            {/* Deep glows */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[40px]">
                <div className="absolute -top-40 -right-40 w-[700px] h-[700px] bg-fuchsia-600/25 blur-[150px] rounded-full" />
                <div className="absolute -bottom-40 -left-20 w-[500px] h-[500px] bg-violet-600/20 blur-[120px] rounded-full" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-fuchsia-400/20 to-transparent" />
                {/* Grid overlay */}
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
            </div>

            <div className="relative z-10 px-10 md:px-20 pt-20 pb-16 text-center">
                {/* Live badge */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-fuchsia-500/40 bg-fuchsia-500/10 shadow-[0_0_40px_rgba(217,70,239,0.3)] mb-8"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-fuchsia-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-fuchsia-400" />
                    </span>
                    <span className="text-xs font-mono tracking-[0.25em] text-fuchsia-300 uppercase font-black">Fully Managed AI Visibility — Limited Spots</span>
                </motion.div>

                <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-display font-black text-white leading-[1.0] tracking-tighter mb-8"
                >
                    Right now,{" "}
                    <span className="relative inline-block">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-violet-300 to-blue-400">your competitors</span>
                    </span>
                    <br />are being recommended.
                    <br />
                    <span className="text-white/30">You are not.</span>
                </motion.h3>

                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="text-gray-300 text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto mb-4"
                >
                    Every day someone asks ChatGPT, Perplexity, or Gemini for a recommendation in your category.{" "}
                    <strong className="text-white font-bold">They get a name — and it isn&apos;t yours.</strong>
                </motion.p>

                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="text-gray-500 text-lg leading-relaxed max-w-2xl mx-auto mb-12"
                >
                    That sale is gone before your website ever loaded. Our fully managed service builds the exact signals AI models use to decide who to trust, cite, and recommend — then executes everything for you.
                </motion.p>

                {/* Trust pills */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="flex flex-wrap justify-center gap-3"
                >
                    {[
                        { icon: <ShieldCheck className="w-4 h-4" />, label: "NDA on Day One", color: "text-green-400 border-green-500/30 bg-green-500/10" },
                        { icon: <Clock className="w-4 h-4" />, label: "Results in 6–8 Weeks", color: "text-blue-400 border-blue-500/30 bg-blue-500/10" },
                        { icon: <Users className="w-4 h-4" />, label: "Dedicated Specialist", color: "text-fuchsia-400 border-fuchsia-500/30 bg-fuchsia-500/10" },
                        { icon: <Globe className="w-4 h-4" />, label: "6+ AI Platforms", color: "text-violet-400 border-violet-500/30 bg-violet-500/10" },
                        { icon: <Award className="w-4 h-4" />, label: "No Lock-In Contracts", color: "text-amber-400 border-amber-500/30 bg-amber-500/10" },
                    ].map(({ icon, label, color }) => (
                        <div key={label} className={clsx("flex items-center gap-2 border px-4 py-2.5 rounded-full text-sm font-semibold backdrop-blur-sm", color)}>
                            {icon}{label}
                        </div>
                    ))}
                </motion.div>
            </div>
        </motion.div>

        {/* ── STAT STRIP ───────────────────────────────────────────────── */}
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6"
        >
            {[
                { stat: "2.5B", label: "ChatGPT prompts every day", sublabel: "Most go to your competitors", glow: "shadow-[inset_0_0_60px_rgba(239,68,68,0.08)]", border: "border-red-500/20", statColor: "text-red-400" },
                { stat: "65%", label: "Google searches end in zero clicks", sublabel: "AI is eating search traffic", glow: "shadow-[inset_0_0_60px_rgba(249,115,22,0.08)]", border: "border-orange-500/20", statColor: "text-orange-400" },
                { stat: "527%", label: "AI-referred traffic growth in 2025", sublabel: "Fastest growing channel", glow: "shadow-[inset_0_0_60px_rgba(234,179,8,0.08)]", border: "border-yellow-500/20", statColor: "text-yellow-400" },
                { stat: "94%", label: "Executives increasing AEO spend", sublabel: "Your competitors already know", glow: "shadow-[inset_0_0_60px_rgba(217,70,239,0.08)]", border: "border-fuchsia-500/20", statColor: "text-fuchsia-400" },
            ].map(({ stat, label, sublabel, glow, border, statColor }, i) => (
                <motion.div
                    key={stat}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className={clsx("relative rounded-3xl border bg-black/50 backdrop-blur-xl p-6 overflow-hidden group hover:scale-[1.02] transition-transform duration-300", border, glow)}
                >
                    <div className={clsx("text-5xl md:text-6xl font-black font-display leading-none mb-2 tabular-nums", statColor)}>{stat}</div>
                    <div className="text-white text-sm font-semibold leading-snug mb-1">{label}</div>
                    <div className="text-gray-600 text-xs">{sublabel}</div>
                </motion.div>
            ))}
        </motion.div>

        {/* ── COST OF WAITING ──────────────────────────────────────────── */}
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-[32px] border border-red-500/25 bg-gradient-to-br from-red-950/30 to-black/60 backdrop-blur-xl overflow-hidden mb-6 p-8 md:p-12"
        >
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-20 -left-20 w-[400px] h-[400px] bg-red-600/15 blur-[100px] rounded-full" />
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-red-500/40 to-transparent" />
            </div>
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                <div className="md:w-3/5 space-y-5">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-red-500/20 border border-red-500/40 flex items-center justify-center">
                            <AlertTriangle className="w-4 h-4 text-red-400" />
                        </div>
                        <span className="text-xs font-mono tracking-[0.2em] text-red-400 uppercase font-bold">The Real Cost of Waiting</span>
                    </div>
                    <h4 className="text-3xl md:text-4xl font-display font-bold text-white leading-tight">
                        Every month you delay is a month your competitor cements their AI authority.
                    </h4>
                    <p className="text-gray-400 leading-relaxed text-lg">
                        AI citations compound exactly like backlinks — brands that build citation authority now become exponentially harder to displace. The early mover window is still open. But not for long.
                    </p>
                    <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-500/10 border border-red-500/20">
                        <Flame className="w-5 h-5 text-red-400 shrink-0" />
                        <p className="text-red-200 text-sm font-medium">
                            <strong>The brands starting today</strong> will be the ones impossible to outrank in 12 months. This is the SEO gold rush moment — but for AI.
                        </p>
                    </div>
                </div>
                <div className="md:w-2/5 space-y-3">
                    {[
                        { label: "Without AI visibility", value: "Invisible to 2.5B daily AI users", bad: true },
                        { label: "With 60 days of execution", value: "Cited across 3–6 AI platforms", bad: false },
                        { label: "With 90-day compounding", value: "The brand AI recommends by default", bad: false },
                    ].map(({ label, value, bad }) => (
                        <div key={label} className={clsx(
                            "flex items-center gap-4 p-4 rounded-2xl border",
                            bad ? "bg-red-500/5 border-red-500/15" : "bg-green-500/5 border-green-500/15"
                        )}>
                            <div className={clsx("w-8 h-8 rounded-full border flex items-center justify-center shrink-0 text-sm font-black",
                                bad ? "bg-red-500/20 border-red-500/30 text-red-400" : "bg-green-500/20 border-green-500/30 text-green-400"
                            )}>
                                {bad ? "✕" : "✓"}
                            </div>
                            <div>
                                <div className="text-gray-500 text-xs font-mono uppercase tracking-wider mb-0.5">{label}</div>
                                <div className={clsx("font-bold text-sm", bad ? "text-red-300" : "text-green-300")}>{value}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>

        {/* ── WHO THIS IS FOR ───────────────────────────────────────────── */}
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 gap-4 mb-6"
        >
            <div className="relative rounded-[28px] overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 via-emerald-500/10 to-transparent rounded-[28px] p-[1px]">
                    <div className="absolute inset-0 rounded-[28px] bg-[#050e09]" />
                </div>
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-green-400/50 to-transparent" />
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-green-500/10 blur-[60px] rounded-full" />
                <div className="relative z-10 p-8">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-2xl bg-green-500/20 border border-green-500/30 flex items-center justify-center">
                            <Trophy className="w-5 h-5 text-green-400" />
                        </div>
                        <div>
                            <div className="text-green-400 font-black text-sm uppercase tracking-wider">This Is Built For You</div>
                            <div className="text-gray-600 text-xs">If any of these are true, keep reading</div>
                        </div>
                    </div>
                    <div className="space-y-3">
                        {[
                            { text: "Being recommended wins your deals — not just being found", bold: "Being recommended" },
                            { text: "Competitors are already showing up in AI results in your category", bold: "Competitors" },
                            { text: "You want execution by experts, not another tool to manage", bold: "execution by experts" },
                            { text: "You see the compounding ROI — AI authority built now is a moat", bold: "compounding ROI" },
                            { text: "One AI-referred client/month easily covers the investment", bold: "One AI-referred client" },
                        ].map(({ text, bold }) => (
                            <div key={text} className="flex items-start gap-3 group/item">
                                <div className="w-5 h-5 rounded-full bg-green-500/25 border border-green-400/40 flex items-center justify-center shrink-0 mt-0.5 group-hover/item:bg-green-500/40 transition-colors">
                                    <Check className="w-3 h-3 text-green-400" strokeWidth={3} />
                                </div>
                                <span className="text-gray-300 text-sm leading-relaxed">
                                    {text.split(bold).map((part, i, arr) => (
                                        i < arr.length - 1 ? <span key={i}>{part}<strong className="text-white">{bold}</strong></span> : part
                                    ))}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="relative rounded-[28px] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-[28px] p-[1px]">
                    <div className="absolute inset-0 rounded-[28px] bg-[#09090f]" />
                </div>
                <div className="relative z-10 p-8">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                            <Eye className="w-5 h-5 text-gray-500" />
                        </div>
                        <div>
                            <div className="text-gray-500 font-black text-sm uppercase tracking-wider">Not Right For You If...</div>
                            <div className="text-gray-700 text-xs">We&apos;d rather be honest upfront</div>
                        </div>
                    </div>
                    <div className="space-y-3">
                        {[
                            "You expect overnight rankings — AI authority takes 6–12 weeks to build properly",
                            "Your product or service isn't genuinely worth recommending",
                            "You want to approve and rewrite every single deliverable",
                            "You're not ready to invest at the level real AI market leadership requires",
                        ].map((item) => (
                            <div key={item} className="flex items-start gap-3">
                                <div className="w-5 h-5 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                                    <span className="text-gray-600 text-[10px] font-black">✕</span>
                                </div>
                                <span className="text-gray-600 text-sm leading-relaxed">{item}</span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-8 p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                        <p className="text-gray-500 text-xs leading-relaxed italic">
                            &ldquo;We only take clients we know we can get results for. If that&apos;s not you yet — run the free audit, follow the roadmap, and come back when you&apos;re ready.&rdquo;
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>

        {/* ── METHODOLOGY ──────────────────────────────────────────────── */}
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-[32px] border border-white/[0.08] bg-[#070712]/80 backdrop-blur-3xl overflow-hidden mb-6"
        >
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
                <div className="absolute -bottom-20 -right-20 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full" />
            </div>

            <div className="relative z-10 p-10 md:p-14">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-14"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/30 bg-violet-500/10 mb-4">
                        <Zap className="w-3 h-3 text-violet-400" />
                        <span className="text-[10px] font-mono tracking-[0.25em] text-violet-400 uppercase font-bold">The Methodology</span>
                    </div>
                    <h4 className="text-3xl md:text-5xl font-display font-bold text-white tracking-tight mb-4">
                        Not a black box.<br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-blue-400"> Here&apos;s every move we make.</span>
                    </h4>
                    <p className="text-gray-500 max-w-xl mx-auto">Exact work. Real deliverables. Measurable outcomes — every single month.</p>
                </motion.div>

                <div className="relative">
                    {/* Connecting line on desktop */}
                    <div className="hidden md:block absolute top-[52px] left-[calc(16.66%-1px)] right-[calc(16.66%-1px)] h-[2px] bg-gradient-to-r from-blue-500/30 via-fuchsia-500/30 to-teal-500/30 z-0" />

                    <div className="grid md:grid-cols-3 gap-6 relative z-10">
                        {[
                            {
                                num: "01",
                                icon: <Search className="w-6 h-6 text-blue-400" />,
                                iconBg: "bg-blue-500/15 border-blue-500/30",
                                glow: "rgba(59,130,246,0.15)",
                                border: "hover:border-blue-500/50",
                                shadow: "hover:shadow-[0_20px_60px_-10px_rgba(59,130,246,0.3)]",
                                accent: "from-blue-500 to-blue-600",
                                title: "Deep AI Visibility Audit",
                                tagline: "Week 1–2",
                                points: [
                                    "Map your citations across 6 major AI platforms",
                                    "Benchmark every competitor in your category",
                                    "Pinpoint exact prompts where you're losing deals",
                                    "Deliver a gap report showing precisely what to build",
                                ],
                            },
                            {
                                num: "02",
                                icon: <Brain className="w-6 h-6 text-fuchsia-400" />,
                                iconBg: "bg-fuchsia-500/15 border-fuchsia-500/30",
                                glow: "rgba(217,70,239,0.15)",
                                border: "hover:border-fuchsia-500/50",
                                shadow: "hover:shadow-[0_20px_60px_-10px_rgba(217,70,239,0.3)]",
                                accent: "from-fuchsia-500 to-purple-600",
                                title: "Citation & Authority Building",
                                tagline: "Month 1–3",
                                points: [
                                    "Publish answer-first content LLMs actively retrieve",
                                    "Place your brand in publications AI models train on",
                                    "Build Reddit presence in communities ChatGPT cites",
                                    "List you on every high-authority directory AI models trust",
                                ],
                            },
                            {
                                num: "03",
                                icon: <TrendingUp className="w-6 h-6 text-teal-400" />,
                                iconBg: "bg-teal-500/15 border-teal-500/30",
                                glow: "rgba(45,212,191,0.15)",
                                border: "hover:border-teal-500/50",
                                shadow: "hover:shadow-[0_20px_60px_-10px_rgba(45,212,191,0.3)]",
                                accent: "from-teal-500 to-emerald-500",
                                title: "Track, Report & Compound",
                                tagline: "Ongoing",
                                points: [
                                    "Weekly AI citation tracking across all platforms",
                                    "Monthly KPI reports with exact score movement",
                                    "Competitor alerts — you know instantly if they move",
                                    "New prompt testing to find emerging opportunities",
                                ],
                            },
                        ].map((step, i) => (
                            <motion.div
                                key={step.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.12 }}
                                className={clsx(
                                    "group relative bg-white/[0.03] border border-white/[0.08] rounded-3xl overflow-hidden transition-all duration-500 cursor-default",
                                    step.border, step.shadow
                                )}
                            >
                                {/* Gradient top bar */}
                                <div className={clsx("h-[3px] w-full bg-gradient-to-r", step.accent)} />

                                <div className="p-7">
                                    {/* Step header */}
                                    <div className="flex items-center justify-between mb-6">
                                        <div className={clsx("w-12 h-12 rounded-2xl border flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_20px_var(--glow)]", step.iconBg)}
                                            style={{ "--glow": step.glow } as React.CSSProperties}>
                                            {step.icon}
                                        </div>
                                        <div className="text-right">
                                            <div className="text-5xl font-black text-white/[0.06] font-display leading-none">{step.num}</div>
                                            <div className="text-[10px] font-mono text-gray-600 uppercase tracking-widest -mt-1">{step.tagline}</div>
                                        </div>
                                    </div>

                                    <h4 className="text-lg font-bold text-white mb-4 leading-snug">{step.title}</h4>

                                    <ul className="space-y-2.5">
                                        {step.points.map((p) => (
                                            <li key={p} className="flex items-start gap-3 text-sm text-gray-500 leading-relaxed group-hover:text-gray-400 transition-colors">
                                                <div className={clsx("w-1 h-1 rounded-full shrink-0 mt-2 opacity-60 group-hover:opacity-100 transition-opacity",
                                                    step.num === "01" && "bg-blue-400",
                                                    step.num === "02" && "bg-fuchsia-400",
                                                    step.num === "03" && "bg-teal-400",
                                                )} />
                                                {p}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>

        {/* ── RESULTS ───────────────────────────────────────────────────── */}
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-[32px] overflow-hidden mb-6"
        >
            <div className="absolute inset-0 bg-gradient-to-br from-violet-900/30 via-[#07060f] to-indigo-900/20 rounded-[32px] border border-violet-500/15" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[250px] bg-violet-500/15 blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-violet-400/40 to-transparent" />

            <div className="relative z-10 p-10 md:p-14">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/30 bg-violet-500/10 mb-4">
                        <Sparkles className="w-3 h-3 text-violet-400" />
                        <span className="text-[10px] font-mono tracking-[0.25em] text-violet-400 uppercase font-bold">Proof It Works</span>
                    </div>
                    <h4 className="text-3xl md:text-5xl font-display font-bold text-white tracking-tight">
                        What clients see after 60–90 days.
                    </h4>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-5">
                    {[
                        {
                            metric: "0 → 14",
                            unit: "AI Citations",
                            platform: "ChatGPT + Perplexity",
                            timeframe: "6 weeks",
                            quote: "We went from completely invisible to showing up in 14 target queries. The Beast Mode report showed us exactly where to focus — we didn't waste a single hour.",
                            name: "Marcus W.",
                            role: "SaaS Founder",
                            stars: 5,
                            gradientFrom: "from-cyan-500",
                            gradientTo: "to-blue-600",
                            border: "border-cyan-500/25",
                            glow: "group-hover:shadow-[0_20px_60px_-10px_rgba(6,182,212,0.25)]",
                            metricColor: "text-cyan-400",
                        },
                        {
                            metric: "#1",
                            unit: "Cited Brand",
                            platform: "Across 3 AI Platforms",
                            timeframe: "10 weeks",
                            quote: "Our competitors were being recommended constantly while we were invisible. After the 90-day roadmap, we're the top cited brand in our category.",
                            name: "Priya S.",
                            role: "Head of Growth",
                            stars: 5,
                            gradientFrom: "from-violet-500",
                            gradientTo: "to-fuchsia-600",
                            border: "border-violet-500/25",
                            glow: "group-hover:shadow-[0_20px_60px_-10px_rgba(139,92,246,0.25)]",
                            metricColor: "text-violet-400",
                        },
                        {
                            metric: "12% → 61%",
                            unit: "AI Visibility Score",
                            platform: "Cross-Platform",
                            timeframe: "8 weeks",
                            quote: "I had no idea we sat at 12% while our top competitor was at 78%. The gap analysis made the ROI case before we even started.",
                            name: "James O.",
                            role: "CMO, Legal Group",
                            stars: 5,
                            gradientFrom: "from-emerald-500",
                            gradientTo: "to-teal-600",
                            border: "border-emerald-500/25",
                            glow: "group-hover:shadow-[0_20px_60px_-10px_rgba(16,185,129,0.25)]",
                            metricColor: "text-emerald-400",
                        },
                    ].map((r, i) => (
                        <motion.div
                            key={r.metric}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className={clsx("group relative bg-black/40 border rounded-3xl overflow-hidden flex flex-col transition-all duration-500", r.border, r.glow)}
                        >
                            {/* Gradient top accent */}
                            <div className={clsx("h-[3px] w-full bg-gradient-to-r", r.gradientFrom, r.gradientTo)} />

                            <div className="p-7 flex flex-col flex-1 gap-5">
                                {/* Big metric */}
                                <div>
                                    <div className={clsx("text-4xl md:text-5xl font-black font-display leading-none tabular-nums", r.metricColor)}>
                                        {r.metric}
                                    </div>
                                    <div className="text-white font-bold mt-1">{r.unit}</div>
                                    <div className="flex items-center gap-2 mt-1.5">
                                        <span className="text-gray-600 text-xs font-mono">{r.platform}</span>
                                        <span className="text-gray-700 text-xs">·</span>
                                        <span className="text-gray-600 text-xs font-mono">{r.timeframe}</span>
                                    </div>
                                </div>

                                {/* Stars */}
                                <div className="flex gap-0.5">
                                    {Array.from({ length: r.stars }).map((_, i) => (
                                        <svg key={i} className="w-4 h-4 text-amber-400 fill-amber-400" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                    ))}
                                </div>

                                <p className="text-gray-400 text-sm leading-relaxed flex-1 italic">&ldquo;{r.quote}&rdquo;</p>

                                <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
                                    <div className={clsx("w-9 h-9 rounded-full bg-gradient-to-br flex items-center justify-center text-white text-xs font-black", r.gradientFrom, r.gradientTo)}>
                                        {r.name.split(" ").map(n => n[0]).join("")}
                                    </div>
                                    <div>
                                        <div className="text-white text-sm font-bold">{r.name}</div>
                                        <div className="text-gray-600 text-xs">{r.role}</div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.div>

        {/* ── RISK REVERSAL ─────────────────────────────────────────────── */}
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-[32px] border border-white/[0.07] bg-black/50 backdrop-blur-3xl overflow-hidden mb-8"
        >
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-indigo-600/5 blur-[100px] rounded-full" />
            </div>

            <div className="relative z-10 p-10 md:p-14">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h4 className="text-3xl md:text-4xl font-display font-bold text-white mb-3">
                        Every reason to hesitate — <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-teal-400">removed.</span>
                    </h4>
                    <p className="text-gray-500 max-w-xl mx-auto">We built this service for clients who have been burned by agencies before. Here&apos;s what makes this different.</p>
                </motion.div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                        {
                            icon: <ShieldCheck className="w-6 h-6" />,
                            iconBg: "bg-green-500/15 border-green-500/30 text-green-400",
                            glow: "group-hover:shadow-[0_0_30px_rgba(34,197,94,0.15)]",
                            border: "group-hover:border-green-500/30",
                            title: "NDA on Day One",
                            desc: "Every engagement starts with a mutual NDA. Your strategy, data, and business details are fully protected from day one.",
                        },
                        {
                            icon: <DollarSign className="w-6 h-6" />,
                            iconBg: "bg-blue-500/15 border-blue-500/30 text-blue-400",
                            glow: "group-hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]",
                            border: "group-hover:border-blue-500/30",
                            title: "ROI Is Obvious",
                            desc: "For most clients, one new AI-referred customer per month covers the entire retainer. Everything beyond that is profit.",
                        },
                        {
                            icon: <Award className="w-6 h-6" />,
                            iconBg: "bg-fuchsia-500/15 border-fuchsia-500/30 text-fuchsia-400",
                            glow: "group-hover:shadow-[0_0_30px_rgba(217,70,239,0.15)]",
                            border: "group-hover:border-fuchsia-500/30",
                            title: "No Lock-In",
                            desc: "Month-to-month by default. We retain clients with results, not contracts. Cancel anytime — no penalties.",
                        },
                        {
                            icon: <Bot className="w-6 h-6" />,
                            iconBg: "bg-violet-500/15 border-violet-500/30 text-violet-400",
                            glow: "group-hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]",
                            border: "group-hover:border-violet-500/30",
                            title: "Humans Execute",
                            desc: "A dedicated AI SEO specialist owns your account. Not a bot, not a template — real strategy, real execution.",
                        },
                    ].map(({ icon, iconBg, glow, border, title, desc }) => (
                        <div key={title} className={clsx(
                            "group relative bg-white/[0.025] border border-white/[0.06] rounded-2xl p-6 transition-all duration-500 space-y-4",
                            glow, border
                        )}>
                            <div className={clsx("w-12 h-12 rounded-xl border flex items-center justify-center transition-transform duration-500 group-hover:scale-110", iconBg)}>
                                {icon}
                            </div>
                            <div>
                                <h5 className="text-white font-bold text-sm mb-2">{title}</h5>
                                <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>

        {/* ── URGENCY + PLAN HEADING ────────────────────────────────────── */}
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12 space-y-4"
        >
            <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-amber-500/30 bg-amber-500/10 shadow-[0_0_30px_rgba(245,158,11,0.15)]">
                <Flame className="w-4 h-4 text-amber-400" />
                <span className="text-sm font-bold text-amber-300">Early Access — Limited Spots Available This Month</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-white">Choose Your Level of AI Dominance</h3>
            <p className="text-gray-500 text-lg max-w-lg mx-auto">All plans are fully managed. You approve the strategy — we handle every deliverable.</p>
        </motion.div>
    </motion.div>
);

export function Pricing() {
    const [isManaged, setIsManaged] = useState(false);
    const activePlans = isManaged ? agencyPlans : softwarePlans;
    const activeUrl = isManaged ? AGENCY_BOOKING_URL : AFFILIATE_URL;

    return (
        <section id="pricing" className="py-32 relative overflow-hidden bg-[#050505] min-h-screen">
            {/* Background Aesthetics */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-violet-500/5 rounded-full blur-[200px]" />
                <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[200px]" />
            </div>

            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-6">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5"
                    >
                        <Zap className="w-3 h-3 text-primary" />
                        <span className="text-[10px] font-mono tracking-[0.2em] text-primary uppercase font-bold">Solutions & Pricing</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight"
                    >
                        How Do You Want To <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Dominate AI Search?</span>
                    </motion.h2>
                </div>

                {/* Toggle Switch */}
                <div className="flex justify-center mb-20 relative z-20">
                    <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 p-1.5 rounded-full inline-flex relative overflow-hidden shadow-[0_0_40px_-10px_rgba(255,255,255,0.1)]">
                        <button
                            onClick={() => setIsManaged(false)}
                            className={clsx(
                                "relative px-8 py-3 flex items-center gap-2 text-sm font-bold tracking-wide rounded-full z-10 transition-colors duration-500",
                                !isManaged ? "text-white" : "text-gray-500 hover:text-gray-300"
                            )}
                        >
                            <BarChart className={clsx("w-4 h-4", !isManaged ? "text-cyan-400" : "text-gray-500")} />
                            Self-Service Software
                        </button>
                        <button
                            onClick={() => setIsManaged(true)}
                            className={clsx(
                                "relative px-8 py-3 flex items-center gap-2 text-sm font-bold tracking-wide rounded-full z-10 transition-colors duration-500",
                                isManaged ? "text-white" : "text-gray-500 hover:text-gray-300"
                            )}
                        >
                            <Target className={clsx("w-4 h-4", isManaged ? "text-fuchsia-400" : "text-gray-500")} />
                            <span>Fully Managed Service</span>
                        </button>
                        
                        {/* Animated Slider Background */}
                        <div
                            className="absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] rounded-full transition-all duration-500 border"
                            style={{ 
                                left: isManaged ? "calc(50% + 3px)" : "6px",
                                backgroundImage: isManaged 
                                    ? "linear-gradient(to right, rgba(168, 85, 247, 0.2), rgba(236, 72, 153, 0.2))" 
                                    : "linear-gradient(to right, rgba(0, 240, 255, 0.15), rgba(59, 130, 246, 0.15))",
                                borderColor: isManaged ? "rgba(217, 70, 239, 0.3)" : "rgba(56, 189, 248, 0.3)",
                                boxShadow: isManaged ? "0 0 20px rgba(217, 70, 239, 0.15)" : "0 0 20px rgba(56, 189, 248, 0.15)"
                            }}
                        />
                    </div>
                </div>

                {/* Dynamic Content Area */}
                <AnimatePresence mode="wait">
                    {isManaged && <ManagedSalesPitch key="managed-pitch" />}

                    {/* Pricing Cards */}
                    <div key={isManaged ? 'managed' : 'self-serve'} className="grid lg:grid-cols-3 gap-6 lg:gap-4 relative z-20 items-center pt-8">
                        {activePlans.map((plan, i) => {
                            const isPopular = plan.popular;
                            return (
                                <motion.div
                                    key={plan.name}
                                    initial={{ opacity: 0, y: 40 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ delay: i * 0.12, duration: 0.5, ease: "easeOut" }}
                                    className={clsx("relative flex w-full", isPopular ? "lg:-mx-2 z-20" : "z-10")}
                                    style={{ perspective: "1200px" }}
                                >
                                    {/* POPULAR BADGE — sits on outer wrapper so overflow-hidden on card can't clip it */}
                                    {isPopular && (
                                        <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-30 w-max">
                                            <div className="relative">
                                                <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-fuchsia-600 blur-[12px] rounded-full opacity-90" />
                                                <div className="relative flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 border border-violet-400/60 shadow-[0_0_30px_rgba(139,92,246,0.7)]">
                                                    <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                                                    <span className="text-white text-[11px] font-black uppercase tracking-[0.2em]">Most Popular</span>
                                                    <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Outer glow for popular */}
                                    {isPopular && (
                                        <div className="absolute -inset-[2px] rounded-[36px] bg-gradient-to-b from-violet-500 via-fuchsia-500 to-indigo-500 opacity-70 blur-[1px] z-0 animate-pulse" style={{ animationDuration: "3s" }} />
                                    )}

                                    <div className={clsx(
                                        "relative w-full flex flex-col rounded-[34px] border backdrop-blur-3xl transition-all duration-500 group overflow-hidden z-10",
                                        isPopular
                                            ? "bg-[#0d0d14] border-violet-500/50 shadow-[0_0_120px_-20px_rgba(139,92,246,0.5)] lg:scale-[1.06]"
                                            : clsx("bg-[#080810] border-white/[0.08] hover:border-white/20 hover:shadow-[0_20px_80px_-20px_rgba(0,0,0,0.8)]", plan.border),
                                        "p-8"
                                    )}>
                                        {/* Background gradient glow inside card */}
                                        <div className={clsx(
                                            "absolute inset-0 opacity-0 transition-opacity duration-700 pointer-events-none",
                                            isPopular ? "opacity-100" : "group-hover:opacity-100"
                                        )}>
                                            <div className={clsx("absolute -top-1/2 -right-1/2 w-full h-full rounded-full blur-[80px]", `bg-gradient-to-bl ${plan.gradient} opacity-20`)} />
                                            <div className={clsx("absolute -bottom-1/2 -left-1/2 w-full h-full rounded-full blur-[80px]", `bg-gradient-to-tr ${plan.gradient} opacity-10`)} />
                                        </div>

                                        {/* 3D top highlight line */}
                                        <div className={clsx(
                                            "absolute top-0 left-8 right-8 h-[1px]",
                                            isPopular
                                                ? "bg-gradient-to-r from-transparent via-violet-400/80 to-transparent"
                                                : "bg-gradient-to-r from-transparent via-white/15 to-transparent"
                                        )} />

                                        <div className={clsx("relative z-10", isPopular ? "pt-5" : "pt-0")}>
                                            {/* Plan name + description */}
                                            <div className="mb-6">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <h3 className={clsx(
                                                        "text-2xl font-bold tracking-tight",
                                                        isPopular ? "text-white" : "text-gray-100"
                                                    )}>{plan.name}</h3>
                                                </div>
                                                <p className="text-gray-500 text-sm leading-relaxed">{plan.description}</p>
                                            </div>

                                            {/* Price */}
                                            <div className="mb-8 pb-8 border-b border-white/[0.06]">
                                                <div className="flex items-end gap-2">
                                                    <span className={clsx(
                                                        "text-6xl font-black tracking-tighter",
                                                        isPopular
                                                            ? "text-transparent bg-clip-text bg-gradient-to-br from-white via-violet-200 to-fuchsia-300"
                                                            : "text-white"
                                                    )}>{plan.price}</span>
                                                    <span className="text-gray-600 text-sm font-mono mb-2">/ mo</span>
                                                </div>
                                            </div>

                                            {/* Features */}
                                            <div className="flex-1 space-y-3 mb-8">
                                                <p className="text-[9px] font-bold text-gray-600 uppercase tracking-[0.25em] mb-5">What's Included</p>
                                                {plan.features.map((feature, idx) => (
                                                    <div key={idx} className="flex items-start gap-3">
                                                        <div className={clsx(
                                                            "w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5",
                                                            isPopular
                                                                ? "bg-gradient-to-br from-violet-500/30 to-fuchsia-500/30 border border-violet-400/40 text-violet-300"
                                                                : "bg-white/5 border border-white/10 text-gray-400"
                                                        )}>
                                                            <Check className="w-3 h-3" strokeWidth={3} />
                                                        </div>
                                                        <span className={clsx(
                                                            "text-sm leading-relaxed transition-colors",
                                                            isPopular ? "text-gray-200" : "text-gray-400 group-hover:text-gray-300"
                                                        )}>{feature}</span>
                                                    </div>
                                                ))}
                                            </div>

                                            {/* CTA Button */}
                                            <a
                                                href={activeUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={clsx(
                                                    "relative w-full py-4 px-6 rounded-2xl flex items-center justify-center gap-2.5 text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-300 overflow-hidden group/btn",
                                                    isPopular
                                                        ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white hover:from-violet-500 hover:to-fuchsia-500 shadow-[0_8px_40px_-8px_rgba(139,92,246,0.7)] hover:shadow-[0_12px_50px_-8px_rgba(139,92,246,0.9)] hover:scale-[1.02]"
                                                        : "bg-white/[0.04] text-gray-300 hover:text-white hover:bg-white/10 border border-white/10 hover:border-white/25"
                                                )}
                                            >
                                                {/* Shimmer sweep */}
                                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700" />
                                                <span className="relative z-10">{plan.ctaText}</span>
                                                <ArrowRight className="w-4 h-4 relative z-10 transition-transform group-hover/btn:translate-x-1" />
                                            </a>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </AnimatePresence>

                {/* Book a Call CTA — Managed/Done-For-You only */}
                {isManaged && <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="mt-16 relative overflow-hidden rounded-[32px] border border-white/10"
                >
                    {/* Gradient background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-violet-900/40 via-fuchsia-900/20 to-indigo-900/40" />
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-fuchsia-500/10 rounded-full blur-[80px] pointer-events-none" />
                    {/* Top shimmer line */}
                    <div className="absolute top-0 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-violet-400/50 to-transparent" />

                    <div className="relative z-10 py-14 px-8 text-center space-y-5">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 backdrop-blur-md">
                            <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" />
                            <span className="text-[11px] font-mono tracking-[0.2em] text-fuchsia-300 uppercase font-bold">Ready to get recommended?</span>
                        </div>
                        <h3 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight">
                            Be the <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-violet-400">#1 Response</span> in AI
                        </h3>
                        <p className="text-gray-400 text-lg max-w-xl mx-auto leading-relaxed">
                            Reach millions of consumers who are using AI to discover new products and brands
                        </p>
                        <div className="pt-2">
                            <a
                                href="https://cal.com/andrius-stockunas-acqsh8/ai-seo-services-call?via=justin"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-gradient-to-r from-fuchsia-600 to-violet-600 text-white font-bold text-base hover:from-fuchsia-500 hover:to-violet-500 hover:scale-[1.03] hover:shadow-[0_12px_50px_-8px_rgba(217,70,239,0.7)] transition-all duration-300 shadow-[0_8px_40px_-8px_rgba(139,92,246,0.5)] relative overflow-hidden group/cta"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/cta:translate-x-full transition-transform duration-700" />
                                <span className="relative z-10">Speak with an AI SEO specialist</span>
                                <ArrowRight className="w-5 h-5 relative z-10 group-hover/cta:translate-x-1 transition-transform duration-300" />
                            </a>
                        </div>
                    </div>
                </motion.div>}

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="mt-8 text-center"
                >
                    <p className="text-[11px] text-gray-500 font-mono uppercase tracking-[0.2em] flex items-center justify-center gap-2">
                        <Lock className="w-3 h-3 text-green-500" />
                        {isManaged ? "Secure agency onboarding. Non-disclosure agreements included." : "Cancel anytime. 3-day free trial on all software tiers."}
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
