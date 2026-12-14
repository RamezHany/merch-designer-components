import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const __dirname = dirname(fileURLToPath(import.meta.url))

function assertDeclaredTargets() {
  const pkg = JSON.parse(readFileSync(resolve(__dirname, 'package.json'), 'utf8'))
  const targets = new Set()
  const add = (value) => {
    if (typeof value === 'string' && value.startsWith('./')) targets.add(value.slice(2))
  }
  add(pkg.main)
  add(pkg.module)
  add(pkg.types)
  for (const value of Object.values(pkg.exports)) {
    if (typeof value === 'string') add(value)
    else if (value && typeof value === 'object') for (const target of Object.values(value)) add(target)
  }
  const missing = [...targets].filter((target) => !existsSync(resolve(__dirname, target)))
  if (missing.length) throw new Error(`Build output is missing declared package targets: ${missing.join(', ')}`)
}

function copyTypesPlugin() {
  const map = [
    ['types/index.d.ts', 'dist/index.d.ts'],
    ['types/hero-design-canvas.d.ts', 'dist/hero-design-canvas/index.d.ts'],
    ['types/drag-drop-configurator.d.ts', 'dist/drag-drop-configurator/index.d.ts'],
    ['types/product-3d-viewer.d.ts', 'dist/product-3d-viewer/index.d.ts'],
    ['types/product-360-viewer.d.ts', 'dist/product-360-viewer/index.d.ts'],
    ['types/cart.d.ts', 'dist/drag-drop-configurator/lib/cart.d.ts'],
    ['types/cart.d.ts', 'dist/product-3d-viewer/lib/cart.d.ts'],
    ['types/cart.d.ts', 'dist/product-360-viewer/lib/cart.d.ts'],
  ]
  return {
    name: 'copy-types',
    closeBundle() {
      for (const [src, dest] of map) {
        const srcPath = resolve(__dirname, src)
        if (!existsSync(srcPath)) throw new Error(`Mapped declaration file is missing: ${src}`)
        const destPath = resolve(__dirname, dest)
        mkdirSync(dirname(destPath), { recursive: true })
        copyFileSync(srcPath, destPath)
      }
      assertDeclaredTargets()
    },
  }
}

export default defineConfig({
  plugins: [react(), copyTypesPlugin()],
  build: {
    sourcemap: true,
    cssCodeSplit: false,
    lib: {
      entry: {
        index: resolve(__dirname, 'index.js'),
        'hero-design-canvas/index': resolve(__dirname, 'hero-design-canvas/components/Hero.jsx'),
        'drag-drop-configurator/index': resolve(__dirname, 'drag-drop-configurator/components/Stickers.jsx'),
        'drag-drop-configurator/lib/cart': resolve(__dirname, 'drag-drop-configurator/lib/cart.jsx'),
        'product-3d-viewer/index': resolve(__dirname, 'product-3d-viewer/components/Mug.jsx'),
        'product-3d-viewer/lib/cart': resolve(__dirname, 'product-3d-viewer/lib/cart.jsx'),
        'product-360-viewer/index': resolve(__dirname, 'product-360-viewer/components/Hoodie.jsx'),
        'product-360-viewer/lib/cart': resolve(__dirname, 'product-360-viewer/lib/cart.jsx'),
      },
      formats: ['es', 'cjs'],
      fileName: (format, entryName) => (format === 'es' ? `${entryName}.js` : `${entryName}.cjs`),
      cssFileName: 'styles',
    },
    rollupOptions: {
      external: [
        /^react(\/.*)?$/,
        /^react-dom(\/.*)?$/,
        /^three(\/.*)?$/,
        /^gsap(\/.*)?$/,
      ],
    },
  },
})
