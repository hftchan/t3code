#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;(yield*e`
    PRAGMA table_info(projection_threads)
  `).some(e=>e.name===`linked_pull_request_json`)||(yield*e`
      ALTER TABLE projection_threads
      ADD COLUMN linked_pull_request_json TEXT
    `)});export{n as default};
//# sourceMappingURL=042_ProjectionThreadLinkedPullRequest-BaqWJrNc.mjs.map