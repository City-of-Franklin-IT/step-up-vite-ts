import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss(), react()],
  base: '/step-up',
  resolve: {
    tsconfigPaths: true,
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
      '@/components': path.resolve(import.meta.dirname, './src/components'),
      '@/config': path.resolve(import.meta.dirname, './src/config'),
      '@/hooks': path.resolve(import.meta.dirname, './src/hooks'),
      '@/pages': path.resolve(import.meta.dirname, './src/pages'),
      '@/utils': path.resolve(import.meta.dirname, './src/utils'),
      '@/assets': path.resolve(import.meta.dirname, './src/assets'),
    },
  },
  optimizeDeps: {
    rolldownOptions: {
      transform: {
        // Node.js global to browser globalThis
        define: {
          global: 'globalThis'
        }
      }
    }
  },
  server: {
    port: 6002,
    allowedHosts: ['cofasv38.franklin-gov.com', 'istest.franklintn.gov', 'dev.franklintn.gov']
  }
})