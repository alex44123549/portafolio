import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    // Sin mapas de código en producción: el código fuente no queda publicado.
    sourcemap: false,
  },
})
