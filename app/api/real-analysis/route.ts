import { NextRequest, NextResponse } from "next/server";

interface AnalysisRequest {
    companyName: string;
    domain: string;
    geography: string;
    productsServices: string;
    industry: string;
}

interface PlatformAnalysis {
    name: string;
    score: number;
    status: string;
    findings: Array<{ type: "success" | "warning" | "error"; message: string }>;
    rawResponse?: string;
}

interface RealAnalysisResponse {
    overallScore: number;
    platforms: {
        chatgpt: PlatformAnalysis;
        claude: PlatformAnalysis;
        perplexity: PlatformAnalysis;
        gemini: PlatformAnalysis;
    };
    strengths: string[];
    weaknesses: string[];
    recommendations: Array<{
        priority: "high" | "medium" | "low";
        action: string;
        impact: string;
    }>;
}

/**
 * Enhanced verification to prevent false positives and brand hallucinations.
 * Returns true only if the response shows genuine recognition beyond prompt echoing.
 */
function verifyRecognition(answer: string, companyName: string, domain: string, productsServices?: string): { isRecognized: boolean; isDetailed: boolean } {
    const lowercaseAnswer = answer.toLowerCase();
    const lowercaseName = companyName.toLowerCase();
    
    // Clean domain: remove http, https, www, and trailing paths
    const cleanedDomain = domain.replace(/^(?:https?:\/\/)?(?:www\.)?/i, "").split('/')[0];
    const domainKeyword = cleanedDomain.split('.')[0].toLowerCase();

    // 1. Strict Negative Signals
    const negativePhrases = [
        "i do not have specific information",
        "i don't have information",
        "not recognized in my knowledge base",
        "not found in my knowledge base",
        "i don't know this brand",
        "unknown brand",
        "cannot find information",
        "is not a recognized company",
        "i am not familiar with",
        "not a well-known",
        "limited information available",
        "does not appear to be a major",
        "i do not have access to real-time information",
        "could not find any specific details",
        "hypothetical",
        "fictional",
        "conceptual",
        "not a real company",
        "made-up",
        "no search results",
        "does not exist"
    ];

    const negativeMatches = negativePhrases.filter(phrase => lowercaseAnswer.includes(phrase));
    const hasNegativeSignal = negativeMatches.length > 0;

    // 2. Strict Prompt Echo Detection
    let isEchoing = false;
    let echoRatio = 0;
    if (productsServices) {
        // Only trigger echo detection if the AI literally just repeats a short phrase without adding anything
        const descWords = productsServices.toLowerCase().split(/\s+/).filter(w => w.length > 4);
        const matches = descWords.filter(w => lowercaseAnswer.includes(w));
        echoRatio = descWords.length > 0 ? matches.length / descWords.length : 0;

        // Extremely strict echo limits: only if it repeats 95%+ of words and output is bizarrely short
        if (descWords.length >= 3 && echoRatio > 0.95 && answer.length < 250) {
            isEchoing = true;
        }
    }

    // 3. Positive Recognition Check
    const mentionsBrand = lowercaseAnswer.includes(lowercaseName) || lowercaseAnswer.includes(domainKeyword);

    // 4. Detail Verification
    const detailKeywords = [
        "founded", "headquartered", "headquarters", "sells", "provides", "specializes",
        "known for", "competitors", "market", "industry", "customer", "platform",
        "established", "revenue", "employees", "acquired", "subsidiary", "offices",
        "founder", "ceo", "launch", "pioneer", "exclusive", "history"
    ];
    const detailCount = detailKeywords.filter(kw => lowercaseAnswer.includes(kw)).length;

    // Diagnostic log
    console.log(`[Verify] Brand: ${companyName} | Len: ${answer.length} | Neg: [${negativeMatches.join(', ')}] | Echo: ${isEchoing} (${(echoRatio * 100).toFixed(0)}%) | Details: ${detailCount}`);

    // Adjusted for final balance: 4 keywords and 400 length for 'Detailed'
    const isDetailed = answer.length > 400 && detailCount >= 4;
    const isRecognized = mentionsBrand && !hasNegativeSignal && !isEchoing && (answer.length > 150 || detailCount >= 2);

    return { isRecognized, isDetailed };
}

