import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'

// Served from https://jcquesnel-design.github.io/Lams-med-flow/ on GitHub Pages.
// Override with BASE_PATH=/ for a custom domain or local preview.
export default defineConfig({
  base: process.env.BASE_PATH || '/Lams-med-flow/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
