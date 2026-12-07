"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle, Sparkles } from "lucide-react";
import { clsx } from "clsx";

interface FAQItemProps {
    question: string;
    answer: string;
    isOpen: boolean;
    onClick: () => void;
}

function FAQItem({ question, answer, isOpen, onClick }: FAQItemProps) {
    return (
        <div
            className={clsx(
                "border-b border-white/5 last:border-0 transition-all duration-500",
                isOpen ? "bg-white/[0.02]" : "hover:bg-white/[0.01]"
            )}
        >
            <button
                onClick={onClick}
                className="w-full py-6 px-8 flex items-center justify-between text-left group"
            >
                <span className={clsx(
                    "text-lg font-display font-bold transition-colors duration-300",
                    isOpen ? "text-primary" : "text-white group-hover:text-primary/80"
                )}>
                    {question}
                </span>
                <div className={clsx(
                    "w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300",
                    isOpen ? "border-primary bg-primary/10 text-primary rotate-180" : "border-white/10 text-gray-500"
                )}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                    >
                        <div className="px-8 pb-8 text-gray-400 leading-relaxed max-w-3xl">
                            {answer}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const faqs = [
        {
            question: "What exactly does AdvertiseGPT do?",
            answer: "We track how often AI chatbots like ChatGPT, Perplexity, Gemini, Claude, and others mention your brand. We show you if your business appears when people ask questions, and help you get mentioned more often in AI answers."
        },
        {
            question: "Why should I care if AI mentions my brand?",
            answer: "More and more people are asking AI assistants for recommendations instead of using Google. If ChatGPT or Perplexity doesn't mention your business when someone asks about your industry, you're missing out on potential customers who never even see your name."
        },
        {
            question: "What's the difference between SEO and GEO?",
            answer: "SEO gets you to the top of Google search results. GEO (Generative Engine Optimization) gets AI assistants to mention your brand when people ask questions. Both are important, but most businesses are falling behind on the AI side — and that's where we come in."
        },
        {
            question: "How does the AI Visibility Audit work?",
            answer: "We map how your brand shows up in real conversations across 10+ leading AI platforms. We don't just count mentions — we dig into context, positioning, and sentiment. By combining AI visibility data with SEO insights, we uncover exactly why some brands get featured and others don't, then turn those findings into clear actions."
        },
        {
            question: "Can you help if my brand never appears in AI?",
            answer: "Absolutely — that's when we're most valuable. We'll show you exactly why you're not being mentioned and provide specific steps to fix the problem, from content improvements to authority-building strategies and citation outreach."
        },
        {
            question: "How quickly will I see results?",
            answer: "You'll see your current AI visibility status immediately. Most clients start seeing improvements in AI mentions within 6-8 weeks of implementing the action plan, though this varies based on your industry and how much work is needed."
        },
        {
            question: "What makes AdvertiseGPT different from SEO tools?",
            answer: "We focus specifically on helping you appear in AI conversations, not just traditional search. Our recommendations are built for how AI engines work — identifying citation sources, optimizing for RAG retrieval, and strategically placing your brand where it matters most."
        }
    ];

    return (
        <section className="py-24 relative overflow-hidden bg-surface">
            {/* Background Aesthetics */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-[150px]" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row gap-20">
                    {/* Left Side: Content */}
                    <div className="lg:w-1/3 space-y-8">
                        <div>
                            <motion.div
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 mb-6"
                            >
                                <HelpCircle className="w-4 h-4 text-primary" />
                                <span className="text-[10px] font-mono tracking-[0.2em] text-primary uppercase font-bold">Insights & Clarity</span>
                            </motion.div>
                            <h2 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight mb-8">
                                Frequently Asked <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Intelligence</span>
                            </h2>
                            <p className="text-gray-400 leading-relaxed">
                                Understanding the transition from traditional search to Answer Engines. We break down the technicals of the AI-first web.
                            </p>
                        </div>

                        <div className="p-8 rounded-[32px] bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 relative group overflow-hidden">
                            <Sparkles className="w-12 h-12 text-primary mb-6 animate-pulse" />
                            <h4 className="text-xl font-bold text-white mb-2">Ready to dominate AI search?</h4>
                            <p className="text-gray-400 text-sm mb-6">See where your brand stands across 10 AI models in under 5 minutes.</p>
                            <button 
                                onClick={() => document.getElementById('score')?.scrollIntoView({ behavior: 'smooth' })}
                                className="text-primary font-bold flex items-center gap-2 group-hover:gap-3 transition-all"
                            >
                                Start Free Audit <span className="text-lg">→</span>
                            </button>
                        </div>
                    </div>

                    {/* Right Side: Accordion */}
                    <div className="lg:w-2/3">
                        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[40px] overflow-hidden shadow-2xl">
                            {faqs.map((faq, i) => (
                                <FAQItem
                                    key={i}
                                    question={faq.question}
                                    answer={faq.answer}
                                    isOpen={openIndex === i}
                                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
