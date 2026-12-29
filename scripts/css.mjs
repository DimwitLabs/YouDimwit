// One stylesheet per component, for an app that wants only what it uses: css/base.css, then css/<component>.css, which brings in the components it is built from.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';

const src = 'src/lib/components';
const out = 'dist-lib/css';
mkdirSync(join(out, 'parts'), { recursive: true });

const small = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s+/gm, '');
const resolveFile = (from, path) => ['', '.tsx', '.ts'].map((ext) => resolve(dirname(from), path + ext)).find((f) => /\.\w+$/.test(f) && existsSync(f));

/** Every stylesheet a file needs, those of the components it uses first. */
function sheets(file, seen = new Set(), found = []) {
  if (seen.has(file)) return found;
  seen.add(file);
  const paths = [...readFileSync(file, 'utf8').matchAll(/^(?:import|export)\s[^;]*?'(\.[^']+)';/gm)].filter(([line]) => !/^import type/.test(line)).map(([, path]) => path);
  for (const path of paths.filter((p) => !p.endsWith('.css'))) {
    const next = resolveFile(file, path);
    // The theme's own styles are base.css.
    if (next && !next.includes('/theme/')) sheets(next, seen, found);
  }
  for (const path of paths.filter((p) => p.endsWith('.css'))) found.push(resolve(dirname(file), path));
  return found;
}

writeFileSync(join(out, 'base.css'), ['tokens', 'base', 'prose'].map((f) => small(readFileSync(`src/lib/styles/${f}.css`, 'utf8'))).join(''));
for (const dir of readdirSync(src)) {
  const files = readdirSync(join(src, dir)).filter((f) => f.endsWith('.tsx') && !f.includes('.test.'));
  const needed = new Set(files.flatMap((f) => sheets(resolve(src, dir, f))));
  if (!needed.size) continue;
  const parts = [...needed].map((file) => {
    const name = relative(src, file).replaceAll('/', '-');
    writeFileSync(join(out, 'parts', name), small(readFileSync(file, 'utf8')));
    return `@import './parts/${name}';\n`;
  });
  writeFileSync(join(out, `${dir}.css`), parts.join(''));
}
