import { strict as assert } from 'node:assert';
import { setTimeout as wait } from 'node:timers/promises';
import { load } from 'cheerio';

async function check(url, expectedLanguage) {
  for (let attempt = 1; attempt <= 6; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
      assert.equal(response.status, 200, url);
      assert.doesNotMatch(response.headers.get('x-robots-tag') ?? '', /noindex/i);
      const $ = load(await response.text());
      assert.equal($('html').attr('lang'), expectedLanguage);
      assert.ok($('a[href="mailto:contact@lunaric.dev"]').length);
      assert.equal($('link[rel="canonical"]').attr('href'), url.replace('www.', ''));
      console.log('Verified', url);
      return;
    } catch (error) {
      if (attempt === 6) throw new Error('Failed to verify ' + url, { cause: error });
      await wait(5000);
    }
  }
}

await Promise.all(['lunaric.dev', 'www.lunaric.dev'].flatMap(host =>
  ['/', '/contact/', '/projects/patchmon/', '/de/', '/de/kontakt/', '/de/projekte/patchmon/'].map(path =>
    check('https://' + host + path, path.startsWith('/de/') ? 'de' : 'en'))));
