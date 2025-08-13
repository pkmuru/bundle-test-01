// Copy this to your vite-project/vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@my-app-store/ui-components': path.resolve(
        'C:/Users/pkmur/dev/ubs/nx-package-1/my-app-store-2/dist/libs/my-ui-components/my-ui-components/index.esm.js'
      )
    }
  },
  optimizeDeps: {
    include: [
      '@fluentui/react',
      '@fluentui/react-components',
      '@fluentui/react-icons'
    ],
    exclude: ['@my-app-store/ui-components']
  },
  server: {
    fs: {
      // Allow serving files from the dist directory
      allow: [
        'C:/Users/pkmur/dev/ubs/nx-package-1/my-app-store-2/dist',
        'C:/Users/pkmur/dev/ubs/nx-package-1/vite-project'
      ]
    }
  }
})