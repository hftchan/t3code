#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;(yield*e`
    PRAGMA table_info(projection_threads)
  `).some(e=>e.name===`pinned_at`)||(yield*e`
      ALTER TABLE projection_threads
      ADD COLUMN pinned_at TEXT
    `)});export{n as default};
//# sourceMappingURL=036_ProjectionThreadsPinned-BOm7S_jj.mjs.map