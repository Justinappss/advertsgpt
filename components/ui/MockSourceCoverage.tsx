"use client";

import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle2 } from "lucide-react";

export function MockSourceCoverage() {
    return (
        <div className="relative w-full max-w-sm rounded-xl border border-white/10 bg-black/40 p-4 shadow-2xl overflow-hidden backdrop-blur-xl">
            <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-white tracking-wide">Source Coverage</span>
                <span className="px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 text-[10px] font-bold">3 gaps found</span>
            </div>

            <div className="grid grid-cols-5 text-[10px] text-gray-500 font-mono tracking-wider mb-2 px-2">
                <div className="col-span-3">Domain</div>
                <div className="col-span-1 text-center">You</div>
                <div className="col-span-1 text-center">Comp.</div>
            </div>

            <div className="space-y-2">
                {[
                    { domain: "reddit.com/r/startups", you: false, comp: true, delay: 0.1 },
                    { domain: "techcrunch.com", you: false, comp: true, delay: 0.2 },
                    { domain: "producthunt.com", you: true, comp: true, delay: 0.3 }
                ].map((row, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: row.delay }}
                        className="grid grid-cols-5 items-center p-2 rounded-lg bg-white/5 border border-white/5"
                    >
                        <div className="col-span-3 flex items-center gap-2">
                            <div className="w-3 h-3 rounded bg-white/10" />
                            <span className="text-xs text-gray-300 truncate">{row.domain}</span>
                        </div>
                        <div className="col-span-1 flex justify-center">
                            {row.you ? (
                                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                            ) : (
                                <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                            )}
                        </div>
                        <div className="col-span-1 flex justify-center">
                            {row.comp ? (
                                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                            ) : (
                                <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="mt-4 pt-4 border-t border-white/10">
                <div className="flex justify-between text-[10px] font-bold mb-1.5">
                    <span className="text-gray-400">Your coverage</span>
                    <span className="text-blue-400">40%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: "40%" }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                    />
                </div>
            </div>
        </div>
    );
}
