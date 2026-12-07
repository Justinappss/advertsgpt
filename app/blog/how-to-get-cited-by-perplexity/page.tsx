import type { Metadata } from "next";
import Link from "next/link";
import { ArticleSchema } from "@/components/ui/ArticleSchema";

export const metadata: Metadata = {
    title: "How to Get Your Brand Cited by Perplexity AI: The Complete 2026 Guide | AdvertiseGPT",
    description: "Perplexity AI has the highest citation rate of any AI search engine. Here's the exact strategy to get your brand cited and recommended in Perplexity answers in 2026.",
    alternates: { canonical: "https://advertsgpt.com/blog/how-to-get-cited-by-perplexity" },
};

const FAQS = [
    {
        question: "Why does Perplexity AI have the highest citation rate for brands?",
        answer: "Perplexity AI uses real-time web retrieval (RAG — Retrieval Augmented Generation) for almost every query, unlike ChatGPT which relies heavily on training data. This means fresh, well-structured content published today can appear in Perplexity answers within days — not months. It also explicitly shows numbered source citations, making brand mentions highly visible to users."
    },
    {
        question: "How does Perplexity decide which sources to cite?",
        answer: "Perplexity uses a combination of Bing web search, its own crawler (PerplexityBot), and semantic relevance scoring to select sources. It prioritises: content that directly answers the query, authoritative domains with strong backlink profiles, pages with clear structured data, recently updated content, and sources cited consistently across the web."
    },
    {
        question: "How long does it take to get cited by Perplexity?",
        answer: "Because Perplexity uses live web retrieval, brands can start appearing in answers within 1–4 weeks of publishing optimised content — significantly faster than ChatGPT's training data cycle. The key is ensuring PerplexityBot can crawl your site and that your content directly answers common queries in your industry."
    },
    {
        question: "Does Perplexity use my website directly or third-party sources?",
        answer: "Both. Perplexity retrieves your own website content if it's crawlable and relevant, but it also heavily weights third-party sources that mention your brand — Reddit threads, review sites, industry publications, and directories. A brand mentioned consistently across multiple independent sources will be cited far more reliably than a brand only visible on its own website."
    },
    {
        question: "What is the single most important thing I can do to rank in Perplexity?",
        answer: "Publish answer-first content that directly responds to the exact questions your buyers are typing into Perplexity. Lead every key page and blog post with a clear, concise answer — before any context, backstory, or preamble. Perplexity's retrieval engine scans for passages that are direct answers, not introductions. Pair this with allowing PerplexityBot in your robots.txt and earning at least one mention in a high-authority publication."
    }
];