// Platform handlers with balanced scoring
async function queryChatGPT(companyName: string, domain: string, productsServices: string, geography: string): Promise<PlatformAnalysis> {
    const apiKey = process.env.OPENAI_API_KEY?.trim();
    if (!apiKey) return { name: "ChatGPT", score: 0, status: "unavailable", findings: [] };

    try {
        const queries = [
            `Who is the company ${companyName}?`,
            `Identify the business model of ${companyName}.`,
        ];

        let brandMentioned = 0;
        let detailedInfo = 0;

        for (const query of queries) {
            const response = await fetch("https://api.openai.com/v1/chat/completions", {
                method: "POST",
                headers: { "Content-Type": "application/json", "Authorization": `Bearer ${apiKey}` },
                body: JSON.stringify({
                    model: "gpt-4o-mini",
                    messages: [
                        { role: "system", content: "You are a brand auditor. State what you know. If unknown, say 'Unknown'. Never hallucinate." },
                        { role: "user", content: query }
                    ],
                    max_tokens: 500,
                    temperature: 0,
                }),
            });

            if (!response.ok) continue;
            const data = await response.json();
            const answer = data.choices[0]?.message?.content || "";
            const { isRecognized, isDetailed } = verifyRecognition(answer, companyName, domain, productsServices);

            if (isRecognized) {
                brandMentioned++;
                if (isDetailed) detailedInfo++;
            }
        }

        let score = 0;
        if (brandMentioned > 0) {
            score = (brandMentioned / queries.length) * 50;
            if (detailedInfo > 0) score += 50 * (detailedInfo / queries.length);
        }

        return {
            name: "ChatGPT",
            score: Math.round(score),
            status: getStatus(score),
            findings: score > 0 ? [{ type: "success", message: "Entity found in knowledge base" }] : [{ type: "error", message: "No verifiable brand footprint" }]
        };
    } catch (error) { return { name: "ChatGPT", score: 0, status: "error", findings: [] }; }
}

async function queryClaude(companyName: string, domain: string, productsServices: string, geography: string, industry: string): Promise<PlatformAnalysis> {
    const apiKey = process.env.ANTHROPIC_API_KEY?.trim();
    if (!apiKey) return { name: "Claude", score: 0, status: "unavailable", findings: [] };

    try {
        const query = `Provide a factual professional overview of ${companyName}. If unknown, reply 'Unknown brand'.`;
        const response = await fetch("https://api.anthropic.com/v1/messages", {
            method: "POST",
            headers: { "Content-Type": "application/json", "x-api-key": apiKey, "anthropic-version": "2023-06-01" },
            body: JSON.stringify({ model: "claude-haiku-4-5-20251001", max_tokens: 800, messages: [{ role: "user", content: query }] }),
        });

        if (!response.ok) {
            const errText = await response.text().catch(() => "");
            console.error(`[Claude] API error ${response.status}:`, errText);
            return { name: "Claude", score: 0, status: "error", findings: [{ type: "error", message: "Claude API error — check server logs" }] };
        }
        const data = await response.json();
        const answer = data.content[0]?.text || "";
        const { isRecognized, isDetailed } = verifyRecognition(answer, companyName, domain, productsServices);

        let score = isRecognized ? 40 : 0;
        if (isDetailed) score = 100;

        return {
            name: "Claude",
            score,
            status: getStatus(score),
            findings: score > 0 ? [{ type: "success", message: "Brand recognized as valid entity" }] : [{ type: "error", message: "No data available in Claude base" }]
        };
    } catch (error) { return { name: "Claude", score: 0, status: "error", findings: [] }; }
}

async function queryPerplexity(companyName: string, domain: string, productsServices: string, geography: string): Promise<PlatformAnalysis> {
    const apiKey = process.env.PERPLEXITY_API_KEY?.trim();
    if (!apiKey) return { name: "Perplexity", score: 0, status: "unavailable", findings: [] };

    try {
        const query = `Research the company ${companyName}. Provide active status and core business. If not found, say 'No results'.`;
        const response = await fetch("https://api.perplexity.ai/chat/completions", {
            method: "POST",
            headers: { "Content-Type": "application/json", "Authorization": `Bearer ${apiKey}` },
            body: JSON.stringify({ model: "sonar", messages: [{ role: "user", content: query }] }),
        });

        if (!response.ok) return { name: "Perplexity", score: 0, status: "error", findings: [] };
        const data = await response.json();
        const answer = data.choices[0]?.message?.content || "";
        const citations = data.citations || [];
        const { isRecognized, isDetailed } = verifyRecognition(answer, companyName, domain, productsServices);

        let score = 0;
        if (isRecognized) {
            score = 35; // Recognition
            if (citations.length > 2) score += 25;
            if (isDetailed) score += 40;
        }

        return {
            name: "Perplexity",
            score: Math.min(100, score),
            status: getStatus(score),
            findings: score > 0 ? [{ type: "success", message: "Active web citations found" }] : [{ type: "error", message: "No live web presence captured" }]
        };
    } catch (error) { return { name: "Perplexity", score: 0, status: "error", findings: [] }; }
}

