import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { handleChat } from './server/chatHandler.js'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiKey = env.GEMINI_API_KEY || env.VITE_GEMINI_API_KEY

  return {
    plugins: [
      react(),
      {
        // Provides /api/chat during `npm run dev` so local and deployed
        // behaviour match, without putting the key in the client bundle.
        name: 'local-gemini-api',
        configureServer(server) {
          server.middlewares.use('/api/chat', (req, res) => {
            handleChat(req, res, apiKey)
          })
        },
      },
    ],
  }
})
