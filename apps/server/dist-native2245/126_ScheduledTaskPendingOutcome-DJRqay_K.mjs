#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;yield*e`ALTER TABLE scheduled_tasks ADD COLUMN pending_outcome_thread_id TEXT`,yield*e`ALTER TABLE scheduled_tasks ADD COLUMN pending_outcome_message_id TEXT`});export{n as default};
//# sourceMappingURL=126_ScheduledTaskPendingOutcome-DJRqay_K.mjs.map