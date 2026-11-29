import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Custom domain krishnaopticals.cv serves the site from the domain root.
  base: '/',
})
