export async function validateMusic(id, token) {
  if (!token) throw "Session expired. Please reconnect.";

  if (id.includes("invalid"))
    throw "This music ID does not exist.";

  if (id.includes("geo"))
    throw "This music is not available in your region.";

  return true;
}
