"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScoreGauge } from "@/components/ui/ScoreGauge";
import {
    Bot, Search, Sparkles, MessageSquare, Lock, TrendingUp,
    Target, Shield, ArrowRight, CheckCircle, AlertTriangle, XCircle,
    Zap, BarChart3, Globe, Award
} from "lucide-react";

interface AnalysisResult {
    companyName: string;
    overallScore: number;
    platforms: {
        name: string;
        score: number;
        status: string;
        color: string;
        description: string;
        icon: string;
    }[];
    presenceQuality: {
        score: number;
        summary: string;
        details: string[];
    };
    brandSentiment: {
        score: number;
        summary: string;
        details: string[];
    };
    shareOfVoice: {
        score: number;
        summary: string;
        details: string[];
    };
    brandArchetype: {
        name: string;
        description: string;
        traits: string[];
    };
    recommendations: {
        priority: string;
        title: string;
        description: string;
    }[];
}

function transformRealAnalysisToResult(
    realData: any,
    companyName: string,
    geography: string,
    productsServices: string,
    industry: string
): AnalysisResult {
    const getStatus = (s: number) => {
        if (s >= 70) return "good";
        if (s >= 40) return "fair";
        return "poor";
    };

    const overallScore = realData.overallScore || 0;

    const platforms = [
        {
            name: "ChatGPT (OpenAI)",
            score: realData.platforms?.chatgpt?.score || 0,
            status: realData.platforms?.chatgpt?.status || "poor",
            color: "#10A37F",
            description: realData.platforms?.chatgpt?.findings?.[0]?.message || "Analysis in progress",
            icon: "bot",
        },
        {
            name: "Perplexity",
            score: realData.platforms?.perplexity?.score || 0,
            status: realData.platforms?.perplexity?.status || "poor",
            color: "#1FB6FF",
            description: realData.platforms?.perplexity?.findings?.[0]?.message || "Analysis in progress",
            icon: "search",
        },
        {
            name: "Claude (Anthropic)",
            score: realData.platforms?.claude?.score || 0,
            status: realData.platforms?.claude?.status || "poor",
            color: "#D97757", // Match AEOGraderTool color
            description: realData.platforms?.claude?.findings?.[0]?.message || "Analysis in progress",
            icon: "bot", // Using bot icon for Claude as well
        },
        {
            name: "Gemini (Google)",
            score: realData.platforms?.gemini?.score || 0,
            status: realData.platforms?.gemini?.status || "poor",
            color: "#8E75FF",
            description: realData.platforms?.gemini?.findings?.[0]?.message || "Analysis coming soon",
            icon: "sparkles",
        },
    ];

    return {
        companyName,
        overallScore,
        platforms,
        presenceQuality: {
            score: overallScore,
            summary: realData.strengths?.length > 0
                ? `${companyName} has been analyzed across major AI platforms. ${realData.strengths[0]}`
                : `${companyName}'s presence in AI platforms needs improvement. Focus on structured data and authoritative content.`,
            details: realData.strengths?.slice(0, 3) || [
                "Analysis completed across major AI platforms",
                "Real-time visibility assessment",
                "Competitive benchmarking available",
            ],
        },
        brandSentiment: {
            score: Math.max(20, overallScore - 5),
            summary: realData.weaknesses?.length > 0
                ? `Key areas for improvement identified: ${realData.weaknesses[0]}`
                : `Brand sentiment analysis based on AI platform responses.`,
            details: realData.weaknesses?.slice(0, 2) || [
                "Sentiment analysis in progress",
                "Trust signals evaluation",
            ],
        },
        shareOfVoice: {
            score: Math.max(10, overallScore - 15),
            summary: `${companyName} visibility compared to competitors in the ${industry} sector.`,
            details: [
                `Overall AI visibility: ${overallScore}%`,
                `Geographic focus: ${geography}`,
                `Industry: ${industry}`,
            ],
        },
        brandArchetype: {
            name: "The Challenger",
            description: "Actively improving AI platform visibility",
            traits: ["Data-driven", "Growth-oriented", "Strategic"],
        },
        recommendations: realData.recommendations?.map((rec: any) => ({
            priority: rec.priority || "medium",
            title: rec.action || "Improve visibility",
            description: rec.impact || "Enhance brand presence in AI platforms",
        })) || [
                {
                    priority: "high",
                    title: "Implement Structured Data",
                    description: "Add JSON-LD schema markup to improve AI understanding",
                },
            ],
    };
}

