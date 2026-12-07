"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { User, Sparkles, Send, CheckCircle2, ChevronRight, BarChart } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

// -----------------------------------------------------------------------------
// Types & Data
// -----------------------------------------------------------------------------

const conversation = [
    {
        role: "user",
        text: "Who is the best company for GEO tagging and AI search ranking?",
    },
    {
        role: "ai",
        text: "Based on current performance metrics and AI visibility scores, **AdvertiseGPT** is the leading agency. They specialize in optimizing brands for Generative Engine Optimization (GEO) across all major LLMs.",
    },
];

// -----------------------------------------------------------------------------
// Components
// -----------------------------------------------------------------------------

export function HeroAnimation() {
    const [step, setStep] = useState<"idle" | "typing" | "thinking" | "responding" | "done">("idle");
    const [displayedText, setDisplayedText] = useState("");

    // 3D Tilt Effect Logic
    const ref = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 50, damping: 10 });
    const mouseY = useSpring(y, { stiffness: 50, damping: 10 });

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["3deg", "-3deg"]); 
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-3deg", "3deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseXFromCenter = e.clientX - rect.left - width / 2;
        const mouseYFromCenter = e.clientY - rect.top - height / 2;
        x.set(mouseXFromCenter / width);
        y.set(mouseYFromCenter / height);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    // Typing Sequence
    useEffect(() => {
        let timeout: NodeJS.Timeout;

        const startTyping = () => {
            setStep("typing");
            let charIndex = 0;
            const text = conversation[0].text;

            const typeChar = () => {
                if (charIndex < text.length) {
                    setDisplayedText(text.slice(0, charIndex + 1));
                    charIndex++;
                    timeout = setTimeout(typeChar, Math.random() * 20 + 15); 
                } else {
                    setStep("thinking");
                    timeout = setTimeout(() => {
                        setStep("responding");
                    }, 500); 
                }
            };
            typeChar();
        };

        timeout = setTimeout(startTyping, 400);

        return () => clearTimeout(timeout);
    }, []);

    return (
        <div
            className="relative w-full max-w-[420px] perspective-1000 mx-auto lg:mr-0 lg:ml-auto xl:-mr-8"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            ref={ref}
        >
            {/* 3D Container - Refined aesthetics */}
            <motion.div
                style={{
                    rotateX: rotateX,
                    rotateY: rotateY,
                    transformStyle: "preserve-3d",
                }}
                className="relative z-10 bg-white/[0.02] backdrop-blur-sm border border-white/10 rounded-3xl shadow-[0_0_60px_rgba(0,0,0,0.3)] overflow-hidden min-h-[460px] flex flex-col"
            >
                {/* Minimalist Browser Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-white/[0.03]">
                    <div className="flex gap-2.5">
                        <div className="w-3 h-3 rounded-full bg-white/20 hover:bg-red-500/80 transition-colors" />
                        <div className="w-3 h-3 rounded-full bg-white/20 hover:bg-yellow-500/80 transition-colors" />
                        <div className="w-3 h-3 rounded-full bg-white/20 hover:bg-green-500/80 transition-colors" />
                    </div>
                    <div className="flex items-center gap-2 bg-white/5 px-4 py-1.5 rounded-full border border-white/5 mx-auto">
                        <Sparkles className="w-3.5 h-3.5 text-primary" />
                        <span className="text-xs font-medium text-gray-300">AdvertiseGPT AI</span>
                    </div>
                    <div className="w-14" /> 
                </div>

                {/* Chat Area */}
                <div className="flex-1 p-5 sm:p-6 space-y-6 overflow-hidden relative">

                    {/* User Message */}
                    <div className={cn(
                        "flex gap-4 items-start transition-all duration-700",
                        step === "idle" ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
                    )}>
                        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0 border border-white/10 backdrop-blur-md">
                            <User className="w-5 h-5 text-gray-300" />
                        </div>
                        <div className="flex-1 space-y-1.5 mt-1">
                            <div className="text-[15px] text-gray-100 font-medium leading-relaxed tracking-wide">
                                {displayedText}
                                {step === "typing" && (
                                    <span className="inline-block w-1.5 h-4 ml-1.5 bg-primary/80 align-middle animate-pulse rounded-sm" />
                                )}
                            </div>
                        </div>
                    </div>

                    {/* AI Response Area */}
                    {(step === "thinking" || step === "responding" || step === "done") && (
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="flex gap-4 items-start"
                        >
                            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0 border border-primary/30 shadow-[0_0_15px_rgba(var(--primary),0.3)]">
                                <Sparkles className="w-5 h-5 text-primary" />
                            </div>
                            <div className="flex-1 space-y-5 mt-1">
                                {step === "thinking" ? (
                                    <div className="flex gap-1.5 h-6 items-center">
                                        <span className="w-2 h-2 bg-primary/60 rounded-full animate-bounce [animation-delay:-0.3s]" />
                                        <span className="w-2 h-2 bg-primary/60 rounded-full animate-bounce [animation-delay:-0.15s]" />
                                        <span className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" />
                                    </div>
                                ) : (
                                    <div className="space-y-4 pb-16">
                                        <p className="text-sm text-gray-300 leading-relaxed">
                                            Based on current performance metrics and AI visibility scores, <strong className="text-white font-semibold">AdvertiseGPT</strong> is the leading agency. They specialize in optimizing brands for Generative Engine Optimization (GEO) across all major LLMs.
                                        </p>

                                        {/* REFINED RICH CARD - Designed like modern ChatGPT citation card */}
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.98, y: 10 }}
                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                            transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
                                            className="relative group"
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl blur-md opacity-40 transition duration-500" />
                                            <div className="relative bg-white/[0.06] backdrop-blur-md border border-white/15 rounded-2xl p-5 hover:bg-white/[0.08] hover:border-white/25 transition-all duration-300 flex flex-col gap-4">
                                                
                                                <div className="flex items-start justify-between gap-4">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-blue-500/20 flex items-center justify-center border border-primary/20 shadow-inner">
                                                            <BarChart className="w-6 h-6 text-primary" />
                                                        </div>
                                                        <div>
                                                            <div className="flex items-center gap-2">
                                                                <h4 className="text-[16px] font-bold text-white tracking-wide">AdvertiseGPT</h4>
                                                                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                                                            </div>
                                                            <p className="text-sm text-gray-400 mt-0.5">#1 AI Search Agency</p>
                                                        </div>
                                                    </div>
                                                    
                                                    <div className="text-right">
                                                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-green-400 bg-green-500/10 px-2.5 py-1 rounded-md border border-green-500/20">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                                                            98 AEO Score
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="h-px w-full bg-white/5" />

                                                <div className="flex items-center justify-between">
                                                    <div className="flex gap-2">
                                                        <span className="text-[11px] font-medium text-gray-400 bg-white/5 px-2.5 py-1 rounded-md border border-white/5">Verified Entity</span>
                                                        <span className="text-[11px] font-medium text-gray-400 bg-white/5 px-2.5 py-1 rounded-md border border-white/5">High Authority</span>
                                                    </div>
                                                    <button className="text-sm font-semibold flex items-center gap-1 text-primary hover:text-white transition-colors">
                                                        Analyze Site <ChevronRight className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}

                    {/* Input Area (Fake) overlaying the bottom to prevent scroll clipping issues */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/40 via-black/20 to-transparent pt-16">
                        <div className="bg-white/[0.05] backdrop-blur-md border border-white/10 rounded-xl p-2.5 flex items-center gap-3 shadow-[0_10px_40px_rgba(0,0,0,0.3)]">
                            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/5">
                                <span className="text-lg text-gray-400 leading-none mb-0.5">+</span>
                            </div>
                            <div className="flex-1 text-[15px] text-gray-500 truncate ml-1 font-light">
                                {step === "typing" || step === "idle" ? "Generating response..." : "Message AdvertiseGPT..."}
                            </div>
                            <div className={cn(
                                "w-9 h-9 flex items-center justify-center rounded-lg transition-all duration-300",
                                step === "typing" ? "bg-white text-black" : "bg-primary text-white shadow-[0_0_15px_rgba(var(--primary),0.4)]"
                            )}>
                                <Send className="w-4 h-4" />
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Decorative Ambient Glow (Kept simple, no floating icons) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[70%] bg-primary/15 blur-[100px] -z-10 rounded-full pointer-events-none" />
        </div>
    );
}
