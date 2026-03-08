// Performance optimization: Enable minification and split chunks for better loading
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@assets': path.resolve(__dirname, './src/assets'),
    },
  },
  build: {
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    rollupOptions: {
      output: {
        manualChunks: {
          // Split vendors
          'vendor': ['react', 'react-dom', 'wouter'],
          // Split UI components
          'ui': ['@/components/ui/button', '@/components/ui/card'],
        },
      },
    },
    cssMinify: 'lightningcss',
  },
})
