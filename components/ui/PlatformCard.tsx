"use client";

import { motion } from "framer-motion";
import { Check, X, AlertTriangle, ChevronDown, TrendingUp } from "lucide-react";
import { useState } from "react";
import { clsx } from "clsx";

interface PlatformCardProps {
    platform: {
        name: string;
        score: number;
        potentialScore: number;
        status: "excellent" | "good" | "fair" | "poor";
        color: string;
        icon: React.ReactNode;
        findings: {
            type: "success" | "warning" | "error";
            message: string;
        }[];
    };
    delay?: number;
}

export function PlatformCard({ platform, delay = 0 }: PlatformCardProps) {
    const [expanded, setExpanded] = useState(false);

    const statusConfig = {
        excellent: { bg: "bg-green-500/10", border: "border-green-500/30", text: "text-green-400" },
        good: { bg: "bg-blue-500/10", border: "border-blue-500/30", text: "text-blue-400" },
        fair: { bg: "bg-yellow-500/10", border: "border-yellow-500/30", text: "text-yellow-400" },
        poor: { bg: "bg-red-500/10", border: "border-red-500/30", text: "text-red-400" },
        unavailable: { bg: "bg-gray-500/10", border: "border-gray-500/30", text: "text-gray-400" },
        error: { bg: "bg-red-500/10", border: "border-red-600/50", text: "text-red-500" },
    };

    const config = statusConfig[platform.status as keyof typeof statusConfig] || statusConfig.unavailable;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, type: "spring", stiffness: 100 }}
            className={clsx(
                "group relative bg-white/[0.03] backdrop-blur-xl rounded-2xl border transition-all duration-500",
                config.border,
                expanded ? "shadow-[0_0_40px_-15px_rgba(255,255,255,0.1)] border-white/20" : "hover:bg-white/[0.05] hover:border-white/20"
            )}
        >
            {/* Header */}
            <div
                className="p-6 cursor-pointer"
                onClick={() => setExpanded(!expanded)}
            >
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div
                            className="w-14 h-14 rounded-xl flex items-center justify-center border transition-transform duration-500 group-hover:scale-110"
                            style={{
                                backgroundColor: `${platform.color}15`,
                                borderColor: `${platform.color}30`,
                                boxShadow: `0 0 20px ${platform.color}10`
                            }}
                        >
                            {/* Make icon slightly larger and add glow */}
                            <div className="scale-110 drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]">
                                {platform.icon}
                            </div>
                        </div>
                        <div>
                            <h3 className="font-display font-bold text-white text-lg tracking-tight">{platform.name}</h3>
                            <div className="flex items-center gap-2 mt-1">
                                <div className={clsx("w-1.5 h-1.5 rounded-full animate-pulse", config.text.replace('text-', 'bg-'))} />
                                <p className={clsx("text-[10px] font-bold uppercase tracking-[0.2em]", config.text)}>
                                    {platform.status}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="text-right">
                            <div className="flex items-baseline gap-0.5">
                                <span className="text-3xl font-display font-bold text-white">{platform.score}</span>
                                <span className="text-gray-500 text-xs font-medium opacity-50 pr-2">%</span>
                                <div className="inline-flex flex-col items-center">
                                    <span className="text-[10px] text-primary font-bold">-{platform.potentialScore}%</span>
                                    <TrendingUp className="w-2.5 h-2.5 text-primary" />
                                </div>
                            </div>
                            <div className="text-[10px] text-gray-500 font-mono uppercase tracking-widest leading-none">Visibility</div>
                        </div>
                        <motion.div
                            animate={{ rotate: expanded ? 180 : 0 }}
                            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                            className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center"
                        >
                            <ChevronDown className="w-4 h-4 text-gray-400" />
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Expandable Details */}
            <motion.div
                initial={false}
                animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
            >
                <div className="px-6 pb-6 pt-2 border-t border-white/5 bg-black/20">
                    <div className="grid gap-3">
                        {platform.findings.map((finding, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: expanded ? 1 : 0, x: expanded ? 0 : -10 }}
                                transition={{ delay: i * 0.1 }}
                                className="flex items-start gap-3 text-sm p-3 rounded-xl bg-white/[0.02] border border-white/5 group/finding hover:bg-white/[0.04] transition-colors"
                            >
                                {finding.type === "success" && <div className="p-1 rounded-md bg-green-500/10"><Check className="w-3.5 h-3.5 text-green-400 shrink-0" /></div>}
                                {finding.type === "warning" && <div className="p-1 rounded-md bg-yellow-500/10"><AlertTriangle className="w-3.5 h-3.5 text-yellow-400 shrink-0" /></div>}
                                {finding.type === "error" && <div className="p-1 rounded-md bg-red-500/10"><X className="w-3.5 h-3.5 text-red-400 shrink-0" /></div>}
                                <span className="text-gray-400 group-hover/finding:text-gray-200 transition-colors pt-0.5">{finding.message}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* Progress Track */}
            <div className="h-1.5 bg-white/5 relative overflow-hidden">
                {/* Potential Track (Ghostly/Blueprint) */}
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${platform.potentialScore}%` }}
                    transition={{ delay: delay + 0.7, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-y-0 left-0 bg-primary/20 opacity-50"
                />

                {/* Main Progress Bar */}
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${platform.score}%` }}
                    transition={{ delay: delay + 0.5, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-y-0 left-0 z-10"
                    style={{
                        backgroundColor: platform.color,
                        boxShadow: `2px 0 8px ${platform.color}80`
                    }}
                />
            </div>
        </motion.div>
    );
}
