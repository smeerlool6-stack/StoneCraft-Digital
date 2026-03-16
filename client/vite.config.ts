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
        pure_funcs: ['console.log', 'console.info', 'console.warn'],
        global_defs: {
          __DEV__: false,
        },
      },
      mangle: {
        toplevel: true,
        reserved: [],
      },
    },
    rollupOptions: {
      output: {
        entryFileNames: 'assets/[name]-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-router': ['wouter'],
          'vendor-ui': ['@radix-ui/react-alert-dialog', '@radix-ui/react-label', '@radix-ui/react-toast', 'class-variance-authority', 'clsx', 'tailwind-merge'],
          'emailjs-chunk': ['@emailjs/browser'],
          'service-colorbond': ['./src/pages/ColorbondFencing.tsx'],
          'service-glass': ['./src/pages/GlassPoolFencing.tsx'],
          'service-aluminium': ['./src/pages/AluminiumFencing.tsx'],
          'service-timber': ['./src/pages/TimberFencing.tsx'],
        },
      },
    },
    cssMinify: 'lightningcss',
    reportCompressedSize: false,
    chunkSizeWarningLimit: 1000,
    target: 'esnext',
    sourcemap: false,
    assetsInlineLimit: 8192,
  },
  server: {
    headers: {
      'Cache-Control': 'public, max-age=3600',
      'Accept-Encoding': 'gzip, deflate, brotli',
      'X-Content-Type-Options': 'nosniff',
    },
  },
  preview: {
    headers: {
      'Cache-Control': 'public, max-age=31536000, immutable',
      'Accept-Encoding': 'gzip, deflate, brotli',
    },
  },
})
