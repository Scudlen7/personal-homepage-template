import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';

const out = resolve('out');
const origin = 'https://static-export.invalid';
const required = ['index.html', 'projects/index.html', 'blog/index.html', 'about/index.html', '404.html', 'robots.txt', 'sitemap.xml', 'favicon.ico', 'opengraph-image.jpg'];
const languages = [['zh-CN', ''], ['zh-TW', 'zh-tw/'], ['en', 'en/']];
let errors = 0;

function fail(message) {
  console.error(message);
  errors++;
}

for (const file of required) {
  if (!existsSync(join(out, file))) fail(`Missing export: ${file}`);
}
if (!existsSync(out)) process.exit(1);

const pages = new Map();
for (const entry of readdirSync(out, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith('.html')) continue;
  const file = join(entry.parentPath, entry.name);
  const html = readFileSync(file, 'utf8');
  const ids = new Set();
  for (const [, id] of html.matchAll(/\sid="([^"]+)"/g)) {
    if (ids.has(id)) fail(`Duplicate id "${id}" in ${file}`);
    ids.add(id);
  }
  pages.set(file, { html, ids });
}

for (const [file, { html }] of pages) {
  const route = file.slice(out.length + 1).split(sep).join('/').replace(/(^|\/)index\.html$/, '$1');
  for (const [tag] of html.matchAll(/<img\s[^>]+>/gi)) {
    if (!/\salt="[^"]*"/.test(tag)) fail(`Image has no alt attribute on /${route}`);
    const src = tag.match(/\ssrc="([^"]+)"/)?.[1];
    if (!src) continue;
    const url = new URL(src, `${origin}/${route}`);
    if (url.origin === origin && !statSync(resolve(out, `.${decodeURIComponent(url.pathname)}`), { throwIfNoEntry: false })?.isFile()) {
      fail(`Missing image "${src}" on /${route}`);
    }
  }

  for (const [, href] of html.matchAll(/\shref="([^"]+)"/g)) {
    const url = new URL(href, `${origin}/${route}`);
    if (url.origin !== origin) continue;

    const pathname = decodeURIComponent(url.pathname);
    const target = resolve(out, `.${pathname}`);
    const entry = pathname.endsWith('/') || statSync(target, { throwIfNoEntry: false })?.isDirectory()
      ? join(target, 'index.html')
      : target;
    if (!statSync(entry, { throwIfNoEntry: false })?.isFile()) {
      fail(`Broken link "${href}" on /${route}`);
    } else if (url.hash && pages.has(entry) && !pages.get(entry).ids.has(decodeURIComponent(url.hash.slice(1)))) {
      fail(`Missing anchor "${href}" on /${route}`);
    }
  }
}

for (const file of pages.keys()) {
  const relative = file.slice(out.length + 1).split(sep).join('/');
  if (!/^(?:(?:projects|blog)(?:\/[^/]+)?\/|about\/)?index\.html$/.test(relative)) continue;
  const route = relative.slice(0, -'index.html'.length);

  for (const [language, prefix] of languages) {
    const entry = pages.get(join(out, prefix, relative));
    if (!entry) {
      fail(`Missing ${language} export for /${route}`);
      continue;
    }
    const htmlLanguage = entry.html.match(/<html\b[^>]*\slang="([^"]+)"/i)?.[1];
    if (htmlLanguage !== language) fail(`Expected lang="${language}" on /${prefix}${route}`);
    if (!/<meta property="og:image" content="https?:\/\/[^"/]+\/opengraph-image\.jpg"/i.test(entry.html)) {
      fail(`Missing share image on /${prefix}${route}`);
    }

    const alternateLinks = new Map(
      [...entry.html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/gi)]
        .map(([, lang, href]) => [lang, new URL(href, origin).pathname]),
    );
    for (const [alternate, alternatePrefix] of [...languages, ['x-default', '']]) {
      if (alternateLinks.get(alternate) !== `/${alternatePrefix}${route}`) {
        fail(`Missing or invalid hreflang="${alternate}" on /${prefix}${route}`);
      }
    }
  }
}

if (process.argv.includes('--release')) {
  const home = pages.get(join(out, 'index.html'))?.html ?? '';
  if (/<meta name="robots" content="[^"]*noindex/i.test(home) || /https?:\/\/example\.com\/|mailto:[^"]+@example\.com/i.test(home)) {
    fail('Replace the demo URL and email in src/data/site.ts, then rebuild before publishing.');
  }
}

if (errors > 0) process.exitCode = 1;
else console.log(`Checked ${pages.size} exported HTML files, local links, anchors, and language variants.`);
