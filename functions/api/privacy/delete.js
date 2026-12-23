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
 * Self-serve erasure (DPDP Sec. 12, GDPR Art. 17).
 * Deletes every matching row in D1. The browser copy is cleared by the page.
 */
export async function onRequestPost({ request, env }) {
  const ip = clientIp(request);
  if (!env?.DB) return json({ ok: false, error: 'storage_unavailable' }, 503);

  const allowed = await checkRateLimit(env.DB, ip, '/api/privacy/delete', 5, 3600);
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
  } catch (error) {
    console.error('delete_failed', error);
    return json({ ok: false, error: 'storage_failed' }, 500);
  }

  if (!result.changes) {
    await logSecurityEvent(env.DB, 'DATA_DELETE_FAIL', 'guest', { code: credentials.code }, ip);
    return json({ ok: false, error: 'booking_not_found' }, 404);
  }

  await logSecurityEvent(env.DB, 'DATA_DELETE_SUCCESS', 'guest', { code: credentials.code, deleted: result.changes }, ip);

  return json({ ok: true, deleted: result.changes, cleared_browser: true });
}

export function onRequestGet() {
  return methodNotAllowed('POST');
}
