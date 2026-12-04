import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // En développement, Vite transmet les appels /api au backend Express.
    // En ligne, c'est Vercel qui s'en charge (voir vercel.json).
    proxy: {
      '/api': process.env.API_PROXY_TARGET || 'http://localhost:8000',
    },
  },
})
