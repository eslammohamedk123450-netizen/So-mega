-- So Mega: D1 schema. Apply with: npx wrangler d1 execute somega --remote --file=schema.sql
-- The Worker/Pages Functions never validate licences and never decrypt the signing key.

CREATE TABLE IF NOT EXISTS config (
  id                 INTEGER PRIMARY KEY CHECK (id = 1),
  schema_version     INTEGER NOT NULL DEFAULT 1,
  cache_seconds      INTEGER NOT NULL DEFAULT 21600,
  latest_version_code INTEGER NOT NULL DEFAULT 51,
  latest_version_name TEXT    NOT NULL DEFAULT '1.3.22',
  min_version_code   INTEGER NOT NULL DEFAULT 0,
  trial_days         INTEGER NOT NULL DEFAULT 30,
  trial_enforced     INTEGER NOT NULL DEFAULT 1,
  pro_price_minor    INTEGER NOT NULL DEFAULT 9900,
  pro_currency       TEXT    NOT NULL DEFAULT 'EGP',
  pro_price_label    TEXT    NOT NULL DEFAULT '99 جنيه',
  pro_contact_url    TEXT    NOT NULL DEFAULT 'https://wa.me/201093629700',
  notice_enabled     INTEGER NOT NULL DEFAULT 0,
  notice_title       TEXT    NOT NULL DEFAULT '',
  notice_body        TEXT    NOT NULL DEFAULT '',
  notice_url         TEXT,
  notice_starts_at   TEXT,
  notice_ends_at     TEXT,
  updated_at         TEXT    NOT NULL
);

INSERT OR IGNORE INTO config (id, updated_at)
VALUES (1, strftime('%Y-%m-%dT%H:%M:%fZ','now'));

-- Trial enforcement: first sighting of a device id is kept forever.
CREATE TABLE IF NOT EXISTS devices (
  device_hash    TEXT PRIMARY KEY,
  version_code   INTEGER,
  first_seen_at  TEXT NOT NULL,
  last_seen_at   TEXT NOT NULL
);

-- Panel bookkeeping only. The app never reads this table and the server never
-- sees a working code: only a SHA-256 of it.
CREATE TABLE IF NOT EXISTS licences (
  id          TEXT PRIMARY KEY,
  code_sha256 TEXT NOT NULL UNIQUE,
  unit        TEXT NOT NULL,
  count       INTEGER NOT NULL,
  issued_at   TEXT NOT NULL,
  expiry_at   TEXT,
  serial      TEXT NOT NULL,
  note        TEXT,
  created_at  TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS licences_issued_at ON licences (issued_at DESC);

-- Simple per-IP counters for the public device endpoint and the panel login.
CREATE TABLE IF NOT EXISTS rate_limits (
  bucket       TEXT PRIMARY KEY,
  window_start INTEGER NOT NULL,
  hits         INTEGER NOT NULL
);

-- Panel auth: password verifier only (PBKDF2-SHA256). The encryption key for the
-- signing key is derived in the browser and never reaches this table.
CREATE TABLE IF NOT EXISTS panel_auth (
  id         INTEGER PRIMARY KEY CHECK (id = 1),
  salt       TEXT NOT NULL,
  iterations INTEGER NOT NULL,
  verifier   TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS panel_sessions (
  token_hash TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  ip_hash    TEXT
);

-- Opaque encrypted private key blob. The server stores and returns bytes; it has
-- no way to derive the password key.
CREATE TABLE IF NOT EXISTS panel_keys (
  id             INTEGER PRIMARY KEY CHECK (id = 1),
  ciphertext     TEXT NOT NULL,
  iv             TEXT NOT NULL,
  kdf_salt       TEXT NOT NULL,
  kdf_iterations INTEGER NOT NULL,
  alg            TEXT NOT NULL,
  public_jwk     TEXT,
  created_at     TEXT NOT NULL,
  updated_at     TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS panel_audit (
  id     INTEGER PRIMARY KEY AUTOINCREMENT,
  ts     TEXT NOT NULL,
  action TEXT NOT NULL,
  detail TEXT
);
