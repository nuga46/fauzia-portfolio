import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the build works on both https://<user>.github.io/ and https://<user>.github.io/<repo>/
export default defineConfig({
  base: './',
  plugins: [react()],
})
