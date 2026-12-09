# Gemini Clone

A chat interface for the Gemini API, built with React 19 and Vite. It streams answers word by word, keeps a local conversation history in the sidebar, and renders full GitHub-flavoured markdown (headings, lists, tables, links, inline code and code blocks with a copy button) with Gemini-like styling.

## Features

- Ask Gemini questions from the prompt box (press **Enter** or click send)
- Four clickable suggestion cards to get started
- Sidebar history: expand it with the menu icon, revisit previous prompts, and start a new chat
- Loading, error, and empty-history states
- Keyboard-accessible controls with labels and visible focus rings
- Responsive layout for small screens
- API key stays on the server; the browser only talks to `/api/chat`

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root:

   ```bash
   cp .env.example .env
   ```

   Then set your key from [Google AI Studio](https://aistudio.google.com/app/apikey):

   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

   Do **not** use a `VITE_` prefix — that would expose the key in the browser bundle. An old local `VITE_GEMINI_API_KEY` still works for `npm run dev`, but deployments use the server-side variable above.

3. Start the dev server:

   ```bash
   npm run dev
   ```

   The Vite dev server serves `/api/chat` locally, so the app behaves the same as in production.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server (with local `/api/chat`) |
| `npm run build` | Build a production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

## Deployment (Vercel)

The repo is connected to Vercel: pushes to `main` deploy automatically. Set the private environment variable in the Vercel project settings:

- Name: `GEMINI_API_KEY`
- Type: Secret
- Environments: Production, Preview, Development

```bash
vercel env add GEMINI_API_KEY --environment production,preview,development --type secret
```

The `api/chat.js` function calls Gemini using that secret; no key is shipped to the browser. Add rate limiting at the function if the app is exposed publicly.

Never commit `.env`; only `.env.example` is tracked.

## Project structure

```
api/
  chat.js                   Vercel function called by the browser
server/
  chatHandler.js            Shared HTTP handler (Vercel + Vite dev)
  gemini.js                 Gemini SDK call, server-side only
src/
  config/gemini.js          Browser client for /api/chat
  context/
    AppContext.js           Context definition
    context.jsx             App state and prompt handling
  utils/MarkdownMessage.jsx Safe markdown-to-React renderer
  Components/
    Main/                   Greeting, suggestions, conversation, prompt box
    SideBar/                Navigation and recent prompts
  assets/                   Icons and shared asset map
```
