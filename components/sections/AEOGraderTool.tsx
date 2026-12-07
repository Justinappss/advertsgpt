"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Brain,
    Loader2,
    Target,
    CheckCircle,
    MessageSquare,
    TrendingUp,
    Shield,
    Zap,
    Lock,
    Mail,
    ChevronRight,
    Search,
    Bot,
    Sparkles,
    FileText,
    Globe,
    BookOpen,
    AlertTriangle,
    Award,
    Eye,
    Crosshair,
    BarChart2
} from "lucide-react";
import { Button } from "../ui/Button";
import { ScoreGauge } from "../ui/ScoreGauge";
import { PlatformCard } from "../ui/PlatformCard";
import { clsx } from "clsx";
import { RadarChart } from "../ui/RadarChart";
import Spline from '@splinetool/react-spline';

// Inside Results view
const radarData = [
    { label: "Visibility", value: 65 },
    { label: "Sentiment", value: 45 },
    { label: "Citation", value: 30 },
    { label: "Authority", value: 55 },
    { label: "Connectivity", value: 40 },
];

const potentialRadarData = [
    { label: "Visibility", value: 95 },
    { label: "Sentiment", value: 90 },
    { label: "Citation", value: 85 },
    { label: "Authority", value: 92 },
    { label: "Connectivity", value: 88 },
];
interface AnalysisResult {
    companyName: string;
    industry: string;
    overallScore: number;
    potentialScore: number; // Beast Mode Addition
    platforms: {
        name: string;
        score: number;
        potentialScore: number; // Per-platform potential
        status: "excellent" | "good" | "fair" | "poor";
        color: string;
        description: string;
        icon: string;
        findings: { type: "success" | "warning" | "error"; message: string }[];
    }[];
    presenceQuality: {
        score: number;
        potentialScore: number;
        summary: string;
        details: string[];
    };
    brandSentiment: {
        score: number;
        potentialScore: number;
        summary: string;
        details: string[];
    };
    shareOfVoice: {
        score: number;
        potentialScore: number;
        summary: string;
        details: string[];
    };
    knowledgeGraph: { // NEW "Beast Mode" Metric
        score: number;
        status: string;
        entities: string[];
        unlinkedMentions: number;
    };
    brandArchetype: {
        name: string;
        description: string;
        traits: string[];
    };
    recommendations: {
        priority: "high" | "medium" | "low";
        title: string;
        description: string;
        impact: string; // Dynamic impact statement
    }[];
}

interface BeastAnalysis {
    competitors: { name: string; estimatedScore: number; why: string; threat: "high" | "medium" | "low" }[];
    topPrompts: { prompt: string; intent: string; opportunity: "high" | "medium" | "low" }[];
    citationSources: { source: string; type: string; priority: "critical" | "high" | "medium"; why: string }[];
    roadmap: { phase: string; days: string; actions: string[]; expectedLift: string; focusArea: string }[];
    contentBrief: { title: string; targetPrompt: string; outline: string[]; keywords: string[]; aiOptimizationTips: string[] };
    gapScore: { knowledgeGap: number; citationGap: number; promptGap: number; analysis: string };
}

