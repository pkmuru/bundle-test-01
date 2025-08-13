# Setup Instructions for vite-project

## Step 1: Install the library from local path

Run this in your vite-project directory (C:\Users\pkmur\dev\ubs\nx-package-1\vite-project):

```bash
npm install file:../my-app-store-2/dist/libs/my-ui-components/my-ui-components
```

## Step 2: Install peer dependencies

```bash
npm install @fluentui/react@8 @fluentui/react-components@9 @fluentui/react-icons
```

## Step 3: Copy the files

1. Copy `vite-project-files/App.tsx` to your `vite-project/src/App.tsx`
2. Copy `vite-project-files/vite.config.ts` to your `vite-project/vite.config.ts`

## Step 4: Run the development server

```bash
npm run dev
```

## What this demonstrates:

1. **Local NPM Package Testing**: Using `file:` protocol to install a local package
2. **Bundler Output**: Your library bundled with Rollup is being consumed by a Vite app
3. **Component Library**: All your custom components and Fluent UI wrappers work in an external app
4. **Peer Dependencies**: Proper handling of React and Fluent UI as peer dependencies

## Verify Installation

Check your vite-project's package.json, it should now have:

```json
{
  "dependencies": {
    "@my-app-store/ui-components": "file:../my-app-store-2/dist/libs/my-ui-components/my-ui-components",
    "@fluentui/react": "^8.x.x",
    "@fluentui/react-components": "^9.x.x",
    "@fluentui/react-icons": "^2.x.x"
  }
}
```

## Publishing to NPM (Next Step)

Once you've tested everything works, you can publish to npm:

```bash
# From the dist folder
cd C:\Users\pkmur\dev\ubs\nx-package-1\my-app-store-2\dist\libs\my-ui-components\my-ui-components
npm publish --access public
```

Then in any project:
```bash
npm install @my-app-store/ui-components
```