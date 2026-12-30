import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      "@/": path.resolve(import.meta.dirname, "src"),
      "assets": path.resolve(import.meta.dirname, "public")
    },
    tsconfigPaths: true,
  },
  server: {
    open: true,
    port: 5174
  },
  plugins: [
    react(),
  ],
})
