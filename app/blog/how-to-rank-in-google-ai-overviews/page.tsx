import type { Metadata } from "next";
import Link from "next/link";
import { ArticleSchema } from "@/components/ui/ArticleSchema";

export const metadata: Metadata = {
    title: "How to Rank in Google AI Overviews: 7 Strategies for 2026 | AdvertiseGPT",
    description: "Google AI Overviews appear in over 25% of searches. Here's the exact playbook to get your brand cited and featured in Google's AI-generated answers in 2026.",
    alternates: { canonical: "https://advertsgpt.com/blog/how-to-rank-in-google-ai-overviews" },
};

const FAQS = [
    {
        question: "What are Google AI Overviews?",
        answer: "Google AI Overviews (previously called Search Generative Experience or SGE) are AI-generated summaries that appear at the top of Google search results, above traditional blue links. They synthesise information from multiple web sources and often cite 3–8 websites in a panel on the right. Appearing in AI Overviews gives your brand prime visibility before users scroll to organic results."
    },
    {
        question: "How does Google decide which websites to cite in AI Overviews?",
        answer: "Google's AI Overviews draw primarily from pages that already rank well organically — particularly pages with clear, structured, factual content that directly answers the query. E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness) signals are heavily weighted. Pages with FAQ sections, structured data, and clear author credentials are cited significantly more often than thin or unstructured content."
    },
    {
        question: "Is Google AI Overviews the same as SGE?",
        answer: "Yes. Google AI Overviews was previously known as Search Generative Experience (SGE) during its testing phase. It began wide rollout in May 2024 and became the default experience in Google Search across most markets in 2025–2026. The product is now simply called 'AI Overviews' in Google's documentation."
    },
    {
        question: "Can I opt out of having my website cited in Google AI Overviews?",
        answer: "Yes. You can prevent Google from using your content in AI Overviews by adding the nosnippet meta tag or the 'data-nosnippet' attribute to specific content blocks. However, being cited in AI Overviews is generally positive for brand visibility, as it puts your brand at the very top of the search results page, above all organic listings."
    },
    {
        question: "Does appearing in AI Overviews reduce my organic click-through rate?",
        answer: "Early data suggests AI Overviews reduce clicks to cited pages slightly — because some users get their answer without clicking. However, brands that appear in the citation panel (shown alongside the overview) receive meaningful click volume, and the brand awareness value of being at position zero is substantial. The consensus is: appearing in AI Overviews is better than not appearing."
    },
    {
        question: "How is ranking in Google AI Overviews different from traditional SEO?",
        answer: "Traditional SEO optimises for ranking in the 10 blue links. AI Overview optimisation is about structured content quality — direct answers, clear factual statements, FAQ formatting, schema markup, and demonstrated E-E-A-T. A page can rank on page 2 of Google organically but still be cited in an AI Overview if it provides the clearest, most direct answer to a specific query."
    },
    {
        question: "How long does it take to appear in Google AI Overviews?",
        answer: "For pages that already have organic visibility, structural improvements (adding FAQ sections, schema markup, direct-answer formatting) can lead to AI Overview appearances within 4–8 weeks of a Google recrawl. Building the E-E-A-T signals required for new pages typically takes 3–6 months of consistent content and citation building."
    }
];

