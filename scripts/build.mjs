import { cp, mkdir } from 'node:fs/promises';

await cp('site', 'dist', { recursive: true });
await mkdir('dist/vendor', { recursive: true });
await Promise.all([
  cp('node_modules/sql.js/dist/sql-wasm.js', 'dist/vendor/sql-wasm.js'),
  cp('node_modules/sql.js/dist/sql-wasm.wasm', 'dist/vendor/sql-wasm.wasm'),
  cp('node_modules/sql.js/LICENSE', 'dist/vendor/sql.js-LICENSE.txt'),
]);
