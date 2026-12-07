import { readFileSync, readdirSync } from 'node:fs';
import { brotliCompressSync, gzipSync } from 'node:zlib';

const html = readFileSync('out/index.html');
const markup = html.toString('utf8');
const paths = new Set([
  ...[...markup.matchAll(/<script[^>]+src="([^"]+)"/g)].map((match) => match[1]),
  ...[...markup.matchAll(/<link[^>]+href="([^"]+\.css)"/g)].map((match) => match[1]),
]);
const assets = [...paths].map((file) => readFileSync('out' + file));
const fonts = readdirSync('out/_next/static/media')
  .filter((file) => file.endsWith('.woff2'))
  .map((file) => readFileSync('out/_next/static/media/' + file));

const totals = { raw: 0, gzip: 0, brotli: 0 };
for (const file of [html, ...assets]) {
  totals.raw += file.length;
  totals.gzip += gzipSync(file).length;
  totals.brotli += brotliCompressSync(file).length;
}

const fontBytes = fonts.reduce((total, file) => total + file.length, 0);
console.table({ 'HTML + initial CSS and JS': totals, 'All exported WOFF2 files': { raw: fontBytes }, 'Combined': {
  raw: totals.raw + fontBytes,
  gzip: totals.gzip + fontBytes,
  brotli: totals.brotli + fontBytes,
} });
console.log(`100 kB target: ${totals.gzip + fontBytes < 100_000 ? 'within budget' : 'over budget'} (gzip + WOFF2)`);
