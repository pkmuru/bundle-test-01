# Fix for React Version Conflict

## The Issue
The error "A React Element from an older version of React was rendered" occurs when multiple React versions are loaded.

## Solution Applied
1. Updated Rollup config to properly externalize React and React DOM
2. Added regex patterns to catch all React imports
3. Ensured jsx-runtime is externalized

## Steps to Apply the Fix

### 1. In vite-project, remove old installation:
```bash
cd C:\Users\pkmur\dev\ubs\nx-package-1\vite-project
npm uninstall @my-app-store/ui-components
npm cache clean --force
```

### 2. Reinstall with updated build:
```bash
npm install file:../my-app-store-2/dist/libs/my-ui-components/my-ui-components
```

### 3. Clear Vite cache:
```bash
rm -rf node_modules/.vite
```

### 4. Verify single React version:
```bash
npm ls react
```
Should show only one version of React (18.3.1)

### 5. Test with SimpleApp.tsx first:
Copy `vite-project-files/SimpleApp.tsx` to test basic functionality before using full ComponentShowcase.

### 6. Run the app:
```bash
npm run dev
```

## Alternative: Use Vite aliases

If issues persist, add this to vite.config.ts:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    dedupe: ['react', 'react-dom'],
    alias: {
      'react': path.resolve('./node_modules/react'),
      'react-dom': path.resolve('./node_modules/react-dom'),
    }
  },
  optimizeDeps: {
    include: [
      '@fluentui/react',
      '@fluentui/react-components'
    ],
    exclude: ['@my-app-store/ui-components']
  }
})
```

## Verify the Fix

The bundled library (index.esm.js) should:
- Import from 'react/jsx-runtime' (not bundle React)
- Not contain React.createElement definitions
- Be around 47KB (not hundreds of KB if React was bundled)