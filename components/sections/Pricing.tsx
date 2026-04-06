"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Sparkles, ArrowRight, Zap, Target, Search, BarChart, Bot, ShieldCheck, Clock, Lock, Brain, Network, TrendingUp } from "lucide-react";
import { clsx } from "clsx";

const AFFILIATE_URL = "https://app.aiclicks.io/welcome?via=justin";
const AGENCY_BOOKING_URL = "mailto:hello@advertisegpt.ai?subject=AdvertiseGPT%20Agency%20Inquiry";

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
        description: "Kickstart your AI visibility with foundational PR + SEO.",
        price: "$1,999",
        popular: false,
        features: [
            "Full AI Tracking Tools Setup",
            "3 LLMs Visibility Audit",
            "5 AI Optimized Blogs Authored",
            "Off-site citation opportunities list",
            "Custom AI Content Calendar",
            "30 Dedicated Execution Hours",
        ],
        ctaText: "Book Your Strategy Call",
        gradient: "from-emerald-400 to-teal-500",
        border: "border-teal-500/30",
        bgHover: "hover:bg-teal-500/10",
    },
    {
        name: "Growth",
        description: "Aggressive multi-platform optimization for real rankings.",
        price: "$3,699",
        popular: true,
        features: [
            "6 LLMs Visibility Audit",
            "7 AI Optimized Blogs Authored",
            "3 High-Authority Backlinks",
            "Active Reddit Webutation™ Mgt",
            "5 Contextual Community Mentions",
            "50 Dedicated Execution Hours",
        ],
        ctaText: "Build A Custom Campaign",
        gradient: "from-violet-400 to-fuchsia-500",
        border: "border-fuchsia-500/40",
        bgHover: "hover:bg-fuchsia-500/10",
    },
    {
        name: "Optimization Pro",
        description: "Total domination across ChatGPT, Perplexity, and Gemini.",
        price: "$5,999",
        popular: false,
        features: [
            "10 High-Authority Backlinks",
            "10 AI Optimized Blogs Authored",
            "20 Contextual Reddit Mentions",
            "10 Industry Directory Placements",
            "VIP Account Management & KPIs",
            "80 Dedicated Execution Hours",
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
        <div className="relative p-10 md:p-16 rounded-[40px] border border-white/10 bg-black/40 backdrop-blur-3xl overflow-hidden shadow-2xl mb-12 group">
            {/* Animated Glow Container */}
            <div className="absolute inset-0 pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity duration-1000">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-fuchsia-500/20 to-transparent blur-[120px] rounded-full translate-x-1/3 -translate-y-1/3 mix-blend-screen animate-pulse-slow" />
                <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-gradient-to-tr from-blue-500/20 to-transparent blur-[120px] rounded-full -translate-x-1/3 translate-y-1/3 mix-blend-screen" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8 mb-20">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 shadow-[0_0_30px_rgba(217,70,239,0.3)] backdrop-blur-md">
                    <Sparkles className="w-4 h-4 text-fuchsia-400" />
                    <span className="text-xs font-mono tracking-[0.2em] text-fuchsia-400 uppercase font-black">AI SEO Agency Services</span>
                </div>
                
                <h3 className="text-5xl md:text-7xl font-display font-bold text-white leading-tight tracking-tight">
                    Old search is dying. <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-purple-400 to-blue-400">
                        AI picks the winners.
                    </span>
                </h3>
                
                <p className="text-gray-300 leading-relaxed text-xl max-w-3xl mx-auto font-light">
                    Large language models are changing how people find and trust brands. Today, more than <strong className="text-white font-semibold">2 billion customers use AI</strong> to discover new products. If you aren't the default answer in ChatGPT, Perplexity, and Gemini—your competitor is.
                </p>
                
                <div className="pt-6 flex flex-wrap justify-center gap-6 text-sm font-semibold text-gray-400">
                    <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-xl border border-white/5">
                        <Check className="w-5 h-5 text-green-400" /> 24/7 Expert Support
                    </div>
                    <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-xl border border-white/5">
                        <Star className="w-5 h-5 text-yellow-400" /> Trusted by 300+ Brands
                    </div>
                    <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-xl border border-white/5">
                        <TrendingUp className="w-5 h-5 text-blue-400" /> Maximum Visibility Growth
                    </div>
                </div>
            </div>

            {/* The 3 Step Framework Grid */}
            <div className="relative z-10">
                <div className="text-center mb-10">
                    <h4 className="text-2xl font-display font-bold text-white mb-2">A 3-Step Framework To Optimize For LLMs</h4>
                    <p className="text-gray-400 text-sm">We mix classic SEO with content built explicitly for large language models.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {[
                        { 
                            num: "01",
                            title: "Brand Audit", 
                            desc: "We start by mapping your current AI visibility, analyzing how often you appear in LLMs answers. This gives us a precise roadmap of what needs to be fixed, improved, or created.", 
                            icon: <Search className="w-8 h-8 text-blue-400" />, 
                            bg: "from-blue-500/20 to-transparent", 
                            border: "hover:border-blue-500/50 hover:shadow-[0_0_40px_rgba(59,130,246,0.3)]" 
                        },
                        { 
                            num: "02",
                            title: "AI-Optimized Content", 
                            desc: "We produce content crafted specifically for AI models. We reinforce this with citation-worthy sources and high-authority mentions that help AI systems trust and reference your brand.", 
                            icon: <Brain className="w-8 h-8 text-fuchsia-400" />, 
                            bg: "from-fuchsia-500/20 to-transparent", 
                            border: "hover:border-fuchsia-500/50 hover:shadow-[0_0_40px_rgba(217,70,239,0.3)]" 
                        },
                        { 
                            num: "03",
                            title: "Optimization & Tracking", 
                            desc: "You get access to a custom AI visibility dashboard, weekly progress updates, and continuous optimization cycles. We monitor ranking shifts, citation changes, and new AI opportunities.", 
                            icon: <Network className="w-8 h-8 text-teal-400" />, 
                            bg: "from-teal-500/20 to-transparent", 
                            border: "hover:border-teal-500/50 hover:shadow-[0_0_40px_rgba(45,212,191,0.3)]" 
                        }
                    ].map((step, i) => (
                        <div 
                            key={step.title} 
                            className={clsx(
                                "group bg-white/[0.03] backdrop-blur-xl border border-white/10 p-8 rounded-3xl transition-all duration-500 relative overflow-hidden",
                                step.border
                            )}
                        >
                            <div className={clsx("absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-[40px] rounded-full pointer-events-none", step.bg)} />
                            
                            <div className="text-4xl font-black text-white/5 absolute top-6 right-6 font-display pointer-events-none">{step.num}</div>
                            
                            <div className="w-16 h-16 rounded-2xl bg-black/50 border border-white/5 flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 transition-transform duration-500">
                                {step.icon}
                            </div>
                            
                            <h4 className="text-xl font-bold text-white mb-3 relative z-10">{step.title}</h4>
                            <p className="text-gray-400 text-sm leading-relaxed relative z-10">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
            
            {/* The 4 Pillars of Success */}
            <div className="mt-12 pt-12 border-t border-white/5 relative z-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                 {[
                     { title: "Visibility Growth", desc: "Grow your visibility in organic search and AI search simultaneously." },
                     { title: "Content Optimization", desc: "Mix classic SEO with content built explicitly for large language models." },
                     { title: "Competitor Benchmarking", desc: "Know exactly where you stand and what competitors are doing." },
                     { title: "AI Sources Coverage", desc: "Appear in the websites, reviews, and directories AI models actively trust." },
                 ].map((pillar) => (
                    <div key={pillar.title} className="bg-black/20 border border-white/5 p-5 rounded-2xl hover:bg-white/5 transition-colors">
                        <div className="flex items-center gap-2 mb-2">
                            <Check className="w-4 h-4 text-green-400" />
                            <h5 className="text-white font-bold text-sm">{pillar.title}</h5>
                        </div>
                        <p className="text-gray-500 text-xs leading-relaxed pl-6">{pillar.desc}</p>
                    </div>
                 ))}
            </div>
        </div>

        <div className="text-center mb-12">
            <h3 className="text-3xl font-display font-bold text-white">Choose Your Managed Optimization Plan</h3>
            <p className="text-gray-400 mt-4 text-lg">We handle the work so you don't have to. Cancel anytime.</p>
        </div>
    </motion.div>
);

// We need a tiny custom Star component since we didn't import it at the top
const Star = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
  </svg>
)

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
                                                target={isManaged ? "_self" : "_blank"}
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
