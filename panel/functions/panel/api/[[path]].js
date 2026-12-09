import { json, clientIp, isoNow } from '../../_lib/http.js';
import { sha256Hex, pbkdf2Hex, timingSafeEqual, randomToken } from '../../_lib/hash.js';
import { hitRateLimit, tooMany } from '../../_lib/rate.js';
import { createSession, readSession, destroySession, audit, sessionCookie, clearCookie } from '../../_lib/session.js';
import { readConfigRow, buildPayload, validateConfig } from '../../_lib/config.js';

const PBKDF2_ITERATIONS = 100000; // Workers caps PBKDF2 at 100k iterations
const MIN_PASSWORD = 12;
const PIN_MIN = 6;
const PIN_MAX = 12;
const LOCK_FAILS = 5;
const LOCK_MINUTES = 15;
const CHALLENGE_MINUTES = 10;

function sameSlug(env, slug) {
  const expected = env.ADMIN_SLUG || '';
  return !!expected && slug.length === expected.length && timingSafeEqual(slug, expected);
}

const normalizeEmail = (v) => String(v == null ? '' : v).trim().toLowerCase();
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) && v.length <= 200;
const cleanPin = (v) => String(v == null ? '' : v).replace(/\s+/g, '');

// The master reset key is the only way back in without us: 200 bits, shown once.
function masterResetKey() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = crypto.getRandomValues(new Uint8Array(40));
  let s = '';
  for (const b of bytes) s += alphabet[b % 32];
  const groups = [];
  for (let i = 0; i < s.length; i += 5) groups.push(s.slice(i, i + 5));
  return groups.join('-');
}
const normalizeRecovery = (v) => String(v == null ? '' : v).toUpperCase().replace(/[^A-Z0-9]/g, '');

async function readAuthRow(env) {
  return env.DB.prepare('SELECT * FROM panel_auth WHERE id = 1').first();
}
async function readPinRow(env) {
  return env.DB.prepare('SELECT * FROM panel_pin WHERE id = 1').first();
}

async function setPassword(env, password, email) {
  const salt = randomToken(16);
  const verifier = await pbkdf2Hex(password, salt, PBKDF2_ITERATIONS);
  await env.DB.prepare(
    `INSERT INTO panel_auth (id, email, salt, iterations, verifier, created_at) VALUES (1, ?1, ?2, ?3, ?4, ?5)
     ON CONFLICT(id) DO UPDATE SET email = ?1, salt = ?2, iterations = ?3, verifier = ?4, created_at = ?5`
  )
    .bind(email, salt, PBKDF2_ITERATIONS, verifier, isoNow())
    .run();
}

async function verifyPassword(env, authRow, password) {
  if (!authRow) return false;
  const candidate = await pbkdf2Hex(password, authRow.salt, Number(authRow.iterations));
  return timingSafeEqual(candidate, authRow.verifier);
}

// ---- the login number -----------------------------------------------------
// Only a PBKDF2-SHA256 verifier is stored, never the number itself.
async function setPin(env, pin) {
  const salt = randomToken(16);
  const verifier = await pbkdf2Hex(pin, salt, PBKDF2_ITERATIONS);
  const rec = masterResetKey();
  const recSalt = randomToken(16);
  const recVerifier = await pbkdf2Hex(normalizeRecovery(rec), recSalt, PBKDF2_ITERATIONS);
  await env.DB.prepare(
    `INSERT INTO panel_pin (id, salt, iterations, verifier, recovery_salt, recovery_verifier, recovery_used_at, updated_at)
     VALUES (1, ?1, ?2, ?3, ?4, ?5, NULL, ?6)
     ON CONFLICT(id) DO UPDATE SET salt = ?1, iterations = ?2, verifier = ?3, recovery_salt = ?4,
       recovery_verifier = ?5, recovery_used_at = NULL, updated_at = ?6`
  )
    .bind(salt, PBKDF2_ITERATIONS, verifier, recSalt, recVerifier, isoNow())
    .run();
  return rec;
}

async function verifyPin(env, pinRow, pin) {
  if (!pinRow) return false;
  const candidate = await pbkdf2Hex(pin, pinRow.salt, Number(pinRow.iterations));
  return timingSafeEqual(candidate, pinRow.verifier);
}

