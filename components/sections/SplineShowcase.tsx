"use client";

import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Bot, Globe, Search, Sparkles, Database, TrendingUp, CheckCircle2, Zap } from "lucide-react";

// ─── Node Data ───────────────────────────────────────────────────────────────

interface GraphNode {
    id: string;
    label: string;
    icon: React.ReactNode;
    x: number;
    y: number;
    size: number;
    color: string;
    glow: string;
    pulse?: boolean;
    delay: number;
}

interface GraphEdge {
    from: string;
    to: string;
    delay: number;
}

const nodes: GraphNode[] = [
    { id: "brand",   label: "Your Brand",      icon: <Sparkles className="w-5 h-5" />, x: 50, y: 50,  size: 80, color: "from-cyan-400 to-blue-500",    glow: "rgba(0,200,255,0.4)",  pulse: true, delay: 0 },
    { id: "chatgpt", label: "ChatGPT",         icon: <Bot className="w-4 h-4" />,      x: 20, y: 22,  size: 56, color: "from-green-400 to-emerald-500", glow: "rgba(52,211,153,0.35)", delay: 0.3 },
    { id: "perplexity", label: "Perplexity",   icon: <Search className="w-4 h-4" />,   x: 80, y: 20,  size: 56, color: "from-blue-400 to-indigo-500",   glow: "rgba(99,102,241,0.35)", delay: 0.5 },
    { id: "gemini",  label: "Gemini",          icon: <Globe className="w-4 h-4" />,     x: 15, y: 75,  size: 56, color: "from-yellow-400 to-orange-500", glow: "rgba(251,191,36,0.35)", delay: 0.7 },
    { id: "claude",  label: "Claude",          icon: <Bot className="w-4 h-4" />,       x: 82, y: 78,  size: 56, color: "from-orange-400 to-red-500",    glow: "rgba(251,146,60,0.35)", delay: 0.9 },
    { id: "schema",  label: "Schema",          icon: <Database className="w-3.5 h-3.5" />, x: 35, y: 85, size: 44, color: "from-pink-400 to-rose-500",  glow: "rgba(244,114,182,0.3)", delay: 1.1 },
    { id: "content", label: "Content",         icon: <Zap className="w-3.5 h-3.5" />,   x: 65, y: 88,  size: 44, color: "from-teal-400 to-cyan-500",    glow: "rgba(45,212,191,0.3)",  delay: 1.3 },
    { id: "authority", label: "Authority",     icon: <TrendingUp className="w-3.5 h-3.5" />, x: 50, y: 15, size: 44, color: "from-violet-400 to-purple-500", glow: "rgba(167,139,250,0.3)", delay: 1.5 },
];

const edges: GraphEdge[] = [
    { from: "brand", to: "chatgpt",   delay: 0.4 },
    { from: "brand", to: "perplexity", delay: 0.6 },
    { from: "brand", to: "gemini",    delay: 0.8 },
    { from: "brand", to: "claude",    delay: 1.0 },
    { from: "brand", to: "schema",    delay: 1.2 },
    { from: "brand", to: "content",   delay: 1.4 },
    { from: "brand", to: "authority", delay: 1.6 },
    { from: "schema", to: "chatgpt",  delay: 1.8 },
    { from: "schema", to: "gemini",   delay: 2.0 },
    { from: "content", to: "perplexity", delay: 2.2 },
    { from: "content", to: "claude",  delay: 2.4 },
    { from: "authority", to: "chatgpt", delay: 2.6 },
    { from: "authority", to: "perplexity", delay: 2.8 },
];

// ─── Animated Connection Line ────────────────────────────────────────────────

function EdgeLine({ fromNode, toNode, delay }: { fromNode: GraphNode; toNode: GraphNode; delay: number }) {
    return (
        <motion.line
            x1={`${fromNode.x}%`}
            y1={`${fromNode.y}%`}
            x2={`${toNode.x}%`}
            y2={`${toNode.y}%`}
            stroke="url(#edgeGradient)"
            strokeWidth="1"
            strokeOpacity="0.3"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.2, delay, ease: "easeInOut" }}
        />
    );
}

// ─── Animated Data Packet (the traveling dot) ────────────────────────────────

function DataPacket({ fromNode, toNode, delay }: { fromNode: GraphNode; toNode: GraphNode; delay: number }) {
    return (
        <motion.circle
            r="2.5"
            fill="rgba(0,220,255,0.9)"
            filter="url(#packetGlow)"
            initial={{ cx: `${fromNode.x}%`, cy: `${fromNode.y}%`, opacity: 0 }}
            animate={{
                cx: [`${fromNode.x}%`, `${toNode.x}%`, `${fromNode.x}%`],
                cy: [`${fromNode.y}%`, `${toNode.y}%`, `${fromNode.y}%`],
                opacity: [0, 1, 1, 0],
            }}
            transition={{
                duration: 4,
                delay: delay + 1.5,
                repeat: Infinity,
                repeatDelay: Math.random() * 3 + 2,
                ease: "easeInOut",
            }}
        />
    );
}

// ─── Live Stats Counter ──────────────────────────────────────────────────────

function AnimatedCounter({ target, label, delay }: { target: number; label: string; delay: number }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => {
            let current = 0;
            const increment = target / 40;
            const interval = setInterval(() => {
                current += increment;
                if (current >= target) {
                    setCount(target);
                    clearInterval(interval);
                } else {
                    setCount(Math.floor(current));
                }
            }, 30);
            return () => clearInterval(interval);
        }, delay * 1000);
        return () => clearTimeout(timer);
    }, [target, delay]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay }}
            className="text-center"
        >
            <div className="text-3xl md:text-4xl font-bold text-white font-display tabular-nums">{count}%</div>
            <div className="text-[11px] text-gray-500 font-mono uppercase tracking-wider mt-1">{label}</div>
        </motion.div>
    );
}

