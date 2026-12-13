import { writeFileSync } from 'node:fs';
import { staticTokensCss } from '../src/lib/tokens/staticCss';

writeFileSync(new URL('../src/lib/styles/tokens.css', import.meta.url), staticTokensCss());
console.log('Wrote src/lib/styles/tokens.css');
