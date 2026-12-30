import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const sections = ['/', '/about/', '/research/', '/projects/', '/certifications/', '/contact/',
  '/projects/patchmon/', '/research/group-permissions/', '/research/prest/',
  '/research/verda-python-sdk/', '/research/nettle-rs/'];

test('research separates public sources from anonymous report summaries', async ({ page }) => {
  const ids = ['GHSA-h25q-9rmj-646h', 'GHSA-r27p-x99g-f6w8', 'GHSA-5j54-fcf8-r3ph', 'GHSA-c469-hr2j-9pf8'];
  for (const root of ['/research/', '/de/sicherheitsforschung/']) {
    await page.goto(root);
    const summaries = page.locator('.confidential');
    await expect(summaries.locator('li')).toHaveCount(2);
    await expect(summaries.locator('a, img, [data-report]')).toHaveCount(0);
    const score = root.startsWith('/de/') ? 'Kritisch (9,9) · Behoben' : 'Critical (9.9) · Resolved';
    await expect(summaries.locator('small')).toHaveText([score, score]);
    for (const slug of ['prest', 'verda-python-sdk', 'nettle-rs']) {
      await expect(page.locator('a.story-row[href="' + root + slug + '/"]')).toHaveCount(1);
    }
    await page.locator('a.story-row[href$="/prest/"]').click();
    await expect(page.locator('.advisory-id')).toHaveText(ids);
    const links = await page.locator('.advisory-link').evaluateAll(nodes => nodes.map(a => a.getAttribute('href')));
    expect(links).toEqual(ids.map(id => 'https://github.com/prest/prest/security/advisories/' + id));
    await page.goto(root + 'verda-python-sdk/');
    await expect(page.locator('.facts')).toContainText(root.startsWith('/de/') ? 'Mittel (4,2)' : 'Medium (4.2)');
    await expect(page.locator('article .action')).toHaveAttribute('href', 'https://github.com/verda-cloud/sdk-python/pull/96');
    await expect(page.locator('article a[href$="/releases/tag/v1.24.1"]')).toHaveCount(1);
    await page.goto(root + 'nettle-rs/');
    await expect(page.locator('.facts')).toContainText(root.startsWith('/de/') ? 'Niedrig (3,7)' : 'Low (3.7)');
    await expect(page.locator('article .action')).toHaveAttribute('href',
      'https://gitlab.com/sequoia-pgp/nettle-rs/-/commit/6e899e2967760ff27c980d010d7fd21015bf490f');
  }
});

test('a recruiter can follow both examples and switch language in place', async ({ page }) => {
  await page.goto('/');
  const work = page.locator('.features a');
  await work.first().click();
  await expect(page).toHaveURL(/research\/group-permissions\/$/);
  await expect(page.locator('.facts')).toContainText('1,500');
  await page.getByRole('link', { name: 'Deutsch' }).click();
  await expect(page).toHaveURL(/de\/sicherheitsforschung\/gruppenrechte\/$/);
  await expect(page.locator('.facts')).toContainText('1.500');
  await page.locator('.brand').click();
  await work.last().click();
  await expect(page).toHaveURL(/de\/projekte\/patchmon\/$/);
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/projects\/patchmon\/$/);
  await expect(page.locator('article .action')).toHaveAttribute('href', 'https://github.com/PatchMon/PatchMon/pull/1273');
});

test('each page has a working language pair and accessible markup', async ({ page }) => {
  test.setTimeout(80000);
  const errors: string[] = [];
  page.on('pageerror', err => errors.push(err.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  for (const path of sections) {
    await page.goto(path);
    for (const lang of ['en', 'de']) {
      if (lang === 'de') await page.getByRole('link', { name: 'Deutsch' }).click();
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('nav.languages a[lang="en"]')).toHaveAttribute('href', path);
      const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      expect.soft(audit.violations.map(v => [v.id, v.nodes.map(n => n.target)]), page.url()).toEqual([]);
    }
  }
  expect(errors).toEqual([]);
});

test('mobile menu supports keyboard use and Escape', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 782 });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  const button = page.locator('summary');
  const nav = page.locator('details nav');
  await button.focus();
  await page.keyboard.press('Enter');
  await expect(nav).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(nav.locator('a').first()).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(button).toBeFocused();
  await expect(nav).toBeHidden();
  await button.click();
  await nav.getByText('Certifications').click();
  await expect(page.locator('h1')).toHaveText('Certifications');
  await expect(page.locator('a.credential').first()).toBeVisible();
  await expect(page.locator('li.credential').first()).toBeVisible();
});

test('contact offers email, LinkedIn and a localized CV request', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-write', 'clipboard-read']);
  for (const path of ['/contact/', '/de/kontakt/']) {
    await page.goto(path);
    const email = await page.locator('.address a').innerText();
    expect(email).toBe('contact@lunaric.dev');
    await expect(page.locator('.address a')).toHaveAttribute('href', 'mailto:' + email);
    await page.locator('[data-copy]').click();
    await expect(page.locator('#copy-result')).toHaveText(/Copied|Kopiert/);
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(email);
    const request = await page.locator('main a[href^="mailto:"][href*="subject"]').getAttribute('href');
    expect(new URL(request!).searchParams.get('subject')).toContain(path === '/contact/' ? 'CV request' : 'Lebenslauf anfragen');
    await expect(page.locator('main a[href*="linkedin.com"]')).toBeVisible();
  }
});

test('security contact resolves to the current address', async ({ request }) => {
  const res = await request.get('/security.txt');
  expect(res.status()).toBe(200);
  expect(new URL(res.url()).pathname).toBe('/.well-known/security.txt');
  expect(await res.text()).toContain('Contact: mailto:contact@lunaric.dev');
});

test('unknown paths respond with a localized 404 and a way home', async ({ page }) => {
  for (const root of ['/', '/de/']) {
    const response = await page.goto(root + 'nowhere/missing');
    expect(response?.status()).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('lang', root === '/' ? 'en' : 'de');
    await expect(page.locator('.brand')).toHaveAttribute('href', root);
  }
});

test('responsive pages fit at phone, tablet and desktop widths', async ({ page }) => {
  test.setTimeout(80000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const path of sections) {
    await page.goto(path);
    for (const lang of ['en', 'de']) {
      if (lang === 'de') await page.getByRole('link', { name: 'Deutsch' }).click();
      await page.evaluate(() => document.fonts.ready);
      for (const width of [320, 390, 600, 768, 960, 1120, 1440]) {
        await page.setViewportSize({ width, height: 782 });
        const clipped = await page.evaluate(() =>
          [...document.querySelectorAll('h1, h2, p, a, button, summary, time')].filter(el => {
            const rect = el.getBoundingClientRect();
            return rect.width && (rect.left < -1 || rect.right > innerWidth + 1 || el.scrollWidth > el.clientWidth + 2 && el.clientWidth > 0);
          }).map(el => el.textContent?.trim().slice(0, 50)));
        expect.soft(clipped, page.url() + ' at ' + width).toEqual([]);
        expect.soft(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      }
    }
  }
});
