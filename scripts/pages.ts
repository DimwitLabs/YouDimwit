import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { components, examplePages, extras, fixedPages, foundations } from '../src/site/registry';

// Gives every page its own index.html, so a static server answers /buttons directly and still returns 404 for a path that is no page.
const site = 'https://you.dimwit.me';
const dist = new URL('../dist/', import.meta.url);
const home = readFileSync(new URL('index.html', dist), 'utf8');
const homeTitle = 'YouDimwit | Material 3 Expressive in React';
const homeDescription = "Material 3 Expressive for the web, built in React from the spec and Compose Material 3's own tokens.";

const pages: [route: string, title: string, description: string][] = [
  ...fixedPages,
  ...foundations.map((f): [string, string, string] => [f.id, f.name, `${f.name} in Material 3 Expressive, as YouDimwit builds it for React.`]),
  ...components.filter((c) => c.status === 'built').map((c): [string, string, string] => [c.id, c.name, `${c.name}: a Material 3 Expressive component for React, with live variants and code.`]),
  ...extras.map((x): [string, string, string] => [x.id, x.name, `${x.name}: ${x.note}.`]),
  ...examplePages.map((x): [string, string, string] => [x.id, x.name, x.summary]),
];

const attr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
for (const text of [attr(homeTitle), attr(homeDescription), `${site}/"`]) if (!home.includes(text)) throw new Error(`index.html no longer contains: ${text}`);

for (const [route, title, description] of pages) {
  const html = home
    .replaceAll(attr(homeTitle), attr(`${title} | YouDimwit`))
    .replaceAll(attr(homeDescription), attr(description))
    .replaceAll(`${site}/"`, `${site}/${route}"`);
  mkdirSync(new URL(`${route}/`, dist), { recursive: true });
  writeFileSync(new URL(`${route}/index.html`, dist), html);
}

const urls = ['', ...pages.map(([route]) => route)].map((route) => `  <url>\n    <loc>${site}/${route}</loc>\n  </url>`);
writeFileSync(new URL('sitemap.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
console.log(`Wrote ${pages.length} pages and sitemap.xml`);