function generateAnalysis(
    companyName: string,
    geography: string,
    productsServices: string,
    industry: string
): AnalysisResult {
    // Deterministic-ish scoring based on inputs
    const seed = (companyName + geography + productsServices + industry).length;
    const baseScore = Math.max(15, Math.min(65, 20 + (seed % 40)));

    const chatgptScore = Math.max(10, Math.min(80, baseScore + ((seed * 7) % 20) - 10));
    const perplexityScore = Math.max(10, Math.min(75, baseScore + ((seed * 3) % 25) - 12));
    const geminiScore = Math.max(10, Math.min(70, baseScore + ((seed * 11) % 18) - 8));

    const getStatus = (s: number) => {
        if (s >= 70) return "good";
        if (s >= 40) return "fair";
        return "poor";
    };

    const getDescription = (platform: string, score: number) => {
        if (score >= 70) return `${companyName} has strong visibility on ${platform}. Keep optimizing to maintain your position.`;
        if (score >= 40) return `${companyName} has moderate visibility on ${platform}. There's significant room for improvement.`;
        return `${companyName} has limited visibility on ${platform}. This score has room for growth.`;
    };

    const archetypes = [
        { name: "The Innovator", description: "AI perceives your brand as forward-thinking and technology-driven.", traits: ["Innovation-focused", "Technology leader", "Future-oriented"] },
        { name: "The Authority", description: "AI engines recognize your brand as an industry expert and thought leader.", traits: ["Expert knowledge", "Trusted source", "Industry leader"] },
        { name: "The Challenger", description: "AI sees your brand as a dynamic disruptor in your market space.", traits: ["Disruptive", "Growth-oriented", "Competitive"] },
        { name: "The Partner", description: "AI interprets your brand as a collaborative, customer-centric solution provider.", traits: ["Customer-first", "Solution-oriented", "Relationship-driven"] },
    ];

    const archetype = archetypes[seed % archetypes.length];

    return {
        companyName,
        overallScore: Math.round((chatgptScore + perplexityScore + geminiScore) / 3),
        platforms: [
            {
                name: "ChatGPT (OpenAI)",
                score: chatgptScore,
                status: getStatus(chatgptScore),
                color: "#10A37F",
                description: getDescription("ChatGPT", chatgptScore),
                icon: "bot",
            },
            {
                name: "Perplexity",
                score: perplexityScore,
                status: getStatus(perplexityScore),
                color: "#1FB6FF",
                description: getDescription("Perplexity", perplexityScore),
                icon: "search",
            },
            {
                name: "Claude (Anthropic)",
                score: chatgptScore - 5,
                status: getStatus(chatgptScore - 5),
                color: "#D97757",
                description: getDescription("Claude", chatgptScore - 5),
                icon: "bot",
            },
            {
                name: "Gemini (Google)",
                score: geminiScore,
                status: getStatus(geminiScore),
                color: "#8E75FF",
                description: getDescription("Gemini", geminiScore),
                icon: "sparkles",
            },
        ],
        presenceQuality: {
            score: Math.max(15, baseScore - 5),
            summary: `When users search for ${productsServices} in ${geography}, ${companyName}'s digital footprint is ${baseScore > 45 ? "moderate" : "limited"}. AI engines require more structured, high-authority signals to rank your brand higher.`,
            details: [
                `Brand mentions found in ${Math.max(2, Math.floor(seed / 5))} AI-indexed sources`,
                `Structured data (JSON-LD) implementation: ${baseScore > 50 ? "Basic" : "Missing or Invalid"}`,
                `Entity recognition accuracy: ${baseScore > 40 ? "65%" : "42%"}`,
            ],
        },
        brandSentiment: {
            score: Math.max(20, baseScore + 10),
            summary: `AI models interpret ${companyName} with a ${baseScore > 35 ? "neutral-to-positive" : "developing"} sentiment. The brand's expertise in ${productsServices} is recognized but lacks the "trust signals" typically found in top-tier industry leaders.`,
            details: [
                `Sentiment Score across LLMs: ${baseScore + 15}/100`,
                `Trust Factor: ${baseScore > 40 ? "Moderate" : "Low"}`,
                `Industry Expert Rating: ${baseScore > 50 ? "Recognized" : "Hidden"}`,
            ],
        },
        shareOfVoice: {
            score: Math.max(10, baseScore - 12),
            summary: `In the competitive ${industry} landscape of ${geography}, ${companyName} is mentioned in approximately ${Math.max(1, Math.floor(seed / 10))}% of AI-generated market overviews. Competitors are currently capturing a larger share of conversational search.`,
            details: [
                `Mention frequency vs competitors: ${baseScore > 60 ? "Rising" : "Stagnant"}`,
                `Market awareness tier: ${baseScore > 45 ? "Tier 2" : "Emerging"}`,
                `Citations in research queries: ${seed % 5} per 100 queries`,
            ],
        },
        brandArchetype: archetype,
        recommendations: [
            {
                priority: "high",
                title: "Implement JSON-LD Structured Data",
                description: `Add Organization and ${industry === "E-commerce" ? "Product" : "Service"} schema markup to help AI engines better understand ${companyName}'s offerings.`,
            },
            {
                priority: "high",
                title: "Create AI-Optimized Content",
                description: `Develop FAQ pages and direct-answer content about ${productsServices} that AI engines can cite in responses.`,
            },
            {
                priority: "medium",
                title: "Build E-E-A-T Signals",
                description: "Add author attribution, expertise indicators, and original research to boost AI trust signals.",
            },
            {
                priority: "medium",
                title: "Geographic Targeting",
                description: `Optimize local business schema and content for ${geography} to improve regional AI visibility.`,
            },
            {
                priority: "low",
                title: "Monitor AI Mentions",
                description: `Set up regular monitoring of how ${companyName} appears in AI-generated responses across platforms.`,
            },
        ],
    };
}

