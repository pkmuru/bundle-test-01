import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: [
      '@fluentui/react',
      '@fluentui/react-components',
      '@fluentui/react-icons'
    ]
  }
})