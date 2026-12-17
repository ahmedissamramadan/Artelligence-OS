import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served from GitHub Pages at /Artelligence-OS/
export default defineConfig({
  base: '/Artelligence-OS/',
  plugins: [react()],
  build: { outDir: 'dist' },
})
