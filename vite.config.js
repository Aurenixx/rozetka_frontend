import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Усі запити, які починаються з /api, Vite буде таємно пересилати на бекенд
      '/api': {
        target: 'http://localhost:5217',
        changeOrigin: true,
        secure: false,
      }
    }
  }
})