"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { TrendingUp } from "lucide-react";

interface ScoreGaugeProps {
    score: number;
    potentialScore?: number;
    size?: "sm" | "md" | "lg";
    label?: string;
}

export function ScoreGauge({ score, potentialScore, size = "md", label = "AI Visibility Score" }: ScoreGaugeProps) {
    const [displayScore, setDisplayScore] = useState(0);
    const [displayPotential, setDisplayPotential] = useState(0);

    useEffect(() => {
        let start = 0;
        const duration = 2000;
        const increment = score / (duration / 16);

        const timer = setInterval(() => {
            start += increment;
            if (start >= score) {
                setDisplayScore(score);
                clearInterval(timer);
            } else {
                setDisplayScore(Math.floor(start));
            }
        }, 16);

        if (potentialScore) {
            let pStart = 0;
            const pIncrement = potentialScore / (duration / 16);
            const pTimer = setInterval(() => {
                pStart += pIncrement;
                if (pStart >= potentialScore) {
                    setDisplayPotential(potentialScore);
                    clearInterval(pTimer);
                } else {
                    setDisplayPotential(Math.floor(pStart));
                }
            }, 16);
            return () => {
                clearInterval(timer);
                clearInterval(pTimer);
            };
        }

        return () => clearInterval(timer);
    }, [score, potentialScore]);

    const getColor = (s: number) => {
        if (s >= 90) return { from: "#00FF88", to: "#00FFAA", text: "Excellent", glow: "rgba(0, 255, 136, 0.4)" };
        if (s >= 70) return { from: "#00F0FF", to: "#0080FF", text: "Good", glow: "rgba(0, 240, 255, 0.4)" };
        if (s >= 40) return { from: "#FFA500", to: "#FFD700", text: "Needs Work", glow: "rgba(255, 165, 0, 0.4)" };
        return { from: "#FF0000", to: "#FF4444", text: "Critical", glow: "rgba(255, 0, 0, 0.4)" };
    };

    const colors = getColor(score);

    const sizes = {
        sm: { container: 140, radius: 55, stroke: 8, text: "text-3xl", label: "text-xs" },
        md: { container: 200, radius: 80, stroke: 12, text: "text-5xl", label: "text-sm" },
        lg: { container: 280, radius: 110, stroke: 16, text: "text-7xl", label: "text-base" },
    };

    const config = sizes[size];
    const circumference = 2 * Math.PI * config.radius;
    const offset = circumference - (displayScore / 100) * circumference;

    const potentialRadius = config.radius + (size === "lg" ? 24 : 16);
    const potentialCircumference = 2 * Math.PI * potentialRadius;
    const potentialOffset = potentialCircumference - (displayPotential / 100) * potentialCircumference;

    return (
        <div className="flex flex-col items-center gap-3">
            <div className="relative group" style={{ width: config.container, height: config.container }}>
                {/* Background Glow */}
                <div
                    className="absolute inset-0 rounded-full blur-2xl opacity-20 transition-opacity duration-500 group-hover:opacity-30"
                    style={{ background: colors.from }}
                />

                <svg className="transform -rotate-90 relative z-10" width={config.container + (potentialScore ? 60 : 0)} height={config.container + (potentialScore ? 60 : 0)} viewBox={`0 0 ${config.container + (potentialScore ? 60 : 0)} ${config.container + (potentialScore ? 60 : 0)}`}>
                    <defs>
                        <linearGradient id={`gradient-${score}-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor={colors.from} />
                            <stop offset="50%" stopColor={colors.to} />
                            <stop offset="100%" stopColor={colors.from} />
                        </linearGradient>
                        <filter id="glow">
                            <feGaussianBlur stdDeviation="3" result="blur" />
                            <feComposite in="SourceGraphic" in2="blur" operator="over" />
                        </filter>
                    </defs>

                    {/* Background Track */}
                    <circle
                        cx={(config.container + (potentialScore ? 60 : 0)) / 2}
                        cy={(config.container + (potentialScore ? 60 : 0)) / 2}
                        r={config.radius}
                        stroke="rgba(255, 255, 255, 0.05)"
                        strokeWidth={config.stroke}
                        fill="none"
                    />

                    {/* Potential Ring (Blueprint Style) */}
                    {potentialScore && (
                        <>
                            <circle
                                cx={(config.container + (potentialScore ? 60 : 0)) / 2}
                                cy={(config.container + (potentialScore ? 60 : 0)) / 2}
                                r={potentialRadius}
                                stroke="rgba(0, 240, 255, 0.05)"
                                strokeWidth={2}
                                strokeDasharray="4 4"
                                fill="none"
                            />
                            <motion.circle
                                cx={(config.container + (potentialScore ? 60 : 0)) / 2}
                                cy={(config.container + (potentialScore ? 60 : 0)) / 2}
                                r={potentialRadius}
                                stroke="rgba(0, 240, 255, 0.2)"
                                strokeWidth={config.stroke / 2}
                                fill="none"
                                strokeLinecap="round"
                                initial={{ strokeDashoffset: potentialCircumference }}
                                animate={{ strokeDashoffset: potentialOffset }}
                                transition={{ duration: 2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
                                style={{
                                    strokeDasharray: potentialCircumference,
                                    filter: "drop-shadow(0 0 8px rgba(0, 240, 255, 0.3))",
                                }}
                            />
                        </>
                    )}

                    {/* Main Progress Ring */}
                    <motion.circle
                        cx={(config.container + (potentialScore ? 60 : 0)) / 2}
                        cy={(config.container + (potentialScore ? 60 : 0)) / 2}
                        r={config.radius}
                        stroke={`url(#gradient-${score}-${size})`}
                        strokeWidth={config.stroke}
                        fill="none"
                        strokeLinecap="round"
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset: offset }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            strokeDasharray: circumference,
                            filter: `drop-shadow(0 0 12px ${colors.glow})`,
                        }}
                    />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
                    <div className="flex items-baseline gap-0.5">
                        <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.8 }}
                            className={`${config.text} font-display font-bold text-white tracking-tighter`}
                        >
                            {displayScore}
                        </motion.span>
                        <span className="text-gray-500 text-sm font-medium opacity-50">%</span>
                    </div>
                    {potentialScore && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1 }}
                            className="flex items-center gap-1 text-[10px] text-primary font-bold bg-primary/10 px-2 py-0.5 rounded-full mt-1 border border-primary/20"
                        >
                            <TrendingUp className="w-3 h-3" />
                            <span>UP TO {displayPotential}%</span>
                        </motion.div>
                    )}
                </div>
            </div>

            {label && (
                <div className="text-center">
                    <div className={`${config.label} text-gray-400 font-medium tracking-wide mb-1.5`}>
                        {label}
                    </div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 }}
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm"
                    >
                        <div
                            className="w-1.5 h-1.5 rounded-full mr-2"
                            style={{ backgroundColor: colors.from, boxShadow: `0 0 8px ${colors.from}` }}
                        />
                        <span className="text-[10px] font-bold text-white uppercase tracking-wider">
                            {colors.text}
                        </span>
                    </motion.div>
                </div>
            )}
        </div>
    );
}
