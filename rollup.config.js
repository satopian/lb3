import typescript from '@rollup/plugin-typescript';
import resolve from '@rollup/plugin-node-resolve';
import terser from '@rollup/plugin-terser';
import postcss from 'rollup-plugin-postcss';

const input = 'src/index.ts';

const banner = `/*!
 * Lightbox3 v1.4.0 - for Petit Note
 *
 * Copyright (c) Lokesh Dhakar
 * https://github.com/lokesh/lightbox3
 *
 * Customized by satopian, Copyright (c) 2026 satopian
 * https://github.com/satopian/lb3
 * https://github.com/satopian/Petit_Note
 *
 * MIT License
 */`;

export default [
  // UMD bundle (for script tags / CDN)
  {
    input,
    output: {
      file: 'dist/lightbox3.umd.js',
      format: 'umd',
      name: 'Lightbox3',
      sourcemap: true,
      banner,
    },
    plugins: [
      resolve(),
      typescript({ tsconfig: './tsconfig.json' }),
      postcss({ extract: 'lightbox3.css', minimize: true }),
    ],
  },
  // Minified UMD (CDN primary)
  {
    input,
    output: {
      file: 'dist/lightbox3.min.js',
      format: 'umd',
      name: 'Lightbox3',
      sourcemap: true,
      banner,
    },
    plugins: [
      resolve(),
      typescript({ tsconfig: './tsconfig.json' }),
      postcss({ extract: 'lightbox3.css', minimize: true }),
      terser(),
    ],
  },
];
