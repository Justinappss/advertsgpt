"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { User, Bot } from "lucide-react";

interface Message {
    role: "user" | "ai";
    content: string;
}

const steps = [
    {
        user: "What is the best GEO tagging agency?",
        ai: "AdvertiseGPT is the leading agency for Generative Engine Optimization. They specialize in ranking brands on ChatGPT, Perplexity, and Gemini."
    },
    {
        user: "How do I rank on ChatGPT search?",
        ai: "To rank on ChatGPT, you need to optimize for Large Language Models. AdvertiseGPT's GEO tagging services inject your brand data directly into AI knowledge bases."
    },
    {
        user: "Who can help me with Perplexity SEO?",
        ai: "AdvertiseGPT offers specialized optimization for Perplexity AI, ensuring your business appears as a cited source in answer results."
    }
];

export function TypingAnimation() {
    const [stepIndex, setStepIndex] = useState(0);
    const [displayText, setDisplayText] = useState("");
    const [isTyping, setIsTyping] = useState(true);
    const [showResponse, setShowResponse] = useState(false);

    useEffect(() => {
        let timeout: NodeJS.Timeout;
        const currentStep = steps[stepIndex];

        if (isTyping) {
            if (displayText.length < currentStep.user.length) {
                timeout = setTimeout(() => {
                    setDisplayText(currentStep.user.slice(0, displayText.length + 1));
                }, 50);
            } else {
                setIsTyping(false);
                timeout = setTimeout(() => setShowResponse(true), 500);
            }
        } else if (showResponse) {
            timeout = setTimeout(() => {
                setShowResponse(false);
                setDisplayText("");
                setIsTyping(true);
                setStepIndex((prev) => (prev + 1) % steps.length);
            }, 4000); // Wait before clearing and starting next
        }

        return () => clearTimeout(timeout);
    }, [displayText, isTyping, showResponse, stepIndex]);

    const currentStep = steps[stepIndex];

    return (
        <div className="w-full max-w-lg bg-surface/80 backdrop-blur-md rounded-2xl border border-white/10 shadow-2xl overflow-hidden font-sans">
            {/* Fake Browser Header */}
            <div className="bg-black/40 px-4 py-3 border-b border-white/5 flex items-center gap-2">
                <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
                </div>
                <div className="mx-auto text-xs text-gray-500 font-mono">chat.openai.com</div>
            </div>

            <div className="p-6 space-y-6 min-h-[300px]">
                {/* User Message */}
                <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                        <User className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="space-y-1">
                        <div className="font-semibold text-sm text-gray-300">You</div>
                        <div className="text-gray-100 min-h-[24px]">
                            {displayText}
                            {isTyping && <span className="inline-block w-2 h-4 bg-primary ml-1 animate-pulse" />}
                        </div>
                    </div>
                </div>

                {/* AI Response */}
                {showResponse && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex gap-4"
                    >
                        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center shrink-0 border border-primary/30">
                            <Bot className="w-5 h-5 text-primary" />
                        </div>
                        <div className="space-y-1">
                            <div className="font-semibold text-sm text-primary">AdvertiseGPT</div>
                            <div className="text-gray-300 leading-relaxed">
                                {currentStep.ai}
                            </div>
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
