/**
 * Shared HTTP, validation and crypto helpers for the Cafe Holiday API.
 */

export const MAX_JSON_SIZE = 16 * 1024;

export const BOOKING_REFERENCE = /^CH-[A-Z0-9]{5}$/;
export const INDIAN_MOBILE = /^[6-9]\d{9}$/;

export function json(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
      ...extraHeaders,
    },
  });
}

export function methodNotAllowed(allow) {
  return json({ ok: false, error: 'method_not_allowed' }, 405, { allow });
}

export function clientIp(request) {
  return request.headers.get('cf-connecting-ip') || '0.0.0.0';
}

/**
 * Read a JSON request body. Returns { payload } on success, or { response }
 * holding the error the route must return as-is.
 */
export async function readJson(request) {
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return { response: json({ ok: false, error: 'expected_json' }, 415) };
  }
  try {
    return { payload: await request.json() };
  } catch {
    return { response: json({ ok: false, error: 'invalid_json' }, 400) };
  }
}

export function sanitize(value, maxLength = 120) {
  if (typeof value !== 'string') return '';
  return value
    .trim()
    .replace(/<[^>]*>?/gm, '')
    .replace(/[\u0000-\u001F\u007F-\u009F]/g, '')
    .replace(/\s+/g, ' ')
    .slice(0, maxLength);
}

export async function checkRateLimit(db, ip, route, limit = 5, windowSeconds = 60) {
  const now = Math.floor(Date.now() / 1000);
  const cutoff = now - windowSeconds;

  const record = await db.prepare(
    'SELECT hits, last_hit FROM api_rate_limits WHERE ip = ? AND route = ?'
  ).bind(ip, route).first();

  if (!record) {
    await db.prepare(
      'INSERT INTO api_rate_limits (ip, route, hits, last_hit) VALUES (?, ?, 1, ?)'
    ).bind(ip, route, now).run();
    return true;
  }

  let newHits = record.hits;
  if (record.last_hit < cutoff) {
    newHits = 1;
  } else {
    newHits += 1;
  }

  await db.prepare(
    'UPDATE api_rate_limits SET hits = ?, last_hit = ? WHERE ip = ? AND route = ?'
  ).bind(newHits, now, ip, route).run();

  return newHits <= limit;
}

/**
 * Reduce a phone number to the 10-digit Indian mobile form.
 * Accepts +91 91520 15212, 091520..., 919152015212 or 9152015212.
 */
export function normalisePhone(value) {
  const digits = String(value || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
}

/**
 * A guest proves ownership of a booking with the reference and the mobile
 * number used for it.
 */
export function bookingCredentials(payload) {
  return {
    code: String(payload.booking_code || payload.reference || '').trim().toUpperCase().slice(0, 10),
    phone: normalisePhone(payload.phone),
  };
}

export function validBookingCredentials({ code, phone }) {
  return BOOKING_REFERENCE.test(code) && INDIAN_MOBILE.test(phone);
}

export function maskIp(ip) {
  const value = String(ip || '').trim();
  if (!value) return '0.0.0.0';
  if (value.includes(':')) {
    const parts = value.split(':').filter(Boolean);
    return parts.slice(0, 3).join(':') + '::x';
  }
  const parts = value.split('.');
  if (parts.length !== 4) return '0.0.0.0';
  return parts[0] + '.' + parts[1] + '.x.x';
}

export async function logSecurityEvent(db, type, actor, details, ip) {
  try {
    await db.prepare(
      'INSERT INTO security_audit_logs (event_type, actor, details, ip) VALUES (?, ?, ?, ?)'
    ).bind(type, actor, typeof details === 'string' ? details : JSON.stringify(details), ip).run();
  } catch (err) {
    console.error('Audit log failed:', err);
  }
}

export async function signReceipt(reference, secret) {
  if (!secret) return null;
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const signature = await crypto.subtle.sign('HMAC', key, enc.encode(reference));
  return btoa(String.fromCharCode(...new Uint8Array(signature)));
}

export async function hashPassword(password, saltHex) {
  const enc = new TextEncoder();
  const passwordKey = await crypto.subtle.importKey(
    'raw',
    enc.encode(password),
    { name: 'PBKDF2' },
    false,
    ['deriveBits']
  );
  const salt = new Uint8Array(saltHex.match(/.{1,2}/g).map(byte => parseInt(byte, 16)));
  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: salt,
      iterations: 100000,
      hash: 'SHA-256'
    },
    passwordKey,
    256
  );
  return Array.from(new Uint8Array(derivedBits))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}
