#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t,n=yield*e`
    PRAGMA table_info(projection_threads)
  `;n.some(e=>e.name===`title_regeneration_request_id`)||(yield*e`
      ALTER TABLE projection_threads
      ADD COLUMN title_regeneration_request_id TEXT
    `),n.some(e=>e.name===`title_regeneration_started_at`)||(yield*e`
      ALTER TABLE projection_threads
      ADD COLUMN title_regeneration_started_at TEXT
    `)});export{n as default};
//# sourceMappingURL=035_ProjectionThreadTitleRegeneration-Cnc9o9_q.mjs.map