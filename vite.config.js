import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Root path (Vercel, local). The GitHub Pages workflow sets BASE_PATH=/saba_porfolio/
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
  server: {
    watch: {
      // Office files open in Word/Excel are locked and crash the watcher (EBUSY)
      ignored: ['**/*.docx', '**/*.xlsx', '**/*.pptx', '**/~$*'],
    },
  },
})
