import { MAX_JSON_SIZE, json } from './api/_security.js';

export async function onRequest(context) {
  const { request, next, env } = context;
  const url = new URL(request.url);

  // 1. Strict Same-Origin CORS
  const origin = request.headers.get('origin');
  const isApi = url.pathname.startsWith('/api/');

  if (isApi && origin && origin !== url.origin) {
    return json({ ok: false, error: 'origin_not_allowed' }, 403);
  }

  // 2. Payload Size Limit (16KB) for API POST/PUT
  if (isApi && (request.method === 'POST' || request.method === 'PUT')) {
    const contentLength = parseInt(request.headers.get('content-length') || '0', 10);
    if (contentLength > MAX_JSON_SIZE) {
      return json({ ok: false, error: 'payload_too_large' }, 413);
    }
  }

  // 3. Admin Route Protection (RBAC)
  if (url.pathname.startsWith('/api/admin/') && url.pathname !== '/api/admin/login') {
    const authHeader = request.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return json({ ok: false, error: 'unauthorized' }, 401);
    }
    // In a real implementation, we would verify the token/session here.
    // For now, we enforce the presence of a token as a placeholder for Phase 2A.
  }

  try {
    const response = await next();
    
    // Add CORS headers for same-origin (helpful for some local dev setups)
    if (isApi) {
      response.headers.set('Access-Control-Allow-Origin', url.origin);
      response.headers.set('Vary', 'Origin');
    }

    return response;
  } catch (err) {
    // PII-redacted structured log: never print the request body or full IP.
    console.error(JSON.stringify({
      level: 'error',
      route: url.pathname,
      method: request.method,
      message: err && err.message ? String(err.message).slice(0, 200) : 'unknown',
    }));
    return json({ 
      ok: false, 
      error: 'internal_server_error',
      message: 'An unexpected error occurred.' 
    }, 500);
  }
}
