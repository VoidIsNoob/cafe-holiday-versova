# Cafe Holiday Versova, website

Design contract: `DESIGN.md` (root). Read it before any visual or copy change.

Static site in `public/`, served by Cloudflare Pages, with one Pages Function
for reservation requests and D1 for storage. No framework, no build step, no
CLI for the site itself.

## Layout

- `public/index.html` — hero ledger, menu highlights, age-gated bar, visit,
  reservation form, FAQ.
- `public/menu.html` — full verified menu; bar list stays behind the 25+ gate.
- `public/privacy.html`, `cookies.html`, `terms.html` — plain-language legal
  pages, each with a visible last-updated date.
- `public/css/styles.css` — tokens, dual theme, comfort profile, print rules.
- `public/js/theme-init.js` — applies stored theme and comfort settings before
  first paint.
- `public/js/main.js` — drawers, search, consent, terms gate, copy actions,
  age gate, hours status, reservation flow.
- `public/fonts/` — self-hosted Newsreader and Hanken Grotesk woff2 files.
  Never add a font CDN or any external asset.
- `functions/api/reservations.js` — POST-only reservation intake.
- `functions/api/privacy/` — consent ledger, self-serve export and erasure.
- `functions/scheduled.js` — daily cron: 90-day booking purge, log retention.
- `schema.sql` and `migrations/` — D1 schema.
- `wrangler.toml` — Pages output and D1 binding.

## Truth rules

Publish only verified details. The source of truth:

- Name: Cafe Holiday Versova
- Address: Shop 6-7 / 7-11, Meera Apartments, Juhu Versova Link Rd (J.P. Road),
  opp. Versova Social, Gharkul Society, Seven Bungalows, Andheri West, Mumbai,
  Maharashtra 400061
- Coordinates: 19.1312, 72.8156
- Phone / WhatsApp: +91 91520 15212; secondary +91 91520 15213
- Instagram: @cafeholiday_mumbai
- Hours: Monday to Sunday, 12:00 PM to 12:00 AM
- Menu policy: taxes as applicable, 10% service charge, 30 ml standard spirit
  measure
- Menu items and prices as listed in `public/menu.html` and the `MENU` array in
  `public/js/main.js`. If a price changes, change both.

Never invent reviews, ratings, awards, FSSAI or GST numbers, a grievance
officer, an email address, parking, delivery, or founding details. If a fact is
unknown, say "confirm on call" or omit it.

## Conventions

- Zero emoji anywhere. Icons are inline SVG with explicit width and height and
  `stroke="currentColor"`.
- No third-party scripts, fonts, analytics, map iframes or trackers. External
  links may open Google Maps, Instagram or WhatsApp only on click, with
  `rel="noopener noreferrer"`.
- All page copy lives in the HTML for search and no-JS reading. FAQ answers use
  native `<details>`.
- Server state goes through the API; do not invent endpoints. Same-origin,
  validated, no IP storage.
- Keep the menu/brand facts in one place per page and update the visible
  "Last updated" date when public facts change.
- Accessibility: skip link, focus traps, `aria-pressed` toggles, 4.5:1 body
  contrast, and the comfort profile (high contrast, larger text, reduced
  motion) must keep working.

## Local run

```sh
npx wrangler pages dev public --port 3000
```

Create the local D1 schema once:

```sh
npx wrangler d1 execute cafe-holiday --local --file=schema.sql
```

Without the API (plain static server), reading and navigation work; the
reservation form shows its error state with a prefilled WhatsApp fallback.

## Deploy

1. `npx wrangler d1 create cafe-holiday`, then put the printed id into
   `wrangler.toml`.
2. `npx wrangler d1 execute cafe-holiday --remote --file=schema.sql`
3. `npx wrangler pages deploy public --project-name cafe-holiday-versova`
4. In the Pages project, bind the D1 database as `DB` for production and
   preview.

The live origin is https://cafe-holiday-versova.pages.dev. Update canonical,
sitemap, `robots.txt` and Open Graph URLs together if the domain changes.

## Checks before shipping

- `for f in public/js/main.js public/js/theme-init.js functions/api/reservations.js; do node --check "$f"; done`
- Search for `style=` in HTML (CSP forbids inline styles) and for emoji.
- Check every internal link and fragment resolves.
- Re-read the truth rules against any changed copy.

Fonts are self-hosted under the SIL Open Font License; the licence texts sit
next to the woff2 files in `public/fonts/`.
