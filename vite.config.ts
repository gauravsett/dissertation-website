import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Relative base so the static build works under the GitHub Pages project
  // subpath (https://<user>.github.io/dissertation-website/).
  base: './',
  plugins: [react()],
})
