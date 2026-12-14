-- 0003: Privacy and Consent tracking.
-- RECORDING consent categories per DPDP / GDPR.

CREATE TABLE IF NOT EXISTS consent_logs (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  consent_id    TEXT    NOT NULL, -- anonymous ID for the device
  categories    TEXT    NOT NULL, -- comma-separated (e.g., 'essential,analytics,marketing')
  policy_version TEXT   NOT NULL, -- version of policy accepted
  ip_masked     TEXT    NOT NULL, -- masked IP for logging
  user_agent    TEXT    NOT NULL,
  created_at    TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_consent_logs_at ON consent_logs (created_at);
