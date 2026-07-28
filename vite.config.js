import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// If you deploy to https://VipinBhardwaj-07.github.io/VipinBhardwaj-portfolio/
// keep base as the repo name below. If you deploy to a custom domain or a
// "username.github.io" root repo, change base back to '/'.
export default defineConfig({
  plugins: [react()],
  base: '/VipinBhardwaj-portfolio/',
})
