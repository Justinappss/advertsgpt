import { NextRequest, NextResponse } from "next/server";
import { getWhopAuthUrl } from "@/lib/whop";

export async function GET(request: NextRequest) {
  // 1. Get the Whop authorization URL
  const authUrl = getWhopAuthUrl();

  // 2. Redirect the user to Whop
  return NextResponse.redirect(new URL(authUrl));
}
