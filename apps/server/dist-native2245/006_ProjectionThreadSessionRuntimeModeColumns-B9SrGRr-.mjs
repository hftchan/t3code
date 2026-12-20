#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{r as e}from"./SqlClient-BGNH7kZk.mjs";import{kc as t}from"./Schema-CJjxrQG8.mjs";var n=t(function*(){let t=yield*e;yield*t`
      ALTER TABLE projection_thread_sessions
      ADD COLUMN runtime_mode TEXT NOT NULL DEFAULT 'full-access'
    `,yield*t`
    UPDATE projection_thread_sessions
    SET runtime_mode = ${`full-access`}
    WHERE runtime_mode IS NULL
  `});export{n as default};
//# sourceMappingURL=006_ProjectionThreadSessionRuntimeModeColumns-B9SrGRr-.mjs.map