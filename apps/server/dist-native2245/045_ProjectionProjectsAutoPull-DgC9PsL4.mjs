#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;(yield*e`
    PRAGMA table_info(projection_projects)
  `).some(e=>e.name===`auto_pull`)||(yield*e`
      ALTER TABLE projection_projects
      ADD COLUMN auto_pull INTEGER NOT NULL DEFAULT 0
    `)});export{n as default};
//# sourceMappingURL=045_ProjectionProjectsAutoPull-DgC9PsL4.mjs.map