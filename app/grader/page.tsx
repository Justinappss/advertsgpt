"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Brain, Info, Loader2 } from "lucide-react";

export default function GraderPage() {
    const router = useRouter();
    const [domain, setDomain] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const validate = () => {
        if (!domain.trim()) {
            setError("Domain is required");
            return false;
        }
        // Basic domain validation
        const domainPattern = /^(?:https?:\/\/)?(?:www\.)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(?:\/.*)?$/;
        if (!domainPattern.test(domain.trim())) {
            setError("Please enter a valid domain (e.g., example.com or https://example.com)");
            return false;
        }
        setError("");
        return true;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        setLoading(true);
        setError("");

        try {
            // Step 1: Extract company information from domain
            const extractResponse = await fetch("/api/extract-info", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ domain: domain.trim() }),
            });

            if (!extractResponse.ok) {
                throw new Error("Failed to analyze domain");
            }

            const extractedData = await extractResponse.json();

            // Step 2: Perform real AI platform analysis
            const analysisResponse = await fetch("/api/real-analysis", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    companyName: extractedData.companyName,
                    domain: domain.trim(),
                    geography: extractedData.geography,
                    productsServices: extractedData.productsServices,
                    industry: extractedData.industry,
                }),
            });

            if (!analysisResponse.ok) {
                throw new Error("Failed to perform AI analysis");
            }

            const analysisData = await analysisResponse.json();

            // Navigate to results page with extracted info and real analysis
            const params = new URLSearchParams({
                domain: domain.trim(),
                companyName: extractedData.companyName || "",
                geography: extractedData.geography || "",
                productsServices: extractedData.productsServices || "",
                industry: extractedData.industry || "",
                // Store analysis results as JSON
                analysis: JSON.stringify(analysisData),
            });

            router.push(`/grader/results?${params.toString()}`);
        } catch (err) {
            console.error("Analysis error:", err);
            setError("Failed to analyze domain. Please ensure you have API keys configured in .env.local");
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-[#02040a] relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-primary/8 rounded-full blur-[200px]" />
                <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-secondary/8 rounded-full blur-[200px]" />
            </div>

            {/* Grid Pattern Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '60px 60px'
                }}
            />

            {/* Navigation */}
            <nav className="relative z-50 px-6 py-6">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <a href="/" className="text-xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                        AdvertsGPT
                    </a>
                    <span className="text-xs font-mono tracking-wider text-gray-500 border border-gray-700 rounded-full px-3 py-1">TOOLS</span>
                </div>
            </nav>

            {/* Main Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 lg:py-24">
                <div className="grid lg:grid-cols-2 gap-16 items-start">

                    {/* Left: Title & Description */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6"
                    >
                        <div className="flex items-center gap-2 text-primary">
                            <Brain className="w-5 h-5" />
                            <span className="text-xs font-mono tracking-wider uppercase">Free AI Analysis</span>
                        </div>

                        <h1 className="text-5xl lg:text-7xl font-display font-bold text-white leading-tight">
                            AEO<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">
                                Grader
                            </span>
                        </h1>

                        <p className="text-lg text-gray-400 leading-relaxed max-w-xl">
                            AdvertsGPT&apos;s free check looks at whether AI answers mention your business. The score is an estimate, not a promise that you will rank anywhere.
                        </p>

                        <p className="text-sm text-gray-500">
                            Part of the GEO &amp; SEO add-on. Packages are fixed prices in pounds.
                        </p>
                    </motion.div>

                    {/* Right: Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-8 lg:p-10"
                    >
                        <h2 className="text-2xl font-display font-bold text-white text-center mb-4">
                            Enter Your Domain
                        </h2>
                        <p className="text-gray-400 text-center mb-8 text-sm">
                            Our AI will automatically analyze your website and extract all the necessary information
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Domain Input */}
                            <div>
                                <label className="flex items-center gap-1.5 text-sm font-semibold text-white mb-2">
                                    Website Domain <span className="text-accent">*</span>
                                    <Info className="w-3.5 h-3.5 text-gray-500" />
                                </label>
                                <input
                                    type="text"
                                    value={domain}
                                    onChange={(e) => setDomain(e.target.value)}
                                    placeholder="e.g. example.com or https://example.com"
                                    className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all text-lg"
                                />
                                {error && <p className="text-red-400 text-xs mt-2">{error}</p>}
                            </div>

                            {/* Info Box */}
                            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                                <div className="flex items-start gap-3">
                                    <Brain className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                                    <div className="text-sm text-gray-300 space-y-2">
                                        <p className="font-semibold text-white">AI-Powered Analysis</p>
                                        <p>Our system will:</p>
                                        <ul className="list-disc list-inside space-y-1 text-gray-400 ml-2">
                                            <li>Extract your company name and details</li>
                                            <li>Identify your target geography</li>
                                            <li>Analyze your products and services</li>
                                            <li>Determine your industry</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <motion.button
                                type="submit"
                                disabled={loading}
                                whileHover={{ scale: loading ? 1 : 1.02 }}
                                whileTap={{ scale: loading ? 1 : 0.98 }}
                                className="w-full py-4 px-8 bg-gradient-to-r from-accent to-[#FF6644] hover:from-accent/90 hover:to-[#FF6644]/90 text-white font-bold text-lg rounded-xl transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg shadow-accent/20"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Analyzing Your Website...
                                    </>
                                ) : (
                                    <>
                                        <Brain className="w-5 h-5" />
                                        Start Free AI Audit
                                    </>
                                )}
                            </motion.button>
                        </form>

                        {/* Disclaimer */}
                        <p className="text-gray-600 text-xs text-center mt-6 leading-relaxed">
                            This page is powered by AI. These recommendations are generated by an AI tool and are intended for informational purposes only.
                        </p>
                    </motion.div>
                </div>
            </div>
        </main>
    );
}
