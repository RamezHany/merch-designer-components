import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { prerenderRoutes } from './prerender-plugin.mjs'

const __dirname = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [react(), prerenderRoutes()],
  build: {
    // Three.js is intentionally lazy (Mug view only); its chunk is ~540 kB.
    chunkSizeWarningLimit: 600,
  },
  resolve: {
    alias: {
      'merch-designer-components/styles.css': resolve(__dirname, '../hero-design-canvas/styles.css'),
      'merch-designer-components': resolve(__dirname, '../index.js'),
    },
    dedupe: ['react', 'react-dom', 'gsap', 'three'],
  },
  server: {
    fs: {
      allow: ['..'],
    },
  },
})
