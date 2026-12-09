import { GoogleGenAI } from "@google/genai";

const MODEL = "gemini-3.5-flash";

export async function generateReply(prompt, apiKey) {
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured on the server.");
  }

  const ai = new GoogleGenAI({ apiKey });
  const response = await ai.models.generateContent({
    model: MODEL,
    contents: prompt,
  });

  const text = response.text;
  if (typeof text !== "string" || !text.trim()) {
    throw new Error("Gemini returned an empty response. Please try again.");
  }

  // Some API errors arrive as a JSON body in the text field instead of a
  // rejected promise. Never pass those through as answers.
  if (text.trim().startsWith('{"error"')) {
    let message = "Gemini request failed. Please try again.";
    try {
      const payload = JSON.parse(text);
      if (payload?.error?.message) message = payload.error.message;
    } catch {
      // Keep the generic message when the payload is malformed.
    }
    throw new Error(message);
  }

  return text;
}
