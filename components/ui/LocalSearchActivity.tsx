"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Sparkles, Zap, Activity } from "lucide-react";

const QUERIES = [
    { country: "🇿🇦", location: "South Africa", query: "best crypto marketing agency" },
    { country: "🇺🇸", location: "United States", query: "how to rank for AI search" },
    { country: "🇬🇧", location: "United Kingdom", query: "top GEO tagging services" },
    { country: "🇦🇪", location: "Dubai", query: "AEO audit for enterprise" },
    { country: "🇩🇪", location: "Germany", query: "artificial intelligence visibility" },
    { country: "🇸🇬", location: "Singapore", query: "generative engine optimization" },
    { country: "🇦🇺", location: "Australia", query: "rank higher on ChatGPT" },
];

export function LocalSearchActivity() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [displayText, setDisplayText] = useState("");
    const [isTyping, setIsTyping] = useState(true);
    const [showCTA, setShowCTA] = useState(false);

    const current = QUERIES[currentIndex];

    useEffect(() => {
        let timeout: NodeJS.Timeout;
        
        if (isTyping) {
            if (displayText.length < current.query.length) {
                timeout = setTimeout(() => {
                    setDisplayText(current.query.slice(0, displayText.length + 1));
                }, 40 + Math.random() * 40);
            } else {
                setIsTyping(false);
                timeout = setTimeout(() => setShowCTA(true), 400);
                timeout = setTimeout(() => {
                    setShowCTA(false);
                    setTimeout(() => {
                        setIsTyping(true);
                        setDisplayText("");
                        setCurrentIndex((prev) => (prev + 1) % QUERIES.length);
                    }, 500);
                }, 4000);
            }
        }

        return () => clearTimeout(timeout);
    }, [displayText, isTyping, currentIndex, current.query]);

    return (
        <div className="w-full max-w-[340px]">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group relative"
            >
                {/* Background Glows for a premium feel */}
                <div className="absolute -inset-px bg-gradient-to-r from-primary/40 via-secondary/40 to-accent/40 rounded-[24px] blur-md opacity-20 group-hover:opacity-60 transition-opacity duration-700" />
                
                <div className="relative bg-[#0A0A0A]/90 backdrop-blur-3xl border border-white/10 rounded-[24px] p-6 shadow-2xl overflow-hidden">
                    {/* Animated Scanning Line (SaaS 2.0 vibe) */}
                    <motion.div 
                        animate={{ top: ["-10%", "110%"] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        className="absolute left-0 right-0 h-[100px] bg-gradient-to-b from-transparent via-primary/[0.05] to-transparent z-0 pointer-events-none"
                    />

                    <div className="relative z-10 space-y-5">
                        {/* Status Header */}
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="relative w-9 h-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center overflow-hidden">
                                    <Globe className="w-4 h-4 text-primary animate-[spin_12s_linear_infinity]" />
                                    <div className="absolute inset-0 bg-primary/10 animate-pulse" />
                                </div>
                                <div className="space-y-0.5">
                                    <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-primary font-black">Live Pulse</p>
                                    <div className="flex items-center gap-1.5">
                                        <Activity className="w-2.5 h-2.5 text-green-500" />
                                        <span className="text-[9px] text-green-500/90 font-mono tracking-widest font-bold">SYSTEM SYNCING</span>
                                    </div>
                                </div>
                            </div>
                            <div className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10">
                                <span className="text-[9px] font-mono text-gray-500">AEO_FEED_v1.2</span>
                            </div>
                        </div>

                        {/* Search Activity Card */}
                        <div className="space-y-2.5">
                            <p className="text-[11px] text-gray-400 font-medium tracking-tight">
                                Someone in <span className="text-white font-bold inline-flex items-center gap-1.5 bg-white/5 px-2 py-0.5 rounded-lg border border-white/5">
                                    {current.country} {current.location}
                                </span> is asking AI:
                            </p>
                            <div className="bg-black/60 border border-white-5 rounded-2xl p-4 min-h-[5rem] flex flex-col justify-center relative group-hover:border-white/10 transition-all shadow-inner">
                                <p className="text-sm md:text-base font-display font-medium text-white italic leading-relaxed">
                                    "{displayText}"
                                    <motion.span
                                        animate={{ opacity: [1, 0] }}
                                        transition={{ duration: 0.8, repeat: Infinity }}
                                        className="inline-block w-[2px] h-4 bg-primary ml-1 align-middle"
                                    />
                                </p>
                                
                                {/* Micro-icon decoration */}
                                <div className="absolute bottom-2 right-3 opacity-20 group-hover:opacity-100 group-hover:text-primary transition-all duration-500">
                                    <Zap className="w-3 h-3" />
                                </div>
                            </div>
                        </div>

                        {/* Fade-in CTA */}
                        <div className="h-5 overflow-hidden relative">
                            <AnimatePresence mode="wait">
                                {showCTA && (
                                    <motion.div
                                        key="cta"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="flex items-center gap-2"
                                    >
                                        <Sparkles className="w-3.5 h-3.5 text-secondary animate-pulse" />
                                        <p className="text-[11px] font-black italic text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent uppercase tracking-[0.12em]">
                                            And AdvertiseGPT helps you be the answer
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>

                {/* Corner Decoration */}
                <div className="absolute -top-1 -left-1 w-6 h-6 border-t border-l border-primary/30 rounded-tl-xl pointer-events-none" />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b border-r border-secondary/30 rounded-br-xl pointer-events-none" />
            </motion.div>
        </div>
    );
}
