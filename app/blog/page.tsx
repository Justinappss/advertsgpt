import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Blog | AdvertiseGPT — GEO & AEO Insights",
    description: "Expert insights on Generative Engine Optimization (GEO), Answer Engine Optimization (AEO), and how to rank your brand in ChatGPT, Perplexity, and Gemini.",
};

const posts = [
    {
        slug: "what-is-geo-optimization",
        title: "What Is Generative Engine Optimization (GEO)? The Complete 2026 Guide",
        description: "GEO is the practice of structuring your website, content, and online presence so that AI systems like ChatGPT, Perplexity, Gemini, and Claude cite and recommend your brand. Here's the complete framework.",
        date: "April 9, 2026",
        readTime: "8 min read",
        tag: "GEO Fundamentals",
        tagColor: "text-cyan-400 border-cyan-500/30 bg-cyan-500/5",
    },
    {
        slug: "how-to-get-cited-by-perplexity",
        title: "How to Get Your Brand Cited by Perplexity AI: The Complete 2026 Guide",
        description: "Perplexity AI has the highest citation rate of any AI search engine. Here's the exact strategy to get your brand cited and recommended in Perplexity answers.",
        date: "April 9, 2026",
        readTime: "9 min read",
        tag: "Perplexity AI",
        tagColor: "text-fuchsia-400 border-fuchsia-500/30 bg-fuchsia-500/5",
    },
    {
        slug: "how-to-rank-in-chatgpt",
        title: "How to Rank in ChatGPT: 7 Proven Strategies for 2026",
        description: "ChatGPT processes 2.5 billion prompts per day. Here's the exact playbook to get your brand cited and recommended in ChatGPT responses.",
        date: "April 2026",
        readTime: "10 min read",
        tag: "ChatGPT Ranking",
        tagColor: "text-violet-400 border-violet-500/30 bg-violet-500/5",
    },
    {
        slug: "aeo-vs-seo",
        title: "AEO vs SEO: What's the Difference and Why Both Matter in 2026",
        description: "SEO gets you to page one of Google. AEO gets you cited by AI. With 40% of search traffic shifting to AI platforms, here's why you need both — and how they work together.",
        date: "April 2026",
        readTime: "7 min read",
        tag: "Strategy",
        tagColor: "text-emerald-400 border-emerald-500/30 bg-emerald-500/5",
    },
    {
        slug: "how-to-rank-in-google-ai-overviews",
        title: "How to Rank in Google AI Overviews: 7 Strategies for 2026",
        description: "Google AI Overviews appear in over 25% of searches and sit above every organic result. Here's the exact playbook to get your brand cited at position zero in Google's AI-generated answers.",
        date: "April 15, 2026",
        readTime: "9 min read",
        tag: "Google AI Overviews",
        tagColor: "text-amber-400 border-amber-500/30 bg-amber-500/5",
    },
];

export default function BlogIndex() {
    return (
        <main className="min-h-screen bg-[#050505] text-white">
            <div className="container mx-auto px-6 max-w-4xl py-24">
                <div className="mb-12">
                    <Link href="/" className="text-primary text-sm hover:underline">← Back to AdvertiseGPT</Link>
                </div>

                <div className="mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 mb-6">
                        <span className="text-[10px] font-mono tracking-[0.2em] text-primary uppercase font-bold">GEO & AEO Insights</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">The AdvertiseGPT Blog</h1>
                    <p className="text-gray-400 text-lg">Expert guides on ranking your brand in the age of AI search.</p>
                </div>

                <div className="space-y-6">
                    {posts.map((post) => (
                        <Link key={post.slug} href={`/blog/${post.slug}`} className="block group">
                            <div className="p-8 rounded-[24px] border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/10 transition-all duration-300">
                                <div className="flex items-center gap-3 mb-4">
                                    <span className={`text-xs font-mono font-bold px-3 py-1 rounded-full border ${post.tagColor}`}>{post.tag}</span>
                                    <span className="text-xs text-gray-500">{post.date}</span>
                                    <span className="text-xs text-gray-500">·</span>
                                    <span className="text-xs text-gray-500">{post.readTime}</span>
                                </div>
                                <h2 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{post.title}</h2>
                                <p className="text-gray-400 text-sm leading-relaxed">{post.description}</p>
                                <div className="mt-4 text-primary text-sm font-bold flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    Read article →
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </main>
    );
}
