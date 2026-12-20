#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;yield*e`ALTER TABLE projection_projects ADD COLUMN pinned_at TEXT`,yield*e`ALTER TABLE projection_projects ADD COLUMN archived_at TEXT`});export{n as default};
//# sourceMappingURL=076_ProjectionProjectsPinArchive-Dq7idaYm.mjs.map