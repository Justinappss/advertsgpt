"use client";

import { motion } from "framer-motion";

export function MockVisibilityChart() {
    return (
        <div className="relative w-full max-w-sm rounded-xl border border-white/10 bg-black/40 p-4 shadow-2xl overflow-hidden backdrop-blur-xl">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
                    <span className="text-xs font-mono text-gray-400">All Models</span>
                </div>
                <div className="px-2 py-1 rounded bg-white/5 border border-white/10 text-[10px] text-gray-400">7 Days</div>
            </div>

            {/* Glowing Chart Lines container */}
            <div className="h-32 relative flex items-end justify-between px-2">
                {/* Horizontal reference lines */}
                <div className="absolute inset-0 flex flex-col justify-between">
                    {[100, 75, 50, 25, 0].map(val => (
                        <div key={val} className="w-full h-px bg-white/5" />
                    ))}
                </div>

                {/* Simulated SVG Graph Lines */}
                <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                    <motion.path 
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        d="M 0 50 Q 25 40, 50 45 T 100 30" 
                        fill="none" 
                        stroke="#3b82f6" 
                        strokeWidth="2"
                    />
                    <motion.path 
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                        d="M 0 70 Q 30 75, 60 60 T 100 65" 
                        fill="none" 
                        stroke="#10b981" 
                        strokeWidth="2"
                    />
                    <motion.path 
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut", delay: 0.4 }}
                        d="M 0 85 Q 40 80, 70 85 T 100 80" 
                        fill="none" 
                        stroke="#f59e0b" 
                        strokeWidth="2"
                    />
                </svg>

                {/* Floating tooltip */}
                <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5, duration: 0.5 }}
                    className="absolute top-4 left-1/4 px-3 py-1.5 rounded-lg bg-white/10 border border-white/20 backdrop-blur-md shadow-lg flex flex-col gap-0.5"
                >
                    <span className="text-[10px] font-bold text-white">Brand: 22.9% visibility</span>
                </motion.div>
            </div>
            
            {/* Legend */}
            <div className="mt-4 flex items-center justify-between text-[10px] font-mono text-gray-500">
                <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-blue-500"/>ChatGPT</span>
                <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500"/>Perplexity</span>
                <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-amber-500"/>Gemini</span>
            </div>
        </div>
    );
}
