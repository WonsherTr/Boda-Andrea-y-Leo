import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base './' para que funcione en cualquier carpeta de Hostinger (public_html o subcarpeta)
export default defineConfig({
  plugins: [vue()],
  base: './',
})