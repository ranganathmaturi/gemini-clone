import { GoogleGenAI } from "@google/genai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

// Defer the check to request time so the UI can show a useful error instead
// of rendering a blank page when the key has not been configured.
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

/**
 * Send a prompt to Gemini and return the generated text.
 *
 * Note: anything prefixed with VITE_ is embedded in the client bundle. For a
 * public production deployment, proxy this call through a server-side API
 * instead so the key is never shipped to the browser.
 */
async function main(prompt) {
  if (!ai) {
    throw new Error(
      "Gemini API key is missing. Add VITE_GEMINI_API_KEY to your .env file."
    );
  }

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: prompt,
  });

  if (typeof response.text !== "string" || !response.text.trim()) {
    throw new Error("Gemini returned an empty response. Please try again.");
  }

  // Some API errors (e.g. a retired model) arrive as a JSON body in the text
  // field rather than as a rejected promise. Don't render those as answers.
  if (response.text.trim().startsWith('{"error"')) {
    try {
      const { error } = JSON.parse(response.text);
      throw new Error(error?.message || "Gemini request failed.");
    } catch (err) {
      if (err instanceof SyntaxError) {
        throw new Error("Gemini request failed. Please try again.");
      }
      throw err;
    }
  }

  return response.text;
}

export default main;