export default function HowToRankGoogleAIOverviews() {
    return (
        <main className="min-h-screen bg-[#050505] text-white">
            <ArticleSchema
                headline="How to Rank in Google AI Overviews: 7 Strategies for 2026"
                description="Google AI Overviews appear in over 25% of searches. Here's the exact playbook to get your brand cited and featured in Google's AI-generated answers in 2026."
                url="https://advertsgpt.com/blog/how-to-rank-in-google-ai-overviews"
                datePublished="2026-04-15"
                dateModified="2026-04-15"
                faqs={FAQS}
            />
            <div className="container mx-auto px-6 max-w-3xl py-24">
                <div className="mb-12 flex gap-4 text-sm">
                    <Link href="/" className="text-gray-500 hover:text-primary transition-colors">Home</Link>
                    <span className="text-gray-700">/</span>
                    <Link href="/blog" className="text-gray-500 hover:text-primary transition-colors">Blog</Link>
                    <span className="text-gray-700">/</span>
                    <span className="text-gray-400">How to Rank in Google AI Overviews</span>
                </div>

                <div className="mb-3 flex items-center gap-3">
                    <span className="text-xs font-mono font-bold px-3 py-1 rounded-full border text-amber-400 border-amber-500/30 bg-amber-500/5">Google AI Overviews</span>
                    <span className="text-xs text-gray-500">April 2026 · 9 min read</span>
                </div>

                <h1 className="text-3xl md:text-4xl font-display font-bold mb-6 leading-tight">
                    How to Rank in Google AI Overviews: 7 Strategies for 2026
                </h1>

                {/* Author byline */}
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white text-xs font-bold shrink-0">JP</div>
                    <div>
                        <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm text-white font-semibold">Justin Pirrie</span>
                            <span className="text-gray-600 text-xs">·</span>
                            <span className="text-xs text-gray-400">Founder &amp; CEO, AdvertiseGPT</span>
                            <span className="text-gray-600 text-xs">·</span>
                            <a href="https://www.linkedin.com/in/justin-pirrie/" target="_blank" rel="noopener noreferrer" className="text-xs text-amber-400 hover:underline">LinkedIn</a>
                        </div>
                        <div className="text-xs text-gray-600 mt-0.5">Last updated: April 15, 2026</div>
                    </div>
                </div>

                <p className="text-gray-400 text-lg leading-relaxed mb-8 border-l-2 border-amber-500/40 pl-6">
                    Google AI Overviews now appear in over 25% of all searches <span className="text-gray-600 text-sm">(BrightEdge, 2025)</span>. They sit above every organic result on the page. Getting cited in one puts your brand at position zero — before anyone scrolls. Here&apos;s exactly how to get there.
                </p>

                {/* TL;DR box */}
                <div className="mb-12 p-5 rounded-2xl border border-amber-500/20 bg-amber-500/5">
                    <p className="text-amber-400 font-bold text-sm uppercase tracking-widest mb-3">TL;DR</p>
                    <ul className="space-y-2 text-sm text-gray-300">
                        <li className="flex gap-2"><span className="text-amber-400 shrink-0">→</span> AI Overviews cite pages that directly answer the query — lead with your answer, not a long preamble</li>
                        <li className="flex gap-2"><span className="text-amber-400 shrink-0">→</span> E-E-A-T signals (author credentials, citations, expertise) are the primary trust filter</li>
                        <li className="flex gap-2"><span className="text-amber-400 shrink-0">→</span> FAQ sections and structured data make your content far more retrievable for AI</li>
                        <li className="flex gap-2"><span className="text-amber-400 shrink-0">→</span> Pages already ranking on page 1 have a massive AI Overview citation advantage</li>
                        <li className="flex gap-2"><span className="text-amber-400 shrink-0">→</span> AI Overviews and ChatGPT/Perplexity require different strategies — cover both</li>
                    </ul>
                </div>

                <div className="prose prose-invert prose-gray max-w-none space-y-8 text-gray-300 leading-relaxed">

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">What Google AI Overviews Actually Are</h2>
                        <p>Google AI Overviews (formerly Search Generative Experience, or SGE) are the AI-generated summaries that appear at the very top of Google search results — above the ads, above the featured snippets, above every organic result.</p>
                        <p className="mt-4">They work by synthesising content from multiple web sources and presenting a direct answer, with 3–8 cited sources shown in a panel on the right. Clicking those citations drives traffic to the cited pages.</p>
                        <p className="mt-4">After rolling out in the US in May 2024, AI Overviews expanded across most major markets through 2025. They now appear on a significant share of commercial, informational, and how-to queries — exactly the queries most businesses care about most.</p>
                        <p className="mt-4">The difference between AI Overviews and traditional SEO is stark: instead of ranking #1–10 in a list, you&apos;re either cited in the AI-generated answer at the top — or you&apos;re invisible for that query.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">How Google Selects AI Overview Sources</h2>
                        <p>Google has not published an explicit algorithm for AI Overview citations. But analysis of which pages get cited consistently reveals the following pattern:</p>

                        <div className="mt-6 rounded-2xl border border-white/[0.06] overflow-hidden">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-white/[0.06] bg-white/[0.03]">
                                        <th className="text-left p-4 text-gray-300 font-semibold">Signal</th>
                                        <th className="text-left p-4 text-gray-300 font-semibold">Why It Matters</th>
                                        <th className="text-left p-4 text-gray-300 font-semibold">Impact</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/[0.04]">
                                    {[
                                        ["Organic ranking position", "Pages ranking on page 1 are cited disproportionately more often", "Very High"],
                                        ["Direct answer format", "AI extracts passages that answer the query without requiring context", "Very High"],
                                        ["E-E-A-T signals", "Author credentials, citations, original research, expertise demonstrated", "High"],
                                        ["FAQ & structured data", "FAQPage schema makes content directly parseable by AI systems", "High"],
                                        ["Content freshness", "AI Overviews favour recently updated content for time-sensitive queries", "Medium"],
                                        ["Domain authority", "Established domains with strong link profiles are cited more readily", "Medium"],
                                    ].map(([signal, why, impact]) => (
                                        <tr key={signal} className="hover:bg-white/[0.02] transition-colors">
                                            <td className="p-4 text-white font-medium">{signal}</td>
                                            <td className="p-4 text-gray-400">{why}</td>
                                            <td className="p-4">
                                                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${impact === "Very High" ? "text-amber-400 bg-amber-500/10 border border-amber-500/20" : impact === "High" ? "text-cyan-400 bg-cyan-500/10 border border-cyan-500/20" : "text-gray-400 bg-white/[0.05] border border-white/[0.08]"}`}>
                                                    {impact}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">7 Strategies to Get Cited in Google AI Overviews</h2>

                        <div className="space-y-6 mt-4">
                            {[
                                {
                                    num: "01",
                                    title: "Lead With the Direct Answer",
                                    content: "Google's AI extracts specific passages to answer queries. If your page buries the answer after four paragraphs of preamble, it won't be cited. Restructure your key pages so the direct, factual answer to the target query appears in the first 100 words. Use a clear heading that matches the query, followed immediately by the answer. Think of it as writing for a highlighted snippet — because that's essentially what you're competing for.",
                                },
                                {
                                    num: "02",
                                    title: "Build Genuine E-E-A-T Signals",
                                    content: "Experience, Expertise, Authoritativeness, Trustworthiness. Google's AI systems apply these filters to decide which sources are credible enough to cite. Practical steps: add author bylines with credentials to every article, cite your sources with links to primary research, earn backlinks from authoritative publications in your industry, and update your content regularly with new data. Thin, unattributed content with no external citations rarely appears in AI Overviews.",
                                },
                                {
                                    num: "03",
                                    title: "Add FAQ Sections to Every Key Page",
                                    content: "FAQ sections are disproportionately cited in AI Overviews because they're structured exactly how AI wants to answer questions — a direct question followed by a concise, factual answer. Add a FAQ section to every product page, service page, and blog post. Use your actual target queries as the questions. Pair this with FAQPage JSON-LD structured data so Google's systems can parse your Q&As directly without having to interpret your HTML structure.",
                                },
                                {
                                    num: "04",
                                    title: "Implement Comprehensive Schema Markup",
                                    content: "Structured data is a direct signal to Google's AI about what your content means. Beyond FAQPage schema, add Organization schema (establishes your entity), Article schema with author, datePublished, and citations, Product and Service schemas if relevant, and HowTo schema for instructional content. Schema markup doesn't just help AI Overviews — it improves your appearance in traditional results too, making it one of the highest-ROI technical SEO investments available.",
                                },
                                {
                                    num: "05",
                                    title: "Rank Organically First",
                                    content: "The single strongest predictor of AI Overview citation is existing organic ranking position. Pages in positions 1–5 for their target query are cited in AI Overviews at dramatically higher rates than pages outside the top 10. This means your AI Overview strategy is inseparable from your core SEO strategy. Invest in building organic authority through quality content, backlink acquisition, and technical SEO — these are the same signals that drive AI Overview eligibility.",
                                },
                                {
                                    num: "06",
                                    title: "Target Conversational and Question-Based Queries",
                                    content: 'AI Overviews appear most frequently on queries phrased as questions: "how to", "what is", "best [category]", "difference between", "why does". Create dedicated pages targeting these query formats in your industry. A business intelligence software company, for example, should have a standalone page answering "What is business intelligence software?" — written as a proper definition with clear structure — not just a product page that mentions BI in passing.',
                                },
                                {
                                    num: "07",
                                    title: "Keep Your Content Fresh and Dated",
                                    content: "AI Overviews factor in content freshness for time-sensitive queries. Add a visible 'Last updated' date to every article. Revisit your most important pages every 3–6 months and update statistics, examples, and references. Even small updates trigger a recrawl and signal freshness to Google's systems. Pages that haven't been updated in 2+ years are at a significant disadvantage for queries where currency matters.",
                                },
                            ].map((item) => (
                                <div key={item.num} className="flex gap-5">
                                    <div className="text-3xl font-black text-white/10 font-display shrink-0 w-10 pt-1">{item.num}</div>
                                    <div className="flex-1 p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                                        <h3 className="text-white font-bold mb-2">{item.title}</h3>
                                        <p className="text-sm text-gray-400">{item.content}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">Google AI Overviews vs. ChatGPT vs. Perplexity: What&apos;s Different</h2>
                        <p>Ranking in Google AI Overviews is not the same strategy as ranking in ChatGPT or Perplexity. Each system has different signals, different content sources, and different citation patterns. You need a strategy that covers all three.</p>

                        <div className="mt-6 rounded-2xl border border-white/[0.06] overflow-hidden">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-white/[0.06] bg-white/[0.03]">
                                        <th className="text-left p-4 text-gray-300 font-semibold">Factor</th>
                                        <th className="text-left p-4 text-amber-400 font-semibold">Google AI Overviews</th>
                                        <th className="text-left p-4 text-violet-400 font-semibold">ChatGPT</th>
                                        <th className="text-left p-4 text-fuchsia-400 font-semibold">Perplexity</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/[0.04]">
                                    {[
                                        ["Primary signal", "Organic ranking + E-E-A-T", "Training data + entity authority", "Live web crawl + domain trust"],
                                        ["Content freshness", "High importance", "Low (training cutoff)", "Very high (real-time)"],
                                        ["Schema markup", "Very important", "Moderate", "Low"],
                                        ["Third-party citations", "Important", "Critical", "Critical"],
                                        ["Reddit mentions", "Low importance", "High importance", "High importance"],
                                        ["FAQ sections", "Very important", "Helpful", "Helpful"],
                                    ].map(([factor, google, chatgpt, perplexity]) => (
                                        <tr key={factor} className="hover:bg-white/[0.02] transition-colors">
                                            <td className="p-4 text-white font-medium">{factor}</td>
                                            <td className="p-4 text-gray-400">{google}</td>
                                            <td className="p-4 text-gray-400">{chatgpt}</td>
                                            <td className="p-4 text-gray-400">{perplexity}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <p className="mt-6">The brands winning in AI search in 2026 are not choosing between Google AI Overviews and ChatGPT visibility. They&apos;re building the signals that serve both — authoritative content, third-party citations, structured data, and consistent entity presence across the web.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">How to Measure Your AI Overview Visibility</h2>
                        <p>Unlike traditional SEO, there&apos;s no rank tracker that shows your position in AI Overviews. The best current measurement approaches are:</p>
                        <ul className="list-disc pl-6 space-y-3 mt-4 text-gray-300">
                            <li><strong className="text-white">Manual query sampling:</strong> Run your 20 highest-value target queries in Google and record which ones trigger AI Overviews and whether your brand is cited</li>
                            <li><strong className="text-white">Google Search Console:</strong> Track clicks and impressions for your target queries — a spike in impressions without a corresponding click increase often signals AI Overview appearances reducing your CTR</li>
                            <li><strong className="text-white">AI visibility audits:</strong> Tools that score your brand&apos;s visibility across multiple AI platforms (including Google) give you a single baseline to track over time</li>
                        </ul>
                    </section>

                    <section>
                        <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-500/10 to-transparent border border-amber-500/20">
                            <p className="text-white font-bold mb-2">See How Visible Your Brand Is Across All AI Platforms</p>
                            <p className="text-gray-400 text-sm mb-4">Our free AI Visibility Audit scores your brand across ChatGPT, Claude, Perplexity, and Gemini — and shows you exactly what you&apos;re missing. Takes 60 seconds.</p>
                            <Link href="/#score" className="inline-flex items-center gap-2 text-amber-400 font-bold text-sm hover:underline">
                                Run your free AI visibility audit →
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
                        <Link href="/blog/how-to-rank-in-chatgpt" className="block text-sm text-amber-400 hover:underline">→ How to Rank in ChatGPT: 7 Proven Strategies for 2026</Link>
                        <Link href="/blog/how-to-get-cited-by-perplexity" className="block text-sm text-amber-400 hover:underline">→ How to Get Your Brand Cited by Perplexity AI</Link>
                        <Link href="/blog/aeo-vs-seo" className="block text-sm text-amber-400 hover:underline">→ AEO vs SEO: What&apos;s the Difference and Why Both Matter in 2026</Link>
                    </div>
                </div>

                <div className="mt-8 pt-8 border-t border-white/[0.06] flex justify-between text-sm">
                    <Link href="/blog/aeo-vs-seo" className="text-primary hover:underline">← AEO vs SEO</Link>
                    <Link href="/blog" className="text-primary hover:underline">All Posts →</Link>
                </div>
            </div>
        </main>
    );
}
