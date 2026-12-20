#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{r as e}from"./SqlClient-BGNH7kZk.mjs";import{kc as t}from"./Schema-CJjxrQG8.mjs";var n=t(function*(){let t=yield*e;yield*t`
    CREATE TABLE IF NOT EXISTS provider_session_runtime (
      thread_id TEXT PRIMARY KEY,
      provider_name TEXT NOT NULL,
      adapter_key TEXT NOT NULL,
      runtime_mode TEXT NOT NULL DEFAULT 'full-access',
      status TEXT NOT NULL,
      last_seen_at TEXT NOT NULL,
      resume_cursor_json TEXT,
      runtime_payload_json TEXT
    )
  `,yield*t`
    CREATE INDEX IF NOT EXISTS idx_provider_session_runtime_status
    ON provider_session_runtime(status)
  `,yield*t`
    CREATE INDEX IF NOT EXISTS idx_provider_session_runtime_provider
    ON provider_session_runtime(provider_name)
  `});export{n as default};
//# sourceMappingURL=004_ProviderSessionRuntime-9_4us119.mjs.map