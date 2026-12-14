# CLIENT_SIGN_OFF.md — Cafe Holiday Versova

## Data fiduciary and operator

Cafe Holiday Versova is the sole Data Fiduciary under the DPDP Act 2023 and the business operator under the Consumer Protection Act 2019, the IT Rules 2021, FSSAI and the Maharashtra Excise rules. The developer acts only as a technical service provider and does not operate the business, take payments, or serve alcohol.

## Ownership of accounts

The client owns, in its own name:
- The domain and DNS records.
- The Cloudflare account and Pages project.
- The GitHub repository.
- The D1 database and any backups.

The developer holds no ownership of these assets and must hand over all credentials on request.

## Owner-provided fields

All fields marked `[OWNER TO PROVIDE]` in the legal pages (legal entity name, GSTIN, FSSAI licence number, nodal contact, grievance officer / Data Protection Officer) and all menu prices must be approved in writing by the client before go-live. The developer will not invent, guess or fill these fields.

## Menu and price accuracy

Prices in `public/menu.html` and the `MENU` array in `public/js/main.js` must match the printed menu card held by the client. Any change requires a written update and a matching code change in both places, plus an update to the "Last updated" date.

## Third-party compliance

- Alcohol service is restricted to guests 25 and over with valid photo ID, per Maharashtra rules.
- Taxes as applicable, 10% service charge, 30 ml standard spirit measure.
- No health, medical or dietary claims are made beyond the menu text.

## Liability

The developer is not liable for:
- Incorrect owner-provided legal, tax or licence data.
- Menu prices or availability that differ from the printed card.
- Loss of data caused by the client's account or credential handling.
- Third-party service outages (Cloudflare, WhatsApp, Google Maps).

## Sign-off

By approving go-live, the client confirms that all `[OWNER TO PROVIDE]` fields are complete and accurate and that the menu and prices match the printed card.

- Client representative: ____________________
- Date: ____________________
- Developer: ____________________
- Date: ____________________