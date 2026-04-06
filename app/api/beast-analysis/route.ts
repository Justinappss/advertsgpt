import { NextRequest, NextResponse } from "next/server";

interface BeastRequest {
    companyName: string;
    domain: string;
    geography: string;
    productsServices: string;
    industry: string;
    overallScore: number;
    platformScores: {
        chatgpt: number;
        perplexity: number;
        claude: number;
        gemini: number;
    };
}

export interface BeastAnalysis {
    competitors: {
        name: string;
        estimatedScore: number;
        why: string;
        threat: "high" | "medium" | "low";
    }[];
    topPrompts: {
        prompt: string;
        intent: string;
        opportunity: "high" | "medium" | "low";
    }[];
    citationSources: {
        source: string;
        type: string;
        priority: "critical" | "high" | "medium";
        why: string;
    }[];
    roadmap: {
        phase: string;
        days: string;
        actions: string[];
        expectedLift: string;
        focusArea: string;
    }[];
    contentBrief: {
        title: string;
        targetPrompt: string;
        outline: string[];
        keywords: string[];
        aiOptimizationTips: string[];
    };
    gapScore: {
        knowledgeGap: number;
        citationGap: number;
        promptGap: number;
        analysis: string;
    };
}

async function callClaude(prompt: string): Promise<string> {
    const apiKey = process.env.ANTHROPIC_API_KEY?.trim();
    if (!apiKey) throw new Error("No Claude API key");

    const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "x-api-key": apiKey,
            "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
            model: "claude-3-5-sonnet-20241022",
            max_tokens: 4000,
            messages: [{ role: "user", content: prompt }],
        }),
    });

    if (!response.ok) throw new Error(`Claude error: ${response.status}`);
    const data = await response.json();
    return data.content[0]?.text || "";
}

async function callGPT(prompt: string): Promise<string> {
    const apiKey = process.env.OPENAI_API_KEY?.trim();
    if (!apiKey) throw new Error("No OpenAI API key");

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
            model: "gpt-4o",
            messages: [
                {
                    role: "system",
                    content: "You are an expert AI visibility analyst. Always respond with valid JSON only. No markdown, no explanations outside JSON.",
                },
                { role: "user", content: prompt },
            ],
            max_tokens: 3000,
            temperature: 0.3,
            response_format: { type: "json_object" },
        }),
    });

    if (!response.ok) throw new Error(`GPT error: ${response.status}`);
    const data = await response.json();
    return data.choices[0]?.message?.content || "{}";
}

function safeParseJSON(text: string, fallback: any): any {
    try {
        // Try extracting JSON from markdown blocks
        const jsonMatch = text.match(/```json\n?([\s\S]*?)\n?```/) ||
            text.match(/```\n?([\s\S]*?)\n?```/) ||
            text.match(/(\{[\s\S]*\})/);
        const cleaned = jsonMatch ? jsonMatch[1] : text;
        return JSON.parse(cleaned.trim());
    } catch {
        return fallback;
    }
}

