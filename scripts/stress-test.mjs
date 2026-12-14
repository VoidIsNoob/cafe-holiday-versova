#!/usr/bin/env node
// Zero-dependency load test for cafe-holiday-v2.
// Run `npx wrangler pages dev public --port 8788` first, then:
//   node scripts/stress-test.mjs --base http://127.0.0.1:8788 --concurrency 50

const args = process.argv.slice(2);
const opts = { base: 'http://127.0.0.1:8788', concurrency: 50 };
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === '--base') opts.base = args[++i];
  else if (args[i] === '--concurrency') opts.concurrency = Number(args[++i]);
}

const base = opts.base.replace(/\/$/, '');
const concurrency = Math.max(1, opts.concurrency | 0);

function phoneFor(n) {
  const suffix = String(9000000000 + (n % 1000000000));
  return '9' + suffix.slice(1);
}

function reservationPayload(n) {
  return {
    name: 'Load Test ' + n,
    phone: phoneFor(n),
    date: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
    time: '19:00',
    guests: 2,
    consent: true,
    age_confirm: true,
    note: 'stress test',
    source_path: '/',
  };
}

async function post(path, body, headers = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(base + path, {
      method: 'POST',
      headers: { 'content-type': 'application/json', ...headers },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const text = await res.text();
    let data = null;
    try { data = JSON.parse(text); } catch { data = { raw: text }; }
    return { status: res.status, data };
  } catch (err) {
    return { status: 0, data: { error: err && err.name === 'AbortError' ? 'timeout' : 'network_error' } };
  } finally {
    clearTimeout(timer);
  }
}

async function runBatch(items, fn) {
  const results = [];
  let index = 0;
  async function worker() {
    while (index < items.length) {
      const current = index++;
      results[current] = await fn(items[current], current);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, worker));
  return results;
}

async function main() {
  console.log(`Base: ${base}`);
  console.log(`Concurrency: ${concurrency}`);
  console.log('');

  // 1. Reservation burst
  const items = Array.from({ length: concurrency }, (_, i) => i + 1);
  const reservations = await runBatch(items, (n) => post('/api/reservations', reservationPayload(n)));
  const counts = {};
  for (const r of reservations) counts[r.status] = (counts[r.status] || 0) + 1;
  console.log('Reservation burst status counts:', counts);
  const serverErrors = reservations.filter((r) => r.status >= 500 || r.status === 0).length;
  const rateLimited = reservations.filter((r) => r.status === 429).length;
  console.log(`  5xx/network: ${serverErrors}, 429: ${rateLimited}`);

  // 2. Idempotency check
  const key = 'stress-idempotency-' + Date.now();
  const first = await post('/api/reservations', reservationPayload(concurrency + 1), { 'Idempotency-Key': key });
  const second = await post('/api/reservations', reservationPayload(concurrency + 2), { 'Idempotency-Key': key });
  const idempotent = first.status === second.status && first.data && second.data && first.data.reference === second.data.reference;
  console.log(`Idempotency: first=${first.status} ${first.data && first.data.reference}, second=${second.status} ${second.data && second.data.reference} -> ${idempotent ? 'PASS' : 'FAIL'}`);

  // 3. IDOR rejection: lookup with a phone that does not match
  const ref = (reservations.find((r) => r.status === 201) || {}).data?.reference;
  if (ref) {
    const idor = await post('/api/bookings/lookup', { booking_code: ref, phone: '9999999999' });
    console.log(`IDOR lookup with wrong phone: ${idor.status} (expect 404) -> ${idor.status === 404 ? 'PASS' : 'FAIL'}`);
  } else {
    console.log('IDOR check skipped: no successful booking to probe.');
  }

  // 4. Health probe
  const health = await fetch(base + '/api/health').then((r) => r.json()).catch((e) => ({ error: String(e) }));
  console.log('Health:', health);

  console.log('');
  if (serverErrors > 0) {
    console.log('RESULT: FAIL (server errors or timeouts present)');
    process.exitCode = 1;
  } else {
    console.log('RESULT: PASS (no 5xx/network errors)');
  }
}

main();