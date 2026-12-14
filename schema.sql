-- Cafe Holiday Versova: reservation requests.
-- Applied with: npx wrangler d1 execute cafe-holiday --file=schema.sql --remote
-- Keep migrations/ in sync for versioned deploys.

CREATE TABLE IF NOT EXISTS reservation_requests (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  reference     TEXT    NOT NULL UNIQUE,
  guest_name    TEXT    NOT NULL CHECK (length(guest_name) BETWEEN 2 AND 60),
  phone         TEXT    NOT NULL CHECK (length(phone) BETWEEN 10 AND 14),
  visit_date    TEXT    NOT NULL CHECK (visit_date GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  visit_time    TEXT    NOT NULL,
  party_size    INTEGER NOT NULL CHECK (party_size BETWEEN 1 AND 20),
  note          TEXT    NOT NULL DEFAULT '',
  source_path   TEXT    NOT NULL DEFAULT '/',
  utm_source    TEXT    NOT NULL DEFAULT '',
  utm_medium    TEXT    NOT NULL DEFAULT '',
  utm_campaign  TEXT    NOT NULL DEFAULT '',
  status        TEXT    NOT NULL DEFAULT 'new',
  created_at    TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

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
  last_hit    INTEGER NOT NULL,
  PRIMARY KEY (ip, route)
);

CREATE TABLE IF NOT EXISTS security_audit_logs (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  event_type  TEXT    NOT NULL,
  actor       TEXT    NOT NULL,
  details     TEXT    NOT NULL,
  ip          TEXT    NOT NULL,
  created_at  TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_audit_logs_type ON security_audit_logs (event_type);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON security_audit_logs (created_at);


CREATE INDEX IF NOT EXISTS idx_reservation_requests_created
  ON reservation_requests (created_at);

CREATE INDEX IF NOT EXISTS idx_reservation_requests_visit
  ON reservation_requests (visit_date, visit_time);

CREATE TABLE IF NOT EXISTS consent_logs (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  consent_id    TEXT    NOT NULL,
  categories    TEXT    NOT NULL,
  policy_version TEXT   NOT NULL,
  ip_masked     TEXT    NOT NULL,
  user_agent    TEXT    NOT NULL,
  created_at    TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_consent_logs_at ON consent_logs (created_at);


-- Optional hygiene job, run from a scheduled worker or by hand:
-- DELETE FROM reservation_requests
--  WHERE created_at < strftime('%Y-%m-%dT%H:%M:%SZ', 'now', '-90 days');

-- Composite indexes (see migrations/0002_indexes.sql)
CREATE INDEX IF NOT EXISTS idx_reservation_requests_reference_phone
  ON reservation_requests (reference, phone);

CREATE INDEX IF NOT EXISTS idx_reservation_requests_date_status
  ON reservation_requests (visit_date, status);

CREATE INDEX IF NOT EXISTS idx_api_rate_limits_route_last_hit
  ON api_rate_limits (route, last_hit);

CREATE TABLE IF NOT EXISTS idempotency_keys (
  key            TEXT    NOT NULL PRIMARY KEY,
  response_json  TEXT    NOT NULL,
  status_code    INTEGER NOT NULL DEFAULT 200,
  created_at     INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_idempotency_keys_created
  ON idempotency_keys (created_at);