async function verifyRecovery(env, pinRow, code) {
  if (!pinRow || !pinRow.recovery_verifier || !pinRow.recovery_salt) return false;
  if (pinRow.recovery_used_at) return false;
  const candidate = await pbkdf2Hex(normalizeRecovery(code), pinRow.recovery_salt, Number(pinRow.iterations));
  return timingSafeEqual(candidate, pinRow.recovery_verifier);
}

// ---- lockout: five wrong numbers lock the account and the IP for 15 minutes --
const lockScopes = (ipHash) => ['acct', `ip:${ipHash}`];

async function lockedFor(env, scopes) {
  const rows = await env.DB.prepare(
    `SELECT scope, locked_until FROM panel_lockouts WHERE scope IN (${scopes.map((_, i) => `?${i + 1}`).join(',')})`
  )
    .bind(...scopes)
    .all();
  const now = Date.now();
  let retry = 0;
  for (const r of rows.results || []) {
    if (r.locked_until && Date.parse(r.locked_until) > now) {
      retry = Math.max(retry, Math.ceil((Date.parse(r.locked_until) - now) / 1000));
    }
  }
  return retry;
}

async function noteFailure(env, scopes) {
  const now = Date.now();
  for (const scope of scopes) {
    const row = await env.DB.prepare('SELECT fails, locked_until FROM panel_lockouts WHERE scope = ?1').bind(scope).first();
    let fails = Number(row?.fails || 0) + 1;
    let lockedUntil = row?.locked_until && Date.parse(row.locked_until) > now ? row.locked_until : null;
    if (fails >= LOCK_FAILS) {
      lockedUntil = new Date(now + LOCK_MINUTES * 60000).toISOString();
      fails = 0;
    }
    await env.DB.prepare(
      `INSERT INTO panel_lockouts (scope, fails, locked_until, updated_at) VALUES (?1, ?2, ?3, ?4)
       ON CONFLICT(scope) DO UPDATE SET fails = ?2, locked_until = ?3, updated_at = ?4`
    )
      .bind(scope, fails, lockedUntil, isoNow())
      .run();
  }
}

async function clearFailures(env, scopes) {
  for (const scope of scopes) {
    await env.DB.prepare('DELETE FROM panel_lockouts WHERE scope = ?1').bind(scope).run();
  }
}

// ---- short-lived challenge between the password step and the number step ----
async function createChallenge(env, ipHash) {
  const token = randomToken(32);
  const expiresAt = new Date(Date.now() + CHALLENGE_MINUTES * 60000).toISOString();
  await env.DB.prepare('INSERT INTO panel_challenges (token_hash, created_at, expires_at, ip_hash) VALUES (?1, ?2, ?3, ?4)')
    .bind(await sha256Hex(token), isoNow(), expiresAt, ipHash)
    .run();
  await env.DB.prepare('DELETE FROM panel_challenges WHERE expires_at < ?1').bind(isoNow()).run();
  return token;
}

async function readChallenge(env, token) {
  if (!token) return null;
  const hash = await sha256Hex(String(token));
  const row = await env.DB.prepare('SELECT * FROM panel_challenges WHERE token_hash = ?1').bind(hash).first();
  if (!row) return null;
  if (Date.parse(row.expires_at) < Date.now()) {
    await env.DB.prepare('DELETE FROM panel_challenges WHERE token_hash = ?1').bind(hash).run();
    return null;
  }
  return { hash, row };
}

async function dropChallenge(env, hash) {
  await env.DB.prepare('DELETE FROM panel_challenges WHERE token_hash = ?1').bind(hash).run();
}

