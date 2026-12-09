// Fixed-window counter in D1. Small volume (app launches, panel logins), one
// UPSERT per call, so it stays cheap.
export async function hitRateLimit(db, bucket, windowSeconds, max) {
  const now = Math.floor(Date.now() / 1000);
  const windowStart = now - (now % windowSeconds);
  const row = await db
    .prepare(
      `INSERT INTO rate_limits (bucket, window_start, hits) VALUES (?1, ?2, 1)
       ON CONFLICT(bucket) DO UPDATE SET
         hits = CASE WHEN rate_limits.window_start = ?2 THEN rate_limits.hits + 1 ELSE 1 END,
         window_start = ?2
       RETURNING hits`
    )
    .bind(bucket, windowStart)
    .first();
  const hits = Number(row?.hits ?? 1);
  return {
    allowed: hits <= max,
    hits,
    retryAfter: windowStart + windowSeconds - now,
  };
}

export function tooMany(retryAfter) {
  return new Response(JSON.stringify({ error: 'rate_limited' }), {
    status: 429,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'retry-after': String(Math.max(1, retryAfter)),
      'cache-control': 'no-store',
    },
  });
}
