import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served from GitHub Pages at /Artelligence-OS/dashboard/
export default defineConfig({
  base: '/Artelligence-OS/dashboard/',
  plugins: [react()],
  build: { outDir: 'dist' },
})
