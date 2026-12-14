-- 0002: Security, Auth, and Audit tables.
-- India's CERT-In compliant logging (180 days retention).

CREATE TABLE IF NOT EXISTS users (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  username      TEXT    NOT NULL UNIQUE,
  password_hash TEXT    NOT NULL,
  salt          TEXT    NOT NULL,
  role          TEXT    NOT NULL DEFAULT 'staff' CHECK (role IN ('admin', 'staff')),
  created_at    TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

CREATE TABLE IF NOT EXISTS api_rate_limits (
  ip          TEXT    NOT NULL,
  route       TEXT    NOT NULL,
  hits        INTEGER NOT NULL DEFAULT 1,
  last_hit    INTEGER NOT NULL, -- Unix timestamp
  PRIMARY KEY (ip, route)
);

CREATE TABLE IF NOT EXISTS security_audit_logs (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  event_type  TEXT    NOT NULL, -- LOGIN_SUCCESS, LOGIN_FAIL, BOOKING_CANCEL, etc.
  actor       TEXT    NOT NULL, -- user_id, 'guest', or 'system'
  details     TEXT    NOT NULL, -- JSON or string
  ip          TEXT    NOT NULL,
  created_at  TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_audit_logs_type ON security_audit_logs (event_type);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON security_audit_logs (created_at);
