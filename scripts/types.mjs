// tsc writes type files the way the source reads: no file extensions, and with the CSS imports.
// Node-style resolution needs the extensions, and the CSS files are not in the package.
import { cpSync, existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const root = 'dist-lib/types';
for (const name of readdirSync(root, { recursive: true })) {
  if (!name.endsWith('.d.ts')) continue;
  const file = join(root, name);
  const text = readFileSync(file, 'utf8')
    .replace(/^import '[^']+\.css';\n/gm, '')
    .replace(/(from |import\()'(\.[^']*)'/g, (_, lead, path) => {
      const isFile = existsSync(resolve(dirname(file), path + '.d.ts'));
      return `${lead}'${path}${isFile ? '.js' : '/index.js'}'`;
    });
  writeFileSync(file, text);
}

// A second copy marked CommonJS: TypeScript treats types under "type": "module" as ESM only, and refuses them for a require().
cpSync(root, 'dist-lib/cjs/types', { recursive: true });
writeFileSync('dist-lib/cjs/package.json', '{ "type": "commonjs" }\n');
