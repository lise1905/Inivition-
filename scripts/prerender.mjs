// Puts the finished page and its styles into index.html, so guests see it before any script runs.
import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const dist = new URL('../dist/', import.meta.url);
const server = new URL('../.prerender/', import.meta.url);

const { render } = await import(new URL('entry-server.js', server).href);
let html = await readFile(new URL('index.html', dist), 'utf8');

const link = html.match(/<link rel="stylesheet"[^>]*href="\.\/(assets\/[^"]+\.css)"[^>]*>/);
if (!link) throw new Error('No stylesheet found in dist/index.html');
const css = (await readFile(new URL(link[1], dist), 'utf8')).replace(/url\((["']?)(?:\.\/)?(?!data:|#|\.)/g, 'url($1./assets/');

// The first screen needs these two fonts; the browser would otherwise find them late.
const files = await readdir(new URL('assets/', dist));
const fonts = files.filter((name) => /^(allura|alegreya-sans-latin-700).*\.woff2$/.test(name));
const preloads = fonts.map((name) => `<link rel="preload" href="./assets/${name}" as="font" type="font/woff2" crossorigin>`);

// Function replacements, because "$" has a special meaning in replacement text.
html = html
  .replace(link[0], () => `${preloads.join('\n    ')}\n    <style>${css}</style>`)
  .replace('<!--app-->', () => render());

await writeFile(new URL('index.html', dist), html);
await rm(new URL(link[1], dist));
await rm(server, { recursive: true });
console.log(`Prerendered ${fileURLToPath(new URL('index.html', dist))} (${Math.round(html.length / 1024)} KB)`);
