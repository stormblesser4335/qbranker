import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base must match the GitHub Pages subpath: stormblesser4335.github.io/qbranker/
export default defineConfig({
  base: '/qbranker/',
  plugins: [react(), tailwindcss()],
})
