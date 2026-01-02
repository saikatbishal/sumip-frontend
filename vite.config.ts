import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Allow custom local domain for OAuth testing (e.g., local.sumip.dev)
    host: true,
    allowedHosts: ['local.sumip.dev', 'localhost'],
  },
})
