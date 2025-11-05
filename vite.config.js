import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'

// Fix for __dirname in ESM
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      'css': path.resolve(__dirname, './src/assets/Css'),
      'pages': path.resolve(__dirname, './src/Pages'),
      'image' : path.resolve(__dirname, './src/assets/Images')
    },
  },
  server: {
    port:5000,
    proxy:{},
    allowedHosts: [
      "f3902a6b0bee.ngrok-free.app"
    ]
  }
})
