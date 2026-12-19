import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// A relative base lets the build run from any folder or host, GitHub Pages included.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})