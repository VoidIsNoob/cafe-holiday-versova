# Cafe Holiday Versova

## What this is

A single-location cafe and bar in Seven Bungalows, Andheri West, Mumbai. This
repository is its public website: menu, hours, contact, directions and
reservation requests. There is no online ordering or payment.

## Who it serves

- Neighbours and walk-ins deciding where to eat tonight.
- Guests planning a table in advance, usually on a phone.
- Visitors checking whether the kitchen is still open and what a dish costs.

## Truth rules

Only verified public details are published:

- Shop 6-7 / 7-11, Meera Apartments, Juhu Versova Link Rd (J.P. Road), opp.
  Versova Social, Gharkul Society, Seven Bungalows, Andheri West, Mumbai 400061
- 19.1312, 72.8156
- +91 91520 15212 (secondary +91 91520 15213)
- Instagram @cafeholiday_mumbai
- Daily 12:00 PM to 12:00 AM
- Taxes as applicable, 10% service charge, 30 ml standard spirit measure
- The published menu prices listed in the brief

No ratings, review quotes, FSSAI or GST numbers, grievance officer, awards,
founding dates, chef names, parking or delivery claims. If a detail is missing,
the site says to confirm on call or omits it.

## Goals

1. Answer "what is this, where is it, when is it open, what does it cost".
2. Turn intent into a call, a WhatsApp message, a map open or a reservation
   request that reaches staff with enough detail to confirm.
3. Stay compliant: 25+ bar gate, responsible-service copy, equal-choice privacy
   notice, clear terms, no third-party trackers.

## Constraints

- Static HTML, CSS and JavaScript in `public/`; Cloudflare Pages Functions for
  the reservation intake; D1 for storage. No paid services, no CDN, no
  third-party scripts, no external fonts, no map iframe.
- No emoji anywhere. Icons are authored inline SVG.
- Dark roasted-choco default with a beige daylight theme; Rust CTAs, Olive for
  vegetarian and secondary accents.
- Works without JavaScript for reading; the reservation form degrades to a
  phone and WhatsApp route.