export async function POST(request: NextRequest) {
    try {
        const body: BeastRequest = await request.json();
        const { companyName, domain, geography, productsServices, industry, overallScore, platformScores } = body;

        // Identify the weakest platforms for personalized roadmap
        const scores = [
            { name: "ChatGPT", score: platformScores.chatgpt },
            { name: "Perplexity", score: platformScores.perplexity },
            { name: "Claude", score: platformScores.claude },
            { name: "Gemini", score: platformScores.gemini },
        ].sort((a, b) => a.score - b.score);

        const weakestPlatform = scores[0].name;
        const strongestPlatform = scores[scores.length - 1].name;
        const avgScore = Math.round(scores.reduce((s, p) => s + p.score, 0) / 4);

        // Run all three AI calls in parallel for speed
        const [competitorRaw, promptsRaw, contentRaw] = await Promise.allSettled([

            // 1. Competitor intelligence — who is winning vs this company
            callGPT(`You are an AI visibility analyst. Research the competitive landscape for "${companyName}" (${domain}) in the ${industry} sector operating in ${geography}.

Return a JSON object with this exact structure:
{
  "competitors": [
    {
      "name": "CompanyName",
      "estimatedScore": 72,
      "why": "Specific reason why this competitor ranks well in AI (2 sentences max)",
      "threat": "high"
    }
  ],
  "citationSources": [
    {
      "source": "Source name",
      "type": "directory/media/forum/review",
      "priority": "critical",
      "why": "Why AI engines trust this source for this industry (1 sentence)"
    }
  ],
  "gapScore": {
    "knowledgeGap": 65,
    "citationGap": 72,
    "promptGap": 58,
    "analysis": "2-3 sentence honest analysis of where ${companyName} stands vs competitors in AI visibility"
  }
}

Rules:
- List exactly 5 real competitors in ${industry} in ${geography}. Use real company names.
- estimatedScore is your honest estimate of their AI visibility score 0-100
- threat level: high if score > 65, medium if 40-65, low if under 40
- List exactly 8 citation sources AI engines trust for ${industry}
- priority: "critical" = AI cites it constantly, "high" = cited frequently, "medium" = cited occasionally
- gapScore numbers represent the gap percentage (how much ground to make up)
- Keep all text concise and specific`),

            // 2. Prompt intelligence — what people are actually asking AI
            callGPT(`You are an expert in generative search and AI query patterns. Your job is to identify the exact prompts people type into ChatGPT, Perplexity, and Gemini when looking for ${productsServices} in ${geography}.

Return a JSON object with this exact structure:
{
  "topPrompts": [
    {
      "prompt": "The exact question/prompt users type into AI",
      "intent": "buying/research/comparison/local",
      "opportunity": "high"
    }
  ]
}

Rules:
- Generate exactly 10 real, specific prompts
- Make them feel authentic — how real people actually type to AI (not SEO keywords)
- Mix question formats: "What is the best...", "Who offers...", "Compare...", "Find me a...", "I need..."
- opportunity: "high" if ${companyName} should definitely rank for this, "medium" if competitive, "low" if niche
- Vary the intent types: 4 buying, 3 research, 2 comparison, 1 local
- Make prompts specific to ${industry} in ${geography}`),

            // 3. Content brief — a real, usable first piece of content
            callClaude(`You are a senior content strategist specialising in AI search optimisation (GEO/AEO).

Create a detailed, actionable content brief for ${companyName}'s first AI-optimised piece of content. They offer ${productsServices} in ${industry} in ${geography}. Their current AI visibility score is ${overallScore}/100 and they are weakest on ${weakestPlatform}.

Return a JSON object:
{
  "contentBrief": {
    "title": "The exact H1 headline for the article",
    "targetPrompt": "The single most important AI prompt this content should win",
    "outline": [
      "H2: Section title — what to cover in this section (be specific)",
      "H2: Section title — what to cover in this section",
      "H2: Section title — what to cover in this section",
      "H2: Section title — what to cover in this section",
      "H2: Section title — what to cover in this section"
    ],
    "keywords": ["keyword1", "keyword2", "keyword3", "keyword4", "keyword5", "keyword6", "keyword7", "keyword8"],
    "aiOptimizationTips": [
      "Specific tip for making this rank in AI answers (not generic SEO advice)",
      "Specific tip",
      "Specific tip",
      "Specific tip",
      "Specific tip"
    ]
  }
}

Rules:
- Title must be a real, click-worthy, answer-engine-optimised headline
- targetPrompt must be an exact prompt someone would type into ChatGPT/Perplexity
- outline sections must be genuinely specific to ${industry} and ${productsServices} — not generic
- keywords should be AI-search focused (questions, comparisons, "best" phrases)
- aiOptimizationTips must be tactical and specific — no platitudes like "use good content"
- All advice must be tailored to ${geography} market conditions`)
        ]);

        // Parse results safely
        const competitorData = competitorRaw.status === "fulfilled"
            ? safeParseJSON(competitorRaw.value, {})
            : {};

        const promptData = promptsRaw.status === "fulfilled"
            ? safeParseJSON(promptsRaw.value, {})
            : {};

        const contentData = contentRaw.status === "fulfilled"
            ? safeParseJSON(contentRaw.value, {})
            : {};

        // Build personalized roadmap based on actual score gaps
        const roadmap = buildPersonalizedRoadmap(companyName, industry, geography, productsServices, scores, overallScore);

        // Build final response
        const beastAnalysis: BeastAnalysis = {
            competitors: competitorData.competitors || generateFallbackCompetitors(industry, geography),
            topPrompts: promptData.topPrompts || generateFallbackPrompts(productsServices, industry, geography),
            citationSources: competitorData.citationSources || generateFallbackCitations(industry),
            roadmap,
            contentBrief: contentData.contentBrief || generateFallbackContentBrief(companyName, productsServices, industry, geography),
            gapScore: competitorData.gapScore || {
                knowledgeGap: 100 - overallScore,
                citationGap: Math.min(95, 100 - overallScore + 15),
                promptGap: Math.min(95, 100 - overallScore + 10),
                analysis: `${companyName} currently scores ${overallScore}/100 on AI visibility. The primary gap is ${weakestPlatform} recognition. Closing the citation and knowledge graph gaps will have the highest impact.`,
            },
        };

        return NextResponse.json(beastAnalysis);

    } catch (error) {
        console.error("Beast analysis error:", error);
        return NextResponse.json({ error: "Beast analysis failed" }, { status: 500 });
    }
}

