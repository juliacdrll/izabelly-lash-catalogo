import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// base './' permite publicar em qualquer pasta ou domínio (Vercel, Netlify, GitHub Pages).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
