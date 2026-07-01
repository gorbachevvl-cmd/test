import { fileURLToPath, URL } from 'node:url'

import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import svgLoader from 'vite-svg-loader'

const stylesDir = fileURLToPath(new URL('./src/assets/styles', import.meta.url))

export default defineConfig({
  base: '/test/',
  plugins: [vue(), svgLoader()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern',
        loadPaths: [stylesDir],
        additionalData: `@use "variables" as *;\n`,
      },
    },
  },
})
