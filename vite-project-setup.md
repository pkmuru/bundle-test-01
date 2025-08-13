# Setup Instructions for Testing @my-app-store/ui-components

## 1. Link the Library

In your vite-project directory, run:

```bash
# Navigate to your vite-project
cd /c/Users/pkmur/dev/ubs/nx-package-1/vite-project

# Link the library (since you already ran npm link in the dist folder)
npm link @my-app-store/ui-components
```

## 2. Install Peer Dependencies

```bash
npm install @fluentui/react@8 @fluentui/react-components@9 @fluentui/react-icons
```

## 3. Update Your App.tsx

Copy the content from `test-app-example.tsx` to your `vite-project/src/App.tsx`

## 4. Update Your vite.config.ts (if needed)

If you encounter any module resolution issues, add this to your vite.config.ts:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@my-app-store/ui-components': '@my-app-store/ui-components'
    }
  },
  optimizeDeps: {
    include: [
      '@my-app-store/ui-components',
      '@fluentui/react',
      '@fluentui/react-components'
    ]
  }
})
```

## 5. Run Your Test App

```bash
npm run dev
```

## Troubleshooting

### If you get module not found errors:

1. Verify the link is created:
   ```bash
   npm ls -g --depth=0 --link=true
   ```

2. Check if the package is linked in your project:
   ```bash
   npm ls @my-app-store/ui-components
   ```

3. If styles are not loading, ensure your bundler supports CSS modules and LESS files.

### To unlink when done testing:

```bash
# In vite-project
npm unlink @my-app-store/ui-components

# In the dist folder
npm unlink
```

## Publishing to NPM (when ready)

Instead of using npm link, you can publish to npm:

```bash
# In the dist folder
cd C:\Users\pkmur\dev\ubs\nx-package-1\my-app-store-2\dist\libs\my-ui-components\my-ui-components

# Login to npm (first time only)
npm login

# Publish
npm publish --access public
```

Then in any project:
```bash
npm install @my-app-store/ui-components
```