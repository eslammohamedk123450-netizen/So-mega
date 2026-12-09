import { readConfigRow, buildPayload } from '../../_lib/config.js';

// GET /api/v1/config - public, no auth, no parameters, identical for everyone.
export async function onRequest({ request, env }) {
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'access-control-allow-origin': '*',
        'access-control-allow-methods': 'GET, OPTIONS',
        'access-control-max-age': '86400',
      },
    });
  }
  if (request.method !== 'GET') {
    return new Response(JSON.stringify({ error: 'method_not_allowed' }), {
      status: 405,
      headers: { 'content-type': 'application/json; charset=utf-8', allow: 'GET, OPTIONS', 'cache-control': 'no-store' },
    });
  }

  const row = await readConfigRow(env.DB);
  if (!row) {
    return new Response(JSON.stringify({ error: 'config_unavailable' }), {
      status: 503,
      headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
    });
  }

  const payload = buildPayload(row);
  const maxAge = Math.max(0, Number(row.cache_seconds) || 0);
  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': `public, max-age=${maxAge}, s-maxage=${maxAge}, stale-while-revalidate=86400`,
      'access-control-allow-origin': '*',
      'x-content-type-options': 'nosniff',
    },
  });
}
