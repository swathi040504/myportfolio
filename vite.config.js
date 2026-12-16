import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Ignore the postcss.config.js in the drive root (D:); Tailwind runs as a Vite plugin.
  css: { postcss: {} },
})
