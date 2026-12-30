import { strict as assert } from 'node:assert';
import { appendFile } from 'node:fs/promises';
import { setTimeout as wait } from 'node:timers/promises';
import { load } from 'cheerio';

const review = process.argv.includes('--review');
const hosts = review ? ['preview.lunaric.dev'] : ['lunaric.dev', 'www.lunaric.dev'];
const paths = ['/', '/contact/', '/projects/patchmon/', '/de/', '/de/kontakt/', '/de/projekte/patchmon/'];

async function check(host, path) {
  const url = 'https://' + host + path;
  for (let attempt = 1; attempt <= 6; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
      if (response.status === 403 && process.env.GITHUB_ACTIONS === 'true') {
        const warning = 'GitHub received HTTP 403 at ' + url + '. Live verification is incomplete. Check this host outside Actions.';
        console.warn('::warning::' + warning);
        if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, warning + '\n\n');
        return false;
      }
      assert.equal(response.status, 200, url);
      assert.equal(/noindex/i.test(response.headers.get('x-robots-tag') ?? ''), review);
      const $ = load(await response.text());
      assert.equal($('html').attr('lang'), path.startsWith('/de/') ? 'de' : 'en');
      assert.ok($('a[href="mailto:contact@lunaric.dev"]').length);
      assert.equal($('link[rel="canonical"]').attr('href'), 'https://lunaric.dev' + path);
      console.log('Verified', url);
      return true;
    } catch (error) {
      if (attempt === 6) throw new Error('Failed to verify ' + url, { cause: error });
      await wait(5000);
    }
  }
}

await Promise.all(hosts.map(async host => {
  for (const path of paths) {
    if (!await check(host, path)) break;
  }
}));
