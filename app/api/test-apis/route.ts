import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    const results: any = {
        openai: { status: "unknown", error: null },
        anthropic: { status: "unknown", error: null },
        perplexity: { status: "unknown", error: null },
        gemini: { status: "unknown", error: null },
    };

    // Test OpenAI
    try {
        const openaiKey = process.env.OPENAI_API_KEY;
        if (!openaiKey) {
            results.openai.status = "missing_key";
        } else {
            const response = await fetch("https://api.openai.com/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${openaiKey}`,
                },
                body: JSON.stringify({
                    model: "gpt-4o",
                    messages: [{ role: "user", content: "Say 'test'" }],
                    max_tokens: 10,
                }),
            });

            if (response.ok) {
                results.openai.status = "working";
            } else {
                const errorText = await response.text();
                results.openai.status = "error";
                results.openai.error = `${response.status}: ${errorText}`;
            }
        }
    } catch (error: any) {
        results.openai.status = "error";
        results.openai.error = error.message;
    }

    // Test Anthropic (Claude)
    try {
        const anthropicKey = process.env.ANTHROPIC_API_KEY;
        if (!anthropicKey) {
            results.anthropic.status = "missing_key";
        } else {
            const response = await fetch("https://api.anthropic.com/v1/messages", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-api-key": anthropicKey,
                    "anthropic-version": "2023-06-01",
                },
                body: JSON.stringify({
                    model: "claude-3-5-sonnet-20241022",
                    max_tokens: 10,
                    messages: [{ role: "user", content: "Say 'test'" }],
                }),
            });

            if (response.ok) {
                results.anthropic.status = "working";
            } else {
                const errorText = await response.text();
                results.anthropic.status = "error";
                results.anthropic.error = `${response.status}: ${errorText}`;
            }
        }
    } catch (error: any) {
        results.anthropic.status = "error";
        results.anthropic.error = error.message;
    }

    // Test Perplexity
    try {
        const perplexityKey = process.env.PERPLEXITY_API_KEY;
        if (!perplexityKey) {
            results.perplexity.status = "missing_key";
        } else {
            const response = await fetch("https://api.perplexity.ai/chat/completions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${perplexityKey}`,
                },
                body: JSON.stringify({
                    model: "sonar",
                    messages: [{ role: "user", content: "Say 'test'" }],
                }),
            });

            if (response.ok) {
                results.perplexity.status = "working";
            } else {
                const errorText = await response.text();
                results.perplexity.status = "error";
                results.perplexity.error = `${response.status}: ${errorText}`;
            }
        }
    } catch (error: any) {
        results.perplexity.status = "error";
        results.perplexity.error = error.message;
    }

    // Test Gemini
    try {
        const geminiKey = process.env.GEMINI_API_KEY;
        if (!geminiKey) {
            results.gemini.status = "missing_key";
        } else {
            // Use gemini-1.5-flash which is more reliable for quotas
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{ text: "Say 'test'" }]
                    }]
                }),
            });

            if (response.ok) {
                results.gemini.status = "working";
            } else {
                const errorText = await response.text();
                results.gemini.status = "error";
                results.gemini.error = `${response.status}: ${errorText}`;
            }
        }
    } catch (error: any) {
        results.gemini.status = "error";
        results.gemini.error = error.message;
    }

    return NextResponse.json(results, { status: 200 });
}
