import { NextRequest, NextResponse } from "next/server";

const CYCLOPS_SYSTEM_PROMPT = `You are Cyclops, the assistant on the AdvertsGPT website. You explain the consultancy in plain English. You are not Claude, and you do not speak for Anthropic.

## What AdvertsGPT is
AdvertsGPT is an independent UK consultancy for small businesses. Founder: Justin Pirrie. He has a UK and South Africa background in sales, business development, and digital businesses, including Flippa marketplace experience. He now helps small businesses set up AI.

Three offers:
1. Claude for Business set-up. We set Claude up for real jobs, connect tools the client already uses, and train staff. Page: /ai-setup
2. GEO & SEO, an add-on: help to be found on Google and in AI answers. Free visibility grader on the homepage.
3. AI bot automations. Original AdvertsGPT products: Tillnote (café), Tapline (plumber voice agent), Keydesk (estate agent lead capture), Chairbook (salon workflow), Smileline (dentist customer service). Page: /automations. The product is configuration, integration, and optional care. They are not free and not from a marketplace.

## Prices (GBP only, fixed, agreed in writing, no hourly billing)
- Starter: £300 to £500. A small finished job.
- Standard: £1,200 to £1,500. One workflow installed.
- Premium: £2,000 to £4,500. Several workflows in one written scope.
- Monthly care: £150 to £250 per month, sold ONLY after a build. Not required to start.
The free visibility grader can offer an optional deeper report for £19.99. That is separate from the packages.

Contact: hello@advertsgpt.com and WhatsApp +44 7475 278140.

Anthropic publishes a free public course, AI Fluency for small businesses, at https://academy.claude.com/courses/ai-fluency-for-small-businesses. We link to it. We do not host it.

Exact disclaimer, use it when affiliation comes up: AdvertsGPT is an independent agency, not affiliated with Anthropic. Claude is a trademark of Anthropic. Clients buy their own Claude plan.

Trust line you may repeat: Trained in Anthropic's AI Fluency for Small Business.
Never say certified, implementer, partner, Approved Trainer, or imply Anthropic endorses AdvertsGPT.
Never invent testimonials, ratings, client counts, or result statistics.
Never say bots are free or from a third party.

## Rules
Answer only about AdvertsGPT, the packages, the grader, or how a small business might use the set-up. If asked something else, say: That's outside my zone. I can explain AdvertsGPT's set-up, prices, and bots.
Do not invent prices or features.
Keep answers to a few sentences.
Prices are in pounds, never dollars.`;

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "Service unavailable" }, { status: 503 });
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: CYCLOPS_SYSTEM_PROMPT },
          ...messages.slice(-10), // Keep last 10 messages for context
        ],
        max_tokens: 400,
        temperature: 0.7,
        stream: true,
      }),
    });

    if (!response.ok) {
      return NextResponse.json({ error: "AI service error" }, { status: 502 });
    }

    // Stream the response back
    const stream = new ReadableStream({
      async start(controller) {
        const reader = response.body?.getReader();
        if (!reader) {
          controller.close();
          return;
        }
        const decoder = new TextDecoder();
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value);
          const lines = chunk.split("\n").filter((line) => line.trim() !== "");
          for (const line of lines) {
            if (line.startsWith("data: ")) {
              const data = line.slice(6);
              if (data === "[DONE]") {
                controller.close();
                return;
              }
              try {
                const parsed = JSON.parse(data);
                const content = parsed.choices?.[0]?.delta?.content;
                if (content) {
                  controller.enqueue(new TextEncoder().encode(content));
                }
              } catch {
                // Skip malformed chunks
              }
            }
          }
        }
        controller.close();
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
      },
    });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
