import { NextRequest, NextResponse } from "next/server";
import { exec } from "child_process";
import { promisify } from "util";
import * as cheerio from "cheerio";

const execAsync = promisify(exec);

interface GeoCheckerResult {
    file: string;
    passed: string[];
    issues: string[];
    score: number;
}

interface AnalysisResponse {
    domain: string;
    overallScore: number;
    platforms: {
        chatgpt: { score: number; status: string; findings: Finding[] };
        perplexity: { score: number; status: string; findings: Finding[] };
        gemini: { score: number; status: string; findings: Finding[] };
        claude: { score: number; status: string; findings: Finding[] };
    };
    strengths: string[];
    weaknesses: string[];
    recommendations: Recommendation[];
}

interface Finding {
    type: "success" | "warning" | "error";
    message: string;
}

interface Recommendation {
    priority: "high" | "medium" | "low";
    action: string;
    impact: string;
}

function getStatus(score: number): string {
    if (score >= 90) return "excellent";
    if (score >= 70) return "good";
    if (score >= 40) return "fair";
    return "poor";
}

function mapToFindings(passed: string[], issues: string[]): Finding[] {
    const findings: Finding[] = [];

    passed.forEach(p => findings.push({ type: "success", message: p }));
    issues.forEach(i => findings.push({ type: "error", message: i }));

    return findings;
}

function calculatePlatformScores(geoResult: GeoCheckerResult) {
    const { passed, issues, score } = geoResult;

    // ChatGPT Score: Structured data + Entity recognition + Direct answers
    const chatgptFactors = [
        passed.some(p => p.includes("JSON-LD")) ? 25 : 0,
        passed.some(p => p.includes("Entity")) ? 20 : 0,
        passed.some(p => p.includes("Direct answer")) ? 15 : 0,
        passed.some(p => p.includes("FAQ")) ? 20 : 0,
        passed.some(p => p.includes("H1")) ? 10 : 0,
        passed.some(p => p.includes("Author")) ? 10 : 0,
    ];
    const chatgptScore = Math.min(100, chatgptFactors.reduce((a, b) => a + b, 0));

    // Perplexity Score: Citations + Author info + Fresh dates
    const perplexityFactors = [
        passed.some(p => p.includes("Author")) ? 30 : 0,
        passed.some(p => p.includes("date")) ? 25 : 0,
        passed.some(p => p.includes("statistics")) ? 20 : 0,
        passed.some(p => p.includes("lists")) ? 15 : 0,
        passed.some(p => p.includes("H2")) ? 10 : 0,
    ];
    const perplexityScore = Math.min(100, perplexityFactors.reduce((a, b) => a + b, 0));

    // Gemini Score: Schema markup + Lists/Tables + Stats
    const geminiFactors = [
        passed.some(p => p.includes("JSON-LD")) ? 25 : 0,
        passed.some(p => p.includes("lists")) ? 20 : 0,
        passed.some(p => p.includes("table")) ? 20 : 0,
        passed.some(p => p.includes("statistics")) ? 20 : 0,
        passed.some(p => p.includes("H1")) ? 15 : 0,
    ];
    const geminiScore = Math.min(100, geminiFactors.reduce((a, b) => a + b, 0));

    // Claude Score: Conversational patterns + FAQ + Clear structure
    const claudeFactors = [
        passed.some(p => p.includes("Direct answer")) ? 25 : 0,
        passed.some(p => p.includes("FAQ")) ? 25 : 0,
        passed.some(p => p.includes("H2")) ? 20 : 0,
        passed.some(p => p.includes("lists")) ? 15 : 0,
        passed.some(p => p.includes("Author")) ? 15 : 0,
    ];
    const claudeScore = Math.min(100, claudeFactors.reduce((a, b) => a + b, 0));

    return {
        chatgpt: { score: chatgptScore, status: getStatus(chatgptScore), findings: mapToFindings(passed, issues) },
        perplexity: { score: perplexityScore, status: getStatus(perplexityScore), findings: mapToFindings(passed, issues) },
        gemini: { score: geminiScore, status: getStatus(geminiScore), findings: mapToFindings(passed, issues) },
        claude: { score: claudeScore, status: getStatus(claudeScore), findings: mapToFindings(passed, issues) },
    };
}

