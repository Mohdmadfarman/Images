import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base:'/Images/',

  plugins: [react()],
   optimizeDeps: {
    include: ['isomorphic-fetch']   // ✅ force pre-bundling so require() is removed
  }
})