function buildPersonalizedRoadmap(
    companyName: string,
    industry: string,
    geography: string,
    productsServices: string,
    scores: { name: string; score: number }[],
    overallScore: number
) {
    const phase1Actions: string[] = [];
    const phase2Actions: string[] = [];
    const phase3Actions: string[] = [];

    const weakest = scores[0];
    const secondWeakest = scores[1];

    // Phase 1: Foundation — fix the most critical gaps
    if (weakest.score < 30) {
        phase1Actions.push(`Create a dedicated Wikipedia-style "About ${companyName}" knowledge page with full entity data`);
        phase1Actions.push(`Implement Organization + Service JSON-LD schema on every page`);
    } else {
        phase1Actions.push(`Strengthen ${weakest.name} visibility: submit brand data to knowledge graph sources`);
        phase1Actions.push(`Add FAQ schema markup with answers to the 5 top prompts buyers ask about ${productsServices}`);
    }
    phase1Actions.push(`Claim and complete all business listings (Google, Bing, industry directories)`);
    phase1Actions.push(`Fix any NAP (Name, Address, Phone) inconsistencies across all online mentions`);

    // Phase 2: Content — build AI-citable material
    phase2Actions.push(`Publish 3 long-form AI-optimized articles targeting top prompts in ${industry}`);
    phase2Actions.push(`Create a "Best ${productsServices} in ${geography}" comparison page that answers AI queries directly`);
    if (secondWeakest.score < 40) {
        phase2Actions.push(`Target ${secondWeakest.name} specifically: optimize for its citation preferences`);
    } else {
        phase2Actions.push(`Build topical authority with a ${industry} glossary page AI models will cite`);
    }
    phase2Actions.push(`Launch a PR campaign to get ${companyName} mentioned in 5 high-authority ${industry} publications`);

    // Phase 3: Authority — dominate
    phase3Actions.push(`Build 10+ backlinks from sources AI engines actively cite in ${industry}`);
    phase3Actions.push(`Launch Reddit/Quora presence answering ${industry} questions — AI scrapes these heavily`);
    phase3Actions.push(`Implement weekly AI visibility tracking across all 4 platforms`);
    phase3Actions.push(`Set up Google Alerts + AI monitoring for competitor mentions to intercept opportunities`);

    return [
        {
            phase: "Foundation",
            days: "Days 1–30",
            actions: phase1Actions,
            expectedLift: `+${Math.round(overallScore * 0.2)}pts overall score`,
            focusArea: weakest.name,
        },
        {
            phase: "Content Authority",
            days: "Days 31–60",
            actions: phase2Actions,
            expectedLift: `+${Math.round(overallScore * 0.25)}pts Share of Voice`,
            focusArea: "Citation Building",
        },
        {
            phase: "Domination",
            days: "Days 61–90",
            actions: phase3Actions,
            expectedLift: `Target ${Math.min(85, overallScore + 35)}+ overall score`,
            focusArea: "Authority & Tracking",
        },
    ];
}

// Fallback generators if APIs fail
function generateFallbackCompetitors(industry: string, geography: string) {
    return [
        { name: "Industry Leader A", estimatedScore: 78, why: "Extensive Wikipedia coverage and high-authority backlinks drive consistent AI citations.", threat: "high" as const },
        { name: "Industry Leader B", estimatedScore: 65, why: "Dominant in long-tail AI queries due to FAQ-rich content strategy.", threat: "high" as const },
        { name: "Regional Player C", estimatedScore: 52, why: "Strong local presence in AI results for geographic queries.", threat: "medium" as const },
        { name: "Niche Challenger D", estimatedScore: 44, why: "Specialist positioning gets cited in specific product queries.", threat: "medium" as const },
        { name: "Emerging Brand E", estimatedScore: 31, why: "Growing PR coverage is increasing AI mentions month over month.", threat: "low" as const },
    ];
}

