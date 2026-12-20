#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;(yield*e`
    PRAGMA table_info(projection_projects)
  `).some(e=>e.name===`default_thread_env_mode`)||(yield*e`
      ALTER TABLE projection_projects
      ADD COLUMN default_thread_env_mode TEXT
    `)});export{n as default};
//# sourceMappingURL=039_ProjectionProjectsDefaultThreadEnvMode-BlOuWlU6.mjs.map