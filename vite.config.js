import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

/**
 * Inlines the compact entry stylesheet into dist/index.html to eliminate
 * the render-blocking CSS round-trip without delaying critical JS on mobile.
 */
function inlineEntryCss() {
  return {
    name: 'smartonedev-inline-entry-css',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const htmlAsset = bundle['index.html']
      if (!htmlAsset || htmlAsset.type !== 'asset' || typeof htmlAsset.source !== 'string') {
        return
      }

      const stylesheetRe =
        /<link\s+rel="stylesheet"[^>]*href="\/(assets\/index-[^"]+\.css)"[^>]*>/g
      const inlinedAssets = []

      htmlAsset.source = htmlAsset.source.replace(stylesheetRe, (fullTag, fileName) => {
        const cssAsset = bundle[fileName]
        if (cssAsset && cssAsset.type === 'asset' && typeof cssAsset.source === 'string') {
          inlinedAssets.push(fileName)
          return `<style>${cssAsset.source}</style>`
        }
        return fullTag
      })

      for (const fileName of inlinedAssets) {
        delete bundle[fileName]
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), tailwindcss(), inlineEntryCss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-vue': ['vue', 'vue-router', 'pinia'],
          'vendor-utils': ['axios'],
          'vendor-icons': ['lucide-vue-next'],
        },
      },
    },
  },
})
