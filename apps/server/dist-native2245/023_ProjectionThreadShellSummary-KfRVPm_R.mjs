#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{r as e}from"./SqlClient-BGNH7kZk.mjs";import{Ws as t,kc as n,lu as r}from"./Schema-CJjxrQG8.mjs";var i=n(function*(){let n=yield*e;yield*n`
    ALTER TABLE projection_threads
    ADD COLUMN latest_user_message_at TEXT
  `.pipe(t(()=>r)),yield*n`
    ALTER TABLE projection_threads
    ADD COLUMN pending_approval_count INTEGER NOT NULL DEFAULT 0
  `.pipe(t(()=>r)),yield*n`
    ALTER TABLE projection_threads
    ADD COLUMN pending_user_input_count INTEGER NOT NULL DEFAULT 0
  `.pipe(t(()=>r)),yield*n`
    ALTER TABLE projection_threads
    ADD COLUMN has_actionable_proposed_plan INTEGER NOT NULL DEFAULT 0
  `.pipe(t(()=>r))});export{i as default};
//# sourceMappingURL=023_ProjectionThreadShellSummary-KfRVPm_R.mjs.map