// Standalone rollup config for proper monorepo bundling
const resolve = require('@rollup/plugin-node-resolve');
const commonjs = require('@rollup/plugin-commonjs');
const babel = require('@rollup/plugin-babel').babel;
const postcss = require('rollup-plugin-postcss');
const replace = require('@rollup/plugin-replace');
const alias = require('@rollup/plugin-alias');
const url = require('@rollup/plugin-url');
const svg = require('@svgr/rollup');
const path = require('path');
const fs = require('fs');

const rootDir = path.resolve(__dirname, '../../..');
const outputDir = path.join(rootDir, 'dist/libs/my-ui-components/my-ui-components');

// Ensure output directory exists
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

module.exports = {
  input: './src/index.ts',
  output: {
    file: path.join(outputDir, 'index.esm.js'),
    format: 'esm',
    sourcemap: true,  // Enable source maps for debugging
    // Proper interop for CommonJS modules
    interop: 'auto',
    // Preserve module structure
    preserveModules: false,
    // Clean output
    compact: true,
  },
  
  // External dependencies - only peer dependencies
  external: (id) => {
    // Keep React and Fluent UI external
    if (id === 'react' || 
        id === 'react-dom' || 
        id === 'react/jsx-runtime' ||
        id === 'react/jsx-dev-runtime' ||
        id.startsWith('react/') ||
        id.startsWith('react-dom/') ||
        id.startsWith('@fluentui/')) {
      return true;
    }
    return false;
  },
  
  plugins: [
    // 1. Replace environment variables FIRST
    replace({
      preventAssignment: true,
      values: {
        'process.env.NODE_ENV': JSON.stringify('production'),
      },
      delimiters: ['', '']
    }),
    
    // 2. Alias internal packages to their source
    alias({
      entries: [
        {
          find: /^@ubs-smartnextgen\/notifications$/,
          replacement: path.resolve(rootDir, 'libs/staat-platform/business-components/notifications/src/index.ts')
        },
        {
          find: /^@ubs-smartnextgen\/shared-config$/,
          replacement: path.resolve(rootDir, 'libs/staat-platform/libraries/shared-config/src/index.ts')
        },
        {
          find: /^@ubs-smartnextgen\/shared-container$/,
          replacement: path.resolve(rootDir, 'libs/staat-platform/libraries/shared-container/src/index.ts')
        },
        {
          find: /^@ubs-smartnextgen\/shared-ui$/,
          replacement: path.resolve(rootDir, 'libs/staat-platform/libraries/shared-ui/src/index.ts')
        }
      ]
    }),
    
    // 3. Resolve node modules
    resolve({
      extensions: ['.mjs', '.js', '.jsx', '.ts', '.tsx', '.json'],
      browser: true,
      preferBuiltins: false,
      mainFields: ['browser', 'module', 'jsnext:main', 'main'],
      moduleDirectories: [
        'node_modules',
        path.join(rootDir, 'node_modules')
      ],
      // Dedupe important packages
      dedupe: ['react', 'react-dom']
    }),
    
    // 4. Handle CommonJS before babel
    commonjs({
      include: /node_modules/,
      extensions: ['.js', '.jsx'],
      ignoreGlobal: false,
      sourceMap: true,  // Enable source maps
      // Better interop handling
      defaultIsModuleExports: 'auto',
      transformMixedEsModules: true,
      // Ignore dynamic requires that cause issues
      ignoreDynamicRequires: true,
      // Handle circular dependencies
      strictRequires: false,
    }),
    
    // 5. Process styles
    postcss({
      modules: {
        generateScopedName: '[name]__[local]___[hash:base64:5]'
      },
      use: [
        ['less', { 
          javascriptEnabled: true,
          paths: [path.resolve(rootDir, 'node_modules')]
        }]
      ],
      extensions: ['.css', '.less'],
      minimize: true,
      inject: true, // Inject styles into JS
      extract: false,
    }),
    
    // 6. Handle SVG
    svg({
      svgo: false,
      titleProp: true,
      ref: true,
    }),
    
    // 7. Handle URLs
    url({
      limit: 10000,
      publicPath: './'
    }),
    
    // 8. Transform with Babel (including TypeScript)
    babel({
      babelHelpers: 'bundled',
      extensions: ['.js', '.jsx', '.ts', '.tsx'],
      exclude: /node_modules/,
      configFile: false,
      babelrc: false,
      presets: [
        ['@babel/preset-env', {
          targets: {
            browsers: ['last 2 versions', 'not dead']
          },
          modules: false
        }],
        ['@babel/preset-react', { 
          runtime: 'automatic' 
        }],
        '@babel/preset-typescript'
      ],
      plugins: [
        '@babel/plugin-proposal-class-properties',
        '@babel/plugin-proposal-optional-chaining',
        '@babel/plugin-proposal-nullish-coalescing-operator'
      ]
    }),
  ],
  
  // Suppress certain warnings
  onwarn(warning, warn) {
    // Skip certain warnings
    if (warning.code === 'MODULE_LEVEL_DIRECTIVE') return;
    if (warning.code === 'CIRCULAR_DEPENDENCY') return;
    if (warning.code === 'THIS_IS_UNDEFINED') return;
    
    // Use default for everything else
    warn(warning);
  }
};