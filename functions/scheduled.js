/**
 * Daily retention job (03:00 UTC).
 * Cron is declared in wrangler.toml: [triggers] crons = ["0 3 * * *"].
 *
 * - Guest bookings: deleted 90 days after the visit date.
 * - Security audit logs: IP anonymised after 30 days, deleted after 180 days
 *   (CERT-In / IT Rules 2021).
 * - Consent ledger: kept 3 years as proof of consent, then deleted.
 * - Rate limit counters: idle rows removed after 24 hours.
 */

const DAY_MS = 86400000;

function isoDaysAgo(days) {
  return new Date(Date.now() - days * DAY_MS).toISOString();
}

async function run(db, label, sql, value) {
  try {
    const result = await db.prepare(sql).bind(value).run();
    console.log('retention', label, result.changes || 0);
    return result.changes || 0;
  } catch (error) {
    console.error('retention_failed', label, error);
    return 0;
  }
}

export default {
  async scheduled(event, env) {
    if (!env?.DB) {
      console.error('retention_skipped', 'no_db_binding');
      return;
    }

    const db = env.DB;
    const report = {};

    // 1. Guest bookings, 90 days after the visit.
    report.bookings = await run(
      db,
      'bookings',
      'DELETE FROM reservation_requests WHERE visit_date < ?',
      isoDaysAgo(90).slice(0, 10)
    );

    // 2. Security logs: anonymise the IP at 30 days, delete at 180 days.
    report.logs_anonymised = await run(
      db,
      'logs_anonymised',
      "UPDATE security_audit_logs SET ip = '0.0.0.0' WHERE created_at < ? AND ip != '0.0.0.0'",
      isoDaysAgo(30)
    );

    report.logs_deleted = await run(
      db,
      'logs_deleted',
      'DELETE FROM security_audit_logs WHERE created_at < ?',
      isoDaysAgo(180)
    );

    // 3. Consent ledger, kept 3 years.
    report.consent_deleted = await run(
      db,
      'consent_deleted',
      'DELETE FROM consent_logs WHERE created_at < ?',
      isoDaysAgo(1095)
    );

    // 4. Rate limit counters that have not been touched for a day.
    report.rate_limits_deleted = await run(
      db,
      'rate_limits_deleted',
      'DELETE FROM api_rate_limits WHERE last_hit < ?',
      Math.floor((Date.now() - DAY_MS) / 1000)
    );

    console.log('retention_summary', JSON.stringify(report));
  },
};
