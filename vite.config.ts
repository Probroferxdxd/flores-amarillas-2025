import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  base: '/flores-amarillas-2025/',
  plugins: [
    tailwindcss(),
  ],
})