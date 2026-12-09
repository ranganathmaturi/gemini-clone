# Gemini Clone

A chat interface for the Gemini API, built with React 19 and Vite. It streams answers word by word, keeps a local conversation history in the sidebar, and renders full GitHub-flavoured markdown (headings, lists, tables, links, inline code and code blocks with a copy button) with Gemini-like styling.

## Features

- Ask Gemini questions from the prompt box (press **Enter** or click send)
- Four clickable suggestion cards to get started
- Sidebar history: expand it with the menu icon, revisit previous prompts, and start a new chat
- Loading, error, and empty-history states
- Keyboard-accessible controls with labels and visible focus rings
- Responsive layout for small screens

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
   VITE_GEMINI_API_KEY=your_api_key_here
   ```

3. Start the dev server:

   ```bash
   npm run dev
   ```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Build a production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

## Security note

Keys exposed through `VITE_` variables are embedded in the client bundle by Vite and can be read by anyone using the deployed app. This is fine for local development and demos. For a public deployment, route the Gemini call through a server-side endpoint so the API key stays on the server, and add rate limiting there as well.

Never commit `.env`; only `.env.example` is tracked.

## Project structure

```
src/
  config/gemini.js          Gemini SDK wrapper
  context/
    AppContext.js           Context definition
    context.jsx             App state and prompt handling
  utils/MarkdownMessage.jsx Safe markdown-to-React renderer
  Components/
    Main/                   Greeting, suggestions, conversation, prompt box
    SideBar/                Navigation and recent prompts
  assets/                   Icons and shared asset map
```
