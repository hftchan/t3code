#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;(yield*e`
    PRAGMA table_info(projection_projects)
  `).some(e=>e.name===`favicon_path`)||(yield*e`
      ALTER TABLE projection_projects
      ADD COLUMN favicon_path TEXT
    `)});export{n as default};
//# sourceMappingURL=040_ProjectionProjectFaviconPath-1-k2dqb1.mjs.map