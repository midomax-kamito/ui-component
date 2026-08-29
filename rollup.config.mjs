import commonjs from '@rollup/plugin-commonjs';
import resolve from '@rollup/plugin-node-resolve';
import typescript from '@rollup/plugin-typescript';
import cssnano from 'cssnano';
import dts from 'rollup-plugin-dts';
import postcss from 'rollup-plugin-postcss';
import tailwindcss from '@tailwindcss/postcss';
import { visualizer } from 'rollup-plugin-visualizer';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const packageJson = require('./package.json');

export default [
  // Main bundle with all components
  {
    input: 'src/export.ts',
    output: [
      {
        file: packageJson.main,
        format: 'cjs',
        sourcemap: false, // Disable sourcemaps for smaller bundles
        compact: true, // Minify the output
        // Ensure compatibility with older Node.js versions
        generatedCode: {
          preset: 'es2015',
          arrowFunctions: true,
          constBindings: true,
          objectShorthand: true,
        },
      },
      {
        file: packageJson.module,
        format: 'esm',
        sourcemap: false, // Disable sourcemaps for smaller bundles
        compact: true, // Minify the output
        // Ensure compatibility with older Node.js versions
        generatedCode: {
          preset: 'es2015',
          arrowFunctions: true,
          constBindings: true,
          objectShorthand: true,
        },
      },
    ],
    treeshake: {
      // Allow CSS imports to be preserved as side effects
      moduleSideEffects: (id) => /\.css$/.test(id),
      propertyReadSideEffects: false,
      tryCatchDeoptimization: false,
    },
    plugins: [
      resolve({
        extensions: ['.js', '.jsx', '.ts', '.tsx'],
        preferBuiltins: false,
      }),
      commonjs(),
      typescript({
        tsconfig: './tsconfig.json',
        exclude: ['**/*.test.tsx', '**/*.test.ts', '**/*.stories.ts'],
      }),
      postcss({
        plugins: [
          // `base` anchors v4 content-detection to the repo root; without it the
          // rollup/postcss context gives Tailwind no source dir and it emits almost nothing.
          tailwindcss({ base: process.cwd() }),
          cssnano({
            preset: ['default', {
              discardComments: { removeAll: true },
              normalizeWhitespace: true,
              colormin: true,
              reduceIdents: true,
              mergeIdents: true,
            }]
          })
        ],
        extract: true,
        minimize: true,
        sourceMap: false, // Disable source maps for smaller CSS
      }),
      visualizer({
        filename: 'dist/stats.html',
        open: false,
        gzipSize: true,
        brotliSize: true,
      }),
    ],
    external: (id) => {
      // Never externalize CSS files — PostCSS must process and bundle them
      if (/\.css$/.test(id)) return false;

      // Externalize all node_modules except for small utility libraries
      if (id.includes('node_modules')) {
        // Keep small utilities bundled
        const keepBundled = [
          'clsx',
          'class-variance-authority',
          'tailwind-merge',
          'deepmerge',
          'merge-refs',
          /*
           * `@phosphor-icons/react` PHẢI bundle, không được externalize.
           *
           * Package đó đóng gói sai: khai `"type": "module"` nhưng entry CJS lại đặt tên
           * `dist/index.cjs.js`. Node thấy đuôi `.js` dưới `type: module` là đọc như ESM
           * rồi nổ `exports is not defined`. Hệ quả: bản CJS của chúng ta `require()` một
           * package ESM-only, nên consumer nào resolve vào `dist/cjs/index.js` là build đỏ
           * — Next Pages Router dính, App Router thì không vì nó lấy nhánh ESM.
           *
           * Bundle vào thì lỗi đuôi file kia không còn được phân giải lúc chạy nữa. Chỉ
           * các icon thực dùng bị kéo theo (rollup tree-shake từ nhánh ESM), không phải
           * cả bộ. Gỡ ra được khi upstream đổi đuôi thành `.cjs`.
           */
          '@phosphor-icons'
        ];
        return !keepBundled.some(lib => id.includes(lib));
      }

      // Always externalize React and core dependencies
      const alwaysExternal = [
        'react',
        'react-dom',
        'react/jsx-runtime',
        '@babel/runtime'
      ];

      return alwaysExternal.some(ext => id.startsWith(ext));
    },
  },
  {
    input: 'dist/esm/types/export.d.ts',
    output: [{ file: packageJson.types, format: 'esm' }],
    plugins: [dts()],
    external: [/\.(css|less|scss)$/],
  },
];
