import { sha256Hex, randomToken } from './hash.js';
import { isoNow } from './http.js';

export const SESSION_HOURS = 12;
export const COOKIE_NAME = 'sm_panel';
const COOKIE_PATH = '/panel';

export function sessionCookie(token, maxAgeSeconds) {
  return `${COOKIE_NAME}=${token}; Path=${COOKIE_PATH}; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAgeSeconds}`;
}

export function clearCookie() {
  return `${COOKIE_NAME}=; Path=${COOKIE_PATH}; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;
}

function readCookie(request, name) {
  const header = request.headers.get('cookie') || '';
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx < 0) continue;
    if (part.slice(0, idx).trim() === name) return part.slice(idx + 1).trim();
  }
  return '';
}

function tokenOf(request) {
  const cookie = readCookie(request, COOKIE_NAME);
  if (cookie) return cookie;
  const auth = request.headers.get('authorization') || '';
  return auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
}

export async function createSession(env, request, ipHash) {
  const token = randomToken(32);
  const tokenHash = await sha256Hex(token);
  const created = isoNow();
  const expires = new Date(Date.parse(created) + SESSION_HOURS * 3600000).toISOString();
  await env.DB.prepare('INSERT INTO panel_sessions (token_hash, created_at, expires_at, ip_hash) VALUES (?1, ?2, ?3, ?4)')
    .bind(tokenHash, created, expires, ipHash)
    .run();
  await env.DB.prepare('DELETE FROM panel_sessions WHERE expires_at < ?1').bind(created).run();
  return { token, expiresAt: expires, maxAge: SESSION_HOURS * 3600 };
}

export async function readSession(env, request) {
  const token = tokenOf(request);
  if (!token) return null;
  const tokenHash = await sha256Hex(token);
  const row = await env.DB.prepare('SELECT token_hash, expires_at FROM panel_sessions WHERE token_hash = ?1').bind(tokenHash).first();
  if (!row) return null;
  if (Date.parse(row.expires_at) < Date.now()) {
    await env.DB.prepare('DELETE FROM panel_sessions WHERE token_hash = ?1').bind(tokenHash).run();
    return null;
  }
  return { tokenHash, expiresAt: row.expires_at };
}

export async function destroySession(env, request) {
  const token = tokenOf(request);
  if (!token) return;
  await env.DB.prepare('DELETE FROM panel_sessions WHERE token_hash = ?1').bind(await sha256Hex(token)).run();
}

export async function audit(env, action, detail) {
  await env.DB.prepare('INSERT INTO panel_audit (ts, action, detail) VALUES (?1, ?2, ?3)')
    .bind(isoNow(), action, detail == null ? null : String(detail).slice(0, 500))
    .run();
}
