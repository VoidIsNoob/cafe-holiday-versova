-- 0001: reservation requests for Cafe Holiday Versova.
-- Apply locally:  npx wrangler d1 migrations apply cafe-holiday --local
-- Apply remotely: npx wrangler d1 migrations apply cafe-holiday --remote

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

CREATE INDEX IF NOT EXISTS idx_reservation_requests_created
  ON reservation_requests (created_at);

CREATE INDEX IF NOT EXISTS idx_reservation_requests_visit
  ON reservation_requests (visit_date, visit_time);
