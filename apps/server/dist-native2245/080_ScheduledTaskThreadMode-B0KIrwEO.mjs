#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;yield*e`ALTER TABLE scheduled_tasks ADD COLUMN thread_mode TEXT NOT NULL DEFAULT 'new_thread'`,yield*e`UPDATE scheduled_tasks SET thread_mode = 'continue' WHERE thread_id IS NOT NULL`});export{n as default};
//# sourceMappingURL=080_ScheduledTaskThreadMode-B0KIrwEO.mjs.map