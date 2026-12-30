import { readdir, readFile, rename, rmdir, writeFile } from 'node:fs/promises';
import { strict as assert } from 'node:assert';
import { relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load } from 'cheerio';

const dir = new URL('../dist/', import.meta.url);
const origin = 'https://lunaric.dev';
const file = path => new URL(path, dir);

// Workers serves the closest ancestor's 404.html. Astro special-cases only the root 404.
if ((await readdir(file('de/'))).includes('404')) {
  await rename(file('de/404/index.html'), file('de/404.html'));
  await rmdir(file('de/404'));
}

const files = await readdir(dir, { recursive: true, withFileTypes: true });
const publicPaths = files.filter(f => f.isFile()).map(f =>
  '/' + relative(fileURLToPath(dir), f.parentPath + '/' + f.name).replaceAll('\\', '/'));
const pages = new Map();

for (const path of publicPaths) {
  assert(!/\.(?:pdf|env|md|map|sql|rs|toml|pem)$/i.test(path), 'Unexpected public file: ' + path);
  if (!path.endsWith('.html')) continue;
  const html = await readFile(file(path.slice(1)), 'utf8');
  const $ = load(html);
  const url = path.replace(/index\.html$/, '');
  const lang = url.startsWith('/de/') ? 'de' : 'en';
  assert.equal($('html').attr('lang'), lang, path);
  assert.equal($('h1').length, 1, 'Expected one h1 at ' + path);
  assert.ok($('title').text().trim() && $('meta[name=description]').attr('content'), path);
  assert.equal($('a[href^="tel:"]').length, 0, 'Phone number on ' + path);
  for (const el of $('a[href], link[href], [src]').toArray()) {
    const target = new URL($(el).attr('href') ?? $(el).attr('src'), origin + url);
    assert(['https:', 'mailto:'].includes(target.protocol), 'Unsupported link on ' + path);
    if (target.origin !== origin) continue;
    const dest = target.pathname.replace(/\/$/, '/index.html');
    assert(publicPaths.includes(dest), path + ' links to missing ' + dest);
    if (target.hash && target.pathname === url) assert($(target.hash).length, 'Broken fragment ' + target.hash);
  }
  if (path.endsWith('/404.html')) continue;
  assert.equal($('link[rel=canonical]').attr('href'), origin + url);
  const other = lang === 'en' ? 'de' : 'en';
  const alternate = $('nav.languages a[hreflang=' + other + ']').attr('href');
  assert(alternate && alternate !== url, 'Missing language link at ' + url);
  assert.equal($('link[hreflang=' + other + ']').attr('href'), origin + alternate);
  pages.set(url, { lang, alternate });
}
for (const [url, { alternate, lang }] of pages) {
  assert.equal(pages.get(alternate)?.alternate, url, 'Language link mismatch at ' + url);
  assert.notEqual(pages.get(alternate)?.lang, lang, url);
}
assert(pages.has('/') && pages.has('/de/'), 'Both homepages are required');
const entries = [...pages.keys()].sort().map(path => '  <url><loc>' + origin + path + '</loc></url>');
await writeFile(file('sitemap.xml'), ['<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...entries, '</urlset>', ''].join('\n'));
console.log('Verified ' + pages.size + ' pages, both 404s, internal links and alternate language routes.');
