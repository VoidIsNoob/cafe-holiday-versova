import { json, sanitize, checkRateLimit, logSecurityEvent } from '../_security.js';

export async function onRequestPost({ request, env }) {
  const ip = request.headers.get('cf-connecting-ip') || '0.0.0.0';
  if (!env?.DB) return json({ ok: false, error: 'storage_unavailable' }, 503);

  const ok = await checkRateLimit(env.DB, ip, '/api/bookings/cancel', 5, 3600);
  if (!ok) return json({ ok: false, error: 'too_many_requests' }, 429);

  let payload;
  try { payload = await request.json(); } catch { return json({ ok: false, error: 'invalid_json' }, 400); }

  const code = sanitize(payload.booking_code, 10);
  const phone = sanitize(payload.phone, 20).replace(/[^\d]/g, '');

  let result;
  try {
    result = await env.DB.prepare(
      'DELETE FROM reservation_requests WHERE reference = ? AND phone = ?'
    ).bind(code, phone).run();
  } catch (err) {
    console.error(JSON.stringify({ level: 'error', route: '/api/bookings/cancel', message: 'db_failed' }));
    return json({ ok: false, error: 'storage_failed' }, 500);
  }

  if (result.changes === 0) {
    await logSecurityEvent(env.DB, 'BOOKING_CANCEL_FAIL', 'guest', { code }, ip);
    return json({ ok: false, error: 'booking_not_found_or_already_cancelled' }, 404);
  }

  await logSecurityEvent(env.DB, 'BOOKING_CANCEL_SUCCESS', 'guest', { code }, ip);
  return json({ ok: true, message: 'booking_cancelled_permanently' });
}
