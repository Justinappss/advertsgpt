"use client";

import { motion } from "framer-motion";

interface RadarData {
    label: string;
    value: number; // 0-100
}

interface RadarChartProps {
    current: RadarData[];
    potential: RadarData[];
    size?: number;
}

export function RadarChart({ current, potential, size = 400 }: RadarChartProps) {
    const padding = 60;
    const center = size / 2;
    const radius = (size - padding * 2) / 2;
    const angleStep = (Math.PI * 2) / current.length;

    const getCoordinates = (value: number, index: number, maxRadius: number) => {
        const r = (value / 100) * maxRadius;
        const angle = index * angleStep - Math.PI / 2;
        return {
            x: center + r * Math.cos(angle),
            y: center + r * Math.sin(angle),
        };
    };

    const currentPoints = current.map((d, i) => getCoordinates(d.value, i, radius));
    const potentialPoints = potential.map((d, i) => getCoordinates(d.value, i, radius));

    const currentPath = currentPoints.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x},${p.y}`).join(" ") + " Z";
    const potentialPath = potentialPoints.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x},${p.y}`).join(" ") + " Z";

    return (
        <div className="flex flex-col items-center">
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
                <defs>
                    <linearGradient id="radar-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="var(--color-secondary)" stopOpacity="0.4" />
                    </linearGradient>
                    <filter id="radar-glow">
                        <feGaussianBlur stdDeviation="4" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                </defs>

                {/* Grid Background */}
                {[0.2, 0.4, 0.6, 0.8, 1].map((scale, i) => (
                    <circle
                        key={i}
                        cx={center}
                        cy={center}
                        r={radius * scale}
                        fill="none"
                        stroke="rgba(255, 255, 255, 0.05)"
                        strokeWidth="1"
                    />
                ))}

                {/* Axes */}
                {current.map((d, i) => {
                    const p = getCoordinates(100, i, radius);
                    const labelPos = getCoordinates(115, i, radius);
                    return (
                        <g key={i}>
                            <line
                                x1={center}
                                y1={center}
                                x2={p.x}
                                y2={p.y}
                                stroke="rgba(255, 255, 255, 0.1)"
                                strokeWidth="1"
                                strokeDasharray="4 4"
                            />
                            <text
                                x={labelPos.x}
                                y={labelPos.y}
                                fill="rgba(255, 255, 255, 0.5)"
                                fontSize="10"
                                fontWeight="bold"
                                textAnchor="middle"
                                alignmentBaseline="middle"
                                className="font-mono uppercase tracking-widest"
                            >
                                {d.label}
                            </text>
                        </g>
                    );
                })}

                {/* Potential Area (Blueprint Style) */}
                <motion.path
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                    d={potentialPath}
                    fill="none"
                    stroke="rgba(0, 240, 255, 0.2)"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                />

                {/* Current Area */}
                <motion.path
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
                    d={currentPath}
                    fill="url(#radar-gradient)"
                    stroke="var(--color-primary)"
                    strokeWidth="3"
                    className="backdrop-blur-sm"
                    style={{ filter: "drop-shadow(0 0 12px rgba(0, 240, 255, 0.4))" }}
                />

                {/* Data Points */}
                {currentPoints.map((p, i) => (
                    <motion.circle
                        key={i}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.5 + i * 0.1 }}
                        cx={p.x}
                        cy={p.y}
                        r="4"
                        fill="var(--color-primary)"
                        stroke="white"
                        strokeWidth="2"
                    />
                ))}
            </svg>

            <div className="flex gap-8 mt-4">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-primary" />
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Current Presence</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full border border-primary/40 border-dashed" />
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">After Optimization</span>
                </div>
            </div>
        </div>
    );
}