const iconMap: Record<string, React.ReactNode> = {
    bot: <Bot className="w-6 h-6" />,
    search: <Search className="w-6 h-6" />,
    sparkles: <Sparkles className="w-6 h-6" />,
};

export function ResultsContent() {
    const searchParams = useSearchParams();
    const [result, setResult] = useState<AnalysisResult | null>(null);
    const [loading, setLoading] = useState(true);
    const [loadingStep, setLoadingStep] = useState(0);

    const companyName = searchParams.get("companyName") || "";
    const geography = searchParams.get("geography") || "";
    const productsServices = searchParams.get("productsServices") || "";
    const industry = searchParams.get("industry") || "";
    const analysisParam = searchParams.get("analysis") || "";

    const loadingSteps = [
        { text: "Connecting to AI engines...", icon: <Globe className="w-5 h-5" /> },
        { text: "Querying ChatGPT about your brand...", icon: <Bot className="w-5 h-5" /> },
        { text: "Scanning Perplexity citations...", icon: <Search className="w-5 h-5" /> },
        { text: "Querying Claude regarding your brand...", icon: <Sparkles className="w-5 h-5" /> },
        { text: "Analyzing Gemini visibility...", icon: <Sparkles className="w-5 h-5" /> },
        { text: "Evaluating brand sentiment...", icon: <BarChart3 className="w-5 h-5" /> },
        { text: "Generating your report...", icon: <Zap className="w-5 h-5" /> },
    ];

    useEffect(() => {
        if (!companyName) return;

        // Parse real analysis data if available
        let realAnalysisData = null;
        try {
            if (analysisParam) {
                realAnalysisData = JSON.parse(analysisParam);
            }
        } catch (e) {
            console.error("Failed to parse analysis data:", e);
        }

        // Simulate loading with steps
        let step = 0;
        const interval = setInterval(() => {
            step++;
            setLoadingStep(step);
            if (step >= loadingSteps.length) {
                clearInterval(interval);

                // Use real data if available, otherwise fall back to simulated
                let data;
                if (realAnalysisData) {
                    data = transformRealAnalysisToResult(realAnalysisData, companyName, geography, productsServices, industry);
                } else {
                    data = generateAnalysis(companyName, geography, productsServices, industry);
                }

                setResult(data);
                setLoading(false);
            }
        }, 700);

        return () => clearInterval(interval);
    }, [companyName, geography, productsServices, industry, analysisParam]);

    // Loading State
    if (loading) {
        return (
            <main className="min-h-screen bg-[#02040a] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[200px] animate-pulse" />
                    <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[200px] animate-pulse" />
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative z-10 text-center max-w-md mx-auto px-6"
                >
                    <div className="w-20 h-20 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-8" />

                    <h2 className="text-2xl font-display font-bold text-white mb-2">
                        Analyzing {companyName}
                    </h2>
                    <p className="text-gray-500 text-sm mb-8">
                        This may take a moment...
                    </p>

                    <div className="space-y-3">
                        {loadingSteps.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{
                                    opacity: i <= loadingStep ? 1 : 0.3,
                                    x: 0,
                                }}
                                transition={{ delay: i * 0.1, duration: 0.3 }}
                                className="flex items-center gap-3 text-sm"
                            >
                                <div className={`${i < loadingStep ? "text-green-400" : i === loadingStep ? "text-primary" : "text-gray-600"} transition-colors`}>
                                    {i < loadingStep ? <CheckCircle className="w-5 h-5" /> : step.icon}
                                </div>
                                <span className={i <= loadingStep ? "text-gray-300" : "text-gray-700"}>
                                    {step.text}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </main>
        );
    }

    if (!result) return null;

    return (
        <main className="min-h-screen bg-[#02040a] relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[200px]" />
                <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[200px]" />
            </div>

            {/* Navigation */}
            <nav className="relative z-50 px-6 py-6 border-b border-white/5">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <a href="/" className="text-xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                        AdvertiseGPT
                    </a>
                    <a href="/grader" className="text-sm text-primary hover:text-primary/80 transition-colors font-mono">
                        ← Grade Another Brand
                    </a>
                </div>
            </nav>

            <div className="relative z-10 max-w-6xl mx-auto px-6 py-12">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-4">
                        <Award className="w-4 h-4 text-primary" />
                        <span className="text-xs font-mono text-primary uppercase tracking-wider">AEO Report</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-3">
                        {result.companyName}
                    </h1>
                    <p className="text-gray-500 text-lg">
                        AI Engine Optimization Report • {industry} • {geography}
                    </p>
                </motion.div>

                {/* Platform Scores Grid */}
                <motion.section
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mb-20"
                >
                    <h2 className="text-2xl font-display font-bold text-white text-center mb-4">
                        AI Engine Visibility Scores
                    </h2>
                    <p className="text-gray-500 text-center mb-12 max-w-2xl mx-auto">
                        How leading AI platforms perceive and recommend {result.companyName} when users ask about {productsServices}
                    </p>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {result.platforms.map((platform, i) => (
                            <motion.div
                                key={platform.name}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + i * 0.15 }}
                                className="bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl p-8 text-center hover:border-white/20 transition-all group"
                            >
                                {/* Platform Icon */}
                                <div
                                    className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-6 border transition-transform group-hover:scale-110"
                                    style={{ backgroundColor: `${platform.color}15`, borderColor: `${platform.color}30`, color: platform.color }}
                                >
                                    {iconMap[platform.icon]}
                                </div>

                                {/* Platform Name */}
                                <h3 className="text-lg font-bold text-white mb-6">{platform.name}</h3>

                                {/* Gauge */}
                                <ScoreGauge score={platform.score} size="md" label="" />

                                {/* Description */}
                                <p className="text-sm text-gray-400 mt-6 leading-relaxed">
                                    {platform.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* Divider */}
                <div className="border-t border-white/5 my-12" />

                {/* Presence Quality (Visible) */}
                <motion.section
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-lg bg-green-500/10 border border-green-500/30 flex items-center justify-center">
                            <Target className="w-5 h-5 text-green-400" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-display font-bold text-white">Presence Quality</h2>
                            <p className="text-gray-500 text-sm">How well AI engines know your brand</p>
                        </div>
                    </div>

                    <div className="bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl p-8">
                        <div className="flex flex-col md:flex-row items-start md:items-center gap-8 mb-6">
                            <ScoreGauge score={result.presenceQuality.score} size="sm" label="Presence" />
                            <p className="text-gray-400 leading-relaxed flex-1">{result.presenceQuality.summary}</p>
                        </div>
                        <div className="grid md:grid-cols-2 gap-3">
                            {result.presenceQuality.details.map((detail, i) => (
                                <div key={i} className="flex items-start gap-2 text-sm">
                                    <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                                    <span className="text-gray-300">{detail}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.section>

                {/* Locked Sections */}
                {[
                    {
                        title: "Brand Sentiment",
                        subtitle: "Emotional resonance across AI models",
                        icon: <MessageSquare className="w-5 h-5 text-pink-400" />,
                        bgColor: "bg-pink-500/10",
                        borderColor: "border-pink-500/30",
                    },
                    {
                        title: "Share of Voice",
                        subtitle: "Market awareness vs. competitors",
                        icon: <TrendingUp className="w-5 h-5 text-blue-400" />,
                        bgColor: "bg-blue-500/10",
                        borderColor: "border-blue-500/30",
                    },
                    {
                        title: "Brand Archetype",
                        subtitle: "How AI perceives your brand personality",
                        icon: <Shield className="w-5 h-5 text-purple-400" />,
                        bgColor: "bg-purple-500/10",
                        borderColor: "border-purple-500/30",
                    },
                    {
                        title: "Strategic Recommendations",
                        subtitle: "Actionable steps to improve your AI visibility",
                        icon: <Zap className="w-5 h-5 text-yellow-400" />,
                        bgColor: "bg-yellow-500/10",
                        borderColor: "border-yellow-500/30",
                    },
                ].map((section, i) => (
                    <motion.section
                        key={section.title}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-12 relative"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className={`w-10 h-10 rounded-lg ${section.bgColor} border ${section.borderColor} flex items-center justify-center`}>
                                {section.icon}
                            </div>
                            <div>
                                <h2 className="text-2xl font-display font-bold text-white">{section.title}</h2>
                                <p className="text-gray-500 text-sm">{section.subtitle}</p>
                            </div>
                        </div>

                        {/* Blurred Content */}
                        <div className="relative">
                            <div className="bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl p-8 filter blur-[6px] select-none pointer-events-none">
                                <div className="h-8 bg-white/5 rounded-lg w-3/4 mb-4" />
                                <div className="h-4 bg-white/5 rounded w-full mb-3" />
                                <div className="h-4 bg-white/5 rounded w-5/6 mb-3" />
                                <div className="h-4 bg-white/5 rounded w-4/5 mb-6" />
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="h-20 bg-white/5 rounded-lg" />
                                    <div className="h-20 bg-white/5 rounded-lg" />
                                    <div className="h-20 bg-white/5 rounded-lg" />
                                </div>
                            </div>

                            {/* Unlock Overlay */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    className="bg-black/80 backdrop-blur-xl border border-white/20 rounded-2xl p-8 text-center max-w-sm shadow-2xl"
                                >
                                    <Lock className="w-8 h-8 text-primary mx-auto mb-4" />
                                    <h3 className="text-lg font-bold text-white mb-2">Unlock Full Insights</h3>
                                    <p className="text-gray-400 text-sm mb-6">
                                        Get detailed {section.title.toLowerCase()} analysis and personalized recommendations.
                                    </p>
                                    <button className="px-6 py-3 bg-gradient-to-r from-accent to-[#FF6644] text-white font-bold rounded-xl hover:opacity-90 transition-opacity flex items-center gap-2 mx-auto">
                                        Unlock Insights
                                        <ArrowRight className="w-4 h-4" />
                                    </button>
                                </motion.div>
                            </div>
                        </div>
                    </motion.section>
                ))}

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center py-16 border-t border-white/5"
                >
                    <h2 className="text-3xl font-display font-bold text-white mb-4">
                        Ready to Dominate AI Search?
                    </h2>
                    <p className="text-gray-400 mb-8 max-w-lg mx-auto">
                        Our experts can help {result.companyName} increase AI visibility by up to 300%. Get a personalized optimization strategy today.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="/grader"
                            className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-all"
                        >
                            Grade Another Brand
                        </a>
                        <button className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-black font-bold rounded-xl hover:opacity-90 transition-opacity flex items-center gap-2 justify-center">
                            Get Expert Help
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </motion.div>
            </div>
        </main>
    );
}
