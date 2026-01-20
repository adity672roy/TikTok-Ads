export async function createAd(data, token) {
  if (!token)
    throw "Your session has expired. Please reconnect TikTok Ads.";

  if (data.musicId && data.musicId.includes("blocked"))
    throw "Selected music is not approved.";

  return { success: true };
}