function generateRecommendations(issues: string[]): Recommendation[] {
    const recommendations: Recommendation[] = [];

    if (issues.some(i => i.includes("JSON-LD"))) {
        recommendations.push({
            priority: "high",
            action: "Add JSON-LD structured data (Article, FAQ, Organization schemas)",
            impact: "+25 points",
        });
    }

    if (issues.some(i => i.includes("author"))) {
        recommendations.push({
            priority: "high",
            action: "Implement author attribution with rel=\"author\" markup",
            impact: "+15 points",
        });
    }

    if (issues.some(i => i.includes("date"))) {
        recommendations.push({
            priority: "medium",
            action: "Add publication and modification dates with datePublished schema",
            impact: "+12 points",
        });
    }

    if (issues.some(i => i.includes("H1"))) {
        recommendations.push({
            priority: "high",
            action: "Fix heading structure - ensure single H1 per page",
            impact: "+10 points",
        });
    }

    if (issues.some(i => i.includes("H2"))) {
        recommendations.push({
            priority: "medium",
            action: "Add more H2 subheadings for better content structure",
            impact: "+8 points",
        });
    }

    return recommendations.slice(0, 5); // Top 5 recommendations
}

export async function POST(request: NextRequest) {
    try {
        const { domain } = await request.json();

        if (!domain) {
            return NextResponse.json({ error: "Domain is required" }, { status: 400 });
        }

        // Fetch the website HTML
        const url = domain.startsWith("http") ? domain : `https://${domain}`;
        let html = "";

        try {
            const response = await fetch(url, {
                headers: { "User-Agent": "Mozilla/5.0 (compatible; AdvertiseGPT-Bot/1.0)" },
            });
            html = await response.text();
        } catch (fetchError) {
            return NextResponse.json({ error: "Failed to fetch website" }, { status: 400 });
        }

        // Parse HTML and create a temporary analysis
        const $ = cheerio.load(html);
        const passed: string[] = [];
        const issues: string[] = [];

        // Check for JSON-LD
        if ($('script[type="application/ld+json"]').length > 0) {
            passed.push("JSON-LD structured data found");
        } else {
            issues.push("No JSON-LD structured data (AI engines prefer structured content)");
        }

        // Check heading structure
        const h1Count = $("h1").length;
        if (h1Count === 1) {
            passed.push("Single H1 heading (clear topic)");
        } else if (h1Count === 0) {
            issues.push("No H1 heading - page topic unclear");
        } else {
            issues.push(`Multiple H1 headings (${h1Count}) - confusing for AI`);
        }

        const h2Count = $("h2").length;
        if (h2Count >= 2) {
            passed.push(`${h2Count} H2 subheadings (good structure)`);
        } else {
            issues.push("Add more H2 subheadings for scannable content");
        }

        // Check for author
        const hasAuthor = html.toLowerCase().includes("author") || html.includes('rel="author"');
        if (hasAuthor) {
            passed.push("Author attribution found");
        } else {
            issues.push("No author info (AI prefers attributed content)");
        }

        // Check for dates
        const hasDate = /datePublished|dateModified|datetime=/.test(html);
        if (hasDate) {
            passed.push("Publication date found");
        } else {
            issues.push("No publication date (freshness matters for AI)");
        }

        // Check for FAQ
        const hasFAQ = html.toLowerCase().includes("faq") || $("details").length > 0;
        if (hasFAQ) {
            passed.push("FAQ section detected (highly citable)");
        }

        // Check for lists
        const listCount = $("ul, ol").length;
        if (listCount >= 2) {
            passed.push(`${listCount} lists (structured content)`);
        }

        // Calculate base score
        const total = passed.length + issues.length;
        const baseScore = total > 0 ? Math.round((passed.length / total) * 100) : 0;

        const geoResult: GeoCheckerResult = {
            file: domain,
            passed,
            issues,
            score: baseScore,
        };

        // Calculate platform-specific scores
        const platforms = calculatePlatformScores(geoResult);
        const overallScore = Math.round(
            (platforms.chatgpt.score + platforms.perplexity.score + platforms.gemini.score + platforms.claude.score) / 4
        );

        const response: AnalysisResponse = {
            domain,
            overallScore,
            platforms,
            strengths: passed.slice(0, 5),
            weaknesses: issues.slice(0, 5),
            recommendations: generateRecommendations(issues),
        };

        return NextResponse.json(response);
    } catch (error) {
        console.error("Analysis error:", error);
        return NextResponse.json({ error: "Analysis failed" }, { status: 500 });
    }
}
