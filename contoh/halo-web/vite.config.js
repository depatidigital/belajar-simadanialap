// Konfigurasi Vite. "proxy": setiap request ke /api diteruskan ke server Fastify (port 4001),
// jadi web (port 4000) dan API tampak satu alamat bagi browser. Simadani Alap memakai cara yang sama.
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 4000,
    proxy: { '/api': 'http://localhost:4001' },
  },
})
