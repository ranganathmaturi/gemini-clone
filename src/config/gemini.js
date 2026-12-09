/**
 * Ask our own server for a completion. The browser never sees the API key.
 * The same /api/chat endpoint is served by Vercel in production and by a
 * small middleware in the Vite dev server locally.
 */
async function main(prompt) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt }),
  });

  let data;
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (!response.ok) {
    throw new Error(data?.error || `Chat request failed (${response.status}).`);
  }

  if (typeof data?.text !== "string" || !data.text.trim()) {
    throw new Error("Gemini returned an empty response. Please try again.");
  }

  return data.text;
}

export default main;
