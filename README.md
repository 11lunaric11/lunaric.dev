# Dejan Schult — Lunaric

A bilingual cybersecurity portfolio built with Astro and TypeScript. English lives at `/` and German at `/de/`. The site ships as static files on Cloudflare Workers. The active build uses no Rust, database, external fonts or CMS.

## Run locally

Use Node 24 (see `.nvmrc`). Run `npm ci`, then `npm run dev` for the Astro development server. To exercise the static output with the same routing and headers used at deployment, run the following from the project root.

```sh
npm run check
npm run build
npx playwright install chromium --only-shell
npm test
npm run deploy:check
npm run preview
```

Open [the local Worker](http://127.0.0.1:8787). Stop and restart that command after rebuilding `dist/`. The tests start their own fresh local Worker on port 8799. They cover keyboard navigation, the language switch, alternate routes, contact links, localised 404s, common screen widths and automated accessibility checks.

## Edit content

Use a branch such as `preview/cjca-update` and edit the Markdown in `src/content/`. Use the same identifier for an entry in both languages.

- **Profile and contact** — edit `profile/en.md` and `profile/de.md` for the introduction, timeline and biography. `person.md` is the single source for the public email address, links and dated platform statistics.
- **Credentials** — copy a file in `credentials/`. Keep its issuer and name as printed. A credential in progress uses `status: studying`. When awarded, change it to `earned` and add a quoted ISO date and an HTTPS verification link. Both languages then show it under earned credentials. The counts are automatic.
- **Stories** — copy a folder in `stories/`. In `record.md`, set the category, subject, date, translated slugs, source and status. Edit the titles, summaries and body paragraphs in `en.md` and `de.md`. A package illustration is optional. Only one story per category may be featured. The first two heading-and-paragraph pairs appear side by side on wide screens.
- **Advisories** — see `stories/prest/record.md` for a grouped article with individual credits. Use the repository’s GitHub security page as the source, then add each published advisory ID, rating, publication date, fixed version and bilingual summary. The optional `dateCaption` explains what the article date refers to.
- **Private reports** — `research.privateReports` in `person.md` holds brief, anonymous descriptions of resolved critical findings. Keep program names, identifiers, private links, targets and report evidence out of these entries and Git history.
- **Navigation and page copy** — use `src/portfolio.ts` for route names and shared interface labels. The six page layouts live in `src/components/`.

Use public material only. Review profile dates, statuses, source links and publication permissions before sharing. The site opens the visitor’s mail client for a CV request. It stores no CV, phone number, private report, dashboard screenshot or form submission.

## Review and release

1. Push a trusted `preview/<name>` branch. The workflow verifies the site and publishes it to the shared [review site](https://preview.lunaric.dev/) on the separate `lunaric-review` Worker. The latest successful preview replaces the previous one. The review site is public, asks crawlers to skip it and has no production routes or database bindings. Open a pull request for review. Pull request checks run without Cloudflare credentials.
2. Follow the preview link. Review both languages on desktop and phone, including the portrait, project and research pages, verification links and CV request. Keep the existing site live through review.
3. After approval, merge to `main`. Its workflow builds and tests the merged revision before releasing to the `lunaric-dev` Worker on [lunaric.dev](https://lunaric.dev/) and [www.lunaric.dev](https://www.lunaric.dev/). Check both domains, alternate routes and 404s. The workflow never deletes the old D1 database.
4. For a bad release, use the Worker’s [version history](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/) to restore the prior working version and correct the branch before the next release.

GitHub Actions uses `CLOUDFLARE_API_TOKEN` and can use `CLOUDFLARE_ACCOUNT_ID` for explicit account selection. Keep credentials in GitHub Actions secrets. Authenticated maintainers can run `npm run preview:branch` after building to publish to the shared review site. Keep the static asset settings in `wrangler.review.toml` in sync with `wrangler.toml`. Run `node scripts/check-live.mjs` to recheck the two live domains.

The post-deployment check reports a warning in the Actions summary if GitHub receives HTTP 403. In that case the live check is incomplete. Run `node scripts/check-live.mjs` locally for production or add `--review` for the preview. Outside Actions, the check fails on any non-200 response.

The public security contact is in `public/.well-known/security.txt`. Renew its expiry before 18 June 2027 and keep the address in sync with `src/content/person.md`.

## Assets

The portrait is Lunaric’s existing profile artwork. The mark echoes its crossed lines. The PatchMon illustration is an original SVG. Inter and Tinos are bundled locally. Their licenses are in `public/font-licenses.txt`.
