import { MAX_JSON_SIZE, json } from './api/_security.js';

export async function onRequest(context) {
  const { request, next, env } = context;
  const url = new URL(request.url);

  const origin = request.headers.get('origin');
  const isApi = url.pathname.startsWith('/api/');

  if (isApi && origin && origin !== url.origin) {
    return json({ ok: false, error: 'origin_not_allowed' }, 403);
  }

  if (isApi && (request.method === 'POST' || request.method === 'PUT')) {
    const contentLength = parseInt(request.headers.get('content-length') || '0', 10);
    if (contentLength > MAX_JSON_SIZE) {
      return json({ ok: false, error: 'payload_too_large' }, 413);
    }
  }

  if (url.pathname.startsWith('/api/admin/') && url.pathname !== '/api/admin/login') {
    const authHeader = request.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return json({ ok: false, error: 'unauthorized' }, 401);
    }
    // Placeholder until admin session tokens exist: only the header is checked.
  }

  try {
    const response = await next();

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
      message: 'An unexpected error occurred.',
    }, 500);
  }
}
