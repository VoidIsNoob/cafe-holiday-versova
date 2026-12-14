export async function onRequestGet({ env }) {
  const started = Date.now();
  let dbOk = false;
  try {
    if (env?.DB) {
      await env.DB.prepare('SELECT 1 AS ok').first();
      dbOk = true;
    }
  } catch (err) {
    console.error(JSON.stringify({ level: 'error', route: '/api/health', message: 'db_probe_failed' }));
  }
  const body = {
    ok: dbOk,
    worker: true,
    db: dbOk,
    ms: Date.now() - started,
    at: new Date().toISOString(),
  };
  return new Response(JSON.stringify(body), {
    status: dbOk ? 200 : 503,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
}