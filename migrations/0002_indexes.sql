-- 0002_indexes: composite indexes and idempotency support.
-- Run with: npx wrangler d1 execute cafe-holiday --local --file=migrations/0002_indexes.sql

-- Lookup / cancel by reference + phone (IDOR-safe composite key).
CREATE INDEX IF NOT EXISTS idx_reservation_requests_reference_phone
  ON reservation_requests (reference, phone);

-- Admin and status views: by date + status.
CREATE INDEX IF NOT EXISTS idx_reservation_requests_date_status
  ON reservation_requests (visit_date, status);

-- Rate limiter window lookup (route acts as the rate key, last_hit as window start).
CREATE INDEX IF NOT EXISTS idx_api_rate_limits_route_last_hit
  ON api_rate_limits (route, last_hit);

-- Idempotency keys: one row per client key, stores the replayed response.
CREATE TABLE IF NOT EXISTS idempotency_keys (
  key            TEXT    NOT NULL PRIMARY KEY,
  response_json  TEXT    NOT NULL,
  status_code    INTEGER NOT NULL DEFAULT 200,
  created_at     INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_idempotency_keys_created
  ON idempotency_keys (created_at);