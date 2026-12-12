import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// WAŻNE: Wartość `base` musi odpowiadać nazwie Twojego repozytorium na GitHubie
// np. dla repozytorium https://github.com/patrykk7/supernatural-react -> base: '/supernatural-react/'
export default defineConfig({
  plugins: [react()],
  base: '/supernatural-react/',
})
