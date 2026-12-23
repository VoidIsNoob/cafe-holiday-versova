import {
  json,
  methodNotAllowed,
  readJson,
  clientIp,
  checkRateLimit,
  logSecurityEvent,
  bookingCredentials,
  validBookingCredentials,
} from '../_security.js';

/**
 * Self-serve data export (DPDP Sec. 11, GDPR Art. 15).
 * Needs both the booking reference and the mobile number used for it.
 */
export async function onRequestPost({ request, env }) {
  const ip = clientIp(request);
  if (!env?.DB) return json({ ok: false, error: 'storage_unavailable' }, 503);

  const allowed = await checkRateLimit(env.DB, ip, '/api/privacy/export', 5, 3600);
  if (!allowed) return json({ ok: false, error: 'too_many_requests' }, 429);

  const { payload, response } = await readJson(request);
  if (response) return response;

  const credentials = bookingCredentials(payload);
  if (!validBookingCredentials(credentials)) {
    return json({ ok: false, error: 'invalid_credentials' }, 400);
  }

  let rows;
  try {
    const result = await env.DB.prepare(
      `SELECT reference, guest_name, phone, visit_date, visit_time, party_size, note, status, created_at
         FROM reservation_requests
        WHERE reference = ? AND phone = ?`
    )
      .bind(credentials.code, credentials.phone)
      .all();
    rows = result.results || [];
  } catch (error) {
    console.error('export_failed', error);
    return json({ ok: false, error: 'storage_failed' }, 500);
  }

  if (!rows.length) {
    await logSecurityEvent(env.DB, 'DATA_EXPORT_FAIL', 'guest', { code: credentials.code }, ip);
    return json({ ok: false, error: 'booking_not_found' }, 404);
  }

  await logSecurityEvent(env.DB, 'DATA_EXPORT_SUCCESS', 'guest', { code: credentials.code, records: rows.length }, ip);

  const body = JSON.stringify(
    {
      exported_at: new Date().toISOString(),
      policy_version: '2026-12',
      source: 'cafe-holiday-versova.pages.dev',
      records: rows,
    },
    null,
    2
  );

  return new Response(body, {
    status: 200,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'content-disposition': `attachment; filename="cafe-holiday-data-${credentials.code}.json"`,
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
    },
  });
}

export function onRequestGet() {
  return methodNotAllowed('POST');
}