export default function HowToGetCitedByPerplexity() {
    return (
        <main className="min-h-screen bg-[#050505] text-white">
            <ArticleSchema
                headline="How to Get Your Brand Cited by Perplexity AI: The Complete 2026 Guide"
                description="Perplexity AI has the highest citation rate of any AI search engine. Here's the exact strategy to get your brand cited and recommended in Perplexity answers in 2026."
                url="https://advertsgpt.com/blog/how-to-get-cited-by-perplexity"
                datePublished="2026-04-09"
                dateModified="2026-04-09"
                faqs={FAQS}
            />
            <div className="container mx-auto px-6 max-w-3xl py-24">
                {/* Breadcrumb */}
                <div className="mb-12 flex gap-4 text-sm">
                    <Link href="/" className="text-gray-500 hover:text-primary transition-colors">Home</Link>
                    <span className="text-gray-700">/</span>
                    <Link href="/blog" className="text-gray-500 hover:text-primary transition-colors">Blog</Link>
                    <span className="text-gray-700">/</span>
                    <span className="text-gray-400">How to Get Cited by Perplexity</span>
                </div>

                {/* Tag + read time */}
                <div className="mb-3 flex items-center gap-3">
                    <span className="text-xs font-mono font-bold px-3 py-1 rounded-full border text-fuchsia-400 border-fuchsia-500/30 bg-fuchsia-500/5">Perplexity AI</span>
                    <span className="text-xs text-gray-500">April 2026 · 9 min read</span>
                </div>

                <h1 className="text-3xl md:text-4xl font-display font-bold mb-6 leading-tight">
                    How to Get Your Brand Cited by Perplexity AI: The Complete 2026 Guide
                </h1>

                {/* Author byline */}
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-fuchsia-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold shrink-0">JP</div>
                    <div>
                        <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm text-white font-semibold">Justin Pirrie</span>
                            <span className="text-gray-600 text-xs">·</span>
                            <span className="text-xs text-gray-400">Founder &amp; CEO, AdvertiseGPT</span>
                            <span className="text-gray-600 text-xs">·</span>
                            <a href="https://www.linkedin.com/in/justin-pirrie/" target="_blank" rel="noopener noreferrer" className="text-xs text-fuchsia-400 hover:underline">LinkedIn</a>
                        </div>
                        <div className="text-xs text-gray-600 mt-0.5">Last updated: April 9, 2026</div>
                    </div>
                </div>

                <p className="text-gray-400 text-lg leading-relaxed mb-8 border-l-2 border-fuchsia-500/40 pl-6">
                    Perplexity AI grew 300% year-over-year and now processes hundreds of millions of queries monthly <span className="text-gray-600 text-sm">(Perplexity AI, 2025)</span>. Unlike ChatGPT, it cites sources in every answer — with numbered references users actually click. Here&apos;s exactly how to become one of those citations.
                </p>

                {/* TL;DR */}
                <div className="mb-12 p-5 rounded-2xl border border-fuchsia-500/20 bg-fuchsia-500/5">
                    <p className="text-fuchsia-400 font-bold text-sm uppercase tracking-widest mb-3">TL;DR</p>
                    <ul className="space-y-2 text-sm text-gray-300">
                        <li className="flex gap-2"><span className="text-fuchsia-400 shrink-0">→</span> Perplexity uses real-time web retrieval — fresh content can get cited within weeks, not months</li>
                        <li className="flex gap-2"><span className="text-fuchsia-400 shrink-0">→</span> Allow PerplexityBot in robots.txt — blocking it makes citation impossible</li>
                        <li className="flex gap-2"><span className="text-fuchsia-400 shrink-0">→</span> Answer-first content structure is the single highest-leverage optimisation</li>
                        <li className="flex gap-2"><span className="text-fuchsia-400 shrink-0">→</span> Third-party mentions (Reddit, publications, directories) are weighted heavily</li>
                        <li className="flex gap-2"><span className="text-fuchsia-400 shrink-0">→</span> Perplexity has the highest citation rate for new brands of any AI platform</li>
                    </ul>
                </div>

                <div className="prose prose-invert prose-gray max-w-none space-y-8 text-gray-300 leading-relaxed">

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">Why Perplexity Is Your Highest-Value AI Citation Target</h2>
                        <p>Most brands focus their AI visibility efforts on ChatGPT because it has the highest user volume. That&apos;s understandable — but it&apos;s not where the easiest wins are.</p>
                        <p className="mt-4">Perplexity is different from ChatGPT in one critical way: <strong className="text-white">it retrieves live web content for almost every query.</strong> ChatGPT relies primarily on its training data (with web browsing as an optional add-on). Perplexity uses real-time retrieval as its default — meaning the content you publish today can appear in Perplexity answers within days.</p>
                        <p className="mt-4">It also explicitly shows numbered source citations that users can click and verify. When Perplexity cites your brand, users see your name, your URL, and can click through. It&apos;s the closest thing to a Google featured snippet — except it&apos;s in a conversational AI interface that&apos;s growing 300% year-over-year <span className="text-gray-600 text-sm">(Similarweb, 2025)</span>.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">How Perplexity Selects Sources to Cite</h2>
                        <p>Perplexity runs a two-stage process for every query:</p>
                        <ol className="list-decimal pl-6 space-y-3 mt-4">
                            <li><strong className="text-white">Retrieval:</strong> PerplexityBot and Bing search pull candidate pages that are semantically relevant to the query</li>
                            <li><strong className="text-white">Ranking:</strong> An LLM scores those pages for how directly they answer the question, then synthesises a response citing the top sources</li>
                        </ol>
                        <p className="mt-4">The signals that determine which pages get retrieved and ranked:</p>

                        {/* Factors table */}
                        <div className="mt-6 rounded-2xl border border-white/[0.06] overflow-hidden">
                            <div className="grid grid-cols-3 bg-white/[0.04] px-5 py-3 text-xs font-bold text-gray-500 uppercase tracking-widest">
                                <span>Factor</span>
                                <span>Weight</span>
                                <span>What it means</span>
                            </div>
                            {[
                                ["Answer directness", "~35%", "How immediately the content answers the query"],
                                ["Domain authority", "~20%", "Backlinks and trust signals on your domain"],
                                ["Semantic relevance", "~20%", "How closely your content matches the query intent"],
                                ["Freshness", "~15%", "Recently published or updated content preferred"],
                                ["Source diversity", "~10%", "Being mentioned across multiple independent sources"],
                            ].map(([factor, weight, desc]) => (
                                <div key={factor} className="grid grid-cols-3 px-5 py-3 border-t border-white/[0.04] text-sm">
                                    <span className="text-white font-medium">{factor}</span>
                                    <span className="text-fuchsia-400 font-bold">{weight}</span>
                                    <span className="text-gray-500">{desc}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">8 Steps to Get Your Brand Cited by Perplexity</h2>
                        <div className="space-y-5 mt-4">
                            {[
                                {
                                    num: "01",
                                    title: "Allow PerplexityBot in your robots.txt",
                                    content: "This is the non-negotiable first step. If PerplexityBot can't crawl your site, you cannot be cited. Add: User-agent: PerplexityBot / Allow: / to your robots.txt. Many sites block it accidentally through wildcard rules.",
                                    color: "border-fuchsia-500/20",
                                },
                                {
                                    num: "02",
                                    title: "Structure every page with answer-first content",
                                    content: "Perplexity retrieves passages that directly answer queries. Lead every blog post, service page, and FAQ with a 1–2 sentence direct answer before any context. Don't bury the answer after an introduction. The model scans for the answer — not the context around it.",
                                    color: "border-fuchsia-500/20",
                                },
                                {
                                    num: "03",
                                    title: "Target question-based queries in your content",
                                    content: "Perplexity users ask conversational questions, not keyword searches. Optimise your content around questions like 'What is the best [your category] for [use case]?' and 'How do I [solve problem]?' Use these as H2 headings. Perplexity directly matches these to content that answers them.",
                                    color: "border-fuchsia-500/20",
                                },
                                {
                                    num: "04",
                                    title: "Implement FAQPage schema on all key pages",
                                    content: "JSON-LD FAQPage schema signals to Perplexity's crawler exactly which content is a question and which is the answer. This structured format is highly retrievable. Each FAQ should be a real question your buyers ask, with a complete direct answer.",
                                    color: "border-fuchsia-500/20",
                                },
                                {
                                    num: "05",
                                    title: "Build citations in sources Perplexity trusts",
                                    content: "Perplexity heavily weights third-party sources. Get your brand accurately described on: Reddit (genuine community mentions), G2 and Capterra (review platforms), industry directories, and at least one established publication. These cross-platform citations are what Perplexity uses to verify brand authority.",
                                    color: "border-fuchsia-500/20",
                                },
                                {
                                    num: "06",
                                    title: "Publish fresh content consistently",
                                    content: "Perplexity scores freshness highly because its users expect current answers. A blog post published this week has a significant advantage over one from two years ago for most queries. Aim for 2–3 new posts per week minimum to build crawl frequency.",
                                    color: "border-fuchsia-500/20",
                                },
                                {
                                    num: "07",
                                    title: "Add 'Last Updated' timestamps to all content",
                                    content: "Perplexity's retrieval explicitly filters by date for many queries. Showing a recent 'Last updated' date — and actually updating your content regularly — keeps you eligible for time-sensitive queries. Never publish without a visible date.",
                                    color: "border-fuchsia-500/20",
                                },
                                {
                                    num: "08",
                                    title: "Track your Perplexity citation rate",
                                    content: "Run the exact queries your buyers use directly in Perplexity and check if your brand appears. Do this weekly. Note what position you appear in, whether you're cited by name, and what competitors appear instead. This is your GEO baseline for Perplexity.",
                                    color: "border-fuchsia-500/20",
                                },
                            ].map((item) => (
                                <div key={item.num} className="flex gap-5">
                                    <div className="text-3xl font-black text-white/10 font-display shrink-0 w-10 pt-1">{item.num}</div>
                                    <div className={`flex-1 p-5 rounded-2xl bg-white/[0.03] border ${item.color}`}>
                                        <h3 className="text-white font-bold mb-2">{item.title}</h3>
                                        <p className="text-sm text-gray-400">{item.content}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">Perplexity vs ChatGPT: Which Should You Optimise for First?</h2>
                        <div className="space-y-3 mt-4">
                            {[
                                { label: "Speed to first citation", perp: "1–4 weeks (live retrieval)", gpt: "Months (training data)" },
                                { label: "Citation visibility", perp: "Numbered, clickable sources", gpt: "Inline mentions, no click" },
                                { label: "User volume", perp: "Growing fast, smaller base", gpt: "Largest AI platform" },
                                { label: "Content freshness weight", perp: "Very high", gpt: "Medium" },
                                { label: "Best for new brands", perp: "✓ Yes — fastest ROI", gpt: "Longer runway needed" },
                            ].map((row) => (
                                <div key={row.label} className="grid grid-cols-[180px_1fr_1fr] gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.05] text-sm">
                                    <div className="text-gray-500 font-mono text-xs">{row.label}</div>
                                    <div className="text-fuchsia-300">{row.perp}</div>
                                    <div className="text-gray-400">{row.gpt}</div>
                                </div>
                            ))}
                        </div>
                        <p className="mt-6">The answer: <strong className="text-white">start with Perplexity</strong> because you&apos;ll see results faster, then layer in ChatGPT optimisation as your authority compounds. The strategies overlap almost completely — content that wins on Perplexity is the same content that eventually gets into ChatGPT&apos;s recommended answers.</p>
                    </section>

                    <section>
                        <div className="p-6 rounded-2xl bg-gradient-to-br from-fuchsia-500/10 to-transparent border border-fuchsia-500/20">
                            <p className="text-white font-bold mb-2">See Your Current Perplexity Visibility Score</p>
                            <p className="text-gray-400 text-sm mb-4">Our free AI Visibility Audit includes your Perplexity score alongside ChatGPT, Claude, and Gemini. Find out exactly where you stand and what&apos;s blocking you from appearing in answers.</p>
                            <Link href="/#score" className="inline-flex items-center gap-2 text-fuchsia-400 font-bold text-sm hover:underline">
                                Run your free Perplexity audit →
                            </Link>
                        </div>
                    </section>

                    {/* FAQ Section */}
                    <section>
                        <h2 className="text-2xl font-bold text-white mb-6">Frequently Asked Questions</h2>
                        <div className="space-y-4">
                            {FAQS.map((faq, i) => (
                                <div key={i} className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                                    <h3 className="text-white font-semibold mb-2 text-base">{faq.question}</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">{faq.answer}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                </div>

                {/* Internal links */}
                <div className="mt-12 p-5 rounded-2xl border border-white/[0.06] bg-white/[0.02]">
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-3">Related Reading</p>
                    <div className="space-y-2">
                        <Link href="/blog/what-is-geo-optimization" className="block text-sm text-fuchsia-400 hover:underline">→ What Is GEO? The Complete Guide to Generative Engine Optimization</Link>
                        <Link href="/blog/how-to-rank-in-chatgpt" className="block text-sm text-fuchsia-400 hover:underline">→ How to Rank in ChatGPT: 7 Proven Strategies for 2026</Link>
                        <Link href="/blog/aeo-vs-seo" className="block text-sm text-fuchsia-400 hover:underline">→ AEO vs SEO: What&apos;s the Difference and Why Both Matter in 2026</Link>
                    </div>
                </div>

                <div className="mt-8 pt-8 border-t border-white/[0.06] flex justify-between text-sm">
                    <Link href="/blog/aeo-vs-seo" className="text-primary hover:underline">← AEO vs SEO</Link>
                    <Link href="/blog" className="text-primary hover:underline">All Articles →</Link>
                </div>
            </div>
        </main>
    );
}
