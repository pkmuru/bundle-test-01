# Fix for Vite Project Import Issues

## Option 1: Fix npm link (Recommended)

In your vite-project directory:

```bash
# First, make sure you're in the vite-project directory
cd C:\Users\pkmur\dev\ubs\nx-package-1\vite-project

# Remove any existing link
npm unlink @my-app-store/ui-components

# Link again
npm link @my-app-store/ui-components

# Verify the link
npm ls @my-app-store/ui-components
```

Then copy the content from `vite-config-for-test.ts` to your `vite-project/vite.config.ts`

## Option 2: Use Direct File Import (Quick Test)

If npm link continues to fail, copy the content from `App-with-direct-import.tsx` to your `vite-project/src/App.tsx`

This uses direct relative imports from the dist folder.

## Option 3: Copy the Built Files (Alternative)

```bash
# In vite-project, create a lib folder
mkdir -p C:\Users\pkmur\dev\ubs\nx-package-1\vite-project\src\lib

# Copy the built files
cp -r C:\Users\pkmur\dev\ubs\nx-package-1\my-app-store-2\dist\libs\my-ui-components\my-ui-components\* C:\Users\pkmur\dev\ubs\nx-package-1\vite-project\src\lib\
```

Then in your App.tsx:
```tsx
import { ComponentShowcase } from './lib/index.esm.js';
import './lib/index.esm.css';
```

## Option 4: Install from File Path (Most Reliable)

```bash
# In vite-project
npm install file:../my-app-store-2/dist/libs/my-ui-components/my-ui-components
```

This will add the package as a dependency pointing to the local file path.

## Troubleshooting

If you still get errors:

1. Clear Vite cache:
   ```bash
   rm -rf node_modules/.vite
   npm run dev
   ```

2. Check if the package.json in vite-project has the dependency:
   ```json
   {
     "dependencies": {
       "@my-app-store/ui-components": "file:../my-app-store-2/dist/libs/my-ui-components/my-ui-components"
     }
   }
   ```

3. Make sure all peer dependencies are installed:
   ```bash
   npm install react react-dom @fluentui/react@8 @fluentui/react-components@9 @fluentui/react-icons
   ```