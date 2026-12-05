import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages project-site path for Vipin-07/Vipin-portfolio.
export default defineConfig({
  plugins: [react()],
  base: '/Vipin-portfolio/',
})
