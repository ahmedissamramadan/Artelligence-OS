import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Support both local development and GitHub Pages deployment
export default defineConfig(({ command }) => ({
  base: command === 'serve' ? '/' : '/Artelligence-OS/dashboard/',
  plugins: [react()],
  build: { outDir: 'dist' },
}))
