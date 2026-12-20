#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{r as e}from"./SqlClient-BGNH7kZk.mjs";import{kc as t}from"./Schema-CJjxrQG8.mjs";var n=t(function*(){let t=yield*e;(yield*t`
    PRAGMA table_info(provider_session_runtime)
  `).some(e=>e.name===`provider_instance_id`)||(yield*t`
      ALTER TABLE provider_session_runtime
      ADD COLUMN provider_instance_id TEXT
    `),yield*t`
    CREATE INDEX IF NOT EXISTS idx_provider_session_runtime_instance
    ON provider_session_runtime(provider_instance_id)
  `});export{n as default};
//# sourceMappingURL=027_ProviderSessionRuntimeInstanceId-CDxXCXPJ.mjs.map