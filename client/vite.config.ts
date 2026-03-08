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
        passes: 3,
        toplevel: true,
        unused: true,
        dead_code: true,
      },
      mangle: true,
    },
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/wouter')) {
            return 'vendor-router';
          }
          if (id.includes('node_modules/@emailjs')) {
            return 'emailjs';
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'icons';
          }
          if (id.includes('pages/Colorbond') || id.includes('pages/GlassPool') || 
              id.includes('pages/Aluminium') || id.includes('pages/Timber')) {
            return 'service-pages';
          }
        },
      },
    },
    cssMinify: 'lightningcss',
    reportCompressedSize: false,
    chunkSizeWarningLimit: 600,
    target: 'esnext',
    sourcemap: false,
  },
  server: {
    headers: {
      'Cache-Control': 'public, max-age=3600',
      'Accept-Encoding': 'gzip, deflate, br',
    },
  },
})
