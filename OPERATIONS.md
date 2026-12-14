# OPERATIONS.md — Cafe Holiday Versova

## D1 backup and restore

Export (run weekly, store the file off-site):
```
npx wrangler d1 export cafe-holiday --remote --output=backup-YYYY-MM-DD.sql
```

Restore (verify on a fresh database before relying on it):
```
npx wrangler d1 create cafe-holiday-restore
npx wrangler d1 execute cafe-holiday-restore --remote --file=backup-YYYY-MM-DD.sql
```

Verify counts after restore:
```
npx wrangler d1 execute cafe-holiday-restore --remote --command="SELECT COUNT(*) AS n FROM reservation_requests;"
```

Retention: keep 4 weekly exports. The `scheduled.js` cron purges rows older than 90 days; adjust the window in code if the owner wants longer retention.

## DNS hygiene

- Point the production domain only at the Cloudflare Pages project.
- Keep `www` as a redirect to the apex, or omit it; do not serve both.
- Enable DNSSEC on the domain.
- Set a low TTL (300s) before a cutover, then raise it after 24 hours of stability.

## Cloudflare Free-tier usage alerts

- Workers: 100,000 requests per day. Set an alert at 80%.
- D1: 5 million rows read per day and 100,000 rows written per day. Set alerts at 80%.
- Pages: 500 builds per month.
- Review the Cloudflare dashboard weekly and the monthly usage email.

## Deploy checklist

1. `npx wrangler d1 execute cafe-holiday --remote --file=schema.sql`
2. `npx wrangler d1 execute cafe-holiday --remote --file=migrations/0002_indexes.sql`
3. `npx wrangler pages deploy public --project-name cafe-holiday-versova`
4. Bind D1 as `DB` for production and preview.

## Rollback

- Re-deploy the previous commit: `git checkout <tag> && npx wrangler pages deploy public`.
- Database rollback: restore from the latest weekly export (see above). Test the restore on a scratch database first.

## Admin endpoints

Admin listing endpoints are not implemented in this phase. Pagination contract for future endpoints: `?limit=50&offset=0`, capped at 200 rows per request.