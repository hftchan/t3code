#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t,n=yield*e`
    PRAGMA table_info(projection_threads)
  `;n.some(e=>e.name===`settled_override`)||(yield*e`
      ALTER TABLE projection_threads
      ADD COLUMN settled_override TEXT
    `),n.some(e=>e.name===`settled_at`)||(yield*e`
      ALTER TABLE projection_threads
      ADD COLUMN settled_at TEXT
    `)});export{n as default};
//# sourceMappingURL=033_ProjectionThreadsSettled-BDDnf1b2.mjs.map