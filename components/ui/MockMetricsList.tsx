"use client";

import { motion } from "framer-motion";

export function MockMetricsList() {
    return (
        <div className="w-full max-w-sm space-y-3">
            {[
                { type: "SOCIAL MEDIA", title: "Top 10 CRM Tools 2026", url: "linkedin.com/pulse/...", prompts: "1,240", topics: "14", freq: "88%", badge: "HIGH FREQUENCY", color: "blue", mentioned: true },
                { type: "BLOG POST", title: "Best B2B Software Guide", url: "blog.g2.com/b2b...", prompts: "412", topics: "6", freq: "32%", badge: "GROWING", color: "purple", mentioned: false },
                { type: "LISTICLE", title: "Top AI Agents for Sales", url: "techradar.com/...", prompts: "2,890", topics: "28", freq: "94%", badge: "CRITICAL", color: "red", mentioned: true }
            ].map((row, i) => (
                <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.15 }}
                    className="flex flex-col gap-3 p-4 rounded-xl border border-white/10 bg-black/40 backdrop-blur-xl relative overflow-hidden group"
                >
                    <div className="absolute top-0 left-0 w-1 h-full bg-white/10 group-hover:bg-white/30 transition-colors" />
                    
                    <div className="flex justify-between items-start pl-2">
                        <div className="space-y-1 block">
                            <span className="px-1.5 py-0.5 rounded text-[8px] font-bold tracking-wider bg-white/5 text-gray-400 uppercase">
                                {row.type}
                            </span>
                            <h4 className="text-sm font-bold text-white truncate w-40">{row.title}</h4>
                            <p className="text-[10px] font-mono text-gray-500 truncate w-40">{row.url}</p>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-[8px] font-bold text-${row.color}-400 bg-${row.color}-500/10`}>
                            {row.badge}
                        </span>
                    </div>

                    <div className="grid grid-cols-4 gap-2 border-t border-white/5 pt-3 pl-2">
                        <div className="flex flex-col">
                            <span className="text-[8px] text-gray-500 font-bold uppercase">Prompts</span>
                            <span className={`text-sm font-display font-bold text-${row.color}-400`}>{row.prompts}</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[8px] text-gray-500 font-bold uppercase">Topics</span>
                            <span className="text-sm font-display font-bold text-purple-400">{row.topics}</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[8px] text-gray-500 font-bold uppercase">Freq</span>
                            <span className="text-sm font-display font-bold text-blue-400">{row.freq}</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[8px] text-gray-500 font-bold uppercase">Status</span>
                            <div className="flex items-center gap-1 mt-1">
                                <div className={`w-1.5 h-1.5 rounded-full ${row.mentioned ? 'bg-emerald-500' : 'bg-red-500'}`} />
                                <span className="text-[9px] text-gray-300">{row.mentioned ? 'Mentioned' : 'Missing'}</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
