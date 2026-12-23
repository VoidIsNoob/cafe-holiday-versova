import { json } from './_security.js';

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
  return json(
    {
      ok: dbOk,
      worker: true,
      db: dbOk,
      ms: Date.now() - started,
      at: new Date().toISOString(),
    },
    dbOk ? 200 : 503
  );
}
