import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// VITE_BASE lets CI set the GitHub Pages sub-path (e.g. "/repo-name/").
// Defaults to "/" for local dev and custom-domain / user-site hosting.
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react(), tailwindcss()],
})
