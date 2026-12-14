import { json, sanitize, checkRateLimit, logSecurityEvent } from '../_security.js';

export async function onRequestPost({ request, env }) {
  const ip = request.headers.get('cf-connecting-ip') || '0.0.0.0';
  if (!env?.DB) return json({ ok: false, error: 'storage_unavailable' }, 503);

  const ok = await checkRateLimit(env.DB, ip, '/api/bookings/lookup', 10, 3600);
  if (!ok) return json({ ok: false, error: 'too_many_requests' }, 429);

  let payload;
  try { payload = await request.json(); } catch { return json({ ok: false, error: 'invalid_json' }, 400); }

  const code = sanitize(payload.booking_code, 10);
  const phone = sanitize(payload.phone, 20).replace(/[^\d]/g, '');

  if (!code || phone.length < 10) return json({ ok: false, error: 'invalid_credentials' }, 400);

  let booking;
  try {
    booking = await env.DB.prepare(
      'SELECT guest_name, phone, visit_date, visit_time, party_size, status FROM reservation_requests WHERE reference = ? AND phone = ?'
    ).bind(code, phone).first();
  } catch (err) {
    console.error(JSON.stringify({ level: 'error', route: '/api/bookings/lookup', message: 'db_failed' }));
    return json({ ok: false, error: 'storage_failed' }, 500);
  }

  if (!booking) {
    await logSecurityEvent(env.DB, 'BOOKING_LOOKUP_FAIL', 'guest', { code }, ip);
    return json({ ok: false, error: 'booking_not_found' }, 404);
  }

  // Mask phone: 91******12
  const maskedPhone = booking.phone.slice(0, 2) + '*'.repeat(booking.phone.length - 4) + booking.phone.slice(-2);

  return json({
    ok: true,
    booking: {
      ...booking,
      phone: maskedPhone
    }
  });
}
