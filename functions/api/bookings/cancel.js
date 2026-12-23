import {
  json,
  readJson,
  clientIp,
  checkRateLimit,
  logSecurityEvent,
  bookingCredentials,
  validBookingCredentials,
} from '../_security.js';

export async function onRequestPost({ request, env }) {
  const ip = clientIp(request);
  if (!env?.DB) return json({ ok: false, error: 'storage_unavailable' }, 503);

  const allowed = await checkRateLimit(env.DB, ip, '/api/bookings/cancel', 5, 3600);
  if (!allowed) return json({ ok: false, error: 'too_many_requests' }, 429);

  const { payload, response } = await readJson(request);
  if (response) return response;

  const credentials = bookingCredentials(payload);
  if (!validBookingCredentials(credentials)) {
    return json({ ok: false, error: 'invalid_credentials' }, 400);
  }

  let result;
  try {
    result = await env.DB.prepare(
      'DELETE FROM reservation_requests WHERE reference = ? AND phone = ?'
    )
      .bind(credentials.code, credentials.phone)
      .run();
  } catch (err) {
    console.error(JSON.stringify({ level: 'error', route: '/api/bookings/cancel', message: 'db_failed' }));
    return json({ ok: false, error: 'storage_failed' }, 500);
  }

  if (result.changes === 0) {
    await logSecurityEvent(env.DB, 'BOOKING_CANCEL_FAIL', 'guest', { code: credentials.code }, ip);
    return json({ ok: false, error: 'booking_not_found_or_already_cancelled' }, 404);
  }

  await logSecurityEvent(env.DB, 'BOOKING_CANCEL_SUCCESS', 'guest', { code: credentials.code }, ip);
  return json({ ok: true, message: 'booking_cancelled_permanently' });
}
