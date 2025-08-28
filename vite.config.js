import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'      // Adds JSX, React Fast Refresh, etc.
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  plugins: [
       react(),           // Enables React support in Vite
    tailwindcss()
  ],
  server: {
    port: 5173,       // 🔒 Force dev server to use port 5173
    strictPort: true, // ⛔ Prevent fallback to another port
  },
  preview: {
    port: 5173,       // 🔒 Force preview server to use port 5173
    strictPort: true, // ⛔ Prevent fallback to another port
  }
})