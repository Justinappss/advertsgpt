import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");

  if (!code) {
    return NextResponse.json({ error: "No code provided" }, { status: 400 });
  }

  try {
    const response = await fetch("https://whop.com/oauth/token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        client_id: process.env.WHOP_CLIENT_ID,
        client_secret: process.env.WHOP_CLIENT_SECRET,
        code,
        grant_type: "authorization_code",
        redirect_uri: process.env.WHOP_REDIRECT_URI,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Whop OAuth error:", errorData);
      throw new Error("Failed to exchange token");
    }

    const data = await response.json();
    const { access_token } = data;

    // 3. Set the access token in a secure, HTTP-only cookie
    const res = NextResponse.redirect(new URL("/", request.url));
    res.cookies.set("whop_access_token", access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 30, // 30 days
    });

    return res;
  } catch (error) {
    console.error("Whop Callback error:", error);
    return NextResponse.redirect(new URL("/?auth_error=true", request.url));
  }
}