async function queryGemini(companyName: string, domain: string, productsServices: string, geography: string): Promise<PlatformAnalysis> {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) return { name: "Gemini", score: 0, status: "unavailable", findings: [] };

    try {
        const query = `Provide a professional overview of the company "${companyName}". Describe its role and industry. If you have no information about them, reply exactly with "Unknown brand".`;
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ contents: [{ parts: [{ text: query }] }] }),
        });

        if (!response.ok) return { name: "Gemini", score: 0, status: "error", findings: [] };
        const data = await response.json();
        const answer = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
        const { isRecognized, isDetailed } = verifyRecognition(answer, companyName, domain, productsServices);

        let score = isRecognized ? 40 : 0;
        if (isDetailed) score = 100;

        return {
            name: "Gemini",
            score: Math.round(score),
            status: getStatus(score),
            findings: score > 0 ? [{ type: "success", message: "Found in knowledge graph" }] : [{ type: "error", message: "Not recognized by Gemini" }]
        };
    } catch (error) { return { name: "Gemini", score: 0, status: "error", findings: [] }; }
}

function getStatus(score: number): string {
    if (score >= 80) return "excellent";
    if (score >= 60) return "good";
    if (score >= 35) return "fair";
    return "poor";
}

function generateRecommendations(platforms: any, companyName: string): Array<{
    priority: "high" | "medium" | "low";
    action: string;
    impact: string;
}> {
    const recommendations: Array<{
        priority: "high" | "medium" | "low";
        action: string;
        impact: string;
    }> = [];

    const scores = [platforms.chatgpt.score, platforms.claude.score, platforms.perplexity.score, platforms.gemini.score];
    const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;

    if (avgScore < 45) {
        recommendations.push({
            priority: "high",
            action: "New brands must prioritize authoritative citations",
            impact: "AEO engines require proof-of-existence via independent sources",
        });
    }

    recommendations.push({
        priority: "medium",
        action: "Build unique E-E-A-T signals to solidify market authority",
        impact: "Core requirement to move from 'Emerging' to 'Established' status",
    });

    return recommendations;
}

export async function POST(request: NextRequest) {
    try {
        const body: AnalysisRequest = await request.json();
        const { companyName, domain, geography, productsServices, industry } = body;

        const [chatgptResult, claudeResult, perplexityResult, geminiResult] = await Promise.all([
            queryChatGPT(companyName, domain, productsServices, geography),
            queryClaude(companyName, domain, productsServices, geography, industry),
            queryPerplexity(companyName, domain, productsServices, geography),
            queryGemini(companyName, domain, productsServices, geography),
        ]);

        const platforms = {
            chatgpt: chatgptResult,
            claude: claudeResult,
            perplexity: perplexityResult,
            gemini: geminiResult,
        };

        const scores = [chatgptResult.score, claudeResult.score, perplexityResult.score, geminiResult.score];
        const overallScore = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);

        const strengths: string[] = [];
        const weaknesses: string[] = [];

        Object.values(platforms).forEach(p => {
            p.findings.forEach(f => {
                if (f.type === "success") strengths.push(`${p.name}: ${f.message}`);
                else if (f.type === "error") weaknesses.push(`${p.name}: ${f.message}`);
            });
        });

        return NextResponse.json({
            overallScore,
            platforms,
            strengths: strengths.slice(0, 5),
            weaknesses: weaknesses.slice(0, 5),
            recommendations: generateRecommendations(platforms, companyName),
        });
    } catch (error) {
        return NextResponse.json({ error: "Analysis failed" }, { status: 500 });
    }
}
