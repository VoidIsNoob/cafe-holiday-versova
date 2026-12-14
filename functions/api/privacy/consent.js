import { json, checkRateLimit, maskIp } from '../_security.js';

/**
 * Consent ledger (DPDP Act 2023 / GDPR Art. 7).
 * Stores the categories the guest allowed, the policy version and a UTC
 * ISO-8601 timestamp. The IP is masked and no booking data is stored here.
 */

const ALLOWED = new Set(['essential', 'analytics', 'marketing']);
const VERSION = /^\d{4}-\d{2}$/;

export async function onRequestPost({ request, env }) {
  const ip = request.headers.get('cf-connecting-ip') || '0.0.0.0';
  if (!env?.DB) return json({ ok: false, error: 'storage_unavailable' }, 503);

  const allowed = await checkRateLimit(env.DB, ip, '/api/privacy/consent', 20, 3600);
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

  // Consent id: random, client-generated, no personal data in it.
  const consentId = String(payload.consent_id || '')
    .slice(0, 64)
    .replace(/[^A-Za-z0-9-]/g, '');
  const version = String(payload.policy_version || payload.version || '').trim();
  const requested = String(payload.categories || '')
    .toLowerCase()
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  // Essential storage is always on. Optional categories are allowlisted only.
  const categories = ['essential'].concat(
    requested.filter((item) => ALLOWED.has(item) && item !== 'essential')
  );

  if (consentId.length < 8) return json({ ok: false, error: 'invalid_consent_id' }, 400);
  if (!VERSION.test(version)) return json({ ok: false, error: 'invalid_policy_version' }, 422);
  if (payload.under_16 === true) return json({ ok: false, error: 'age_restricted' }, 403);

  const recordedAt = new Date().toISOString();
  const userAgent = String(request.headers.get('user-agent') || '').slice(0, 200);

  try {
    await env.DB.prepare(
      `INSERT INTO consent_logs
        (consent_id, categories, policy_version, ip_masked, user_agent, created_at)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
      .bind(consentId, categories.join(','), version, maskIp(ip), userAgent, recordedAt)
      .run();
  } catch (error) {
    console.error('consent_log_failed', error);
    return json({ ok: false, error: 'storage_failed' }, 500);
  }

  return json({ ok: true, categories, policy_version: version, recorded_at: recordedAt }, 201);
}

export async function onRequestGet() {
  return new Response(JSON.stringify({ ok: false, error: 'method_not_allowed' }), {
    status: 405,
    headers: { 'content-type': 'application/json; charset=utf-8', allow: 'POST', 'cache-control': 'no-store' },
  });
}
