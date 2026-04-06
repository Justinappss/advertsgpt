import { NextRequest, NextResponse } from "next/server";
import WhopSDK from "@whop/sdk";

export async function GET(request: NextRequest) {
  const token = request.cookies.get("whop_access_token")?.value;

  if (!token) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  try {
    const sdk = new WhopSDK({ apiKey: token });
    
    // 1. Fetch user profile - Use generic get since "me" isn't a direct resource method
    const user = await sdk.get<any>("/me");

    // 2. Fetch user's active subscriptions/memberships
    const memberships = await sdk.memberships.list({ user_ids: [user.id] });

    // 4. Identify if they are a "Premium" user
    // memberships.data is available if list returns a Page
    const isPremium = memberships.data.some((m: any) => 
      m.status === "active" || m.status === "trialing"
    );

    return NextResponse.json({
      authenticated: true,
      user,
      isPremium,
      memberships: memberships.data
    });
  } catch (error) {
    console.error("Whop Session error:", error);
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
}
