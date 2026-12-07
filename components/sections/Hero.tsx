"use client";

import { motion } from "framer-motion";
import { Button } from "../ui/Button";
import { ArrowRight, Sparkles } from "lucide-react";
import { HeroAnimation } from "../ui/HeroAnimation";
import Spline from '@splinetool/react-spline';

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#050505]">
            {/* Spline 3D Man — Interactive Background Layer */}
            <div className="absolute inset-0 z-[5] opacity-70 overflow-hidden" style={{ clipPath: 'inset(0 0 40px 0)' }}>
                <Spline
                    scene="https://prod.spline.design/0XisUlnJ-kxZIYPT/scene.splinecode"
                    style={{ width: '100%', height: 'calc(100% + 40px)' }}
                />
                {/* Secure overlay for watermark */}
                <div className="absolute bottom-0 right-0 w-48 h-16 bg-[#050505] z-[10] pointer-events-none" />
            </div>

            {/* Background Gradient Blurs */}
            <div className="absolute inset-0 z-[2] pointer-events-none">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow delay-1000" />
                {/* Left-side fade so text is always readable */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/70 to-transparent" />
            </div>

            <div className="container px-6 relative z-[15] grid lg:grid-cols-2 gap-16 items-center pointer-events-none">
                {/* Left: Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-8"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-black/40 backdrop-blur-md pointer-events-auto">
                        <Sparkles className="w-4 h-4 text-primary" />
                        <span className="text-xs font-mono tracking-wider text-gray-300">GEO TAGGING EXPERTS</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight drop-shadow-2xl">
                        We Get You Ranked on <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary">
                            Artificial Intelligence.
                        </span>
                    </h1>

                    <p className="text-lg md:text-xl text-gray-300 max-w-xl leading-relaxed drop-shadow-lg">
                        Don't just rank on Google. We ensure your business is the
                        <span className="text-white font-semibold"> top recommendation </span>
                        when users ask ChatGPT, Perplexity, and Gemini for advice.
                    </p>

                    <div className="flex flex-wrap gap-4 pt-2 pointer-events-auto">
                        <Button 
                            variant="glow" 
                            size="lg" 
                            icon={<ArrowRight className="w-5 h-5" />}
                            onClick={() => document.getElementById('score')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            Start Ranking Today
                        </Button>
                        <Button 
                            variant="outline" 
                            size="lg" 
                            className="backdrop-blur-md bg-white/5 border-white/10"
                            onClick={() => document.getElementById('what-we-do')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            See How It Works
                        </Button>
                    </div>

                    <div className="border-t border-white/10 pt-8 mt-8 flex items-center gap-8 backdrop-blur-sm p-4 rounded-2xl bg-black/20 w-fit">
                        <div>
                            <div className="text-3xl font-bold text-white mb-1">40%</div>
                            <div className="text-sm text-gray-400 font-mono">Search Traffic Moving to AI</div>
                        </div>
                        <div className="w-px h-12 bg-white/10" />
                        <div>
                            <div className="text-3xl font-bold text-white mb-1">#1</div>
                            <div className="text-sm text-gray-400 font-mono">Ranking Strategy for 2026</div>
                        </div>
                    </div>
                </motion.div>

                {/* Right: Restored HeroAnimation Chat Box */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative flex justify-center lg:justify-end xl:-mr-12 h-full min-h-[500px] pointer-events-auto"
                >
                    <HeroAnimation />
                </motion.div>
            </div>
        </section>
    );
}
