import { json, sanitize, checkRateLimit, logSecurityEvent, signReceipt } from './_security.js';

const MAX_NOTE = 400;
const MAX_PARTY = 20;
const MAX_REFERENCE_ATTEMPTS = 3;

function istToday() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const value = {};
  for (const part of parts) value[part.type] = part.value;
  return `${value.year}-${value.month}-${value.day}`;
}

function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function reference() {
  const bytes = crypto.getRandomValues(new Uint8Array(5));
  const alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  let out = '';
  for (const byte of bytes) out += alphabet[byte % alphabet.length];
  return `CH-${out}`;
}

export async function onRequestPost({ request, env }) {
  const ip = request.headers.get('cf-connecting-ip') || '0.0.0.0';
  const idempotencyKey = request.headers.get('Idempotency-Key');

  if (!env?.DB) return json({ ok: false, error: 'storage_unavailable' }, 503);

  // Rate limit: 5 requests per hour per IP for bookings
  const ok = await checkRateLimit(env.DB, ip, '/api/reservations', 5, 3600);
  if (!ok) {
    await logSecurityEvent(env.DB, 'RATE_LIMIT_EXCEEDED', 'guest', { route: '/api/reservations' }, ip);
    return json({ ok: false, error: 'too_many_requests' }, 429);
  }

  if (!request.headers.get('content-type')?.includes('application/json')) {
    return json({ ok: false, error: 'expected_json' }, 415);
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400);
  }

  if (sanitize(payload.company)) return json({ ok: true, reference: reference() }, 201);

  const name = sanitize(payload.name, 60);
  const phone = sanitize(payload.phone, 24).replace(/[^\d]/g, '');
  const date = sanitize(payload.date, 10);
  const time = sanitize(payload.time, 5);
  const note = sanitize(payload.note, MAX_NOTE);
  const party = Number.parseInt(payload.guests, 10);
  const sourcePath = sanitize(payload.source_path, 80) || '/';

  const errors = {};
  if (name.length < 2) errors.name = 'name_required';
  if (!/^[6-9]\d{9}$/.test(phone)) errors.phone = 'phone_invalid';
  if (!isValidDate(date)) errors.date = 'date_invalid';
  else {
    const today = istToday();
    if (date < today) errors.date = 'date_past';
  }
  if (!/^(1[2-9]|2[0-3]):(00|30)$/.test(time)) errors.time = 'time_invalid';
  if (!Number.isInteger(party) || party < 1 || party > MAX_PARTY) errors.guests = 'guests_invalid';
  if (payload.consent !== true) errors.consent = 'consent_required';
  // DPDP / GDPR child rule: no booking from anyone under 16.
  // Only a yes/no is checked and nothing about the date of birth is stored.
  if (payload.age_confirm !== true && payload.age16 !== true) errors.age = 'age_16_required';

  if (Object.keys(errors).length) return json({ ok: false, errors }, 422);

  // Idempotency: replay a stored result for a repeated key.
  if (idempotencyKey) {
    try {
      const existing = await env.DB.prepare(
        'SELECT response_json, status_code FROM idempotency_keys WHERE key = ?'
      ).bind(idempotencyKey).first();
      if (existing && existing.response_json) {
        return new Response(existing.response_json, {
          status: existing.status_code || 201,
          headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
        });
      }
    } catch (err) {
      console.error(JSON.stringify({ level: 'error', route: '/api/reservations', message: 'idempotency_read_failed' }));
    }
  }

  try {
    for (let attempt = 0; attempt < MAX_REFERENCE_ATTEMPTS; attempt += 1) {
      const ref = reference();
      try {
        await env.DB.prepare(
          `INSERT INTO reservation_requests
            (reference, guest_name, phone, visit_date, visit_time, party_size, note, source_path)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
        ).bind(ref, name, phone, date, time, party, note, sourcePath).run();

        const signature = await signReceipt(ref, env.SIGNING_SECRET);
        const responseBody = JSON.stringify({ ok: true, reference: ref, signature });
        if (idempotencyKey) {
          try {
            await env.DB.prepare(
              'INSERT OR IGNORE INTO idempotency_keys (key, response_json, status_code, created_at) VALUES (?, ?, 201, ?)'
            ).bind(idempotencyKey, responseBody, Date.now()).run();
          } catch (err) {
            console.error(JSON.stringify({ level: 'error', route: '/api/reservations', message: 'idempotency_write_failed' }));
          }
        }
        return new Response(responseBody, {
          status: 201,
          headers: {
            'content-type': 'application/json; charset=utf-8',
            'x-signature': signature || '',
            'cache-control': 'no-store'
          }
        });
      } catch (error) {
        if (!String(error?.message).includes('UNIQUE') || attempt === MAX_REFERENCE_ATTEMPTS - 1) throw error;
      }
    }
  } catch (error) {
    console.error('reservation_failed', error);
    return json({ ok: false, error: 'storage_failed' }, 500);
  }
}