function generateFallbackPrompts(productsServices: string, industry: string, geography: string) {
    return [
        { prompt: `What is the best ${productsServices} in ${geography}?`, intent: "buying", opportunity: "high" as const },
        { prompt: `Who are the top ${industry} companies in ${geography}?`, intent: "research", opportunity: "high" as const },
        { prompt: `Compare the best ${productsServices} providers`, intent: "comparison", opportunity: "high" as const },
        { prompt: `I need a reliable ${industry} service near me`, intent: "local", opportunity: "medium" as const },
        { prompt: `What should I look for when choosing ${productsServices}?`, intent: "research", opportunity: "medium" as const },
        { prompt: `Best ${industry} companies with good reviews`, intent: "buying", opportunity: "high" as const },
        { prompt: `How much does ${productsServices} typically cost?`, intent: "research", opportunity: "medium" as const },
        { prompt: `Which ${industry} brands do experts recommend?`, intent: "comparison", opportunity: "high" as const },
        { prompt: `Is ${productsServices} worth it in ${geography}?`, intent: "buying", opportunity: "medium" as const },
        { prompt: `Top rated ${industry} businesses for small companies`, intent: "buying", opportunity: "medium" as const },
    ];
}

function generateFallbackCitations(industry: string) {
    return [
        { source: "Wikipedia", type: "encyclopedia", priority: "critical" as const, why: "All major AI models heavily weight Wikipedia as a primary knowledge source." },
        { source: "LinkedIn", type: "professional", priority: "critical" as const, why: "AI engines use LinkedIn profiles to verify business legitimacy and leadership." },
        { source: "Trustpilot", type: "review", priority: "high" as const, why: "Review platforms are cited frequently when AI answers 'is this company trustworthy' queries." },
        { source: "Crunchbase", type: "directory", priority: "high" as const, why: "Business databases are used by AI to verify company existence and funding status." },
        { source: "G2 / Capterra", type: "review", priority: "high" as const, why: "SaaS review sites are heavily indexed for software comparison queries." },
        { source: "Forbes / Business Insider", type: "media", priority: "high" as const, why: "Tier-1 media mentions dramatically increase AI citation frequency." },
        { source: "Reddit", type: "forum", priority: "medium" as const, why: "Perplexity and ChatGPT actively scrape Reddit for genuine user recommendations." },
        { source: "Industry Association Sites", type: "directory", priority: "medium" as const, why: "Niche directories signal industry authority and are cited for specialist queries." },
    ];
}

function generateFallbackContentBrief(companyName: string, productsServices: string, industry: string, geography: string) {
    return {
        title: `The Complete Guide to ${productsServices} in ${geography}: What AI Recommends in 2026`,
        targetPrompt: `What is the best ${productsServices} option in ${geography}?`,
        outline: [
            `H2: What is ${productsServices} and Why It Matters in ${geography} — define the category, include statistics, position ${companyName} as the authority`,
            `H2: How to Choose the Right ${industry} Provider — buying criteria, red flags, what experts look for`,
            `H2: ${companyName}'s Approach: What Makes Us Different — specific differentiators, not marketing fluff`,
            `H2: Real Results: Case Studies from ${geography} Clients — proof points with specific numbers`,
            `H2: Frequently Asked Questions About ${productsServices} — 8-10 Q&As structured for AI answer engines`,
        ],
        keywords: [
            `best ${productsServices} ${geography}`,
            `${industry} services ${geography}`,
            `${productsServices} near me`,
            `top ${industry} companies`,
            `${productsServices} cost`,
            `${industry} recommendations`,
            `${productsServices} expert`,
            `trusted ${industry} provider`,
        ],
        aiOptimizationTips: [
            `Start every H2 section with a direct answer to the implied question — AI models pull the first sentence of sections as answers`,
            `Include a structured FAQ section with question tags (Q: / A: format) — this is the highest-impact single change for AI citations`,
            `Add specific numbers, statistics and dates throughout — AI prefers citable, verifiable facts over vague claims`,
            `Mention the city/region name naturally 3-5 times — geographic specificity massively improves local AI recommendation frequency`,
            `End with a clear "About ${companyName}" paragraph with founding year, team size, specialisation, and contact — this feeds the knowledge graph`,
        ],
    };
}