// Cookie-authenticated writes must come from the panel's own origin.
function sameOrigin(request) {
  const origin = request.headers.get('origin');
  const site = request.headers.get('sec-fetch-site');
  if (!origin) return site === null || site === 'same-origin' || site === 'none';
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

export async function onRequest(ctx) {
  try {
    return await handle(ctx);
  } catch (err) {
    return json({ error: 'server_error', detail: String(err && err.message ? err.message : err).slice(0, 200) }, 500);
  }
}

async function handle({ request, env, params }) {
  const segs = Array.isArray(params.path)
    ? params.path
    : String(params.path || '').split('/').filter(Boolean);
  const slug = String(segs[0] || '');
  if (!sameSlug(env, slug)) return json({ error: 'not_found' }, 404);
  if (request.method === 'OPTIONS') return new Response(null, { status: 204 });
  if (request.method !== 'GET' && !sameOrigin(request)) return json({ error: 'bad_origin' }, 403);

  const action = segs.slice(1).join('/').replace(/\/+$/, '');
  const ipHash = (await sha256Hex(clientIp(request))).slice(0, 16);
  const authRow = await readAuthRow(env);

  // ---- first run: email + password -----------------------------------------
  // The create-account route only exists while the one-time setup secret is
  // unused and no account exists. After that it answers 404 like any unknown
  // path: the flag lives in D1 so it survives redeploys.
  if (action === 'setup') {
    const rl = await hitRateLimit(env.DB, `setup:${ipHash}`, 900, 5);
    if (!rl.allowed) return tooMany(rl.retryAfter);
    if (request.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
    const tokenRow = await env.DB.prepare('SELECT token_hash, used_at FROM panel_setup_token WHERE id = 1').first();
    if (authRow || !tokenRow || tokenRow.used_at) return json({ error: 'not_found' }, 404);
    const body = await request.json().catch(() => null);
    const secret = String(body?.setupSecret == null ? '' : body.setupSecret);
    if (!secret || !timingSafeEqual(await sha256Hex(secret), tokenRow.token_hash)) {
      await audit(env, 'setup_bad_secret', ipHash);
      return json({ error: 'not_found' }, 404);
    }
    const email = normalizeEmail(body?.email);
    const password = typeof body?.password === 'string' ? body.password : '';
    if (!isEmail(email)) return json({ error: 'invalid_email' }, 400);
    if (password.length < MIN_PASSWORD) return json({ error: 'password_too_short', min: MIN_PASSWORD }, 400);
    await setPassword(env, password, email);
    await env.DB.prepare('UPDATE panel_setup_token SET used_at = ?1 WHERE id = 1').bind(isoNow()).run();
    const challenge = await createChallenge(env, ipHash);
    await audit(env, 'setup', ipHash);
    return json({ next: 'pin', challenge, pinMin: PIN_MIN });
  }

  // Whether a first-run setup is still possible, for the panel shell only.
  if (action === 'setup-state') {
    const tokenRow = await env.DB.prepare('SELECT used_at FROM panel_setup_token WHERE id = 1').first();
    const open = !authRow && !!tokenRow && !tokenRow.used_at;
    return json({ open });
  }

  // ---- set the login number (first run, or after a recovery reset) ---------
  if (action === 'pin/set') {
    if (request.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
    const body = await request.json().catch(() => null);
    const found = await readChallenge(env, body?.challenge);
    if (!found) return json({ error: 'challenge_expired' }, 401);
    const pin = cleanPin(body?.pin);
    if (!/^\d+$/.test(pin) || pin.length < PIN_MIN || pin.length > PIN_MAX) {
      return json({ error: 'invalid_pin', min: PIN_MIN, max: PIN_MAX }, 400);
    }
    if (!authRow) return json({ error: 'not_configured' }, 409);
    const rec = await setPin(env, pin);
    await dropChallenge(env, found.hash);
    await clearFailures(env, lockScopes(ipHash));
    const session = await createSession(env, request, ipHash);
    await audit(env, 'pin_set', ipHash);
    return json(
      { ok: true, masterResetKey: rec, expiresAt: session.expiresAt, email: authRow.email },
      200,
      { 'set-cookie': sessionCookie(session.token, session.maxAge) }
    );
  }

  // ---- step 1: email + password -------------------------------------------
  if (action === 'login') {
    if (request.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
    const rl = await hitRateLimit(env.DB, `login:${ipHash}`, 600, 8);
    if (!rl.allowed) return tooMany(rl.retryAfter);
    const body = await request.json().catch(() => null);
    const email = normalizeEmail(body?.email);
    const password = typeof body?.password === 'string' ? body.password : '';
    if (!authRow) return json({ error: 'not_configured' }, 409);
    const passOk = await verifyPassword(env, authRow, password);
    const emailOk = !authRow.email || normalizeEmail(authRow.email) === email;
    if (!passOk || !emailOk) {
      await audit(env, 'login_failed', ipHash);
      return json({ error: 'invalid_credentials' }, 401);
    }
    const challenge = await createChallenge(env, ipHash);
    await audit(env, 'password_ok', ipHash);
    return json({ next: 'pin', challenge, pinMin: PIN_MIN });
  }

  // ---- step 2: the number --------------------------------------------------
  if (action === 'login/verify') {
    if (request.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
    const scopes = lockScopes(ipHash);
    const locked = await lockedFor(env, scopes);
    if (locked) return tooMany(locked);
    const body = await request.json().catch(() => null);
    const found = await readChallenge(env, body?.challenge);
    if (!found) return json({ error: 'challenge_expired' }, 401);
    const pinRow = await readPinRow(env);
    const pin = cleanPin(body?.pin);
    if (!pinRow) return json({ error: 'not_configured' }, 409);
    if (!(await verifyPin(env, pinRow, pin))) {
      await noteFailure(env, scopes);
      const retry = await lockedFor(env, scopes);
      await audit(env, 'pin_failed', ipHash);
      return json({ error: 'invalid_pin', lockedFor: retry || null }, retry ? 429 : 401, retry ? { 'retry-after': String(retry) } : {});
    }
    await dropChallenge(env, found.hash);
    await clearFailures(env, scopes);
    const session = await createSession(env, request, ipHash);
    await audit(env, 'login', ipHash);
    return json(
      { ok: true, expiresAt: session.expiresAt, email: authRow?.email ?? null },
      200,
      { 'set-cookie': sessionCookie(session.token, session.maxAge) }
    );
  }

  // ---- master reset: email + password + master reset key ------------------
  // Sets a new number and a new password, and issues a fresh master reset key.
  if (action === 'login/reset') {
    if (request.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
    const scopes = lockScopes(ipHash);
    const locked = await lockedFor(env, scopes);
    if (locked) return tooMany(locked);
    const rl = await hitRateLimit(env.DB, `reset:${ipHash}`, 900, 6);
    if (!rl.allowed) return tooMany(rl.retryAfter);
    const body = await request.json().catch(() => null);
    const email = normalizeEmail(body?.email);
    const password = typeof body?.password === 'string' ? body.password : '';
    const pinRow = await readPinRow(env);
    if (!authRow || !pinRow) return json({ error: 'not_configured' }, 409);
    const emailOk = !authRow.email || normalizeEmail(authRow.email) === email;
    const passOk = await verifyPassword(env, authRow, password);
    const keyOk = await verifyRecovery(env, pinRow, body?.masterResetKey);
    if (!emailOk || !passOk || !keyOk) {
      await noteFailure(env, scopes);
      const retry = await lockedFor(env, scopes);
      await audit(env, 'reset_failed', ipHash);
      return json({ error: 'invalid_reset', lockedFor: retry || null }, retry ? 429 : 401, retry ? { 'retry-after': String(retry) } : {});
    }
    const pin = cleanPin(body?.pin);
    if (!/^\d+$/.test(pin) || pin.length < PIN_MIN || pin.length > PIN_MAX) {
      return json({ error: 'invalid_pin', min: PIN_MIN, max: PIN_MAX }, 400);
    }
    const newPassword = typeof body?.newPassword === 'string' ? body.newPassword : '';
    if (newPassword.length < MIN_PASSWORD) return json({ error: 'password_too_short', min: MIN_PASSWORD }, 400);
    await setPassword(env, newPassword, authRow.email);
    const rec = await setPin(env, pin);
    await clearFailures(env, scopes);
    await env.DB.prepare('DELETE FROM panel_sessions').run();
    const session = await createSession(env, request, ipHash);
    await audit(env, 'master_reset', ipHash);
    return json(
      { ok: true, masterResetKey: rec, expiresAt: session.expiresAt, email: authRow.email },
      200,
      { 'set-cookie': sessionCookie(session.token, session.maxAge) }
    );
  }

  // ---- everything below needs a session ------------------------------------
  const session = await readSession(env, request);
  if (!session) return json({ error: 'unauthorized' }, 401);

  if (action === 'session') {
    const key = await env.DB.prepare('SELECT public_jwk, updated_at FROM panel_keys WHERE id = 1').first();
    const pinRow = await readPinRow(env);
    return json({
      ok: true,
      email: authRow?.email ?? null,
      expiresAt: session.expiresAt,
      hasPassword: !!authRow,
      hasPin: !!pinRow,
      hasKey: !!key,
      publicJwk: key?.public_jwk ?? null,
      keyUpdatedAt: key?.updated_at ?? null,
    });
  }

  if (action === 'logout') {
    await destroySession(env, request);
    return json({ ok: true }, 200, { 'set-cookie': clearCookie() });
  }

  // ---- change the login number from inside the panel -----------------------
  if (action === 'pin') {
    if (request.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
    const body = await request.json().catch(() => null);
    const current = typeof body?.currentPassword === 'string' ? body.currentPassword : '';
    if (!(await verifyPassword(env, authRow, current))) return json({ error: 'invalid_credentials' }, 401);
    const pin = cleanPin(body?.pin);
    if (!/^\d+$/.test(pin) || pin.length < PIN_MIN || pin.length > PIN_MAX) {
      return json({ error: 'invalid_pin', min: PIN_MIN, max: PIN_MAX }, 400);
    }
    const rec = await setPin(env, pin);
    await audit(env, 'pin_change', ipHash);
    return json({ ok: true, masterResetKey: rec });
  }

  if (action === 'config') {
    if (request.method === 'GET') {
      const row = await readConfigRow(env.DB);
      return json({
        config: {
          schemaVersion: row.schema_version,
          cacheSeconds: row.cache_seconds,
          latestVersionCode: row.latest_version_code,
          latestVersionName: row.latest_version_name,
          minVersionCode: row.min_version_code,
          trialDays: row.trial_days,
          trialEnforced: !!row.trial_enforced,
          proPriceMinor: row.pro_price_minor,
          proCurrency: row.pro_currency,
          proPriceLabel: row.pro_price_label,
          proContactUrl: row.pro_contact_url,
          noticeEnabled: !!row.notice_enabled,
          noticeTitle: row.notice_title ?? '',
          noticeBody: row.notice_body ?? '',
          noticeUrl: row.notice_url,
          noticeStartsAt: row.notice_starts_at,
          noticeEndsAt: row.notice_ends_at,
        },
        published: buildPayload(row),
        updatedAt: row.updated_at,
      });
    }
    if (request.method === 'PUT') {
      const body = await request.json().catch(() => null);
      const result = validateConfig(body?.config ?? body);
      if (!result.ok) return json({ error: 'invalid_config', errors: result.errors }, 400);
      const v = result.value;
      await env.DB.prepare(
        `UPDATE config SET
           schema_version = ?1, cache_seconds = ?2, latest_version_code = ?3, latest_version_name = ?4,
           min_version_code = ?5, trial_days = ?6, trial_enforced = ?7, pro_price_minor = ?8,
           pro_currency = ?9, pro_price_label = ?10, pro_contact_url = ?11, notice_enabled = ?12,
           notice_title = ?13, notice_body = ?14, notice_url = ?15, notice_starts_at = ?16,
           notice_ends_at = ?17, updated_at = ?18
         WHERE id = 1`
      )
        .bind(
          v.schemaVersion, v.cacheSeconds, v.latestVersionCode, v.latestVersionName, v.minVersionCode,
          v.trialDays, v.trialEnforced ? 1 : 0, v.proPriceMinor, v.proCurrency, v.proPriceLabel,
          v.proContactUrl, v.noticeEnabled ? 1 : 0, v.noticeTitle, v.noticeBody, v.noticeUrl,
          v.noticeStartsAt, v.noticeEndsAt, isoNow()
        )
        .run();
      await audit(env, 'config_update', ipHash);
      const row = await readConfigRow(env.DB);
      return json({ ok: true, published: buildPayload(row) });
    }
    return json({ error: 'method_not_allowed' }, 405);
  }

  if (action === 'licences') {
    if (request.method === 'GET') {
      const rows = await env.DB.prepare(
        'SELECT id, code_sha256, unit, count, issued_at, expiry_at, serial, note, created_at FROM licences ORDER BY issued_at DESC LIMIT 200'
      ).all();
      return json({ licences: rows.results ?? [] });
    }
    if (request.method === 'POST') {
      const body = await request.json().catch(() => null);
      const code = typeof body?.code === 'string' ? body.code.trim() : '';
      const unit = typeof body?.unit === 'string' ? body.unit.trim() : '';
      const count = body?.count;
      const serial = typeof body?.serial === 'string' ? body.serial.trim() : '';
      if (!code || !unit || !serial || !Number.isInteger(count) || count < 1) {
        return json({ error: 'invalid_licence' }, 400);
      }
      const codeHash = await sha256Hex(code);
      const issuedAt = typeof body?.issuedAt === 'string' && body.issuedAt ? body.issuedAt : isoNow();
      const expiryAt = typeof body?.expiryAt === 'string' && body.expiryAt ? body.expiryAt : null;
      const note = typeof body?.note === 'string' ? body.note.slice(0, 300) : null;
      try {
        await env.DB.prepare(
          'INSERT INTO licences (id, code_sha256, unit, count, issued_at, expiry_at, serial, note, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)'
        )
          .bind(randomToken(12), codeHash, unit, count, issuedAt, expiryAt, serial, note, isoNow())
          .run();
      } catch (err) {
        return json({ error: 'duplicate_or_invalid', detail: String(err?.message || err) }, 409);
      }
      await audit(env, 'licence_issue', `${serial} ${unit}/${count}`);
      return json({ ok: true, codeSha256: codeHash });
    }
    if (request.method === 'DELETE') {
      const id = new URL(request.url).searchParams.get('id') || '';
      if (!id) return json({ error: 'missing_id' }, 400);
      await env.DB.prepare('DELETE FROM licences WHERE id = ?1').bind(id).run();
      await audit(env, 'licence_delete', id);
      return json({ ok: true });
    }
    return json({ error: 'method_not_allowed' }, 405);
  }

  if (action === 'key') {
    if (request.method === 'GET') {
      const row = await env.DB.prepare(
        'SELECT ciphertext, iv, kdf_salt, kdf_iterations, alg, public_jwk, created_at, updated_at FROM panel_keys WHERE id = 1'
      ).first();
      if (!row) return json({ key: null });
      return json({
        key: {
          ciphertext: row.ciphertext,
          iv: row.iv,
          kdfSalt: row.kdf_salt,
          kdfIterations: row.kdf_iterations,
          alg: row.alg,
          publicJwk: row.public_jwk,
          createdAt: row.created_at,
          updatedAt: row.updated_at,
        },
      });
    }
    if (request.method === 'PUT') {
      const body = await request.json().catch(() => null);
      const k = body?.key ?? {};
      const ok =
        typeof k.ciphertext === 'string' && k.ciphertext.length > 0 &&
        typeof k.iv === 'string' && k.iv.length > 0 &&
        typeof k.kdfSalt === 'string' && k.kdfSalt.length > 0 &&
        Number.isInteger(k.kdfIterations) && k.kdfIterations >= 100000 &&
        typeof k.alg === 'string' && k.alg.length > 0;
      if (!ok) return json({ error: 'invalid_key_blob' }, 400);
      const existing = await env.DB.prepare('SELECT created_at FROM panel_keys WHERE id = 1').first();
      await env.DB.prepare(
        `INSERT INTO panel_keys (id, ciphertext, iv, kdf_salt, kdf_iterations, alg, public_jwk, created_at, updated_at)
         VALUES (1, ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?7)
         ON CONFLICT(id) DO UPDATE SET ciphertext = ?1, iv = ?2, kdf_salt = ?3, kdf_iterations = ?4,
           alg = ?5, public_jwk = ?6, updated_at = ?7`
      )
        .bind(
          k.ciphertext, k.iv, k.kdfSalt, k.kdfIterations, k.alg,
          typeof k.publicJwk === 'string' ? k.publicJwk : null, isoNow()
        )
        .run();
      await audit(env, existing ? 'key_replace' : 'key_create', ipHash);
      return json({ ok: true });
    }
    return json({ error: 'method_not_allowed' }, 405);
  }

  if (action === 'password') {
    if (request.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
    const body = await request.json().catch(() => null);
    const current = typeof body?.currentPassword === 'string' ? body.currentPassword : '';
    const next = typeof body?.newPassword === 'string' ? body.newPassword : '';
    if (next.length < MIN_PASSWORD) return json({ error: 'password_too_short', min: MIN_PASSWORD }, 400);
    if (!(await verifyPassword(env, authRow, current))) return json({ error: 'invalid_credentials' }, 401);
    await setPassword(env, next, authRow.email);
    await env.DB.prepare('DELETE FROM panel_sessions').run();
    await audit(env, 'password_change', ipHash);
    const fresh = await createSession(env, request, ipHash);
    return json(
      { ok: true, expiresAt: fresh.expiresAt },
      200,
      { 'set-cookie': sessionCookie(fresh.token, fresh.maxAge) }
    );
  }

  if (action === 'audit') {
    const rows = await env.DB.prepare('SELECT ts, action, detail FROM panel_audit ORDER BY id DESC LIMIT 100').all();
    return json({ events: rows.results ?? [] });
  }

  return json({ error: 'not_found' }, 404);
}
