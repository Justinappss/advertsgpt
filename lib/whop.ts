export const getWhopAuthUrl = () => {
  const params = new URLSearchParams({
    client_id: process.env.WHOP_CLIENT_ID || "",
    redirect_uri: process.env.WHOP_REDIRECT_URI || "",
    response_type: "code",
    scope: "openid profile email",
  });

  return `https://whop.com/oauth/authorize?${params.toString()}`;
};
