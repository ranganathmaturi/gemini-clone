import { handleChat } from "../server/chatHandler.js";

// Vercel serverless function: the Gemini key stays server-side.
export default async function handler(req, res) {
  await handleChat(req, res);
}
