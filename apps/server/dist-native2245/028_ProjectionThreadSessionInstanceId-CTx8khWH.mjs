#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{r as e}from"./SqlClient-BGNH7kZk.mjs";import{kc as t}from"./Schema-CJjxrQG8.mjs";var n=t(function*(){let t=yield*e;(yield*t`
    PRAGMA table_info(projection_thread_sessions)
  `).some(e=>e.name===`provider_instance_id`)||(yield*t`
      ALTER TABLE projection_thread_sessions
      ADD COLUMN provider_instance_id TEXT
    `),yield*t`
    CREATE INDEX IF NOT EXISTS idx_projection_thread_sessions_instance
    ON projection_thread_sessions(provider_instance_id)
  `});export{n as default};
//# sourceMappingURL=028_ProjectionThreadSessionInstanceId-CTx8khWH.mjs.map