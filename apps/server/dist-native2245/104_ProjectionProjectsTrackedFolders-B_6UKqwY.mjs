#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;(yield*e`
    PRAGMA table_info(projection_projects)
  `).some(e=>e.name===`tracked_folders_json`)||(yield*e`
    ALTER TABLE projection_projects
    ADD COLUMN tracked_folders_json TEXT NOT NULL DEFAULT '[]'
  `)});export{n as default};
//# sourceMappingURL=104_ProjectionProjectsTrackedFolders-B_6UKqwY.mjs.map