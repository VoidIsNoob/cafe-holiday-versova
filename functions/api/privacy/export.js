import { json, checkRateLimit, logSecurityEvent, normalisePhone } from '../_security.js';

const REFERENCE = /^CH-[A-Z0-9]{5}$/;
const MOBILE = /^[6-9]\d{9}$/;

/**
 * Self-serve data export (DPDP Sec. 11, GDPR Art. 15).
 * Needs both the booking reference and the mobile number used for it.
 */
export async function onRequestPost({ request, env }) {
  const ip = request.headers.get('cf-connecting-ip') || '0.0.0.0';
  if (!env?.DB) return json({ ok: false, error: 'storage_unavailable' }, 503);

  const allowed = await checkRateLimit(env.DB, ip, '/api/privacy/export', 5, 3600);
  if (!allowed) return json({ ok: false, error: 'too_many_requests' }, 429);

  if (!request.headers.get('content-type')?.includes('application/json')) {
    return json({ ok: false, error: 'expected_json' }, 415);
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400);
  }

  const code = String(payload.booking_code || payload.reference || '')
    .trim()
    .toUpperCase()
    .slice(0, 10);
  const phone = normalisePhone(payload.phone);

  if (!REFERENCE.test(code) || !MOBILE.test(phone)) {
    return json({ ok: false, error: 'invalid_credentials' }, 400);
  }

  let rows;
  try {
    const result = await env.DB.prepare(
      `SELECT reference, guest_name, phone, visit_date, visit_time, party_size, note, status, created_at
         FROM reservation_requests
        WHERE reference = ? AND phone = ?`
    )
      .bind(code, phone)
      .all();
    rows = result.results || [];
  } catch (error) {
    console.error('export_failed', error);
    return json({ ok: false, error: 'storage_failed' }, 500);
  }

  if (!rows.length) {
    // Log the attempt without the phone number.
    await logSecurityEvent(env.DB, 'DATA_EXPORT_FAIL', 'guest', { code }, ip);
    return json({ ok: false, error: 'booking_not_found' }, 404);
  }

  await logSecurityEvent(env.DB, 'DATA_EXPORT_SUCCESS', 'guest', { code, records: rows.length }, ip);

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
      'content-disposition': `attachment; filename="cafe-holiday-data-${code}.json"`,
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
    },
  });
}

export async function onRequestGet() {
  return new Response(JSON.stringify({ ok: false, error: 'method_not_allowed' }), {
    status: 405,
    headers: { 'content-type': 'application/json; charset=utf-8', allow: 'POST', 'cache-control': 'no-store' },
  });
}
