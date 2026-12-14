# DESIGN.md — Cafe Holiday Versova

This file is the design contract for `cafe-holiday-v2`. Every edit to `public/`, `functions/`, `schema.sql` or `migrations/` must obey it. Read it before changing any visual or copy detail.

## Palette (locked)

- Daylight Beige: `#EADCC8` ground, `#F5EDE1` elevated, `#1F130F` ink, `#5B3A2E` muted, Rust `#B85E2E`, Olive `#6B8E5A`, Crimson Red `#C83E2B`.
- Dark Choco: `#1A120E` ground, `#241914` elevated, `#EADCC8` ink, `#B8A696` muted.
- Daylight is the default. Dark mode is an opt-in alternative.

## Banned visual clichés

- Zero gradients.
- Zero glowing orbs or radial glows.
- Zero frosted or liquid glass (`backdrop-filter: blur`).
- Zero dot-grids.
- Zero drop shadows (`box-shadow` on cards, buttons, panels).
- Zero rounded corners (`border-radius: 0px` everywhere; only functional indicators may be square).
- Zero 3-card bento grids.
- Zero emojis.
- Zero sparkle or checkmark bullet lists. Use 4px–12px architectural squares and crisp 18×18 inline SVGs only.

## Banned copywriting clichés

- Zero `"It's not X, it's Y"` contrasts.
- Zero em-dash (`—`) padding in prose.
- Zero fake testimonials.
- Zero unverified FSSAI, GST, Grievance Officer or Data Protection Officer data. Use `[OWNER TO PROVIDE]` or omit.

## Readability and motion

- Minimum 15px–16px body copy.
- WCAG AA 4.5:1+ contrast in both Daylight Beige and Dark Choco.
- UI transitions 150ms–350ms. No scroll-jacking. No aggressive hover lifts.
- Instant static fallback under `prefers-reduced-motion: reduce` or the PWD comfort toggle.

## Layout

- `--radius: 0px`, `--container: 1285px`, rails `clamp(24px, 7vw, 112px)`, section rhythm `clamp(88px, 12vw, 180px)`.
- Self-hosted `.woff2` only. Never add a font CDN or external asset.
- Editorial serif display + grotesque UI, weights 400 and 500 only.
- Sentence case everywhere. Uppercase only on the 12px tracked announcement bar and tiny section index tags.

## Protected top-row header contract

Never remove the five header utility SVG buttons (Call, Google Maps Pin, Site Search, Dark/Light Toggle, PWD Accessibility Toggle) or the primary Rust `Reserve` CTA.

## Motion tokens

- `--ease-expo: cubic-bezier(.77, 0, .3, 1)`, `--stagger: 0.08s`, `--t-draw: 350ms`.

## Truth rules

See `AGENTS.md` truth rules. Publish only verified details. If a fact is unknown, say "confirm on call" or omit it.