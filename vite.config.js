import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ command }) => ({
  // GitHub Pages serves the site at /saba_porfolio/ (the repo name)
  base: command === 'build' ? '/saba_porfolio/' : '/',
  plugins: [react(), tailwindcss()],
  server: {
    watch: {
      // Office files open in Word/Excel are locked and crash the watcher (EBUSY)
      ignored: ['**/*.docx', '**/*.xlsx', '**/*.pptx', '**/~$*'],
    },
  },
}))