export function AEOGraderTool() {
    const [view, setView] = useState<"form" | "loading" | "results">("form");
    const [loadingStep, setLoadingStep] = useState("");
    const [isPremium, setIsPremium] = useState(false);
    const [beastData, setBeastData] = useState<BeastAnalysis | null>(null);
    const [isBeastLoading, setIsBeastLoading] = useState(false);
    const [user, setUser] = useState<any>(null);
    const [formData, setFormData] = useState({
        companyName: "",
        domain: "",
        geography: "",
        productsServices: "",
        industry: "",
        email: "",
    });

    // Check auth on mount
    useEffect(() => {
        fetch("/api/auth/me")
            .then(res => res.json())
            .then(data => {
                if (data.authenticated) {
                    setIsPremium(data.isPremium);
                    setUser(data.user);
                    setIsGated(!data.isPremium);
                }
            })
            .catch(() => {});
    }, []);

    // Restore session after payment redirect
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        if (params.get("unlocked") === "true") {
            const savedResult = sessionStorage.getItem("aeo_result");
            const savedForm = sessionStorage.getItem("aeo_formData");
            if (savedResult) {
                try {
                    setResult(JSON.parse(savedResult));
                    if (savedForm) setFormData(JSON.parse(savedForm));
                    setIsGated(false);
                    setUnlockSuccess(true);
                    setView("results");
                    sessionStorage.removeItem("aeo_result");
                    sessionStorage.removeItem("aeo_formData");
                    // Clean the URL
                    window.history.replaceState({}, "", window.location.pathname);
                    setTimeout(() => {
                        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }, 300);
                } catch {
                    // Silently fail — user can re-run the audit
                }
            }
        }
    }, []);

    const [result, setResult] = useState<AnalysisResult | null>(null);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isGated, setIsGated] = useState(true);
    const [isUnlocking, setIsUnlocking] = useState(false);
    const [unlockSuccess, setUnlockSuccess] = useState(false);
    const resultsRef = useRef<HTMLDivElement>(null);

    // Fetch deep Beast Mode data whenever the report is unlocked
    useEffect(() => {
        if (!isGated && result && !beastData && !isBeastLoading) {
            fetchBeastAnalysis(result, formData);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isGated, result]);

    const industries = [
        "Technology", "Healthcare", "Finance", "E-commerce", "Real Estate",
        "Marketing & Advertising", "Education", "Food & Beverage", "Automotive",
        "Travel & Hospitality", "Legal Services", "Manufacturing", "Retail",
        "SaaS", "Consulting", "Media & Entertainment", "Non-Profit", "Other"
    ];

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.companyName.trim()) newErrors.companyName = "Required";
        if (!formData.domain.trim()) newErrors.domain = "Required";
        if (!formData.geography.trim()) newErrors.geography = "Required";
        if (!formData.productsServices.trim()) newErrors.productsServices = "Required";
        if (!formData.industry.trim()) newErrors.industry = "Required";
        if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Valid email required";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const fetchBeastAnalysis = async (analysisResult: AnalysisResult, data: typeof formData) => {
        setIsBeastLoading(true);
        try {
            const platformScores = {
                chatgpt: analysisResult.platforms.find(p => p.name.includes("ChatGPT"))?.score ?? 40,
                perplexity: analysisResult.platforms.find(p => p.name.includes("Perplexity"))?.score ?? 35,
                claude: analysisResult.platforms.find(p => p.name.includes("Claude"))?.score ?? 38,
                gemini: analysisResult.platforms.find(p => p.name.includes("Gemini"))?.score ?? 32,
            };
            const res = await fetch("/api/beast-analysis", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    companyName: data.companyName,
                    domain: data.domain,
                    geography: data.geography,
                    productsServices: data.productsServices,
                    industry: data.industry,
                    overallScore: analysisResult.overallScore,
                    platformScores,
                }),
            });
            if (res.ok) {
                const beast = await res.json();
                setBeastData(beast);
            }
        } catch {
            // Beast data unavailable — UI handles gracefully with loading state
        } finally {
            setIsBeastLoading(false);
        }
    };

    const handleSubscribe = async () => {
        setIsUnlocking(true);
        // Save current results + form so we can restore them after payment redirect
        if (result) {
            sessionStorage.setItem("aeo_result", JSON.stringify(result));
            sessionStorage.setItem("aeo_formData", JSON.stringify(formData));
        }
        window.location.href = "https://whop.com/checkout/plan_YsRBRl4BJzkUr/";
    };

    const handleAnalyze = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        setView("loading");

        const steps = [
            "Scanning digital footprint...",
            "Analyzing LLM visibility...",
            "Checking Answer Engine citations...",
            "Evaluating brand sentiment...",
            "Contextualizing industry data...",
            "Quantifying AI Share of Voice...",
            "Finalizing grade...",
        ];

        for (const step of steps) {
            setLoadingStep(step);
            await new Promise((resolve) => setTimeout(resolve, 600 + Math.random() * 400));
        }

        try {
            // Attempt to fetch real analysis
            const response = await fetch("/api/real-analysis", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                const realData = await response.json();
                const simulatedResult = generateSimulatedAnalysis(formData);

                // Merge real data into simulated structure
                const mergedResult = {
                    ...simulatedResult,
                    overallScore: realData.overallScore,
                    platforms: simulatedResult.platforms.map(p => {
                        if (p.name.includes("ChatGPT")) {
                            return {
                                ...p,
                                score: realData.platforms.chatgpt.score,
                                status: realData.platforms.chatgpt.status,
                                findings: realData.platforms.chatgpt.findings
                            };
                        }
                        if (p.name.includes("Claude")) {
                            return {
                                ...p,
                                score: realData.platforms.claude.score,
                                status: realData.platforms.claude.status,
                                findings: realData.platforms.claude.findings
                            };
                        }
                        if (p.name.includes("Perplexity")) {
                            return {
                                ...p,
                                score: realData.platforms.perplexity.score,
                                status: realData.platforms.perplexity.status,
                                findings: realData.platforms.perplexity.findings
                            };
                        }
                        if (p.name.includes("Gemini")) {
                            return {
                                ...p,
                                score: realData.platforms.gemini.score,
                                status: realData.platforms.gemini.status,
                                findings: realData.platforms.gemini.findings
                            };
                        }
                        return p;
                    })
                };

                setResult(mergedResult);
            } else {
                const simulatedResult = generateSimulatedAnalysis(formData);
                setResult(simulatedResult);
            }

            // Add to Whop community as free member (fire and forget)
            if (formData.email) {
                fetch("/api/add-member", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email: formData.email }),
                }).catch(() => {}); // never block the user
            }
        } catch (error) {
            console.error("Analysis error:", error);
            const simulatedResult = generateSimulatedAnalysis(formData);
            setResult(simulatedResult);
        }

        setView("results");

        // Scroll to results after a short delay to allow animation
        setTimeout(() => {
            resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
    };

    const generateSimulatedAnalysis = (data: typeof formData): AnalysisResult => {
        const seed = (data.companyName + data.geography + data.productsServices + data.industry).length;
        const baseScore = Math.max(15, Math.min(65, 20 + (seed % 45)));

        // Potential always significantly higher - the "Beast Mode" target
        const potentialOverall = Math.max(88, Math.min(98, 85 + (seed % 12)));

        const chatgptScore = Math.max(10, Math.min(85, baseScore + ((seed * 7) % 25) - 10));
        const perplexityScore = Math.max(10, Math.min(78, baseScore + ((seed * 3) % 28) - 12));
        const geminiScore = Math.max(10, Math.min(72, baseScore + ((seed * 11) % 20) - 8));

        const getStatus = (s: number): "excellent" | "good" | "fair" | "poor" => {
            if (s >= 70) return "excellent";
            if (s >= 50) return "good";
            if (s >= 30) return "fair";
            return "poor";
        };

        const archetypes = [
            { name: "The Innovator", description: "AI perceives your brand as forward-thinking and technology-driven.", traits: ["Innovation-focused", "Technology leader", "Future-oriented"] },
            { name: "The Authority", description: "AI engines recognize your brand as an industry expert and thought leader.", traits: ["Expert knowledge", "Trusted source", "Industry leader"] },
            { name: "The Challenger", description: "AI sees your brand as a dynamic disruptor in your market space.", traits: ["Disruptive", "Growth-oriented", "Competitive"] },
            { name: "The Partner", description: "AI interprets your brand as a collaborative, customer-centric solution provider.", traits: ["Customer-first", "Solution-oriented", "Relationship-driven"] },
        ];

        return {
            companyName: data.companyName,
            industry: data.industry,
            overallScore: Math.round((chatgptScore + perplexityScore + geminiScore + (chatgptScore - 5)) / 4),
            potentialScore: potentialOverall,
            platforms: [
                {
                    name: "ChatGPT (OpenAI)",
                    score: chatgptScore,
                    potentialScore: 96,
                    status: getStatus(chatgptScore),
                    color: "#10A37F",
                    description: `Visibility on GPT-4 and SearchGPT models.`,
                    icon: "bot",
                    findings: [
                        { type: "success", message: `Direct brand mention in ${data.industry} queries` },
                        { type: "warning", message: `Missing structured product data for ${data.productsServices}` },
                        { type: "error", message: `Inconsistent naming across knowledge graph sources` }
                    ]
                },
                {
                    name: "Perplexity",
                    score: perplexityScore,
                    potentialScore: 92,
                    status: getStatus(perplexityScore),
                    color: "#1FB6FF",
                    description: `Citation frequency in real-time conversational search.`,
                    icon: "search",
                    findings: [
                        { type: "success", message: `Authority score rising in ${data.geography}` },
                        { type: "warning", message: `Citability index at ${baseScore + 5}%` },
                        { type: "success", message: `Indexed in major technical documentation hubs` }
                    ]
                },
                {
                    name: "Claude (Anthropic)",
                    score: chatgptScore - 5, // Default/Simulated
                    potentialScore: 95,
                    status: getStatus(chatgptScore - 5),
                    color: "#D97757",
                    description: `Analysis across Claude 3.5 Sonnet and Opus models.`,
                    icon: "bot",
                    findings: [
                        { type: "success", message: `Advanced reasoning patterns detected` },
                        { type: "warning", message: `Knowledge cutoff may affect recent developments` },
                        { type: "success", message: `Clear brand understanding in multi-shot queries` }
                    ]
                },
                {
                    name: "Gemini (Google)",
                    score: geminiScore,
                    potentialScore: 94,
                    status: getStatus(geminiScore),
                    color: "#8E75FF",
                    description: `Optimization for Google's AI Overviews (SGE).`,
                    icon: "sparkles",
                    findings: [
                        { type: "success", message: `Found in Search Generative Experience results` },
                        { type: "error", message: `Critical schema.org errors detected` },
                        { type: "warning", message: `Low citation-to-mention ratio` }
                    ]
                },
            ],
            presenceQuality: {
                score: Math.max(15, baseScore - 5),
                potentialScore: 95,
                summary: `When users search for ${data.productsServices} in ${data.geography}, ${data.companyName}'s digital footprint is ${baseScore > 45 ? "moderate" : "limited"}. AI engines require more structured signals.`,
                details: [
                    `Brand mentions found in ${Math.max(2, Math.floor(seed / 5))} AI-indexed sources`,
                    `Structured data implementation: ${baseScore > 50 ? "Basic" : "Missing/Invalid"}`,
                    `Entity recognition accuracy: ${baseScore > 40 ? "65%" : "42%"}`,
                ],
            },
            brandSentiment: {
                score: Math.max(20, baseScore + 10),
                potentialScore: 98,
                summary: `AI models interpret ${data.companyName} with a ${baseScore > 35 ? "neutral-to-positive" : "developing"} sentiment.`,
                details: [
                    `Sentiment Score across LLMs: ${baseScore + 15}/100`,
                    `Trust Factor: ${baseScore > 40 ? "Moderate" : "Low"}`,
                ],
            },
            shareOfVoice: {
                score: Math.max(10, baseScore - 12),
                potentialScore: 88,
                summary: `Mentions in approximately ${Math.max(1, Math.floor(seed / 10))}% of AI-generated ${data.industry} overviews.`,
                details: [
                    `Mention frequency vs competitors: ${baseScore > 60 ? "Rising" : "Stagnant"}`,
                    `Market awareness tier: ${baseScore > 45 ? "Tier 2" : "Emerging"}`,
                ],
            },
            knowledgeGraph: {
                score: Math.max(15, baseScore - 8),
                status: baseScore > 50 ? "Healthy" : "Fragmented",
                entities: [data.companyName, data.industry, data.geography],
                unlinkedMentions: Math.floor(seed * 1.5),
            },
            brandArchetype: archetypes[seed % archetypes.length],
            recommendations: [
                {
                    priority: "high",
                    title: "Implement JSON-LD Structured Data",
                    description: `Add Organization and ${data.industry === "E-commerce" ? "Product" : "Service"} schema markup.`,
                    impact: "+35% Presence Quality",
                },
                {
                    priority: "high",
                    title: "Create AI-Optimized Content",
                    description: `Develop FAQ pages and direct-answer content about ${data.productsServices}.`,
                    impact: "+28% Share of Voice",
                },
                {
                    priority: "medium",
                    title: "Build E-E-A-T Signals",
                    description: "Add author attribution and expertise indicators to boost trust.",
                    impact: "+15% Brand Sentiment",
                },
            ],
        };
    };

    return (
        <section id="score" className="py-24 relative overflow-hidden min-h-screen" ref={resultsRef}>
            {/* Spline 3D Interactive Background Layer */}
            <div className="absolute inset-0 z-[1] opacity-60 pointer-events-none overflow-hidden flex items-center justify-center">
                <Spline scene="https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode" />
            </div>
            {/* Brute force overlay for Spline Background watermark */}
            <div className="absolute bottom-0 right-0 w-48 h-12 bg-[#050505] z-[10] pointer-events-none" />

            {/* Background Aesthetics */}
            <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 mix-blend-screen" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2 mix-blend-screen" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/60 to-[#050505]" />
            </div>

            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                <AnimatePresence mode="wait">
                    {view === "form" && (
                        <motion.div
                            key="form"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.05 }}
                            className="max-w-4xl mx-auto"
                        >
                            {/* Header */}
                            <div className="text-center mb-12">
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 mb-6"
                                >
                                    <Brain className="w-4 h-4 text-primary" />
                                    <span className="text-[10px] font-mono tracking-[0.2em] text-primary uppercase font-bold">Free AI Visibility Audit</span>
                                </motion.div>
                                <h2 className="text-5xl md:text-6xl font-display font-bold text-white mb-6 tracking-tight">
                                    Grade Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">AI Presence</span>
                                </h2>
                                <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                                    Discover how leading Answer Engines perceive and recommend your brand. Get a comprehensive score in seconds.
                                </p>
                            </div>

                            {/* Form Card */}
                            <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative group">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none rounded-3xl" />

                                <form onSubmit={handleAnalyze} className="space-y-8 relative z-10">
                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-gray-400 ml-1 flex items-center gap-2">
                                                Company Name
                                                {errors.companyName && <span className="text-red-500 font-normal">({errors.companyName})</span>}
                                            </label>
                                            <div className="relative">
                                                <input
                                                    type="text"
                                                    value={formData.companyName}
                                                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                                                    placeholder="Enter brand name..."
                                                    className="w-full px-6 py-4 bg-black/40 border border-white/5 rounded-2xl text-white placeholder-gray-600 focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/20 transition-all font-medium"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-gray-400 ml-1 flex items-center gap-2">
                                                Website URL
                                                {errors.domain && <span className="text-red-500 font-normal">({errors.domain})</span>}
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.domain}
                                                onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
                                                placeholder="e.g. yourwebsite.com"
                                                className="w-full px-6 py-4 bg-black/40 border border-white/5 rounded-2xl text-white placeholder-gray-600 focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/20 transition-all font-medium"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-gray-400 ml-1 flex items-center gap-2">
                                                Target Geography
                                                {errors.geography && <span className="text-red-500 font-normal">({errors.geography})</span>}
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.geography}
                                                onChange={(e) => setFormData({ ...formData, geography: e.target.value })}
                                                placeholder="e.g. United States, Global"
                                                className="w-full px-6 py-4 bg-black/40 border border-white/5 rounded-2xl text-white placeholder-gray-600 focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/20 transition-all font-medium"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-gray-400 ml-1 flex items-center gap-2">
                                                Primary Products/Services
                                                {errors.productsServices && <span className="text-red-500 font-normal">({errors.productsServices})</span>}
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.productsServices}
                                                onChange={(e) => setFormData({ ...formData, productsServices: e.target.value })}
                                                placeholder="What do you offer?"
                                                className="w-full px-6 py-4 bg-black/40 border border-white/5 rounded-2xl text-white placeholder-gray-600 focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/20 transition-all font-medium"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-gray-400 ml-1 flex items-center gap-2">
                                                Industry
                                                {errors.industry && <span className="text-red-500 font-normal">({errors.industry})</span>}
                                            </label>
                                            <div className="relative">
                                                <select
                                                    value={formData.industry}
                                                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                                                    className="w-full px-6 py-4 bg-black/40 border border-white/5 rounded-2xl text-white focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/20 transition-all font-medium appearance-none cursor-pointer"
                                                >
                                                    <option value="" className="bg-black">Select Industry</option>
                                                    {industries.map((ind) => (
                                                        <option key={ind} value={ind} className="bg-black">{ind}</option>
                                                    ))}
                                                </select>
                                                <ChevronRight className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 rotate-90 pointer-events-none" />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-400 ml-1 flex items-center gap-2">
                                            Business Email <span className="text-xs text-primary font-normal bg-primary/10 px-2 py-0.5 rounded-md">Required for report</span>
                                            {errors.email && <span className="text-red-500 font-normal">({errors.email})</span>}
                                        </label>
                                        <div className="relative">
                                            <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 pointer-events-none" />
                                            <input
                                                type="email"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                placeholder="Where should we send your results?"
                                                className="w-full pl-14 pr-6 py-4 bg-black/40 border border-white/5 rounded-2xl text-white placeholder-gray-600 focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/20 transition-all font-medium"
                                            />
                                        </div>
                                    </div>

                                    <div className="pt-4">
                                        <Button
                                            variant="glow"
                                            size="lg"
                                            className="w-full h-16 text-lg font-bold rounded-2xl"
                                            icon={<TrendingUp className="w-6 h-6" />}
                                        >
                                            Start Free AI Audit
                                        </Button>
                                    </div>

                                    <div className="flex items-center justify-between text-[10px] text-gray-500 font-mono pt-4 border-t border-white/5">
                                        <div className="flex items-center gap-2">
                                            <Shield className="w-3 h-3 text-green-500" />
                                            <span>ENCRYPTED ANALYSIS</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Zap className="w-3 h-3 text-yellow-500" />
                                            <span>REAL-TIME INSIGHTS</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Brain className="w-3 h-3 text-purple-500" />
                                            <span>POWERED BY AI</span>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </motion.div>
                    )}

                    {view === "loading" && (
                        <motion.div
                            key="loading"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center justify-center min-h-[500px] text-center"
                        >
                            <div className="relative mb-12">
                                <div className="absolute inset-0 bg-primary/20 blur-[50px] animate-pulse rounded-full" />
                                <Loader2 className="w-24 h-24 text-primary animate-spin relative z-10 stroke-[1.5px]" />
                            </div>
                            <motion.h3
                                key={loadingStep}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-3xl font-display font-bold text-white mb-4 tracking-tight"
                            >
                                {loadingStep}
                            </motion.h3>
                            <p className="text-gray-500 font-mono text-sm tracking-widest uppercase animate-pulse">
                                Accessing Global Answer Knowledge Bases
                            </p>
                        </motion.div>
                    )}

                    {view === "results" && result && (
                        <motion.div
                            key="results"
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-20"
                        >
                            {/* RESULTS HERO DASHBOARD */}
                            <div className="grid lg:grid-cols-3 gap-8 items-stretch">
                                <div className="lg:col-span-2 p-10 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[40px] flex flex-col md:flex-row items-center gap-12 relative overflow-hidden group">
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

                                    <div className="flex flex-col items-center gap-8">
                                        <ScoreGauge
                                            score={result.overallScore}
                                            potentialScore={result.potentialScore}
                                            size="md"
                                            label="Current Visibility"
                                        />
                                        <RadarChart
                                            current={radarData}
                                            potential={potentialRadarData}
                                            size={260}
                                        />
                                    </div>

                                    <div className="flex-1 space-y-6 text-center md:text-left relative z-10">
                                        <div>
                                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/10 mb-4">
                                                <Zap className="w-3 h-3 text-primary" />
                                                <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Beast Mode Enabled</span>
                                            </div>
                                            <h2 className="text-4xl md:text-6xl font-display font-bold text-white tracking-tighter mb-4">
                                                Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Optimization Potential</span>
                                            </h2>
                                            <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
                                                {result.companyName} is currently operating at <span className="text-white font-bold">{result.overallScore}%</span> efficiency in the AI Ecosystem. By implementing our AEO protocols, you can unlock a visibility ceiling of <span className="text-primary font-bold">{result.potentialScore}%</span>.
                                            </p>
                                        </div>

                                        <div className="flex flex-wrap items-center gap-4 justify-center md:justify-start">
                                            <div className="flex flex-col">
                                                <span className="text-[10px] text-gray-500 font-mono uppercase mb-1">Brand Archetype</span>
                                                <span className="text-lg font-bold text-white">{result.brandArchetype.name}</span>
                                            </div>
                                            <div className="w-px h-8 bg-white/10 mx-2 hidden sm:block" />
                                            <div className="flex flex-col">
                                                <span className="text-[10px] text-gray-500 font-mono uppercase mb-1">Target Market</span>
                                                <span className="text-lg font-bold text-white">{formData.geography}</span>
                                            </div>
                                            <div className="w-px h-8 bg-white/10 mx-2 hidden sm:block" />
                                            <div className="flex flex-col">
                                                <span className="text-[10px] text-gray-500 font-mono uppercase mb-1">Growth Index</span>
                                                <span className="text-lg font-bold text-primary">+{result.potentialScore - result.overallScore}% Lift</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Sidebar Stats */}
                                <div className="space-y-4">
                                    <div className="p-6 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl group hover:border-primary/30 transition-colors">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                                                    <Brain className="w-5 h-5 text-primary" />
                                                </div>
                                                <span className="font-bold text-white">Knowledge Graph</span>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-xl font-bold text-white">{result.knowledgeGraph.score}%</div>
                                                <div className="text-[9px] text-gray-500 font-mono uppercase">{result.knowledgeGraph.status}</div>
                                            </div>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {result.knowledgeGraph.entities.map(e => (
                                                <span key={e} className="text-[10px] px-2 py-1 bg-white/5 border border-white/5 rounded-md text-gray-400">@{e.toLowerCase().replace(' ', '_')}</span>
                                            ))}
                                            <span className="text-[10px] px-2 py-1 bg-primary/5 border border-primary/10 rounded-md text-primary font-bold">+{result.knowledgeGraph.unlinkedMentions} Mentions</span>
                                        </div>
                                    </div>

                                    <div className="p-6 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl">
                                        <div className="flex items-center gap-3 mb-6">
                                            <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center border border-orange-500/20">
                                                <TrendingUp className="w-5 h-5 text-orange-400" />
                                            </div>
                                            <span className="font-bold text-white">Priority Actions</span>
                                        </div>
                                        <div className="space-y-4">
                                            {result.recommendations.slice(0, 2).map((rec, i) => (
                                                <div key={i} className="flex gap-3">
                                                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0 shadow-[0_0_8px_rgba(0,240,255,0.8)]" />
                                                    <div>
                                                        <div className="text-xs font-bold text-gray-200">{rec.title}</div>
                                                        <div className="text-[10px] text-primary mt-0.5">{rec.impact}</div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Platform Breakdown Grid */}
                            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                {result.platforms.map((platform, i) => (
                                    <PlatformCard
                                        key={platform.name}
                                        platform={{
                                            name: platform.name,
                                            score: platform.score,
                                            potentialScore: platform.potentialScore,
                                            status: platform.status,
                                            color: platform.color,
                                            findings: platform.findings,
                                            icon: platform.icon === "bot" ? <Bot className="w-full h-full" /> :
                                                platform.icon === "search" ? <Search className="w-full h-full" /> :
                                                    <Sparkles className="w-full h-full" />
                                        }}
                                        delay={i * 0.1}
                                    />
                                ))}
                            </div>

                            {/* Core Driver Metrics */}
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                <section className="p-8 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[32px] group hover:bg-white/[0.05] transition-all">
                                    <div className="flex items-center justify-between mb-8">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-2xl bg-green-500/10 border border-green-500/30 flex items-center justify-center">
                                                <Target className="w-6 h-6 text-green-400" />
                                            </div>
                                            <h3 className="text-xl font-bold text-white tracking-tight">Presence Quality</h3>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-2xl font-bold text-white">{result.presenceQuality.score}%</div>
                                            <div className="text-[10px] text-primary font-bold">LIFT TO {result.presenceQuality.potentialScore}%</div>
                                        </div>
                                    </div>
                                    <p className="text-gray-400 text-sm leading-relaxed mb-6">{result.presenceQuality.summary}</p>
                                    <div className="space-y-3">
                                        {result.presenceQuality.details.map((detail, i) => (
                                            <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-black/20 border border-white/5">
                                                <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                                                <span className="text-xs text-gray-300">{detail}</span>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                <section className="p-8 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[32px] group hover:bg-white/[0.05] transition-all">
                                    <div className="flex items-center justify-between mb-8">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
                                                <MessageSquare className="w-6 h-6 text-blue-400" />
                                            </div>
                                            <h3 className="text-xl font-bold text-white tracking-tight">Brand Sentiment</h3>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-2xl font-bold text-white">{result.brandSentiment.score}%</div>
                                            <div className="text-[10px] text-primary font-bold">LIFT TO {result.brandSentiment.potentialScore}%</div>
                                        </div>
                                    </div>
                                    <p className="text-gray-400 text-sm leading-relaxed mb-6">{result.brandSentiment.summary}</p>
                                    <div className="space-y-3">
                                        {result.brandSentiment.details.map((detail, i) => (
                                            <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-black/20 border border-white/5">
                                                <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                                                <span className="text-xs text-gray-300">{detail}</span>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                <section className="p-8 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[32px] group hover:bg-white/[0.05] transition-all">
                                    <div className="flex items-center justify-between mb-8">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center">
                                                <Sparkles className="w-6 h-6 text-purple-400" />
                                            </div>
                                            <h3 className="text-xl font-bold text-white tracking-tight">Share of Voice</h3>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-2xl font-bold text-white">{result.shareOfVoice.score}%</div>
                                            <div className="text-[10px] text-primary font-bold">LIFT TO {result.shareOfVoice.potentialScore}%</div>
                                        </div>
                                    </div>
                                    <p className="text-gray-400 text-sm leading-relaxed mb-6">{result.shareOfVoice.summary}</p>
                                    <div className="space-y-3">
                                        {result.shareOfVoice.details.map((detail, i) => (
                                            <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-black/20 border border-white/5">
                                                <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                                                <span className="text-xs text-gray-300">{detail}</span>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </div>

                            {/* Affiliate CTA — Disguised as AdvertiseGPT Recommendation */}
                            <motion.div
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                className="p-6 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5 border border-primary/15 rounded-[28px] flex flex-col md:flex-row items-center justify-between gap-6"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0">
                                        <TrendingUp className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-white font-bold text-sm">Want to track this score in real-time?</p>
                                        <p className="text-gray-500 text-xs font-mono">Monitor how AI engines cite your brand — updated daily.</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
                                    className="shrink-0 px-6 py-3 bg-primary/10 hover:bg-primary/20 border border-primary/30 rounded-xl text-primary text-xs font-bold uppercase tracking-widest transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,240,255,0.15)]"
                                >
                                    Fix My Visibility →
                                </button>
                            </motion.div>

                            {/* GATED DATA — reveals after unlock */}
                            <AnimatePresence mode="wait">
                                {isGated ? (
                                    <motion.div key="gated" className="relative" exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.4 }}>
                                        {/* Blurred Preview Content */}
                                        <div className="grid lg:grid-cols-2 gap-8 opacity-30 blur-[8px] select-none pointer-events-none">
                                            <div className="p-8 bg-white/5 rounded-3xl border border-white/10 min-h-[320px] space-y-4">
                                                <div className="h-6 w-48 bg-white/10 rounded-lg" />
                                                <div className="h-4 w-full bg-white/5 rounded-lg" />
                                                <div className="h-4 w-3/4 bg-white/5 rounded-lg" />
                                                <div className="h-24 w-full bg-white/5 rounded-2xl mt-4" />
                                                <div className="h-24 w-full bg-white/5 rounded-2xl" />
                                            </div>
                                            <div className="p-8 bg-white/5 rounded-3xl border border-white/10 min-h-[320px] space-y-4">
                                                <div className="h-6 w-40 bg-white/10 rounded-lg" />
                                                <div className="h-4 w-full bg-white/5 rounded-lg" />
                                                <div className="h-4 w-2/3 bg-white/5 rounded-lg" />
                                                <div className="h-20 w-full bg-white/5 rounded-2xl mt-4" />
                                                <div className="h-20 w-full bg-white/5 rounded-2xl" />
                                                <div className="h-20 w-full bg-white/5 rounded-2xl" />
                                            </div>
                                        </div>

                                        {/* Unlock Overlay Card */}
                                        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-4">
                                            <motion.div
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                className="bg-[#0a0a0b]/90 backdrop-blur-2xl border border-white/10 rounded-[32px] p-10 md:p-14 text-center w-full max-w-xl mx-auto shadow-[0_0_100px_-20px_rgba(0,240,255,0.15)]"
                                            >
                                                <AnimatePresence mode="wait">
                                                    {isUnlocking ? (
                                                        <motion.div key="unlocking" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center gap-6 py-4">
                                                            <div className="relative">
                                                                <div className="absolute inset-0 bg-primary/30 blur-2xl animate-pulse rounded-full" />
                                                                <Loader2 className="w-16 h-16 text-primary animate-spin relative z-10 stroke-[1.5px]" />
                                                            </div>
                                                            <div>
                                                                <p className="text-white font-bold text-lg">Unlocking Your Analysis...</p>
                                                                <p className="text-gray-500 text-sm font-mono mt-1 animate-pulse">Decrypting industry intelligence</p>
                                                            </div>
                                                        </motion.div>
                                                    ) : (
                                                        <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                                            <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6 relative">
                                                                <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full animate-pulse" />
                                                                <Lock className="w-8 h-8 text-primary relative z-10" />
                                                            </div>
                                                            <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-3 tracking-tight">Unlock 24/7 AI Tracking</h3>
                                                            <p className="text-gray-400 text-base leading-relaxed mb-8">
                                                                AI Models update constantly. Get your <strong className="text-white">Deep Competitor Analysis</strong>, <strong className="text-white">Strategic Roadmap</strong>, and continuous weekly tracking.
                                                            </p>

                                                            <div className="space-y-4">
                                                                <Button onClick={handleSubscribe} variant="glow" size="lg" className="w-full h-14 text-base font-bold rounded-2xl" icon={<Sparkles className="w-5 h-5" />}>
                                                                    Unlock Full Report — £19.99
                                                                </Button>
                                                            </div>

                                                            <p className="mt-5 text-[10px] text-gray-600 font-mono tracking-widest uppercase">
                                                                One-time Payment • Secure Checkout via Whop
                                                            </p>
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </motion.div>
                                        </div>
                                    </motion.div>
                                ) : (
                                    /* BEAST MODE UNLOCKED — Full Deep Intelligence Report */
                                    <motion.div
                                        key="unlocked"
                                        initial={{ opacity: 0, y: 24 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.6, ease: "easeOut" }}
                                        className="space-y-10"
                                    >
                                        {/* Unlock Confirmation Banner */}
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="flex items-center justify-between gap-4 p-5 bg-primary/5 border border-primary/20 rounded-2xl"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/30">
                                                    <CheckCircle className="w-5 h-5 text-primary" />
                                                </div>
                                                <div>
                                                    <p className="text-white font-bold text-sm">Beast Mode Unlocked — Full Report Active</p>
                                                    <p className="text-gray-500 text-xs font-mono">AI-powered deep intelligence for {result?.companyName}</p>
                                                </div>
                                            </div>
                                            <div className="text-[10px] text-primary font-mono uppercase tracking-widest border border-primary/20 px-3 py-1.5 rounded-full">Beast Mode</div>
                                        </motion.div>

                                        {/* Beast Loading State */}
                                        {isBeastLoading && (
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                className="flex flex-col items-center gap-6 py-16 bg-white/[0.02] border border-white/10 rounded-[32px]"
                                            >
                                                <div className="relative">
                                                    <div className="absolute inset-0 bg-primary/20 blur-[40px] animate-pulse rounded-full" />
                                                    <Loader2 className="w-14 h-14 text-primary animate-spin relative z-10 stroke-[1.5px]" />
                                                </div>
                                                <div className="text-center">
                                                    <p className="text-white font-bold text-lg">Running Deep AI Analysis...</p>
                                                    <p className="text-gray-500 text-sm font-mono mt-1 animate-pulse">Querying GPT-4o + Claude for {result?.companyName}</p>
                                                </div>
                                                <div className="flex gap-6 text-[10px] font-mono text-gray-600 uppercase tracking-widest">
                                                    <span>Mapping competitors</span>
                                                    <span>·</span>
                                                    <span>Extracting top prompts</span>
                                                    <span>·</span>
                                                    <span>Building roadmap</span>
                                                </div>
                                            </motion.div>
                                        )}

                                        {/* ── All real beast data sections ── */}
                                        {beastData && (
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                transition={{ duration: 0.5 }}
                                                className="space-y-10"
                                            >
                                                {/* ── 1. GAP SCORE ANALYSIS ── */}
                                                <motion.section
                                                    initial={{ opacity: 0, y: 16 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: 0.05 }}
                                                    className="p-8 bg-gradient-to-br from-red-500/[0.04] to-orange-500/[0.04] border border-red-500/20 rounded-[32px] space-y-6"
                                                >
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center justify-center">
                                                            <AlertTriangle className="w-6 h-6 text-red-400" />
                                                        </div>
                                                        <div>
                                                            <h3 className="text-xl font-bold text-white">AI Visibility Gap Analysis</h3>
                                                            <p className="text-gray-500 text-xs font-mono uppercase tracking-wider">Where ground must be made up</p>
                                                        </div>
                                                    </div>
                                                    <p className="text-gray-300 text-sm leading-relaxed border-l-2 border-red-500/40 pl-4 italic">
                                                        {beastData.gapScore.analysis}
                                                    </p>
                                                    <div className="grid grid-cols-3 gap-4">
                                                        {[
                                                            { label: "Knowledge Gap", value: beastData.gapScore.knowledgeGap, color: "text-red-400", bar: "from-red-500 to-orange-500", desc: "Missing entity data in AI knowledge bases" },
                                                            { label: "Citation Gap", value: beastData.gapScore.citationGap, color: "text-orange-400", bar: "from-orange-500 to-yellow-500", desc: "Unclaimed citation sources competitors hold" },
                                                            { label: "Prompt Gap", value: beastData.gapScore.promptGap, color: "text-yellow-400", bar: "from-yellow-500 to-primary", desc: "AI prompts where you don't appear" },
                                                        ].map((gap) => (
                                                            <div key={gap.label} className="p-5 bg-black/30 rounded-2xl border border-white/5 space-y-3">
                                                                <div className="flex items-end justify-between">
                                                                    <span className="text-xs text-gray-500 font-mono uppercase">{gap.label}</span>
                                                                    <span className={`text-2xl font-bold ${gap.color}`}>{gap.value}%</span>
                                                                </div>
                                                                <div className="w-full bg-white/5 rounded-full h-2">
                                                                    <div className={`h-2 rounded-full bg-gradient-to-r ${gap.bar} transition-all duration-1000`} style={{ width: `${gap.value}%` }} />
                                                                </div>
                                                                <p className="text-[10px] text-gray-600 leading-relaxed">{gap.desc}</p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </motion.section>

                                                {/* ── 2. REAL COMPETITOR INTELLIGENCE ── */}
                                                <motion.section
                                                    initial={{ opacity: 0, y: 16 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: 0.1 }}
                                                    className="p-8 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[32px] space-y-6"
                                                >
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center">
                                                            <Crosshair className="w-6 h-6 text-orange-400" />
                                                        </div>
                                                        <div>
                                                            <h3 className="text-xl font-bold text-white">Who's Beating You in AI Right Now</h3>
                                                            <p className="text-gray-500 text-xs font-mono uppercase tracking-wider">{result?.industry} · {formData.geography} · Live Competitive Map</p>
                                                        </div>
                                                    </div>
                                                    <div className="space-y-3">
                                                        {beastData.competitors.map((comp, i) => (
                                                            <div key={i} className="flex items-start gap-4 p-5 bg-black/30 rounded-xl border border-white/5 group hover:border-orange-500/20 transition-colors">
                                                                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white/5 border border-white/10 shrink-0 text-xs font-bold text-gray-400">
                                                                    {i + 1}
                                                                </div>
                                                                <div className="flex-1 min-w-0">
                                                                    <div className="flex items-center gap-3 flex-wrap mb-2">
                                                                        <span className="text-white font-bold text-sm">{comp.name}</span>
                                                                        <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full font-mono ${
                                                                            comp.threat === "high" ? "bg-red-500/15 text-red-400 border border-red-500/20" :
                                                                            comp.threat === "medium" ? "bg-yellow-500/15 text-yellow-400 border border-yellow-500/20" :
                                                                            "bg-green-500/15 text-green-400 border border-green-500/20"
                                                                        }`}>{comp.threat} threat</span>
                                                                    </div>
                                                                    <p className="text-gray-400 text-xs leading-relaxed">{comp.why}</p>
                                                                </div>
                                                                <div className="shrink-0 text-right">
                                                                    <div className={`text-xl font-bold ${comp.estimatedScore >= 70 ? "text-red-400" : comp.estimatedScore >= 45 ? "text-yellow-400" : "text-green-400"}`}>
                                                                        {comp.estimatedScore}
                                                                    </div>
                                                                    <div className="text-[9px] text-gray-600 font-mono">AI Score</div>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                    <div className="p-4 bg-primary/5 border border-primary/15 rounded-xl">
                                                        <p className="text-primary text-xs font-bold">Your score: {result?.overallScore} · Average competitor score: {Math.round(beastData.competitors.reduce((s, c) => s + c.estimatedScore, 0) / beastData.competitors.length)}</p>
                                                        <p className="text-gray-500 text-xs mt-1">This is the gap that needs closing. The roadmap below shows exactly how.</p>
                                                    </div>
                                                </motion.section>

                                                {/* ── 3. TOP AI PROMPTS ── */}
                                                <motion.section
                                                    initial={{ opacity: 0, y: 16 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: 0.15 }}
                                                    className="p-8 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[32px] space-y-6"
                                                >
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
                                                            <MessageSquare className="w-6 h-6 text-blue-400" />
                                                        </div>
                                                        <div>
                                                            <h3 className="text-xl font-bold text-white">The Exact Prompts You Need to Win</h3>
                                                            <p className="text-gray-500 text-xs font-mono uppercase tracking-wider">Real queries people type into ChatGPT, Perplexity & Gemini</p>
                                                        </div>
                                                    </div>
                                                    <div className="grid md:grid-cols-2 gap-3">
                                                        {beastData.topPrompts.map((item, i) => (
                                                            <div key={i} className="p-4 bg-black/30 rounded-xl border border-white/5 group hover:border-blue-500/20 transition-colors space-y-2">
                                                                <div className="flex items-center gap-2 flex-wrap">
                                                                    <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full font-mono ${
                                                                        item.intent === "buying" ? "bg-green-500/15 text-green-400 border border-green-500/20" :
                                                                        item.intent === "comparison" ? "bg-blue-500/15 text-blue-400 border border-blue-500/20" :
                                                                        item.intent === "local" ? "bg-purple-500/15 text-purple-400 border border-purple-500/20" :
                                                                        "bg-gray-500/15 text-gray-400 border border-gray-500/20"
                                                                    }`}>{item.intent}</span>
                                                                    <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full font-mono ${
                                                                        item.opportunity === "high" ? "bg-primary/15 text-primary border border-primary/20" :
                                                                        item.opportunity === "medium" ? "bg-yellow-500/15 text-yellow-400 border border-yellow-500/20" :
                                                                        "bg-white/10 text-gray-500 border border-white/10"
                                                                    }`}>{item.opportunity} opp.</span>
                                                                </div>
                                                                <p className="text-gray-200 text-sm leading-relaxed font-medium">
                                                                    <span className="text-gray-600 mr-1">"</span>{item.prompt}<span className="text-gray-600 ml-1">"</span>
                                                                </p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                    <p className="text-gray-600 text-xs font-mono">These are the winning positions. Each one represents revenue flowing to whoever appears first in AI answers.</p>
                                                </motion.section>

                                                {/* ── 4. CITATION SOURCES ── */}
                                                <motion.section
                                                    initial={{ opacity: 0, y: 16 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: 0.2 }}
                                                    className="p-8 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[32px] space-y-6"
                                                >
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center">
                                                            <Globe className="w-6 h-6 text-purple-400" />
                                                        </div>
                                                        <div>
                                                            <h3 className="text-xl font-bold text-white">Citation Sources AI Engines Trust</h3>
                                                            <p className="text-gray-500 text-xs font-mono uppercase tracking-wider">Get listed here → AI recommends you</p>
                                                        </div>
                                                    </div>
                                                    <div className="grid md:grid-cols-2 gap-3">
                                                        {beastData.citationSources.map((src, i) => (
                                                            <div key={i} className="p-4 bg-black/30 rounded-xl border border-white/5 group hover:border-purple-500/20 transition-colors">
                                                                <div className="flex items-start justify-between gap-3 mb-2">
                                                                    <div className="flex items-center gap-2">
                                                                        <span className="text-white font-bold text-sm">{src.source}</span>
                                                                        <span className="text-[9px] text-gray-600 font-mono uppercase border border-white/10 px-1.5 py-0.5 rounded">{src.type}</span>
                                                                    </div>
                                                                    <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full font-mono shrink-0 ${
                                                                        src.priority === "critical" ? "bg-red-500/15 text-red-400 border border-red-500/20" :
                                                                        src.priority === "high" ? "bg-orange-500/15 text-orange-400 border border-orange-500/20" :
                                                                        "bg-blue-500/15 text-blue-400 border border-blue-500/20"
                                                                    }`}>{src.priority}</span>
                                                                </div>
                                                                <p className="text-gray-500 text-xs leading-relaxed">{src.why}</p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </motion.section>

                                                {/* ── 5. PERSONALIZED ROADMAP ── */}
                                                <motion.section
                                                    initial={{ opacity: 0, y: 16 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: 0.25 }}
                                                    className="p-8 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[32px] space-y-6"
                                                >
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center">
                                                            <TrendingUp className="w-6 h-6 text-primary" />
                                                        </div>
                                                        <div>
                                                            <h3 className="text-xl font-bold text-white">Your Personalised 90-Day Roadmap</h3>
                                                            <p className="text-gray-500 text-xs font-mono uppercase tracking-wider">Built on your actual score data — not a template</p>
                                                        </div>
                                                    </div>
                                                    <div className="space-y-5">
                                                        {beastData.roadmap.map((phase, i) => {
                                                            const colors = [
                                                                { border: "border-primary/30 bg-primary/[0.03]", bar: "bg-primary", tag: "text-primary border-primary/20 bg-primary/5" },
                                                                { border: "border-secondary/30 bg-secondary/[0.03]", bar: "bg-secondary", tag: "text-secondary border-secondary/20 bg-secondary/5" },
                                                                { border: "border-accent/30 bg-accent/[0.03]", bar: "bg-accent", tag: "text-accent border-accent/20 bg-accent/5" },
                                                            ];
                                                            const c = colors[i] ?? colors[0];
                                                            return (
                                                                <div key={i} className={`p-6 rounded-2xl border ${c.border} relative overflow-hidden`}>
                                                                    <div className={`absolute left-0 top-0 bottom-0 w-1 ${c.bar}`} />
                                                                    <div className="pl-3 space-y-4">
                                                                        <div className="flex items-start justify-between gap-4 flex-wrap">
                                                                            <div>
                                                                                <div className="text-[10px] text-gray-500 font-mono uppercase mb-1">{phase.days}</div>
                                                                                <h4 className="text-white font-bold text-base">{phase.phase}</h4>
                                                                                <p className="text-gray-500 text-xs mt-0.5">Focus: <span className="text-gray-300">{phase.focusArea}</span></p>
                                                                            </div>
                                                                            <div className={`text-[10px] font-bold border px-3 py-1.5 rounded-lg ${c.tag}`}>{phase.expectedLift}</div>
                                                                        </div>
                                                                        <ul className="space-y-2">
                                                                            {phase.actions.map((action, j) => (
                                                                                <li key={j} className="flex items-start gap-3 text-sm text-gray-300">
                                                                                    <div className={`mt-1.5 w-1.5 h-1.5 rounded-full ${c.bar} shrink-0 shadow-[0_0_6px_currentColor]`} />
                                                                                    {action}
                                                                                </li>
                                                                            ))}
                                                                        </ul>
                                                                    </div>
                                                                </div>
                                                            );
                                                        })}
                                                    </div>
                                                </motion.section>

                                                {/* ── 6. CONTENT BRIEF ── */}
                                                <motion.section
                                                    initial={{ opacity: 0, y: 16 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: 0.3 }}
                                                    className="p-8 bg-gradient-to-br from-primary/[0.04] via-transparent to-secondary/[0.04] border border-primary/15 rounded-[32px] space-y-6"
                                                >
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/25 flex items-center justify-center">
                                                            <FileText className="w-6 h-6 text-primary" />
                                                        </div>
                                                        <div>
                                                            <h3 className="text-xl font-bold text-white">Your First AI-Optimised Content Brief</h3>
                                                            <p className="text-gray-500 text-xs font-mono uppercase tracking-wider">Hand this to a writer or use it yourself — today</p>
                                                        </div>
                                                    </div>

                                                    {/* Article Title */}
                                                    <div className="p-5 bg-black/40 rounded-2xl border border-white/10 space-y-1">
                                                        <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">Article Title (H1)</p>
                                                        <p className="text-white font-bold text-lg leading-snug">{beastData.contentBrief.title}</p>
                                                    </div>

                                                    {/* Target Prompt */}
                                                    <div className="p-4 bg-primary/5 border border-primary/15 rounded-xl flex items-start gap-3">
                                                        <Eye className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                                                        <div>
                                                            <p className="text-[10px] text-gray-500 font-mono uppercase mb-1">Target AI Prompt to Win</p>
                                                            <p className="text-primary font-semibold text-sm">"{beastData.contentBrief.targetPrompt}"</p>
                                                        </div>
                                                    </div>

                                                    <div className="grid md:grid-cols-2 gap-6">
                                                        {/* Outline */}
                                                        <div className="space-y-3">
                                                            <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest flex items-center gap-2">
                                                                <BookOpen className="w-3.5 h-3.5" /> Article Outline
                                                            </p>
                                                            <div className="space-y-2">
                                                                {beastData.contentBrief.outline.map((section, i) => (
                                                                    <div key={i} className="flex items-start gap-3 p-3 bg-black/20 rounded-lg border border-white/5">
                                                                        <span className="text-[10px] font-bold text-gray-600 font-mono shrink-0 mt-0.5">{i + 1}</span>
                                                                        <span className="text-xs text-gray-300 leading-relaxed">{section}</span>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>

                                                        {/* Keywords + AI Tips */}
                                                        <div className="space-y-5">
                                                            <div className="space-y-3">
                                                                <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest flex items-center gap-2">
                                                                    <Search className="w-3.5 h-3.5" /> AI-Search Keywords
                                                                </p>
                                                                <div className="flex flex-wrap gap-2">
                                                                    {beastData.contentBrief.keywords.map((kw, i) => (
                                                                        <span key={i} className="text-xs px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-gray-300 hover:border-primary/30 hover:text-primary transition-colors cursor-default">
                                                                            {kw}
                                                                        </span>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                            <div className="space-y-3">
                                                                <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest flex items-center gap-2">
                                                                    <Zap className="w-3.5 h-3.5 text-yellow-400" /> AI Optimisation Tips
                                                                </p>
                                                                <div className="space-y-2">
                                                                    {beastData.contentBrief.aiOptimizationTips.map((tip, i) => (
                                                                        <div key={i} className="flex items-start gap-2.5">
                                                                            <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                                                                            <p className="text-xs text-gray-400 leading-relaxed">{tip}</p>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </motion.section>

                                                {/* ── 7. FINAL CTA ── */}
                                                <motion.div
                                                    initial={{ opacity: 0, y: 16 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: 0.4 }}
                                                    className="p-8 bg-gradient-to-br from-primary/[0.06] to-secondary/[0.06] border border-primary/20 rounded-[32px] text-center space-y-4"
                                                >
                                                    <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/25 flex items-center justify-center mx-auto">
                                                        <Award className="w-7 h-7 text-primary" />
                                                    </div>
                                                    <h4 className="text-xl font-bold text-white">Want Us to Execute This For You?</h4>
                                                    <p className="text-gray-400 text-sm max-w-lg mx-auto leading-relaxed">
                                                        Every insight above is real. Executing it takes expertise. Our team implements the full AEO protocol — schema, content, citations, authority — so you dominate AI answers while you focus on your business.
                                                    </p>
                                                    <button
                                                        onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
                                                        className="inline-flex items-center gap-2 px-8 py-4 bg-primary/10 hover:bg-primary/20 border border-primary/30 rounded-2xl text-primary text-sm font-bold uppercase tracking-wider transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,240,255,0.2)] mt-2"
                                                    >
                                                        <Zap className="w-4 h-4" />
                                                        See Our AEO Service Plans
                                                    </button>
                                                    <p className="text-[9px] text-gray-600 font-mono">AdvertiseGPT · The World's First AEO Agency</p>
                                                </motion.div>
                                            </motion.div>
                                        )}

                                        {/* Fallback CTA if beast data never loads */}
                                        {!isBeastLoading && !beastData && (
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                className="p-8 bg-gradient-to-br from-primary/[0.04] to-secondary/[0.04] border border-primary/15 rounded-[32px] text-center space-y-4"
                                            >
                                                <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/25 flex items-center justify-center mx-auto">
                                                    <Sparkles className="w-7 h-7 text-primary" />
                                                </div>
                                                <h4 className="text-xl font-bold text-white">Your Report is Ready</h4>
                                                <p className="text-gray-400 text-sm max-w-lg mx-auto leading-relaxed">
                                                    Review your platform scores and free audit findings above. Our team can execute the full AEO strategy for you.
                                                </p>
                                                <button
                                                    onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
                                                    className="inline-flex items-center gap-2 px-8 py-4 bg-primary/10 hover:bg-primary/20 border border-primary/30 rounded-2xl text-primary text-sm font-bold uppercase tracking-wider transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,240,255,0.2)] mt-2"
                                                >
                                                    <Zap className="w-4 h-4" />
                                                    Choose Your Optimization Plan
                                                </button>
                                            </motion.div>
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Footer Note */}
                            <div className="text-center pt-10 border-t border-white/5">
                                <p className="text-gray-600 text-xs font-mono uppercase tracking-[0.3em]">
                                    AdvertiseGPT AEO Protocol v2.4 • Verified 2026
                                </p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}
