import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const { email } = await request.json();

        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return NextResponse.json({ error: "Valid email required" }, { status: 400 });
        }

        const apiKey = process.env.WHOP_API_KEY?.trim();
        if (!apiKey) {
            return NextResponse.json({ error: "Whop not configured" }, { status: 500 });
        }

        const response = await fetch("https://api.whop.com/api/v2/memberships", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
                product_id: "prod_TMg1tkyNlmJU9",
                plan_id: "plan_YsRBRl4BJzkUr",
                email,
                send_email: true,
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            console.error("[add-member] Whop error:", data);
            // Don't fail silently — but don't block the user either
            return NextResponse.json({ success: false, error: data }, { status: 200 });
        }

        return NextResponse.json({ success: true, membership_id: data.id });
    } catch (error) {
        console.error("[add-member] Error:", error);
        return NextResponse.json({ success: false }, { status: 200 });
    }
}
