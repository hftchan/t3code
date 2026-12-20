#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{r as e}from"./SqlClient-BGNH7kZk.mjs";import{kc as t}from"./Schema-CJjxrQG8.mjs";var n=t(function*(){let t=yield*e;(yield*t`
    PRAGMA table_info(projection_thread_messages)
  `).some(e=>e.name===`context_json`)||(yield*t`
      ALTER TABLE projection_thread_messages
      ADD COLUMN context_json TEXT
    `)});export{n as default};
//# sourceMappingURL=051_ProjectionThreadMessageContext-Dqvddjwq.mjs.map