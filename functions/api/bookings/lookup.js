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

  const allowed = await checkRateLimit(env.DB, ip, '/api/bookings/lookup', 10, 3600);
  if (!allowed) return json({ ok: false, error: 'too_many_requests' }, 429);

  const { payload, response } = await readJson(request);
  if (response) return response;

  const credentials = bookingCredentials(payload);
  if (!validBookingCredentials(credentials)) {
    return json({ ok: false, error: 'invalid_credentials' }, 400);
  }

  let booking;
  try {
    booking = await env.DB.prepare(
      'SELECT guest_name, phone, visit_date, visit_time, party_size, status FROM reservation_requests WHERE reference = ? AND phone = ?'
    )
      .bind(credentials.code, credentials.phone)
      .first();
  } catch (err) {
    console.error(JSON.stringify({ level: 'error', route: '/api/bookings/lookup', message: 'db_failed' }));
    return json({ ok: false, error: 'storage_failed' }, 500);
  }

  if (!booking) {
    await logSecurityEvent(env.DB, 'BOOKING_LOOKUP_FAIL', 'guest', { code: credentials.code }, ip);
    return json({ ok: false, error: 'booking_not_found' }, 404);
  }

  const maskedPhone = booking.phone.slice(0, 2) + '*'.repeat(booking.phone.length - 4) + booking.phone.slice(-2);

  return json({
    ok: true,
    booking: {
      ...booking,
      phone: maskedPhone
    }
  });
}
