import { json, sanitize, hashPassword, logSecurityEvent } from '../_security.js';

export async function onRequestPost({ request, env }) {
  const ip = request.headers.get('cf-connecting-ip') || '0.0.0.0';
  if (!env?.DB) return json({ ok: false, error: 'storage_unavailable' }, 503);

  let payload;
  try { payload = await request.json(); } catch { return json({ ok: false, error: 'invalid_json' }, 400); }

  const username = sanitize(payload.username, 32);
  const password = payload.password;

  if (!username || !password) return json({ ok: false, error: 'credentials_required' }, 400);

  const user = await env.DB.prepare(
    'SELECT id, password_hash, salt, role FROM users WHERE username = ?'
  ).bind(username).first();

  if (!user) {
    await logSecurityEvent(env.DB, 'ADMIN_LOGIN_FAIL', 'system', { username }, ip);
    return json({ ok: false, error: 'invalid_credentials' }, 401);
  }

  const hash = await hashPassword(password, user.salt);
  if (hash !== user.password_hash) {
    await logSecurityEvent(env.DB, 'ADMIN_LOGIN_FAIL', 'system', { username }, ip);
    return json({ ok: false, error: 'invalid_credentials' }, 401);
  }

  // In a real app, we'd issue a JWT or session cookie here.
  // For this static site context, we'll return a placeholder success.
  await logSecurityEvent(env.DB, 'ADMIN_LOGIN_SUCCESS', user.id, { username }, ip);
  return json({ ok: true, user: { id: user.id, username, role: user.role } });
}
