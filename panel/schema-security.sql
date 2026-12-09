-- So Mega panel security: login number, master reset key, lockouts, setup secret.
-- Apply once with: npx wrangler d1 execute somega --remote --file=schema-security.sql

ALTER TABLE panel_auth ADD COLUMN email TEXT;

-- Login number and master reset key: only PBKDF2-SHA256 verifiers are stored.
CREATE TABLE IF NOT EXISTS panel_pin (
  id                INTEGER PRIMARY KEY CHECK (id = 1),
  salt              TEXT NOT NULL,
  iterations        INTEGER NOT NULL,
  verifier          TEXT NOT NULL,
  recovery_salt     TEXT,
  recovery_verifier TEXT,
  recovery_used_at  TEXT,
  updated_at        TEXT NOT NULL
);

-- Five wrong numbers lock the account ('acct') and the IP ('ip:<hash>') for 15 minutes.
CREATE TABLE IF NOT EXISTS panel_lockouts (
  scope        TEXT PRIMARY KEY,
  fails        INTEGER NOT NULL DEFAULT 0,
  locked_until TEXT,
  updated_at   TEXT NOT NULL
);

-- Short-lived token between the password step and the number step.
CREATE TABLE IF NOT EXISTS panel_challenges (
  token_hash TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  ip_hash    TEXT
);

-- One-time first-run setup secret. Only its hash is stored; once used_at is set
-- the create-account route answers 404 like any unknown path.
CREATE TABLE IF NOT EXISTS panel_setup_token (
  id         INTEGER PRIMARY KEY CHECK (id = 1),
  token_hash TEXT NOT NULL,
  created_at TEXT NOT NULL,
  used_at    TEXT
);
