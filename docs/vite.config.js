import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const __dirname = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      'merch-designer-components/styles.css': resolve(__dirname, '../hero-design-canvas/styles.css'),
      'merch-designer-components': resolve(__dirname, '../index.js'),
    },
    dedupe: ['react', 'react-dom', 'gsap', 'lenis', 'three'],
  },
  server: {
    fs: {
      allow: ['..'],
    },
  },
})
