import { json, checkRateLimit, logSecurityEvent, normalisePhone } from '../_security.js';

const REFERENCE = /^CH-[A-Z0-9]{5}$/;
const MOBILE = /^[6-9]\d{9}$/;

/**
 * Self-serve erasure (DPDP Sec. 12, GDPR Art. 17).
 * Deletes every matching row in D1. The browser copy is cleared by the page.
 */
export async function onRequestPost({ request, env }) {
  const ip = request.headers.get('cf-connecting-ip') || '0.0.0.0';
  if (!env?.DB) return json({ ok: false, error: 'storage_unavailable' }, 503);

  const allowed = await checkRateLimit(env.DB, ip, '/api/privacy/delete', 5, 3600);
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

  let result;
  try {
    result = await env.DB.prepare(
      'DELETE FROM reservation_requests WHERE reference = ? AND phone = ?'
    )
      .bind(code, phone)
      .run();
  } catch (error) {
    console.error('delete_failed', error);
    return json({ ok: false, error: 'storage_failed' }, 500);
  }

  if (!result.changes) {
    await logSecurityEvent(env.DB, 'DATA_DELETE_FAIL', 'guest', { code }, ip);
    return json({ ok: false, error: 'booking_not_found' }, 404);
  }

  await logSecurityEvent(env.DB, 'DATA_DELETE_SUCCESS', 'guest', { code, deleted: result.changes }, ip);

  return json({ ok: true, deleted: result.changes, cleared_browser: true });
}

export async function onRequestGet() {
  return new Response(JSON.stringify({ ok: false, error: 'method_not_allowed' }), {
    status: 405,
    headers: { 'content-type': 'application/json; charset=utf-8', allow: 'POST', 'cache-control': 'no-store' },
  });
}