// ─── Main Component ──────────────────────────────────────────────────────────

export function SplineShowcase() {
    const [hoveredNode, setHoveredNode] = useState<string | null>(null);

    return (
        <section className="py-32 relative overflow-hidden bg-[#050505]">
            {/* Background Ambience */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[200px]" />
            </div>

            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-6">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5"
                    >
                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        <span className="text-[10px] font-mono tracking-[0.2em] text-primary uppercase font-bold">Live Entity Map</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-display font-bold text-white tracking-tight"
                    >
                        Visualize the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">GEO Graph</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-400 text-lg leading-relaxed"
                    >
                        Watch how your brand's entity connections flow through the AI recommendation network in real-time. Every node is an AI engine. Every pulse is a citation.
                    </motion.p>
                </div>

                {/* ─── THE GRAPH ──────────────────────────────────────── */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative w-full aspect-[16/10] md:aspect-[16/8] rounded-[40px] border border-white/10 bg-[#0A0A0C] overflow-hidden shadow-[0_0_120px_-30px_rgba(0,200,255,0.15)]"
                >
                    {/* Subtle grid background */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

                    {/* SVG Graph Layer */}
                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <defs>
                            <linearGradient id="edgeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="rgba(0,200,255,0.5)" />
                                <stop offset="100%" stopColor="rgba(100,100,255,0.2)" />
                            </linearGradient>
                            <filter id="packetGlow">
                                <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
                                <feMerge>
                                    <feMergeNode in="coloredBlur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                        </defs>

                        {/* Edges */}
                        {edges.map((edge) => {
                            const fromNode = nodes.find((n) => n.id === edge.from)!;
                            const toNode = nodes.find((n) => n.id === edge.to)!;
                            return <EdgeLine key={`${edge.from}-${edge.to}`} fromNode={fromNode} toNode={toNode} delay={edge.delay} />;
                        })}

                        {/* Data Packets */}
                        {edges.map((edge) => {
                            const fromNode = nodes.find((n) => n.id === edge.from)!;
                            const toNode = nodes.find((n) => n.id === edge.to)!;
                            return <DataPacket key={`packet-${edge.from}-${edge.to}`} fromNode={fromNode} toNode={toNode} delay={edge.delay} />;
                        })}
                    </svg>

                    {/* Node Layer (HTML for richer styling) */}
                    {nodes.map((node) => (
                        <motion.div
                            key={node.id}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ type: "spring", stiffness: 200, damping: 15, delay: node.delay }}
                            className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                            style={{ left: `${node.x}%`, top: `${node.y}%`, zIndex: node.id === "brand" ? 20 : 10 }}
                            onMouseEnter={() => setHoveredNode(node.id)}
                            onMouseLeave={() => setHoveredNode(null)}
                        >
                            {/* Glow Ring */}
                            <div
                                className={`absolute inset-0 rounded-full blur-xl transition-opacity duration-500 ${hoveredNode === node.id || node.pulse ? "opacity-100" : "opacity-40"}`}
                                style={{ backgroundColor: node.glow, width: node.size * 1.5, height: node.size * 1.5, left: -(node.size * 0.25), top: -(node.size * 0.25) }}
                            />

                            {/* Pulse Ring (for Brand node) */}
                            {node.pulse && (
                                <motion.div
                                    className="absolute rounded-full border border-cyan-400/30"
                                    style={{ width: node.size * 2, height: node.size * 2, left: -(node.size * 0.5), top: -(node.size * 0.5) }}
                                    animate={{ scale: [1, 1.6], opacity: [0.4, 0] }}
                                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
                                />
                            )}

                            {/* Node Circle */}
                            <div
                                className={`relative rounded-full bg-gradient-to-br ${node.color} flex items-center justify-center text-white shadow-lg border border-white/20 transition-transform duration-300 group-hover:scale-110`}
                                style={{ width: node.size, height: node.size }}
                            >
                                {node.icon}
                            </div>

                            {/* Label */}
                            <div className="absolute left-1/2 -translate-x-1/2 mt-2 whitespace-nowrap">
                                <span className={`text-[10px] md:text-xs font-bold tracking-wider uppercase transition-colors duration-300 ${hoveredNode === node.id ? "text-white" : "text-gray-500"}`}>
                                    {node.label}
                                </span>
                            </div>
                        </motion.div>
                    ))}

                    {/* Hovered Node Info Tooltip */}
                    <AnimatePresence>
                        {hoveredNode && hoveredNode !== "brand" && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                className="absolute bottom-6 left-1/2 -translate-x-1/2 px-5 py-3 bg-black/70 backdrop-blur-xl rounded-2xl border border-white/10 flex items-center gap-3 z-30"
                            >
                                <CheckCircle2 className="w-4 h-4 text-primary" />
                                <div>
                                    <p className="text-white text-sm font-bold">{nodes.find(n => n.id === hoveredNode)?.label}</p>
                                    <p className="text-gray-400 text-[10px] font-mono">Entity Connected • Actively Citing</p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Bottom Fade */}
                    <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#0A0A0C] to-transparent pointer-events-none" />
                </motion.div>

                {/* ─── LIVE STATS BAR ─────────────────────────────────── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 p-6 bg-white/[0.02] backdrop-blur-xl border border-white/5 rounded-3xl"
                >
                    <AnimatedCounter target={40} label="Semantic Relevance" delay={0.5} />
                    <AnimatedCounter target={20} label="Keyword Match" delay={0.7} />
                    <AnimatedCounter target={15} label="Authority Signals" delay={0.9} />
                    <AnimatedCounter target={25} label="Source Diversity" delay={1.1} />
                </motion.div>
            </div>
        </section>
    );
}
