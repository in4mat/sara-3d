import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Use relative asset paths in production builds (deployable to any subdirectory)
  base: './',
  plugins: [react()],
  server: { host: true, port: 5173 },
})
