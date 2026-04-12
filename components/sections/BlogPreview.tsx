"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const posts = [
    {
        slug: "what-is-geo-optimization",
        title: "What Is Generative Engine Optimization (GEO)?",
        description: "GEO is the practice of optimising your brand so AI engines like ChatGPT, Perplexity, and Gemini cite and recommend you. The complete 2026 guide.",
        date: "April 2026",
        readTime: "8 min",
        tag: "GEO Fundamentals",
        accent: "from-cyan-500/20 to-cyan-500/0",
        border: "border-cyan-500/20 hover:border-cyan-500/40",
        tagColor: "text-cyan-400 border-cyan-500/30 bg-cyan-500/5",
        dot: "bg-cyan-400",
    },
    {
        slug: "how-to-rank-in-chatgpt",
        title: "How to Rank in ChatGPT: 7 Proven Strategies",
        description: "ChatGPT processes 2.5 billion prompts per day. Here's the exact playbook to get your brand cited in responses.",
        date: "April 2026",
        readTime: "10 min",
        tag: "ChatGPT Ranking",
        accent: "from-violet-500/20 to-violet-500/0",
        border: "border-violet-500/20 hover:border-violet-500/40",
        tagColor: "text-violet-400 border-violet-500/30 bg-violet-500/5",
        dot: "bg-violet-400",
    },
    {
        slug: "how-to-get-cited-by-perplexity",
        title: "How to Get Cited by Perplexity AI",
        description: "Perplexity has the highest citation rate of any AI engine. Here's the exact strategy to get your brand cited and recommended in Perplexity answers.",
        date: "April 2026",
        readTime: "9 min",
        tag: "Perplexity AI",
        accent: "from-fuchsia-500/20 to-fuchsia-500/0",
        border: "border-fuchsia-500/20 hover:border-fuchsia-500/40",
        tagColor: "text-fuchsia-400 border-fuchsia-500/30 bg-fuchsia-500/5",
        dot: "bg-fuchsia-400",
    },
    {
        slug: "aeo-vs-seo",
        title: "AEO vs SEO: Why Both Matter in 2026",
        description: "SEO gets you to page one of Google. AEO gets you cited by AI. With 40% of search shifting to AI, here's why you need both.",
        date: "April 2026",
        readTime: "7 min",
        tag: "Strategy",
        accent: "from-emerald-500/20 to-emerald-500/0",
        border: "border-emerald-500/20 hover:border-emerald-500/40",
        tagColor: "text-emerald-400 border-emerald-500/30 bg-emerald-500/5",
        dot: "bg-emerald-400",
    },
];

export function BlogPreview() {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-6 max-w-6xl relative z-10">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 mb-4"
                        >
                            <span className="text-[10px] font-mono tracking-[0.2em] text-primary uppercase font-bold">GEO & AEO Insights</span>
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="text-3xl md:text-4xl font-display font-bold text-white"
                        >
                            Learn How AI Search Works
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.15 }}
                            className="text-gray-400 mt-2"
                        >
                            Expert guides on ranking your brand in the age of generative AI.
                        </motion.p>
                    </div>
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <Link
                            href="/blog"
                            className="inline-flex items-center gap-2 text-sm text-primary font-bold hover:underline whitespace-nowrap"
                        >
                            All articles <ArrowRight className="w-4 h-4" />
                        </Link>
                    </motion.div>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {posts.slice(0, 3).map((post, i) => (
                        <motion.div
                            key={post.slug}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                        >
                            <Link href={`/blog/${post.slug}`} className="group block h-full">
                                <div className={`h-full p-6 rounded-[20px] border bg-white/[0.02] transition-all duration-300 hover:bg-white/[0.04] ${post.border} flex flex-col`}>
                                    {/* Top accent bar */}
                                    <div className={`h-[2px] w-12 rounded-full mb-5 ${post.dot}`} />

                                    <div className="flex items-center gap-2 mb-4">
                                        <span className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${post.tagColor}`}>{post.tag}</span>
                                        <span className="text-[11px] text-gray-600">{post.readTime} read</span>
                                    </div>

                                    <h3 className="text-white font-bold text-base leading-snug mb-3 group-hover:text-primary transition-colors flex-1">
                                        {post.title}
                                    </h3>

                                    <p className="text-gray-500 text-sm leading-relaxed mb-5">
                                        {post.description}
                                    </p>

                                    <div className="flex items-center gap-2 text-xs text-primary font-bold opacity-0 group-hover:opacity-100 transition-opacity mt-auto">
                                        Read article <ArrowRight className="w-3.5 h-3.5" />
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
