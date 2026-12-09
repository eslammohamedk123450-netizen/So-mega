import { json, isoNow, addDays, clientIp } from '../../_lib/http.js';
import { readConfigRow } from '../../_lib/config.js';
import { sha256Hex } from '../../_lib/hash.js';
import { hitRateLimit, tooMany } from '../../_lib/rate.js';

const DEVICE_ID_RE = /^[0-9a-fA-F]{64}$/;

// POST /api/v1/device - trial registration. Stores the first sighting of a
// device id once and always returns that same firstSeenAt.
export async function onRequest({ request, env }) {
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'access-control-allow-origin': '*',
        'access-control-allow-methods': 'POST, OPTIONS',
        'access-control-allow-headers': 'content-type',
        'access-control-max-age': '86400',
      },
    });
  }
  if (request.method !== 'POST') {
    return json({ error: 'method_not_allowed' }, 405, { allow: 'POST, OPTIONS' });
  }

  const ipHash = (await sha256Hex(clientIp(request))).slice(0, 16);
  const perIp = await hitRateLimit(env.DB, `dev:${ipHash}`, 60, 20);
  if (!perIp.allowed) return tooMany(perIp.retryAfter);
  const global = await hitRateLimit(env.DB, 'dev:global', 60, 900);
  if (!global.allowed) return tooMany(global.retryAfter);

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'invalid_json' }, 400);
  }

  const deviceId = typeof body?.deviceId === 'string' ? body.deviceId.trim() : '';
  if (!DEVICE_ID_RE.test(deviceId)) return json({ error: 'invalid_device_id' }, 400);

  const versionCode = body?.versionCode;
  if (versionCode != null && !(Number.isInteger(versionCode) && versionCode >= 0)) {
    return json({ error: 'invalid_version_code' }, 400);
  }

  const row = await readConfigRow(env.DB);
  if (!row) return json({ error: 'config_unavailable' }, 503);

  const now = isoNow();
  const deviceHash = await sha256Hex(deviceId.toLowerCase());
  const inserted = await env.DB.prepare(
    `INSERT INTO devices (device_hash, version_code, first_seen_at, last_seen_at)
     VALUES (?1, ?2, ?3, ?3)
     ON CONFLICT(device_hash) DO UPDATE SET
       last_seen_at = ?3,
       version_code = COALESCE(?2, devices.version_code)`
  )
    .bind(deviceHash, versionCode ?? null, now)
    .run();

  const stored = await env.DB.prepare('SELECT first_seen_at FROM devices WHERE device_hash = ?1')
    .bind(deviceHash)
    .first();
  if (!stored) return json({ error: 'device_unavailable' }, 503);

  const trialDays = Number(row.trial_days);
  return json({
    firstSeenAt: stored.first_seen_at,
    trialEndsAt: addDays(stored.first_seen_at, trialDays),
    trialDays,
  });
}
