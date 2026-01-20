
export async function exchangeCodeForToken(code) {
  if (!code.startsWith("fake_auth_code")) {
    throw "Invalid authorization code";
  }

  return {
    access_token: "fake_token_" + Date.now(),
    expires_in: 3600,
  };
}
