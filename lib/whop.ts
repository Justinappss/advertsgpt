import WhopSDK from "@whop/sdk";

if (!process.env.WHOP_API_KEY) {
  throw new Error("Missing WHOP_API_KEY");
}

export const whop = new WhopSDK({
  apiKey: process.env.WHOP_API_KEY,
});

export const getWhopAuthUrl = () => {
  const params = new URLSearchParams({
    client_id: process.env.WHOP_CLIENT_ID || "",
    redirect_uri: process.env.WHOP_REDIRECT_URI || "",
    response_type: "code",
    scope: "openid profile email",
  });

  return `https://whop.com/oauth/authorize?${params.toString()}`;
};
