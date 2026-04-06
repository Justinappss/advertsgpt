"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Search, Loader2, Sparkles, Bot, Brain, MessageSquare } from "lucide-react";
import { Button } from "../ui/Button";
import { ScoreGauge } from "../ui/ScoreGauge";
import { PlatformCard } from "../ui/PlatformCard";

interface AnalysisResult {
    domain: string;
    overallScore: number;
    platforms: {
        chatgpt: { score: number; potentialScore: number; status: string; findings: any[] };
        perplexity: { score: number; potentialScore: number; status: string; findings: any[] };
        gemini: { score: number; potentialScore: number; status: string; findings: any[] };
        claude: { score: number; potentialScore: number; status: string; findings: any[] };
    };
}

export function AIScoreTool() {
    const [domain, setDomain] = useState("");
    const [loading, setLoading] = useState(false);
    const [loadingStep, setLoadingStep] = useState("");
    const [result, setResult] = useState<AnalysisResult | null>(null);
    const [error, setError] = useState("");

    const handleAnalyze = async () => {
        if (!domain.trim()) {
            setError("Please enter a domain");
            return;
        }

        setLoading(true);
        setError("");
        setResult(null);

        // Simulate loading steps
        const steps = [
            "Scanning website structure...",
            "Analyzing ChatGPT visibility...",
            "Checking Perplexity citations...",
            "Evaluating Gemini optimization...",
            "Testing Claude compatibility...",
            "Generating insights...",
        ];

        for (const step of steps) {
            setLoadingStep(step);
            await new Promise((resolve) => setTimeout(resolve, 800));
        }

        try {
            const response = await fetch("/api/analyze", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ domain: domain.replace(/^https?:\/\//, "") }),
            });

            if (!response.ok) throw new Error("Analysis failed");

            const data = await response.json();
            setResult(data);
        } catch (err) {
            setError("Failed to analyze domain. Please try again.");
        } finally {
            setLoading(false);
            setLoadingStep("");
        }
    };

    const platformData = result ? [
        {
            name: "ChatGPT",
            score: result.platforms.chatgpt.score,
            potentialScore: result.platforms.chatgpt.potentialScore || result.platforms.chatgpt.score + 12,
            status: result.platforms.chatgpt.status as any,
            color: "#10A37F",
            icon: <Bot className="w-6 h-6" style={{ color: "#10A37F" }} />,
            findings: result.platforms.chatgpt.findings,
        },
        {
            name: "Perplexity",
            score: result.platforms.perplexity.score,
            potentialScore: result.platforms.perplexity.potentialScore || result.platforms.perplexity.score + 15,
            status: result.platforms.perplexity.status as any,
            color: "#1FB6FF",
            icon: <Search className="w-6 h-6" style={{ color: "#1FB6FF" }} />,
            findings: result.platforms.perplexity.findings,
        },
        {
            name: "Gemini",
            score: result.platforms.gemini.score,
            potentialScore: result.platforms.gemini.potentialScore || result.platforms.gemini.score + 10,
            status: result.platforms.gemini.status as any,
            color: "#8E75FF",
            icon: <Sparkles className="w-6 h-6" style={{ color: "#8E75FF" }} />,
            findings: result.platforms.gemini.findings,
        },
        {
            name: "Claude",
            score: result.platforms.claude.score,
            potentialScore: result.platforms.claude.potentialScore || result.platforms.claude.score + 8,
            status: result.platforms.claude.status as any,
            color: "#D97757",
            icon: <MessageSquare className="w-6 h-6" style={{ color: "#D97757" }} />,
            findings: result.platforms.claude.findings,
        },
    ] : [];

    return (
        <section className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-6xl">
                {/* Header */}
                <div className="text-center mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 mb-4"
                    >
                        <Brain className="w-4 h-4 text-primary" />
                        <span className="text-xs font-mono tracking-wider text-primary uppercase">Free AI Analysis</span>
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
                        Get Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">AI Visibility Score</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        See if people are finding your business on ChatGPT, Perplexity, and other AI platforms.
                    </p>
                </div>

                {/* Input Form */}
                <AnimatePresence mode="wait">
                    {!result && (
                        <motion.div
                            key="form"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="max-w-2xl mx-auto"
                        >
                            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8">
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <div className="flex-1">
                                        <input
                                            type="text"
                                            value={domain}
                                            onChange={(e) => setDomain(e.target.value)}
                                            onKeyDown={(e) => e.key === "Enter" && handleAnalyze()}
                                            placeholder="Enter your domain (e.g., example.com)"
                                            disabled={loading}
                                            className="w-full px-6 py-4 bg-black/40 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary/50 transition-colors disabled:opacity-50"
                                        />
                                    </div>
                                    <Button
                                        variant="glow"
                                        size="lg"
                                        onClick={handleAnalyze}
                                        disabled={loading}
                                        icon={loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
                                    >
                                        {loading ? "Analyzing..." : "Get My Score"}
                                    </Button>
                                </div>

                                {error && (
                                    <div className="mt-4 text-red-400 text-sm text-center">{error}</div>
                                )}

                                {loading && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        className="mt-6 text-center"
                                    >
                                        <div className="flex items-center justify-center gap-2 text-primary">
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                            <span className="text-sm font-mono">{loadingStep}</span>
                                        </div>
                                    </motion.div>
                                )}

                                <div className="mt-6 flex items-center justify-center gap-8 text-xs text-gray-500">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-green-500" />
                                        <span>22% Higher Trust</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-blue-500" />
                                        <span>AI-Optimized Content</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-yellow-500" />
                                        <span>4.9/5 Rating</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* Results Dashboard */}
                    {result && (
                        <motion.div
                            key="results"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-12"
                        >
                            {/* Overall Score */}
                            <div className="flex justify-center">
                                <ScoreGauge score={result.overallScore} size="lg" />
                            </div>

                            {/* Platform Breakdown */}
                            <div>
                                <h3 className="text-2xl font-bold text-center mb-8">Platform Breakdown</h3>
                                <div className="grid md:grid-cols-2 gap-6">
                                    {platformData.map((platform, i) => (
                                        <PlatformCard key={platform.name} platform={platform} delay={i * 0.1} />
                                    ))}
                                </div>
                            </div>

                            {/* CTA */}
                            <div className="text-center">
                                <Button variant="glow" size="lg" onClick={() => setResult(null)}>
                                    Analyze Another Domain
                                </Button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}
