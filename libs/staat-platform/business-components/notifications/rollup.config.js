const { withNx } = require('@nx/rollup/with-nx');
const url = require('@rollup/plugin-url');
const svg = require('@svgr/rollup');
const resolve = require('@rollup/plugin-node-resolve');
const alias = require('@rollup/plugin-alias');
const path = require('path');

const rootDir = path.resolve(__dirname, '../../../..');

module.exports = withNx(
  {
    main: './src/index.ts',
    outputPath:
      '../../../../dist/libs/staat-platform/business-components/notifications',
    tsConfig: './tsconfig.lib.json',
    compiler: 'babel',
    external: (id) => {
      // Only keep React as external, bundle internal dependencies
      if (
        id === 'react' ||
        id === 'react-dom' ||
        id === 'react/jsx-runtime' ||
        id === 'react/jsx-dev-runtime' ||
        id.startsWith('react/') ||
        id.startsWith('react-dom/')
      ) {
        return true;
      }
      return false;
    },
    format: ['esm'],
    assets: [{ input: '.', output: '.', glob: 'README.md' }],
  },
  {
    // Provide additional rollup configuration here
    plugins: [
      alias({
        entries: [
          {
            find: '@ubs-smartnextgen/shared-config',
            replacement: path.resolve(rootDir, 'dist/libs/staat-platform/libraries/shared-config/index.esm.js')
          },
          {
            find: '@ubs-smartnextgen/shared-container',
            replacement: path.resolve(rootDir, 'dist/libs/staat-platform/libraries/shared-container/index.esm.js')
          },
          {
            find: '@ubs-smartnextgen/shared-ui',
            replacement: path.resolve(rootDir, 'dist/libs/staat-platform/libraries/shared-ui/index.esm.js')
          }
        ]
      }),
      resolve({
        preferBuiltins: false,
        extensions: ['.js', '.jsx', '.ts', '.tsx']
      }),
      svg({
        svgo: false,
        titleProp: true,
        ref: true,
      }),
      url({
        limit: 10000, // 10kB
      }),
    ],
  }
);